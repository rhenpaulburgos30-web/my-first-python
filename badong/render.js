// Usage: node render.js <workdir> [t1,t2,...]
// With times: writes still PNGs for checking. Without: renders badong.mp4 (frames + synth SFX + vo/line1..8.wav).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [work, times] = process.argv.slice(2), FPS = 30, T = 61, SR = 44100;
const here = f => path.join(__dirname, f);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + here('badong.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => Promise.all([document.fonts.load('700 60px Fredoka'), document.fonts.load('500 60px Fredoka')]));
  fs.mkdirSync(path.join(work, 'frames'), { recursive: true });
  const ts = times ? times.split(',').map(Number) : [...Array(T * FPS).keys()].map(i => i / FPS);
  for (let i = 0; i < ts.length; i++) {
    const url = await page.evaluate(t => window.frame(t), ts[i]);
    const name = times ? `t${ts[i]}.png` : path.join('frames', `f${String(i).padStart(4, '0')}.png`);
    fs.writeFileSync(path.join(work, name), Buffer.from(url.split(',')[1], 'base64'));
  }
  if (times) return browser.close();

  const pcm = Buffer.from(await page.evaluate(() => window.sfx()), 'base64');
  const starts = await page.evaluate(() => window.LINE_STARTS);
  await browser.close();
  const hdr = Buffer.alloc(44);
  hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVEfmt ', 8);
  hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(SR, 24);
  hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
  const sfx = here('badong_sfx.wav');
  fs.writeFileSync(sfx, Buffer.concat([hdr, pcm]));

  const args = ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(work, 'frames', 'f%04d.png'), '-i', sfx];
  let fc = '[1:a]volume=0.6,aformat=channel_layouts=stereo[s];';
  starts.forEach((s, k) => { args.push('-i', here(`vo/line${k + 1}.wav`)); fc += `[${k + 2}:a]adelay=${Math.round(s * 1000)}:all=1,aformat=channel_layouts=stereo[v${k}];`; });
  fc += '[s]' + starts.map((_, k) => `[v${k}]`).join('') + `amix=inputs=${starts.length + 1}:normalize=0:duration=first,alimiter=limit=0.95[a]`;
  args.push('-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', here('badong.mp4'));
  execFileSync('ffmpeg', args);
})();
