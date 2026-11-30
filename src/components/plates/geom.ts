/** Scalloped outline (fur, mane): lobes bulge outward between points on an ellipse. */
export function scallop(cx: number, cy: number, rx: number, ry: number, lobes: number, bulge = 1.22, seed = 7) {
  let s = seed;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts = Array.from({ length: lobes }, (_, i) => {
    const a = (i / lobes) * Math.PI * 2 - Math.PI / 2;
    const k = 0.92 + rand() * 0.1;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, a] as const;
  });
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < lobes; i++) {
    const [, , a0] = pts[i];
    const [x1, y1] = pts[(i + 1) % lobes];
    const am = a0 + Math.PI / lobes;
    const b = bulge + rand() * 0.06;
    d += ` Q${(cx + Math.cos(am) * rx * b).toFixed(1)} ${(cy + Math.sin(am) * ry * b).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d + 'Z';
}

/** Short radial hair strokes inside an ellipse band. */
export function hairs(cx: number, cy: number, rx: number, ry: number, n: number, from = 0.7, to = 0.92, seed = 3) {
  let s = seed;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand() * 0.2;
    const f = from + rand() * 0.06;
    const t = to - rand() * 0.06;
    d += `M${(cx + Math.cos(a) * rx * f).toFixed(1)} ${(cy + Math.sin(a) * ry * f).toFixed(1)}L${(cx + Math.cos(a + 0.05) * rx * t).toFixed(1)} ${(cy + Math.sin(a + 0.05) * ry * t).toFixed(1)}`;
  }
  return d;
}
