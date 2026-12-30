// Carries a light, dark, or follow-the-device choice across docs.ratspeak.org <-> ratspeak.org
// via a one-shot ?theme= query param (stripped on arrival) with zero cookies.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import SiteStorage from '@generated/site-storage';

const storageKey = `theme${SiteStorage.namespace}`;
const autoKey = `${storageKey}-auto`;

// Remembers that the button was used to go back to the device's theme, so ratspeak.org does too.
export function followDevice(auto) {
  try {
    if (auto) window.localStorage.setItem(autoKey, '1');
    else window.localStorage.removeItem(autoKey);
  } catch {}
}

if (ExecutionEnvironment.canUseDOM) {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    let url;
    try {
      url = new URL(link.href);
    } catch {
      return;
    }
    if (
      (url.hostname !== 'ratspeak.org' && url.hostname !== 'www.ratspeak.org') ||
      url.pathname === '/discord' ||
      url.pathname === '/telegram' ||
      url.pathname === '/interop' ||
      url.pathname.startsWith('/interop/') ||
      url.searchParams.has('theme')
    ) {
      return;
    }
    let saved = null;
    try {
      saved = window.localStorage.getItem(storageKey) ?? (window.localStorage.getItem(autoKey) ? 'auto' : null);
    } catch {}
    if (saved !== 'light' && saved !== 'dark' && saved !== 'auto') return;
    url.searchParams.set('theme', saved);
    const original = link.getAttribute('href');
    link.href = url.href;
    if (original !== null) {
      window.setTimeout(() => link.setAttribute('href', original), 0);
    }
  });
}
