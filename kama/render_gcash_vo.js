// Renders the GCash episode with the recorded voice lines (vo/line1..14.wav).
// The animation pauses (holds) at chosen points so every line plays at natural speed.
// Usage: node render_gcash_vo.js <workdir>   -> kama_gcash_final.mp4
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const work = process.argv[2], FPS = 30, SR = 44100, GAP = 0.15;
const here = f => path.join(__dirname, f);
const dur = f => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));

// [line, caption time in the original 27s animatic, hold point (orig time the animation waits at)]
const LINES = [[1, 2.2, 2.85], [2, 4.1, 4.95], [3, 5.1, 5.65], [4, 6.0, 6.35], [5, 8.0, 8.95], [6, 9.2, 10.35], [7, 12.4, 13.9],
  [8, 14.6, 16.35], [9, 16.4, 18.25], [10, 18.3, 19.9], [11, 21.0, 22.15], [12, 22.2, 23.15], [13, 24.8, 25.95], [14, 26.0, 26.95]];
const holds = LINES.map(([n, c, h]) => [h, Math.max(0, dur(here(`vo/line${n}.wav`)) + GAP - (h - c))]).filter(([, H]) => H > 0);
const fwd = to => to + holds.filter(([h]) => h < to).reduce((s, [, H]) => s + H, 0);   // original time -> new time
const back = tn => { let cum = 0; for (const [h, H] of holds) { const hn = h + cum; if (tn < hn) return tn - cum; if (tn < hn + H) return h; cum += H; } return tn - cum; };
const T = Math.ceil(fwd(27) * FPS) / FPS;
console.log('new length', T.toFixed(2), 's');

let html = fs.readFileSync(here('gcash_animatic.html'), 'utf8');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('not found: ' + a); html = html.split(a).join(b); };
swap('ac.currentTime+dl', '(OFF+dl)');
swap('let ac=null, sound=false;', 'let ac=null, sound=false, OFF=0;');
swap('render(0);\nrequestAnimationFrame(frame);', `render(0);
window.__render = render;
window.__audio = async (cues, len, rainLen) => {
  ac = new OfflineAudioContext(1, Math.ceil(${SR} * len), ${SR});
  for (const [ct, n] of cues) { OFF = ct; n === 'rain' ? noise(rainLen, .05, 900) : FX[n](); }
  const d = (await ac.startRendering()).getChannelData(0);
  let peak = 0; for (const v of d) peak = Math.max(peak, Math.abs(v));
  const i16 = new Int16Array(d.length); for (let k = 0; k < d.length; k++) i16[k] = d[k] / peak * 0.89 * 32767;
  let s = ''; const u8 = new Uint8Array(i16.buffer); for (let k = 0; k < u8.length; k += 8192) s += String.fromCharCode(...u8.subarray(k, k + 8192));
  return btoa(s);
};
window.__cues = CUES;`);
swap('</style>', `*{transition:none!important}
.wrap{padding:0;max-width:none}.top{display:block}.player{position:static}
.stage{width:400px!important;border:0!important;border-radius:0!important;box-shadow:none!important}
.top>div:not(.player),.bar,.ctrl,.chips,.player>.note{display:none!important}
</style>`);
const page_path = path.join(work, 'render_vo.html');
fs.mkdirSync(path.join(work, 'frames'), { recursive: true });
fs.writeFileSync(page_path, html);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 400, height: 712 }, deviceScaleFactor: 2.7 });
  await page.goto('file://' + page_path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const stage = page.locator('#stage');
  const N = Math.round(T * FPS);
  for (let i = 0; i < N; i++) {
    const tn = i / FPS;
    await page.evaluate(([to, tn]) => {
      window.__render(Math.min(to, 26.999));
      document.getAnimations().forEach(a => { a.pause(); a.currentTime = tn * 1000; });
    }, [back(tn), tn]);
    await stage.screenshot({ path: path.join(work, 'frames', `f${String(i).padStart(4, '0')}.png`) });
  }
  const cues = (await page.evaluate(() => window.__cues)).map(([ct, n]) => [fwd(ct), n]);
  const pcm = Buffer.from(await page.evaluate(a => window.__audio(...a), [cues, T, fwd(19.9) - fwd(14)]), 'base64');
  await browser.close();

  const hdr = Buffer.alloc(44);
  hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVEfmt ', 8);
  hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(SR, 24);
  hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
  const sfx = path.join(work, 'sfx.wav');
  fs.writeFileSync(sfx, Buffer.concat([hdr, pcm]));

  // Mix: SFX + music (on at the KLANG, off for the rain scene, back after the DING, ducked under voice) + 14 voice lines.
  const m1s = fwd(1.9), m1e = fwd(14), m2s = fwd(21.4);
  const args = ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(work, 'frames', 'f%04d.png'), '-i', sfx, '-i', here('music_beat.wav')];
  let fc = `[1:a]aformat=channel_layouts=stereo[s];`
    + `[2:a]atrim=0:${(m1e - m1s).toFixed(3)},asetpts=PTS-STARTPTS,afade=t=out:st=${(m1e - m1s - .2).toFixed(3)}:d=0.2,adelay=${Math.round(m1s * 1000)}:all=1[m1];`
    + `[2:a]atrim=${(m1e - m1s).toFixed(3)}:${(m1e - m1s + T - m2s).toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=${(T - m2s - .4).toFixed(3)}:d=0.4,adelay=${Math.round(m2s * 1000)}:all=1[m2];`
    + `[m1][m2]amix=inputs=2:normalize=0,volume=0.42[mus];`;
  LINES.forEach(([n, c], k) => { args.push('-i', here(`vo/line${n}.wav`)); fc += `[${k + 3}:a]adelay=${Math.round(fwd(c) * 1000)}:all=1,aformat=channel_layouts=stereo[v${k}];`; });
  fc += LINES.map((_, k) => `[v${k}]`).join('') + `amix=inputs=${LINES.length}:normalize=0,asplit=2[vox][key];`
    + `[mus][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[duck];`
    + `[s][duck][vox]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95[a]`;
  args.push('-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-vf', 'scale=1080:1920', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18',
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', here('kama_gcash_final.mp4'));
  execFileSync('ffmpeg', args);
  LINES.forEach(([n, c]) => console.log(`line ${n} at ${fwd(c).toFixed(2)}s`));
})();
