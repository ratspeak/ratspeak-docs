import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';

const STORAGE_KEY = 'rs_tutorials_wip_dismissed';

export default function TutorialsWipBanner() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === '1') {
        setDismissed(true);
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, []);

  if (dismissed) {
    return null;
  }

  function handleDismiss() {
    setDismissed(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
  }

  return (
    <div className="tutorials-wip-banner" role="note" aria-label="Tutorials notice">
      <p>
        Tutorials are a work-in-progress, if you haven&apos;t, we recommend starting with our{' '}
        <Link to="/docs">docs</Link>.
      </p>
      <button
        type="button"
        className="tutorials-wip-banner__close"
        onClick={handleDismiss}
        aria-label="Dismiss notice">
        ×
      </button>
    </div>
  );
}
