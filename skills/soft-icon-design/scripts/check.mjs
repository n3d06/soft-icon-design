#!/usr/bin/env node
// Measures SVG icons without a browser.
// node check.mjs <folder or file.svg> [--stroke 1.5] [--margin 0.75] [--offset 0.8]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const args = process.argv.slice(2), opt = { stroke: 1.5, margin: 0.75, offset: 0.8 };
let target;
for (let i = 0; i < args.length; i++) {
  if (!args[i].startsWith('--')) { target = args[i]; continue; }
  const key = args[i].slice(2), value = Number(args[++i]);
  if (!(key in opt) || !Number.isFinite(value)) stop(`Unknown option or missing number: --${key}`);
  opt[key] = value;
}
if (!target) stop('Usage: node check.mjs <folder or file.svg> [--stroke 1.5] [--margin 0.75] [--offset 0.8]');
function stop(text) { console.error(text); process.exit(2); }

/** Points along a path, close enough together to measure it. */
export function points(d) {
  const out = [], size = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  let at = 0, x = 0, y = 0, sx = 0, sy = 0, cmd = '', last = '', cx = 0, cy = 0;
  const skip = () => { while (/[\s,]/.test(d[at] ?? '')) at++; };
  const number = () => {
    skip();
    const m = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(d.slice(at));
    if (!m) throw Error(`bad path data near "${d.slice(at, at + 12)}"`);
    at += m[0].length;
    return +m[0];
  };
  // The flags of an arc may be written without anything between them.
  const flag = () => { skip(); const f = d[at++]; if (f !== '0' && f !== '1') throw Error('bad arc flag'); return +f; };
  const curve = f => { for (let i = 1; i <= 24; i++) out.push(f(i / 24)); };
  for (skip(); at < d.length; skip()) {
    if (/[a-z]/i.test(d[at])) cmd = d[at++];
    else if (!cmd || /z/i.test(cmd)) throw Error('number without a command');
    const up = cmd.toUpperCase(), rel = cmd !== up, ox = rel ? x : 0, oy = rel ? y : 0;
    if (!(up in size)) throw Error(`unknown command ${cmd}`);
    if (up === 'Z') { [x, y] = [sx, sy]; last = up; continue; }
    const v = Array.from({ length: size[up] }, (_, i) => (up === 'A' && (i === 3 || i === 4) ? flag() : number()));
    const [px, py] = [x, y];
    if (up === 'H') x = ox + v[0];
    else if (up === 'V') y = oy + v[0];
    else [x, y] = [ox + v.at(-2), oy + v.at(-1)];
    if (up === 'M') { [sx, sy] = [x, y]; out.push([x, y]); cmd = rel ? 'l' : 'L'; }
    else if ('LHV'.includes(up)) out.push([px, py], [x, y]);
    else if (up === 'C' || up === 'S') {
      const [ax, ay] = up === 'C' ? [ox + v[0], oy + v[1]] : 'CS'.includes(last) ? [2 * px - cx, 2 * py - cy] : [px, py];
      const k = up === 'C' ? 2 : 0;
      [cx, cy] = [ox + v[k], oy + v[k + 1]];
      curve(t => [[px, ax, cx, x], [py, ay, cy, y]].map(([a, b, c, e]) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e));
    } else if (up === 'Q' || up === 'T') {
      [cx, cy] = up === 'Q' ? [ox + v[0], oy + v[1]] : 'QT'.includes(last) ? [2 * px - cx, 2 * py - cy] : [px, py];
      curve(t => [[px, cx, x], [py, cy, y]].map(([a, b, c]) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c));
    } else arc(px, py, v, x, y, curve, out);
    last = up;
  }
  return out;
}
/** From end points to the centre, as in the SVG specification, appendix B.2.4. */
function arc(x1, y1, [rx, ry, turn, large, sweep], x2, y2, curve, out) {
  rx = Math.abs(rx); ry = Math.abs(ry);
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return void out.push([x2, y2]);
  const f = turn * Math.PI / 180, [c, s] = [Math.cos(f), Math.sin(f)], [dx, dy] = [(x1 - x2) / 2, (y1 - y2) / 2];
  const [a, b] = [c * dx + s * dy, c * dy - s * dx], grow = Math.sqrt(Math.max(1, (a / rx) ** 2 + (b / ry) ** 2));
  rx *= grow; ry *= grow;
  const q = (rx * b) ** 2 + (ry * a) ** 2, k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, ((rx * ry) ** 2 - q) / q));
  const [u, w] = [k * rx * b / ry, -k * ry * a / rx];
  const [mx, my] = [c * u - s * w + (x1 + x2) / 2, s * u + c * w + (y1 + y2) / 2];
  const from = Math.atan2((b - w) / ry, (a - u) / rx);
  let by = Math.atan2((-b - w) / ry, (-a - u) / rx) - from;
  if (sweep && by < 0) by += 2 * Math.PI;
  if (!sweep && by > 0) by -= 2 * Math.PI;
  curve(t => { const [p, r] = [rx * Math.cos(from + t * by), ry * Math.sin(from + t * by)]; return [c * p - s * r + mx, s * p + c * r + my]; });
}

