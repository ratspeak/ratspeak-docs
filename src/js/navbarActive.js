// Reflects the current docs shell onto an attribute on <html>, so the custom
// HTML navbar highlights the matching link via CSS across SPA navigations.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

function sectionFor(pathname) {
  if (pathname === '/tutorials' || pathname.startsWith('/tutorials/')) {
    return 'tutorials';
  }
  if (pathname === '/docs' || pathname.startsWith('/docs/')) {
    return 'docs';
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

export function onRouteDidUpdate({ location }) {
  updateSection(location.pathname);
}

if (ExecutionEnvironment.canUseDOM) {
  updateSection(window.location.pathname);
}
