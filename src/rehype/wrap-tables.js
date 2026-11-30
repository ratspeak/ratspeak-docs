// Wraps Markdown <table> elements in a scrollable container so desktop tables keep
// real `display: table; width: 100%` layout without overflowing the 720px column.
function wrapIn(parent) {
  if (!Array.isArray(parent.children)) return;
  for (let i = 0; i < parent.children.length; i++) {
    const child = parent.children[i];
    if (child.type === 'element' && child.tagName === 'table') {
      parent.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: {className: ['table-wrap']},
        children: [child],
      };
    } else {
      wrapIn(child);
    }
  }
}

export default function wrapTables() {
  return (tree) => wrapIn(tree);
}
