// Carries an explicit light/dark preference across docs.ratspeak.org <-> ratspeak.org
// via a one-shot ?theme= query param (stripped on arrival) with zero cookies.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import SiteStorage from '@generated/site-storage';

if (ExecutionEnvironment.canUseDOM) {
  const storageKey = `theme${SiteStorage.namespace}`;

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
      saved = window.localStorage.getItem(storageKey);
    } catch {}
    if (saved !== 'light' && saved !== 'dark') return;
    if (saved === 'dark') {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {}
    }
    url.searchParams.set('theme', saved);
    const original = link.getAttribute('href');
    link.href = url.href;
    if (original !== null) {
      window.setTimeout(() => link.setAttribute('href', original), 0);
    }
  });
}
