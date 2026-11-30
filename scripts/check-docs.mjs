#!/usr/bin/env node
import {readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, 'docusaurus.config.js');
const configText = readFileSync(CONFIG_PATH, 'utf8');

// Languages bundled by prism-react-renderer by default plus explicit additionalLanguages.
const BUILTIN_PRISM = new Set([
  'markup', 'html', 'xml', 'svg', 'mathml', 'ssml', 'atom', 'rss',
  'css', 'clike', 'javascript', 'js', 'jsx', 'tsx', 'typescript', 'ts',
  'c', 'cpp', 'go', 'graphql', 'json', 'markdown', 'md', 'objectivec',
  'ocaml', 'python', 'py', 'reason', 'sass', 'scss', 'sql', 'stylus', 'wasm', 'yaml', 'yml',
  // Non-Prism / plain fences
  'mermaid', 'text', 'txt', 'plaintext', 'sh', 'shell', 'console', 'dockerfile', '',
]);

const addLangMatch = configText.match(/additionalLanguages:\s*\[([^\]]*)\]/s);
const configuredLangs = new Set(BUILTIN_PRISM);
if (addLangMatch) {
  for (const m of addLangMatch[1].matchAll(/['"]([^'"]+)['"]/g)) {
    configuredLangs.add(m[1].toLowerCase());
  }
}

const EXCLUDED_DIRS = new Set(['products']);
const EXCLUDED_FILES = new Set(['tutorials/networking/placeholder.md']);

const FORBIDDEN_PATTERNS = [
  {name: 'CLAUDE.md reference', re: /\bCLAUDE\.md\b/},
  {name: 'AGENTS.md reference', re: /\bAGENTS\.md\b/},
  {name: 'private tests repo URL', re: /github\.com\/ratspeak\/tests\b/},
  {name: 'private rsNode staged path', re: /rsNode\/docs\/ratspeak-docs/},
  {name: 'placeholder route link', re: /networking\/placeholder/},
  {name: 'retired products/ link', re: /\]\([^)]*products\/[^)]+\)/},
  {name: 'legacy space-separated admonition title (use :::type[Title])', re: /^:::(?:note|tip|info|warning|caution|danger) [^\[\n]/m},
];

const WARN_PATTERNS = [
  {name: 'stale Ratspeak 1.0.40 pin', re: /Ratspeak 1\.0\.40\b|blob\/v1\.0\.40\b|tree\/v1\.0\.40\b/},
];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const rel = path.relative(ROOT, full);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (rel.startsWith('docs/') && EXCLUDED_DIRS.has(entry)) continue;
      walk(full, out);
    } else if (/\.(md|mdx)$/.test(entry)) {
      if (EXCLUDED_FILES.has(rel)) continue;
      out.push({full, rel});
    }
  }
  return out;
}

const files = [
  ...walk(path.join(ROOT, 'docs')),
  ...walk(path.join(ROOT, 'tutorials')),
];

const errors = [];
const warnings = [];
let mermaidCount = 0;
let admonitionCount = 0;

for (const {full, rel} of files) {
  const txt = readFileSync(full, 'utf8');

  // Check sidebar_label length
  const labelMatch = txt.match(/^sidebar_label:\s*['"]?([^'"\n]+)['"]?/m);
  if (labelMatch) {
    const label = labelMatch[1].trim();
    if (label.length > 36) {
      errors.push(`${rel}: sidebar_label too long (${label.length} chars > 36): "${label}"`);
    }
  }

  // Check forbidden patterns
  for (const {name, re} of FORBIDDEN_PATTERNS) {
    if (re.test(txt)) {
      errors.push(`${rel}: forbidden ${name}`);
    }
  }

  // Check warning patterns (exclude troubleshooting historical release fix notes)
  if (!rel.endsWith('troubleshooting.md')) {
    for (const {name, re} of WARN_PATTERNS) {
      if (re.test(txt)) {
        warnings.push(`${rel}: ${name}`);
      }
    }
  }

  // Check fenced code block languages
  let inFence = false;
  for (const line of txt.split('\n')) {
    const m = line.match(/^\s*```([^\s`]*)/);
    if (m) {
      if (!inFence) {
        inFence = true;
        const lang = (m[1] || '').trim().toLowerCase();
        if (lang === 'mermaid') mermaidCount++;
        if (!configuredLangs.has(lang)) {
          errors.push(`${rel}: unconfigured Prism language \`${lang}\``);
        }
      } else {
        inFence = false;
      }
    }
    if (!inFence && /^:::(note|tip|info|warning|caution|danger)\b/.test(line)) {
      admonitionCount++;
    }
  }
}

console.log(`Checked ${files.length} active doc/tutorial files.`);
console.log(`Mermaid diagrams: ${mermaidCount}, Admonitions: ${admonitionCount}`);

if (warnings.length > 0) {
  console.warn('\nWarnings:');
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\nErrors:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('All docs hygiene checks passed.');
