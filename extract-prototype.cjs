const fs = require('fs');
const zlib = require('zlib');
const source = fs.readFileSync('C:/Users/chada/Downloads/Security App Landing Wireframe2.html', 'utf8');
const get = (html, type) => JSON.parse(html.match(new RegExp('<script type="__bundler/' + type + '">\\s*([\\s\\S]*?)\\s*</script>'))[1]);
const decode = item => { const bytes = Buffer.from(item.data, 'base64'); return item.compressed ? zlib.gunzipSync(bytes) : bytes; };
const outer = get(source, 'manifest');
const pages = {'c4e1355d-1db4-4970-8bcd-dbe8c6af26e7':'landing.html','0481e945-fc9b-47c5-b485-e9b0c3a41d89':'jcenter.html','b91f0b7c-2653-43e6-983d-668327768659':'about.html'};
fs.mkdirSync('public/prototype', { recursive: true });
for (const badge of ['appstore.svg', 'googleplay.svg']) {
  const path = 'public/prototype/screens/' + badge;
  const svg = fs.readFileSync(path, 'utf8');
  fs.writeFileSync(path, svg.replace('fill="#A6A6A6"', 'fill="black"'));
}
const license = source.match(/<!--[\s\S]*?-->/)[0];
const rendered = {};
for (const [id, filename] of Object.entries(pages)) {
  const bundled = decode(outer[id]).toString();
  const assets = get(bundled, 'manifest');
  let html = get(bundled, 'template');
  html = html.replace(/<script src="[^"]+"><\/script>/, '');
  for (const [assetId, item] of Object.entries(assets)) html = html.split(assetId).join(`data:${item.mime};base64,${decode(item).toString('base64')}`);
  html = html.replaceAll('sc-camel-view-box', 'viewBox').replaceAll('Hifi-Landing.dc.html', '/prototype/landing.html').replaceAll('JCenter.dc.html', '/prototype/jcenter.html').replaceAll('About.dc.html', '/prototype/about.html').replace('<head>', '<head>\n' + license + '\n<meta name="viewport" content="width=device-width, initial-scale=1">');
  if (filename === 'landing.html') {
    html = html.replace('<div aria-hidden="true" style="position:absolute;inset:0;background:radial-gradient(ellipse 50% 60% at 75% 40%,rgba(255,162,11,.16),rgba(255,162,11,0) 70%)"></div>', '')
      .replace('<div class="ring" style="width:88%;height:88%"><div class="ring" style="width: 58%; height: 58%; left: -118px; top: 184px; position: absolute"></div></div>', '<div class="ring orbit-ring" style="width:88%;height:88%"></div>')
      .replace(/(<div class="node" style="left:50%;top:6%">[\s\S]*?<div class="node" style="left:8\.2%;top:36\.4%">[\s\S]*?<\/svg><\/div>)/, '<div class="orbit-nodes">$1</div>')
      .replace('</head>', '<style>@keyframes orbit-spin{to{transform:rotate(360deg)}}.orbit-ring{animation:orbit-ring-spin 30s linear infinite}@keyframes orbit-ring-spin{to{transform:translate(-50%,-50%) rotate(360deg)}}.orbit-nodes{position:absolute;inset:0;animation:orbit-spin 30s linear infinite}.orbit-nodes .node{animation:orbit-counter-spin 30s linear infinite}@keyframes orbit-counter-spin{from{transform:translate(-50%,-50%) rotate(0deg)}to{transform:translate(-50%,-50%) rotate(-360deg)}}@media(prefers-reduced-motion:reduce){.orbit-ring,.orbit-nodes,.orbit-nodes .node{animation:none}}</style></head>');
    const download = `<section id="download" class="download-seven"><div class="download-seven-inner"><span class="download-seven-label">เริ่มต้นใช้งาน JGUARD</span><h2>ดาวน์โหลด JGUARD<br>แล้วเริ่มจัดการงานได้ง่ายขึ้น</h2><p>เครื่องมือประจำวันสำหรับ รปภ. สายตรวจ และแม่บ้าน</p><div class="download-seven-stores"><a href="#download" aria-label="App Store">App Store <span>↗</span></a><a href="#download" aria-label="Google Play">Google Play <span>↗</span></a></div><div class="download-seven-phones"><div class="download-phone side"><img src="/prototype/screens/230x499bb%20(1).webp" alt="ตัวอย่างหน้าจอแอป JGUARD"></div><div class="download-phone center"><img src="/prototype/screens/230x499bb.webp" alt="หน้าจอบันทึกผู้มาติดต่อของ JGUARD"></div><div class="download-phone side"><img src="/prototype/screens/230x499bb%20(2).webp" alt="ตัวอย่างฟีเจอร์ของแอป JGUARD"></div></div></div></section>`;
    html = html.replace(/<section id="download"[\s\S]*?<\/section>/, download).replace('</head>', `<style>.download-seven{overflow:hidden;border-top:1px solid #292d37;border-bottom:1px solid #292d37;background:#1c1f27;text-align:center;padding:88px 24px 0}.download-seven-inner{max-width:1100px;margin:auto}.download-seven-label{display:inline-block;border:1px solid rgba(255,162,11,.5);border-radius:999px;padding:7px 16px;color:#ffa20b;font-size:14px}.download-seven h2{font-size:clamp(32px,4vw,54px);line-height:1.3;margin:24px auto 12px;color:#f4f5f7}.download-seven p{color:#a9afbd;margin:0}.download-seven-stores{display:flex;justify-content:center;gap:12px;margin:30px 0 60px}.download-seven-stores a{background:#ffa20b;color:#14161b;border-radius:999px;padding:13px 22px;font-weight:600;text-decoration:none}.download-seven-stores a span{margin-left:10px}.download-seven-phones{height:370px;display:flex;align-items:flex-end;justify-content:center;gap:22px;overflow:hidden}.download-phone{width:210px;border:7px solid #343944;border-radius:30px 30px 0 0;background:#14161b;overflow:hidden;box-shadow:0 0 50px #0006}.download-phone img{width:100%;height:auto;display:block}.download-phone.side{width:185px}.download-phone.center{align-self:flex-start}@media(max-width:700px){.download-seven{padding-top:64px}.download-seven-phones{height:320px}.download-phone.side{display:none}.download-phone.center{width:190px}.download-seven-stores{flex-wrap:wrap}}</style></head>`);
    html = html.replace('/prototype/screens/230x499bb%20(1).webp', '/prototype/screens/230x499bb%20(6).webp')
      .replace('/prototype/screens/230x499bb.webp', '/prototype/screens/230x499bb%20(5).webp')
      .replace('/prototype/screens/230x499bb%20(2).webp', '/prototype/screens/unnamed.webp')
      .replace('<p>เครื่องมือประจำวันสำหรับ รปภ. สายตรวจ และแม่บ้าน</p>', '')
      .replace('App Store <span>↗</span>', '<span class="store-icon">●</span><span class="store-text"><small>Download on the</small>App Store</span>')
      .replace('Google Play <span>↗</span>', '<span class="play-icon">▶</span><span class="store-text"><small>GET IT ON</small>Google Play</span>')
      .replace('</head>', `<style>.download-seven{background:#f8f8f8;border:0;padding:58px 24px 0;color:#171717}.download-seven-inner{max-width:1150px}.download-seven-label{color:#171717;border-color:#dedede;font-size:10px;padding:2px 8px}.download-seven h2{color:#171717;font-size:clamp(30px,4vw,48px);line-height:1.15;margin:28px auto 0}.download-seven-stores{gap:18px;margin:46px 0 82px}.download-seven-stores a{display:flex;align-items:center;gap:8px;background:#050505;color:white;border-radius:5px;padding:5px 12px;min-width:152px;height:44px;text-align:left;box-sizing:border-box;font:600 19px/1 Arial,sans-serif}.download-seven-stores a span{margin:0}.store-text{display:flex;flex-direction:column;gap:2px}.store-text small{font:10px/1 Arial,sans-serif}.store-icon{font-size:22px}.play-icon{font-size:25px;color:#23d8b0}.download-seven-phones{height:450px;gap:14px;align-items:flex-end;border-bottom:1px solid #ddd}.download-phone,.download-phone.side{position:relative;width:285px;height:450px;border:10px solid #252525;border-bottom:0;border-radius:46px 46px 0 0;box-shadow:0 0 0 2px #555;background:#f3f3f3;box-sizing:border-box}.download-phone.side{height:337px}.download-phone.center{align-self:auto}.download-phone:before{content:'';position:absolute;z-index:1;top:8px;left:50%;transform:translateX(-50%);width:82px;height:24px;border-radius:20px;background:#202020}.download-phone img{width:100%;height:100%;padding-top:36px;box-sizing:border-box;object-fit:cover;object-position:top}.download-phone.side:last-child img{object-position:center top}@media(max-width:700px){.download-seven{padding-top:55px}.download-seven-stores{margin:38px 0 55px}.download-seven-phones{height:350px}.download-phone.center{height:350px;width:220px}.download-phone.side{display:none}}</style></head>`);
  }
  if (filename === 'landing.html') {
    html = html.replace('/prototype/screens/unnamed.webp', '/prototype/screens/230x499bb%20(7).webp')
      .replace('<span class="store-icon">●</span><span class="store-text"><small>Download on the</small>App Store</span>', '<img src="/prototype/screens/appstore.svg" alt="Download on the App Store">')
      .replace('<span class="play-icon">▶</span><span class="store-text"><small>GET IT ON</small>Google Play</span>', '<img src="/prototype/screens/googleplay.svg" alt="Get it on Google Play">')
      .replace('</head>', '<style>.download-seven{background:#14161b;color:#f4f5f7}.download-seven-label{color:#ffa20b;border-color:rgba(255,162,11,.5)}.download-seven h2{color:#f4f5f7}.download-seven-stores a{background:transparent;padding:0;min-width:0;height:56px}.download-seven-stores a img{display:block;width:auto;height:56px}.download-seven-phones{border-color:rgba(255,255,255,.09);overflow:visible}.download-phone,.download-phone.side{border:0;box-shadow:0 0 50px rgba(255,162,11,.18)}.download-seven{overflow:hidden}</style></head>');
    html = html.replace('</head>', '<style>.download-seven-stores a{box-shadow:0 0 24px rgba(255,162,11,.3);border-radius:7px}</style></head>');
  }
  rendered[filename] = html;
}

