// Usage: node render.js <workdir> [t1,t2,...]
// With times: writes still JPGs for checking. Without: renders exchange.mp4 (frames + synth SFX + vo/line*.wav, natural voices).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [work, times] = process.argv.slice(2), FPS = 30, SR = 44100;
const here = f => path.join(__dirname, f);
const probe = f => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));
const DUR = {};
for (const f of fs.readdirSync(here('vo'))) { const m = f.match(/^line(\w+)\.wav$/); if (m) DUR[m[1]] = probe(here('vo/' + f)); }
DUR.__words = {};
for (const f of fs.readdirSync(here('vo'))) { const m = f.match(/^words(\w+)\.json$/); if (m) DUR.__words[m[1]] = JSON.parse(fs.readFileSync(here('vo/' + f), 'utf8')); }
DUR.__lips = {};
for (const f of fs.readdirSync(here('vo'))) { const m = f.match(/^lip(\w+)\.json$/); if (m) DUR.__lips[m[1]] = JSON.parse(fs.readFileSync(here('vo/' + f), 'utf8')).mouthCues; }

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.addInitScript(d => { window.DUR = d; window.LIPS = d.__lips; window.WORDS = d.__words; }, DUR);
  await page.goto('file://' + here('exchange.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => Promise.all([document.fonts.load('700 60px Fredoka'), document.fonts.load('500 60px Fredoka')]));
  const T = await page.evaluate(() => window.TOTAL);
  fs.mkdirSync(path.join(work, 'frames'), { recursive: true });
  const ts = times ? times.split(',').map(Number) : [...Array(Math.round(T * FPS)).keys()].map(i => i / FPS);
  if (times || !process.env.REUSE_FRAMES) for (let i = 0; i < ts.length; i++) { // REUSE_FRAMES=1: keep frames already in <workdir>, redo only audio
    const url = await page.evaluate(t => window.frame(t), ts[i]);
    const name = times ? `t${ts[i]}.jpg` : path.join('frames', `f${String(i).padStart(4, '0')}.jpg`);
    fs.writeFileSync(path.join(work, name), Buffer.from(url.split(',')[1], 'base64'));
  }
  if (times) return browser.close();

  const pcm = Buffer.from(await page.evaluate(() => window.sfx()), 'base64');
  const voice = (await page.evaluate(() => window.VOICE)).filter(([, n]) => DUR[n]);
  await browser.close();
  const hdr = Buffer.alloc(44);
  hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVEfmt ', 8);
  hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(SR, 24);
  hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
  const sfx = path.join(work, 'sfx.wav');
  fs.writeFileSync(sfx, Buffer.concat([hdr, pcm]));

  const args = ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(work, 'frames', 'f%04d.jpg'), '-i', sfx];
  let fc = '[1:a]volume=0.6,aformat=channel_layouts=stereo[s];';
  voice.forEach(([s, n], k) => { args.push('-i', here(`vo/line${n}.wav`)); fc += `[${k + 2}:a]adelay=${Math.round(s * 1000)}:all=1,aformat=channel_layouts=stereo[v${k}];`; });
  fc += '[s]' + voice.map((_, k) => `[v${k}]`).join('') + `amix=inputs=${voice.length + 1}:normalize=0:duration=first,alimiter=limit=0.95[a]`;
  args.push('-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', here('exchange.mp4'));
  execFileSync('ffmpeg', args);
  console.log('length', T, 'voice lines', voice.length);
})();
