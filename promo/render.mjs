// Renders each 1080x1080 slide in promo/instagram.html to a PNG in promo/out/.
// Playwright lives in the global install, so it is loaded through require.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, 'out');
await mkdir(outDir, { recursive: true });

const slides = [
  ['s1', '01-cover'],
  ['s2', '02-the-film'],
  ['s3', '03-showtimes'],
  ['s4', '04-how-it-works'],
  ['s5', '05-reserve'],
];

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(here, 'instagram.html'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);

let problems = 0;
for (const [id, name] of slides) {
  const el = page.locator('#' + id);
  const box = await el.boundingBox();

  // Anything taller or wider than the frame would be cropped out of the PNG.
  const fit = await page.evaluate((sel) => {
    const slide = document.querySelector(sel);
    let worst = 0, worstTag = '';
    for (const node of slide.querySelectorAll('*')) {
      // skip template-only SVG nodes: they never paint and report a 0x0 rect
      if (node.closest('defs, clipPath')) continue;
      const rr = node.getBoundingClientRect();
      if (rr.width === 0 && rr.height === 0) continue;
      const r = node.getBoundingClientRect();
      const s = slide.getBoundingClientRect();
      const over = Math.max(r.bottom - s.bottom, r.right - s.right, s.top - r.top, s.left - r.left);
      if (over > worst) { worst = over; worstTag = node.tagName.toLowerCase() + (node.className && typeof node.className === 'string' ? '.' + node.className.split(' ')[0] : ''); }
    }
    return { scrollH: slide.scrollHeight, scrollW: slide.scrollWidth, worst: Math.round(worst), worstTag };
  }, '#' + id);

  await el.screenshot({ path: join(outDir, name + '.png') });

  const bad = fit.scrollH > 1081 || fit.scrollW > 1081 || fit.worst > 1;
  if (bad) problems++;
  console.log(
    `${bad ? 'CLIPPED' : 'ok     '} ${name}.png  ${Math.round(box.width)}x${Math.round(box.height)}` +
    `  content ${fit.scrollW}x${fit.scrollH}` +
    (fit.worst > 1 ? `  overflow ${fit.worst}px at <${fit.worstTag}>` : '')
  );
}
if (problems) { console.log(`\n${problems} slide(s) would be cropped.`); process.exitCode = 1; }

await browser.close();
