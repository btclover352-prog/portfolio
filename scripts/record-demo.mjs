import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const url = getArg('--url', 'http://localhost:5173');
const outPath = path.resolve(getArg('--out', 'public/media/demo.mp4'));
const durationMs = Number(getArg('--duration', '8000'));

const tmpDir = path.join(path.dirname(outPath), '.tmp-video');
fs.mkdirSync(tmpDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: tmpDir, size: { width: 1280, height: 720 } },
});

const page = await context.newPage();
console.log(`Recording ${url} for ${durationMs}ms...`);
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

// Smooth scroll walkthrough
await page.evaluate(async () => {
  window.scrollTo({ top: document.body.scrollHeight * 0.4, behavior: 'smooth' });
});
await page.waitForTimeout(Math.max(1000, durationMs / 3));

await page.evaluate(async () => {
  window.scrollTo({ top: document.body.scrollHeight * 0.8, behavior: 'smooth' });
});
await page.waitForTimeout(Math.max(1000, durationMs / 3));

await page.evaluate(async () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
await page.waitForTimeout(1000);

const videoPath = await page.video().path();
await context.close();
await browser.close();

try {
  execSync(`ffmpeg -y -i "${videoPath}" -c:v libx264 -pix_fmt yuv420p "${outPath}"`, {
    stdio: 'inherit',
  });
  console.log(`Saved MP4: ${outPath}`);
} catch {
  const webmOut = outPath.replace(/\.mp4$/i, '.webm');
  fs.copyFileSync(videoPath, webmOut);
  console.log(`ffmpeg not found; saved WebM instead: ${webmOut}`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
