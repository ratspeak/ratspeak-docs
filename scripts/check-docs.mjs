#!/usr/bin/env node
import {readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG_PATH = path.join(ROOT, 'docusaurus.config.js');
const configText = readFileSync(CONFIG_PATH, 'utf8');

// Languages bundled by prism-react-renderer by default plus non-Prism plain fences.
const BUILTIN_PRISM = new Set([
  'markup', 'html', 'xml', 'svg', 'mathml', 'ssml', 'atom', 'rss',
  'css', 'clike', 'javascript', 'js', 'jsx', 'tsx', 'typescript', 'ts',
  'c', 'cpp', 'go', 'graphql', 'json', 'markdown', 'md', 'objectivec',
  'ocaml', 'python', 'py', 'reason', 'sass', 'scss', 'sql', 'stylus', 'wasm', 'yaml', 'yml',
  // Non-Prism / plain fences
  'mermaid', 'text', 'txt', 'plaintext', '',
]);

// Prism component aliases automatically registered when their parent language is loaded.
const PRISM_ALIASES = {
  bash: ['sh', 'shell'],
  docker: ['dockerfile'],
  powershell: ['ps1'],
  python: ['py'],
  yaml: ['yml'],
};

const addLangMatch = configText.match(/additionalLanguages:\s*\[([^\]]*)\]/s);
const configuredLangs = new Set(BUILTIN_PRISM);
if (addLangMatch) {
  for (const m of addLangMatch[1].matchAll(/['"]([^'"]+)['"]/g)) {
    const lang = m[1].toLowerCase();
    configuredLangs.add(lang);
    for (const alias of PRISM_ALIASES[lang] ?? []) {
      configuredLangs.add(alias);
    }
  }
}

const EXCLUDED_DIRS = new Set(['products']);
const EXCLUDED_FILES = new Set(['tutorials/networking/placeholder.md']);

const FORBIDDEN_PATTERNS = [
  {name: 'CLAUDE.md reference', re: /\bCLAUDE\.md\b/},
  {name: 'AGENTS.md reference', re: /\bAGENTS\.md\b/},
  {name: 'CODEX guidance reference', re: /\bCODEX[A-Za-z0-9._-]*\.md\b/},
  {name: 'internal agent backup path', re: /internal-ai-agent-backups/},
  {name: 'internal fix-registry reference', re: /\bfix-registry\.md\b/},
  {name: 'internal main/docs path', re: /\bmain\/docs\//},
  {name: 'private tests repo URL', re: /github\.com\/ratspeak\/tests\b/},
  {name: 'private rsNode staged path', re: /rsNode\/docs\/ratspeak-docs/},
  {name: 'private split/internal repo reference', re: /\b(?:ratspeak-messenger|ratspeak-tui|portal-bridge|ratnest)\b/},
  {name: 'stale #documentation Discord channel reference', re: /#documentation\b/},
  {name: 'placeholder route link', re: /networking\/placeholder/},
  {name: 'retired products/ link', re: /\]\([^)]*products\/[^)]+\)/},
  {name: 'legacy space-separated admonition title (use :::type[Title])', re: /^:::(?:note|tip|info|warning|caution|danger) [^\[\n]/m},
];

// Hard-error version pins everywhere outside historical troubleshooting release notes.
const STALE_VERSION_PATTERNS = [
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
let mermaidCount = 0;
let admonitionCount = 0;

for (const {full, rel} of files) {
  const txt = readFileSync(full, 'utf8');

  // Check sidebar_label length (keep concise to avoid 3-line sidebar wrapping)
  const labelMatch = txt.match(/^sidebar_label:\s*['"]?([^'"\n]+)['"]?/m);
  if (labelMatch) {
    const label = labelMatch[1].trim();
    if (label.length > 32) {
      errors.push(`${rel}: sidebar_label too long (${label.length} chars > 32): "${label}"`);
    }
  }

  // Check forbidden patterns
  for (const {name, re} of FORBIDDEN_PATTERNS) {
    if (re.test(txt)) {
      errors.push(`${rel}: forbidden ${name}`);
    }
  }

  // Check stale version pins (exclude troubleshooting historical release fix notes)
  if (!rel.endsWith('troubleshooting.md')) {
    for (const {name, re} of STALE_VERSION_PATTERNS) {
      if (re.test(txt)) {
        errors.push(`${rel}: ${name}`);
      }
    }
  }

  // Check fenced code block languages and balanced fences
  let fenceDelim = null;
  let fenceStartLine = 0;
  const lines = txt.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!fenceDelim) {
      const m = line.match(/^\s*(`{3,})([^\s`]*)/);
      if (m) {
        fenceDelim = m[1];
        fenceStartLine = i + 1;
        const lang = (m[2] || '').trim().toLowerCase();
        if (lang === 'mermaid') mermaidCount++;
        if (!configuredLangs.has(lang)) {
          errors.push(`${rel}:${fenceStartLine}: unconfigured Prism language \`${lang}\``);
        }
      } else if (/^:::(note|tip|info|warning|caution|danger)\b/.test(line)) {
        admonitionCount++;
      }
    } else if (new RegExp(`^\\s*${fenceDelim}\\s*$`).test(line)) {
      fenceDelim = null;
    }
  }
  if (fenceDelim) {
    errors.push(`${rel}:${fenceStartLine}: unclosed fenced code block`);
  }
}

// Verify every retired legacy route still has a redirect in docusaurus.config.js.
const REQUIRED_REDIRECTS = [
  '/tutorials/networking/placeholder',
  '/docs/products/ratspeak',
  '/docs/products/rsdeck',
  '/docs/products/rspager',
  '/docs/products/rscardputer',
  '/docs/products/thinknode-m9',
  '/docs/products/rsnode',
  '/docs/products/rsreticulum',
  '/docs/products/rslxmf',
  '/docs/products/rslxst',
  '/docs/products/lrgp',
  '/docs/products/lxmface',
  '/docs/products/ratkey',
  '/docs/products/rngit',
];
const redirectFroms = new Set(
  Array.from(configText.matchAll(/from:\s*['"]([^'"]+)['"]/g), (m) => m[1]),
);
for (const expected of REQUIRED_REDIRECTS) {
  if (!redirectFroms.has(expected)) {
    errors.push(`docusaurus.config.js: missing redirect for retired route ${expected}`);
  }
}

// Verify strict link & anchor build checks remain enabled.
if (!/onBrokenLinks:\s*['"]throw['"]/.test(configText)) {
  errors.push("docusaurus.config.js: onBrokenLinks must stay 'throw'");
}
if (!/onBrokenAnchors:\s*['"]throw['"]/.test(configText)) {
  errors.push("docusaurus.config.js: onBrokenAnchors must stay 'throw'");
}

console.log(`Checked ${files.length} active doc/tutorial files.`);
console.log(`Mermaid diagrams: ${mermaidCount}, Admonitions: ${admonitionCount}`);

if (errors.length > 0) {
  console.error('\nErrors:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('All docs hygiene checks passed.');
