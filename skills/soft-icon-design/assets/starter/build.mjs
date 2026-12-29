// node build.mjs writes dist/: svg/, sprite.svg, icons.js and the gallery index.html
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { groups } from './icons.mjs';
const root = new URL('./dist/', import.meta.url), at = f => new URL(f, root);
const look = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
const svg = b => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" ${look}>${b}</svg>`;
const all = Object.entries(groups).flatMap(([g, set]) => Object.entries(set).map(([name, [words, body]]) => ({ g, name, words, body })));
if (new Set(all.map(i => i.name)).size !== all.length) throw Error('Two icons have the same name');
rmSync(at('svg/'), { recursive: true, force: true });
mkdirSync(at('svg/'), { recursive: true });
for (const i of all) writeFileSync(at(`svg/${i.name}.svg`), svg(i.body) + '\n');
writeFileSync(at('sprite.svg'), `<svg xmlns="http://www.w3.org/2000/svg">\n${all.map(i => `<symbol id="${i.name}" viewBox="0 0 18 18">${i.body}</symbol>`).join('\n')}\n</svg>\n`);
writeFileSync(at('icons.js'), `const body = ${JSON.stringify(Object.fromEntries(all.map(i => [i.name, i.body])), null, 1)};
export const names = Object.keys(body);
/** icon('search', { size: 20, stroke: 1.5 }) returns an SVG string. */
export function icon(name, { size = 18, stroke = 1.5 } = {}) {
  if (!Object.hasOwn(body, name)) throw new Error('No such icon: ' + name);
  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="\${size}" height="\${size}" fill="none" stroke="currentColor" stroke-width="\${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\${body[name]}</svg>\`;
}
`);
const card = i => `<button data-k="${i.name} ${i.words.toLowerCase()}" title="${i.words}">${svg(i.body)}<small>${i.name}</small></button>`;
writeFileSync(at('index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Icons</title><style>
:root{--bg:#1f1f1e;--card:#282725;--hover:#33322f;--fg:#e8e6e0;--dim:#a5a29a}:root.light{--bg:#faf9f5;--card:#f0eee6;--hover:#e6e3d8;--fg:#262624;--dim:#6b6860}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.4 "Segoe UI",system-ui,sans-serif;padding:0 28px 40px}
header{position:sticky;top:0;background:var(--bg);padding:20px 0 14px;display:flex;gap:18px;align-items:center;flex-wrap:wrap;z-index:1}h1{font-size:20px;font-weight:600;margin:0}h2{font-size:14px;font-weight:600;margin:22px 0 10px}
input[type=search]{flex:1;min-width:180px;background:var(--card);border:0;border-radius:10px;padding:10px 14px;color:inherit;font:inherit}label{color:var(--dim);display:flex;gap:8px;align-items:center}input[type=range]{width:100px;accent-color:var(--fg)}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}button{background:var(--card);color:inherit;border:0;border-radius:12px;font:inherit;cursor:pointer;padding:18px 4px 10px;display:grid;justify-items:center;gap:12px}button:hover{background:var(--hover)}:focus-visible{outline:2px solid var(--fg);outline-offset:1px}#t{padding:9px 14px}
.g svg{width:var(--s,28px);height:var(--s,28px);stroke-width:var(--w,1.5)}small{color:var(--dim);font-size:12px}[hidden]{display:none}#m{color:var(--dim);min-width:130px}</style>
<header><h1>Icons</h1><input type="search" id="q" placeholder="Search ${all.length} icons" aria-label="Search icons"><label>Size <input type="range" id="z" min="16" max="48" value="28"></label><label>Stroke <input type="range" id="w" min="1" max="2" step=".05" value="1.5"></label><button id="t">Light / dark</button><span id="m" role="status">Click to copy SVG</span></header>
${Object.keys(groups).map(g => `<section><h2>${g}</h2><div class="g">${all.filter(i => i.g === g).map(card).join('')}</div></section>`).join('\n')}
<script>
const $=i=>document.getElementById(i),plain=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d');
$('q').oninput=()=>{const q=plain($('q').value.trim());let n=0;document.querySelectorAll('section').forEach(s=>{let k=0;s.querySelectorAll('button').forEach(b=>{b.hidden=!plain(b.dataset.k).includes(q);k+=!b.hidden});s.hidden=!k;n+=k});$('m').textContent=n?n+' found':'Nothing found'};
$('z').oninput=()=>document.body.style.setProperty('--s',$('z').value+'px');$('w').oninput=()=>document.body.style.setProperty('--w',$('w').value);$('t').onclick=()=>document.documentElement.classList.toggle('light');
document.querySelectorAll('.g button').forEach(b=>b.onclick=async()=>{const s=b.querySelector('svg').cloneNode(true);s.setAttribute('stroke-width',$('w').value);try{await navigator.clipboard.writeText(s.outerHTML);$('m').textContent='Copied '+b.querySelector('small').textContent}catch{$('m').textContent='Could not copy'}});
</script></html>
`);
console.log(all.length + ' icons');
