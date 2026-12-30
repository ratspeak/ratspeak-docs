import React from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {useColorMode} from '@docusaurus/theme-common';
import IconLightMode from '@theme/Icon/LightMode';
import IconDarkMode from '@theme/Icon/DarkMode';
import {followDevice} from '@site/src/js/themeHandoff';
import styles from './styles.module.css';

// Two-way, as on ratspeak.org: picking the device's own theme goes back to following the device.
function ColorModeToggle({className, buttonClassName, onChange}) {
  const isBrowser = useIsBrowser();
  const {colorMode} = useColorMode();
  const next = colorMode === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} theme`;
  return (
    <div className={clsx(styles.toggle, className)}>
      <button
        className={clsx('clean-btn', styles.toggleButton, buttonClassName)}
        type="button"
        disabled={!isBrowser}
        title={label}
        aria-label={label}
        onClick={() => {
          const device = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          followDevice(next === device);
          onChange(next === device ? null : next);
        }}>
        <IconLightMode aria-hidden className={clsx(styles.toggleIcon, styles.lightToggleIcon)} />
        <IconDarkMode aria-hidden className={clsx(styles.toggleIcon, styles.darkToggleIcon)} />
      </button>
    </div>
  );
}

export default React.memo(ColorModeToggle);
