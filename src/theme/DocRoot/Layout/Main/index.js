import React from 'react';
import Main from '@theme-original/DocRoot/Layout/Main';
import {useLocation} from '@docusaurus/router';
import TutorialsWipBanner from '@site/src/components/TutorialsWipBanner';

export default function MainWrapper({children, ...props}) {
  const {pathname} = useLocation();
  const isTutorial = pathname === '/tutorials' || pathname.startsWith('/tutorials/');

  return (
    <Main {...props}>
      {isTutorial && <TutorialsWipBanner />}
      {children}
    </Main>
  );
}
