// One-time mechanical rename of the prototype-derived section components.
const fs = require('fs');
const pages = {
  landing: { prefix: 'Landing', page: 'home', names: ['Header', 'Hero', 'AppOverview', 'Features', 'Testimonials', 'Faq', 'Download', 'FooterStyles'] },
  jcenter: { prefix: 'Jcenter', page: 'jcenter', names: ['Header', 'Hero', 'Overview', 'Features', 'Contact', 'FooterStyles'] },
  about: { prefix: 'About', page: 'about', names: ['Header', 'Hero', 'Story', 'Vision', 'Mission', 'Contact', 'FooterStyles'] },
};
for (const [file, { prefix, page, names }] of Object.entries(pages)) {
  const path = `app/_components/${file}.tsx`;
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(new RegExp(`export function ${prefix}Section0\\(\\) \\{[\\s\\S]*?\\n\\}\\n`), '');
  const last = names.length - 1;
  content = content.replace(new RegExp(`export function ${prefix}Section${last}\\(\\) \\{[\\s\\S]*?\\n\\}\\n`), '');
  content = content.replace(`<${prefix}Section0 />`, `<SiteHeader page="${page}" />`).replace(`<${prefix}Section${last} />`, '');
  names.forEach((name, index) => { content = content.replaceAll(`${prefix}Section${index}`, `${prefix}${name}`); });
  content = `import { SiteHeader } from './site-header';\n\n` + content;
  fs.writeFileSync(path, content);
}
