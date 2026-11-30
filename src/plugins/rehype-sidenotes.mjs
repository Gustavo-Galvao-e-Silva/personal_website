// Turns GFM footnotes into margin sidenotes, without removing the footnotes.
//
// For each footnote reference, a copy of the note's content is inserted right
// after it as <span class="sidenote" aria-hidden="true">. CSS floats these into
// the margin on wide screens and hides the footnotes section visually (screen
// readers still get the real footnotes, in order). On phones the sidenotes stay
// hidden until the reader taps the number (see NoteView).

function walk(node, fn, parent = null) {
  fn(node, parent);
  if (node.children) for (const child of [...node.children]) walk(child, fn, node);
}

const isEl = (n, tag) => n && n.type === 'element' && (!tag || n.tagName === tag);

function inlineCopy(nodes) {
  // Footnote bodies are block content; flatten <p> to <span> and drop backrefs.
  const out = [];
  for (const n of nodes) {
    if (isEl(n) && n.properties && 'dataFootnoteBackref' in n.properties) continue;
    if (isEl(n, 'p')) {
      out.push({ type: 'element', tagName: 'span', properties: {}, children: inlineCopy(n.children) });
      continue;
    }
    if (isEl(n)) out.push({ ...n, children: inlineCopy(n.children ?? []) });
    else out.push(structuredClone(n));
  }
  return out;
}

export function rehypeSidenotes() {
  return (tree) => {
    const notes = new Map();
    walk(tree, (node) => {
      if (isEl(node, 'section') && node.properties && 'dataFootnotes' in node.properties) {
        walk(node, (li) => {
          if (isEl(li, 'li') && li.properties?.id) notes.set(String(li.properties.id), li.children);
        });
      }
    });
    if (!notes.size) return;

    walk(tree, (node, parent) => {
      if (!isEl(node, 'sup') || !parent) return;
      const a = node.children.find((c) => isEl(c, 'a') && 'dataFootnoteRef' in (c.properties ?? {}));
      if (!a) return;
      const id = String(a.properties.href ?? '').replace(/^#/, '');
      const body = notes.get(id);
      if (!body) return;
      const num = a.children.map((c) => c.value ?? '').join('');
      const side = {
        type: 'element',
        tagName: 'span',
        properties: { className: ['sidenote'], ariaHidden: 'true', dataFor: id },
        children: [
          { type: 'element', tagName: 'span', properties: { className: ['sidenote-num'] }, children: [{ type: 'text', value: num }] },
          ...inlineCopy(body),
        ],
      };
      const i = parent.children.indexOf(node);
      parent.children.splice(i + 1, 0, side);
    });
  };
}