function inspect(text) {
  const found = [], attrs = s => Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1], m[2] ?? m[3]]));
  const top = /<svg\b([^>]*)>/.exec(text);
  if (!top) return ['no <svg> element'];
  const root = attrs(top[1]), view = (root.viewBox ?? '').trim().split(/[\s,]+/).map(Number);
  if (view.length !== 4 || view.some(n => !Number.isFinite(n))) return ['no usable viewBox'];
  if (/\btransform\s*=|<(use|style|image|text)\b/.test(text)) found.push('uses transform, use, style, image or text, so the measurements may be wrong');
  for (const key of ['stroke-linecap', 'stroke-linejoin']) if (root[key] !== 'round') found.push(`${key} is not round`);
  if (+root['stroke-width'] !== opt.stroke) found.push(`stroke-width is ${root['stroke-width'] ?? 'missing'}, not ${opt.stroke}`);
  for (const [, , value] of text.matchAll(/\b(fill|stroke)\s*=\s*"([^"]*)"/g)) if (!['none', 'currentColor'].includes(value)) found.push(`fixed colour ${value}`);
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [, tag, rest] of text.matchAll(/<(path|circle|ellipse|rect|line|polyline|polygon)\b([^>]*)>/g)) {
    const a = attrs(rest), n = k => +(a[k] ?? 0);
    let list;
    try {
      list = tag === 'path' ? points(a.d ?? '')
        : tag === 'rect' ? [[n('x'), n('y')], [n('x') + n('width'), n('y') + n('height')]]
        : tag === 'line' ? [[n('x1'), n('y1')], [n('x2'), n('y2')]]
        : tag.startsWith('poly') ? points('M' + (a.points ?? ''))
        : (([rx, ry]) => [[n('cx') - rx, n('cy') - ry], [n('cx') + rx, n('cy') + ry]])(tag === 'circle' ? [n('r'), n('r')] : [n('rx'), n('ry')]);
    } catch (e) { found.push(e.message); continue; }
    const half = (a.stroke ?? root.stroke ?? 'none') === 'none' ? 0 : +(a['stroke-width'] ?? root['stroke-width'] ?? 1) / 2;
    for (const [x, y] of list) { x0 = Math.min(x0, x - half); y0 = Math.min(y0, y - half); x1 = Math.max(x1, x + half); y1 = Math.max(y1, y + half); }
  }
  if (!Number.isFinite(x0 + y0 + x1 + y1)) return [...found, 'nothing to measure'];
  const [vx, vy, w, h] = view, room = [x0 - vx, y0 - vy, vx + w - x1, vy + h - y1];
  ['left', 'top', 'right', 'bottom'].forEach((side, i) => { if (room[i] < opt.margin - 0.01) found.push(room[i] < 0 ? `clipped at the ${side} by ${(-room[i]).toFixed(2)}` : `only ${room[i].toFixed(2)} of room at the ${side}`); });
  const off = [(room[0] - room[2]) / 2, (room[1] - room[3]) / 2];
  if (Math.abs(off[0]) > opt.offset) found.push(`${Math.abs(off[0]).toFixed(2)} too far ${off[0] > 0 ? 'right' : 'left'}`);
  if (Math.abs(off[1]) > opt.offset) found.push(`${Math.abs(off[1]).toFixed(2)} too ${off[1] > 0 ? 'low' : 'high'}`);
  return found;
}

let files;
try { files = statSync(target).isDirectory() ? readdirSync(target).filter(f => f.endsWith('.svg')).sort().map(f => join(target, f)) : [target]; }
catch { stop(`Cannot read ${target}`); }
if (!files.length) stop(`No .svg files in ${target}`);
let bad = 0;
for (const f of files) {
  const found = [...new Set(inspect(readFileSync(f, 'utf8')))];
  if (found.length) { bad++; console.log(`${basename(f, '.svg')}: ${found.join('; ')}`); }
}
console.log(`${files.length} icons, ${bad} with remarks`);
process.exitCode = bad ? 1 : 0;
