// Renders gcash_animatic.html to a 1080x1920 MP4 with its synth SFX as the audio track.
// Usage: node render_gcash.js <workdir>   (outputs kama_gcash.mp4 + kama_gcash_sfx.wav next to this script)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const work = process.argv[2], FPS = 30, T = 27, SR = 44100;
fs.mkdirSync(path.join(work, 'frames'), { recursive: true });

// Turn the live animatic into a frame-by-frame renderer.
let html = fs.readFileSync(path.join(__dirname, 'gcash_animatic.html'), 'utf8');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('not found: ' + a); html = html.split(a).join(b); };
swap('ac.currentTime+dl', '(OFF+dl)');          // schedule SFX at cue time, not "now"
swap('let ac=null, sound=false;', 'let ac=null, sound=false, OFF=0;');
swap('render(0);\nrequestAnimationFrame(frame);', `render(0);
window.__render = render;
window.__audio = async () => {
  ac = new OfflineAudioContext(1, ${SR} * T, ${SR});
  for (const [ct, n] of CUES) { OFF = ct; FX[n](); }
  const d = (await ac.startRendering()).getChannelData(0);
  let peak = 0; for (const v of d) peak = Math.max(peak, Math.abs(v));
  const i16 = new Int16Array(d.length); for (let k = 0; k < d.length; k++) i16[k] = d[k] / peak * 0.89 * 32767;
  let s = ''; const u8 = new Uint8Array(i16.buffer); for (let k = 0; k < u8.length; k += 8192) s += String.fromCharCode(...u8.subarray(k, k + 8192));
  return btoa(s);
};`);
swap('</style>', `*{transition:none!important}
.wrap{padding:0;max-width:none}.top{display:block}.player{position:static}
.stage{width:400px!important;border:0!important;border-radius:0!important;box-shadow:none!important}
.top>div:not(.player),.bar,.ctrl,.chips,.player>.note{display:none!important}
</style>`);
const page_path = path.join(work, 'render.html');
fs.writeFileSync(page_path, html);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 400, height: 712 }, deviceScaleFactor: 2.7 });
  await page.goto('file://' + page_path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const stage = page.locator('#stage');
  for (let i = 0; i < T * FPS; i++) {
    await page.evaluate(t => {
      window.__render(t);
      document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; }); // blink, rain, lamp flicker
    }, i / FPS);
    await stage.screenshot({ path: path.join(work, 'frames', `f${String(i).padStart(4, '0')}.png`) });
  }
  const pcm = Buffer.from(await page.evaluate(() => window.__audio()), 'base64');
  await browser.close();

  const hdr = Buffer.alloc(44);
  hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVEfmt ', 8);
  hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(SR, 24);
  hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
  const wav = path.join(__dirname, 'kama_gcash_sfx.wav');
  fs.writeFileSync(wav, Buffer.concat([hdr, pcm]));

  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(work, 'frames', 'f%04d.png'), '-i', wav,
    '-vf', 'scale=1080:1920', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart',
    path.join(__dirname, 'kama_gcash.mp4')]);
})();
