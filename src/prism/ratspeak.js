// One Prism theme for both light and dark modes: colors come from CSS tokens in custom.css.
const theme = {
  plain: {
    color: 'var(--tk-plain)',
    backgroundColor: 'var(--code-bg)',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: 'var(--tk-com)'},
    },
    {
      types: ['keyword', 'builtin', 'atrule', 'selector', 'important', 'tag', 'directive'],
      style: {color: 'var(--tk-kw)'},
    },
    {
      types: [
        'property',
        'attr-name',
        'key',
        'parameter',
        'variable',
        'assign-left',
        'namespace',
        'module',
      ],
      style: {color: 'var(--tk-prop)'},
    },
    {
      types: ['string', 'char', 'attr-value', 'inserted', 'url', 'regex'],
      style: {color: 'var(--tk-str)'},
    },
    {
      types: ['function', 'class-name', 'macro', 'table'],
      style: {color: 'var(--tk-fn)'},
    },
    {
      types: ['number', 'boolean', 'constant', 'symbol', 'date', 'deleted'],
      style: {color: 'var(--tk-num)'},
    },
    {
      types: ['punctuation', 'operator'],
      style: {color: 'var(--tk-punc)'},
    },
  ],
};

export default theme;
