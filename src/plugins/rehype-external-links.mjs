// Opens links to other sites in a new tab. Applies to Markdown content (notes,
// project pages); links in .astro templates set target="_blank" themselves.
// Internal links, #anchors and mailto: are left alone.

function walk(node, fn) {
  fn(node);
  if (node.children) for (const child of node.children) walk(child, fn);
}

export function rehypeExternalLinks({ site } = {}) {
  const ownHost = site ? new URL(site).host : null;
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'a') return;
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      if (ownHost && new URL(href).host === ownHost) return;
      node.properties.target = '_blank';
      const rel = new Set([].concat(node.properties.rel ?? []));
      rel.add('noopener');
      node.properties.rel = [...rel];
    });
  };
}
