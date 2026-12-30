// The mobile navigation drawer is flattened (see custom.css) so that the
// primary panel (Home/Map/Docs/Download) and the secondary panel (the
// documentation menu) are shown stacked together rather than as two sliding
// panels.
//
// Docusaurus, however, marks the *inactive* panel with the `inert` attribute
// whenever the drawer is in its "secondary" state (in the stock UI that panel
// is slid off-screen). `inert` keeps the panel visible but makes its whole
// subtree non-interactive — which is invisible to CSS — so the nav links looked
// fine but couldn't be tapped. Because we show both panels at once, neither
// should be inert. Strip it only when the mobile drawer is open (without a
// permanent document.body subtree MutationObserver).

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

let observedNavbar = null;
let navObserver = null;
let inertObserver = null;

function stripPanelInert(navbar) {
  const panels = navbar.querySelectorAll('.navbar-sidebar__item');
  for (const panel of panels) {
    if (panel.hasAttribute('inert')) {
      panel.removeAttribute('inert');
    }
  }
  return panels;
}

function syncDrawer() {
  if (!inertObserver) return;
  inertObserver.disconnect();

  if (!observedNavbar || !observedNavbar.isConnected) return;
  if (!observedNavbar.classList.contains('navbar-sidebar--show')) return;

  const panels = stripPanelInert(observedNavbar);
  for (const panel of panels) {
    inertObserver.observe(panel, {
      attributes: true,
      attributeFilter: ['inert'],
    });
  }
}

function attach() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) {
    if (navObserver) navObserver.disconnect();
    if (inertObserver) inertObserver.disconnect();
    observedNavbar = null;
    return;
  }

  if (navbar !== observedNavbar) {
    navObserver.disconnect();
    observedNavbar = navbar;
    navObserver.observe(navbar, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  syncDrawer();
}

export function onRouteDidUpdate() {
  if (!ExecutionEnvironment.canUseDOM) return;
  attach();
}

if (ExecutionEnvironment.canUseDOM) {
  inertObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.target.nodeType === 1 && m.target.hasAttribute('inert')) {
        m.target.removeAttribute('inert');
      }
    }
  });

  navObserver = new MutationObserver(syncDrawer);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attach, {once: true});
  } else {
    attach();
  }
}
