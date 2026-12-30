// Reflects the current docs shell onto an attribute on <html>, syncs sticky
// navbar scrolled state, and keeps <meta name="theme-color"> aligned with data-theme.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

function sectionFor(pathname) {
  if (pathname === '/tutorials' || pathname.startsWith('/tutorials/')) {
    return 'tutorials';
  }
  if (pathname === '/docs' || pathname.startsWith('/docs/')) {
    return 'docs';
  }
  if (pathname === '/search' || pathname.startsWith('/search/')) {
    return 'search';
  }
  if (pathname === '/') {
    return 'hub';
  }
  return '';
}

function updateSection(pathname) {
  const section = sectionFor(pathname);
  if (section) {
    document.documentElement.setAttribute('data-rs-section', section);
  } else {
    document.documentElement.removeAttribute('data-rs-section');
  }
}

let cachedNavbar = null;
let lastScrolled = null;
let scrollRaf = 0;

function syncScrolled() {
  if (!cachedNavbar || !cachedNavbar.isConnected) {
    cachedNavbar = document.querySelector('.navbar');
    lastScrolled = null;
  }
  if (!cachedNavbar) return;
  const scrolled = window.scrollY > 8;
  if (scrolled !== lastScrolled) {
    cachedNavbar.classList.toggle('navbar--scrolled', scrolled);
    lastScrolled = scrolled;
  }
}

function onScroll() {
  if (scrollRaf) return;
  scrollRaf = window.requestAnimationFrame(() => {
    scrollRaf = 0;
    syncScrolled();
  });
}

function syncThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  const theme = document.documentElement.getAttribute('data-theme');
  meta.setAttribute('content', theme === 'light' ? '#fbfcff' : '#111b2e');
}

export function onRouteDidUpdate({location}) {
  updateSection(location.pathname);
  syncScrolled();
}

if (ExecutionEnvironment.canUseDOM) {
  updateSection(window.location.pathname);
  syncScrolled();
  syncThemeColor();

  window.addEventListener('scroll', onScroll, {passive: true});

  const observer = new MutationObserver(syncThemeColor);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
}
