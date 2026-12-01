/**
 * Renders every ad in promo/ads/ads.html to a PNG in promo/out/.
 *
 * Each ad carries its own exact pixel size, so the check that matters is
 * whether anything inside spills past that frame: a crop in an ad is invisible
 * until it is already posted. A slide that overflows fails the run.
 */
import { createRequire } from 'node:module';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, 'out');
await mkdir(outDir, { recursive: true });

const meta = JSON.parse(await readFile(join(here, 'ads', '_meta.json'), 'utf8'));
const ids = meta.posts.flatMap((p) => meta.formats.map((f) => `${p.id}--${f.id}`));

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(here, 'ads', 'ads.html'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);

let bad = 0;
for (const id of ids) {
  const el = page.locator('[id="' + id + '"]');
  const box = await el.boundingBox();

  const fit = await page.evaluate((sel) => {
    const ad = document.getElementById(sel);
    const a = ad.getBoundingClientRect();
    let worst = 0, who = '';
    for (const n of ad.querySelectorAll('*')) {
      if (n.closest('defs, clipPath')) continue;
      const r = n.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      // the art is meant to bleed; only content is checked
      if (n.closest('.art')) continue;
      const over = Math.max(r.bottom - a.bottom, r.right - a.right, a.top - r.top, a.left - r.left);
      if (over > worst) { worst = over; who = n.tagName.toLowerCase() + '.' + (typeof n.className === 'string' ? n.className.split(' ')[0] : ''); }
    }
    return { worst: Math.round(worst), who };
  }, id);

  await el.screenshot({ path: join(outDir, id + '.png') });
  const cropped = fit.worst > 1;
  if (cropped) bad++;
  console.log(
    `${cropped ? 'CROPPED' : 'ok     '} ${id.padEnd(26)} ${Math.round(box.width)}x${Math.round(box.height)}` +
    (cropped ? `   overflow ${fit.worst}px at <${fit.who}>` : '')
  );
}

await browser.close();
if (bad) { console.log(`\n${bad} ad(s) would be cropped.`); process.exitCode = 1; }