// Share the landing footer and distribute equal space between content groups.
let footer = rendered['landing.html'].match(/<footer\b[\s\S]*?<\/footer>/)[0];
footer = footer.replace('grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:32px', 'grid-template-columns:minmax(0,291px) max-content max-content max-content;justify-content:space-between;gap:32px')
  .replaceAll('; width: 233px', '')
  .replace('width: 291px', 'max-width: 291px')
  .replace('height: 31px; position: absolute; left: 92px; top: 74px;', 'align-self: center;')
  .replace('href="#core"', 'href="/prototype/landing.html#core"')
  .replace('href="#faq"', 'href="/prototype/landing.html#faq"')
  .replace('href="#download"', 'href="/prototype/landing.html#download"')
  .replace('<div style="display:grid;grid-template-columns:minmax(0,291px)', '<div class="footer-columns" style="display:grid;grid-template-columns:minmax(0,291px)');
for (const [filename, html] of Object.entries(rendered)) {
  const responsive = '<style>@media(max-width:800px){.footer-columns{grid-template-columns:repeat(2,minmax(0,1fr)) !important}}@media(max-width:480px){.footer-columns{grid-template-columns:1fr !important}}</style>';
  fs.writeFileSync('public/prototype/' + filename, html.replace(/<footer\b[\s\S]*?<\/footer>/, responsive + footer));
}
