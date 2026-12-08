// One-time mechanical migration from the checked-in prototype to React components.
const fs = require('fs');
const crypto = require('crypto');
const { parse } = require('next/dist/compiled/node-html-parser');
const postcss = require('postcss');
const paths = { landing: 'landing.html', jcenter: 'jcenter.html', about: 'about.html' };
const assetMap = new Map();
fs.mkdirSync('public/assets', { recursive: true });
fs.mkdirSync('app/_components', { recursive: true });
function asset(uri) {
  if (!uri.startsWith('data:')) return uri;
  if (assetMap.has(uri)) return assetMap.get(uri);
  const match = uri.match(/^data:([^;]+);base64,([\s\S]+)$/);
  if (!match) return uri;
  const bytes = Buffer.from(match[2], 'base64');
  const hash = crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 16);
  const ext = ({'image/png':'png','image/jpeg':'jpg','image/webp':'webp','font/woff2':'woff2','application/font-woff2':'woff2','image/svg+xml':'svg'})[match[1]] || 'bin';
  const name = `${hash}.${ext}`;
  fs.writeFileSync('public/assets/' + name, bytes);
  const result = '/assets/' + name;
  assetMap.set(uri, result);
  return result;
}
const camel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function style(value) {
  const result = {};
  try { postcss.parse(`x{${value}}`).first.each(d => { if (d.type === 'decl') result[d.prop.startsWith('--') ? d.prop : camel(d.prop)] = d.value; }); }
  catch { throw new Error('Invalid inline style: ' + value); }
  return result;
}
const attrs = {class:'className',for:'htmlFor',tabindex:'tabIndex',viewbox:'viewBox','stroke-width':'strokeWidth', 'stroke-linecap':'strokeLinecap', 'stroke-linejoin':'strokeLinejoin', 'fill-rule':'fillRule', 'clip-rule':'clipRule', 'stroke-miterlimit':'strokeMiterlimit', 'stroke-dasharray':'strokeDasharray', 'stroke-dashoffset':'strokeDashoffset'};
const voids = new Set(['img','br','hr','input','meta','link','source','area','wbr','embed']);
function jsx(node) {
  if (node.nodeType === 3) { const t = node.text; return t.trim() ? `{${JSON.stringify(t)}}` : '' }
  if (node.nodeType !== 1) return '';
  const tag = node.tagName.toLowerCase();
  const props = Object.entries(node.attributes).map(([key,value]) => {
    const name = attrs[key] || key;
    if (key === 'style') return ` style={${JSON.stringify(style(value))}}`;
    if (key === 'src') value = asset(value);
    if (key === 'href') value = value.replace('/prototype/landing.html','/').replace('/prototype/jcenter.html','/jcenter').replace('/prototype/about.html','/about');
    if (['open','disabled','checked'].includes(key)) return ` ${name}`;
    return ` ${name}={${JSON.stringify(value)}}`;
  }).join('');
  if (voids.has(tag)) return `<${tag}${props} />`;
  return `<${tag}${props}>${node.childNodes.map(jsx).join('')}</${tag}>`;
}
function component(name, nodes) {
  return `export function ${name}() {\n  return (<>${nodes.map(jsx).join('\n')}</>);\n}\n`;
}
let css = '';
for (const [page, file] of Object.entries(paths)) {
  const doc = parse(fs.readFileSync('public/prototype/' + file, 'utf8'));
  const root = doc.querySelector('x-dc > div');
  if (!root) throw new Error('Missing page root: ' + page);
  if (page === 'landing') {
    const original = fs.readFileSync('public/prototype/' + file, 'utf8');
    const license = original.match(/<!--[\s\S]*?SIL OPEN FONT LICENSE[\s\S]*?-->/);
    if (license) fs.writeFileSync('public/assets/FONT-LICENSE.txt', license[0].slice(4, -3).trim() + '\n');
    css = doc.querySelectorAll('style').map(x => x.rawText).join('\n').replace(/data:[^;\s"')]+;base64,[A-Za-z0-9+/=]+/g, asset);
    fs.writeFileSync('app/globals.css', css);
    fs.writeFileSync('app/_components/footer.tsx', component('Footer', [root.querySelector('footer')]));
  }
  const name = page[0].toUpperCase() + page.slice(1);
  const nodes = root.childNodes.filter(n => n.nodeType === 1 && n.tagName.toLowerCase() !== 'footer');
  const pieces = nodes.map((node, index) => component(`${name}Section${index}`, [node])).join('\n');
  const assembly = `export function ${name}() { return <main>${nodes.map((_, index) => `<${name}Section${index} />`).join('')}</main>; }\n`;
  fs.writeFileSync(`app/_components/${page}.tsx`, pieces + assembly);
}
console.log(`Migrated ${assetMap.size} embedded assets.`);
