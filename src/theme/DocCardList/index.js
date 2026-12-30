import React from 'react';
import {useLocation} from '@docusaurus/router';
import {useCurrentSidebarSiblings} from '@docusaurus/plugin-content-docs/client';
import DocCardList from '@theme-original/DocCardList';

function normalizePath(path) {
  if (typeof path !== 'string') {
    return '';
  }
  const trimmed = path.replace(/\/+$/, '');
  return trimmed || '/';
}

function DocCardListForCurrentSidebarCategory(props) {
  const items = useCurrentSidebarSiblings();
  const {pathname} = useLocation();
  const currentPath = normalizePath(pathname);
  const filtered = items.filter(
    (item) => !item.href || normalizePath(item.href) !== currentPath,
  );
  return <DocCardList {...props} items={filtered} />;
}

export default function DocCardListWrapper(props) {
  if (props.items) {
    return <DocCardList {...props} />;
  }
  return <DocCardListForCurrentSidebarCategory {...props} />;
}
