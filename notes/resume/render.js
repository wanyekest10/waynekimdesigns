// Usage: node notes/resume/render.js strategy  ->  public/resume-strategy.pdf
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const name = process.argv[2] || 'strategy';
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, name + '.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.resolve(__dirname, '../../public/resume-' + name + '.pdf'), format: 'Letter', preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
