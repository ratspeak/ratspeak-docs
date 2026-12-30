import React from 'react';
import Layout from '@theme-original/Navbar/MobileSidebar/Layout';
import SearchBar from '@theme/SearchBar';
import {useLocation} from '@docusaurus/router';

// The phone drawer opens on search, under its header. Only mount drawer search
// on doc/tutorial routes where the drawer toggle is shown (the hub has hero search).
export default function LayoutWrapper({header, ...props}) {
  const {pathname} = useLocation();
  const isDocRoute =
    pathname === '/docs' ||
    pathname.startsWith('/docs/') ||
    pathname === '/tutorials' ||
    pathname.startsWith('/tutorials/');

  return (
    <Layout
      {...props}
      header={
        <>
          {header}
          {isDocRoute && (
            <div className="drawer-search">
              <SearchBar />
            </div>
          )}
        </>
      }
    />
  );
}
