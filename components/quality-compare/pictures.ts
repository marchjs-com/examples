// pictures: the test material of the QualityCompare examples (a helper, not an example).
// What it holds: everything the examples need, made in the page with no outside file: a scene painted on a canvas, a
// short canvas animation recorded at two bitrates at the same time, and a synthesised tune (WAV) with a rougher copy.
// What it exports: paintScene (the picture), toBlob (canvas to Blob), clipPair (a high and a low bitrate video of the same
// animation) and tunePair (a CD-quality tune and a small low-quality copy of it).
// Use it as a recipe: QualityCompare needs an original and a copy, and this is a quick way to get both.
import { onFrame } from "march/motion"

/** A sunset, stars and a thin caption; `moved`: one star is in another place, `tint`: the sky colour is shifted a little. */
export function paintScene(o: { moved?: boolean; tint?: number } = {}): HTMLCanvasElement {
  const c = document.createElement("canvas")
  c.width = 640; c.height = 400
  const g = c.getContext("2d")!
  // The sky: a vertical gradient from deep blue (its hue moves with `tint`) through rose to orange.
  const sky = g.createLinearGradient(0, 0, 0, 400)
  sky.addColorStop(0, `hsl(${225 + (o.tint ?? 0)} 60% 22%)`); sky.addColorStop(0.6, "#c2577a"); sky.addColorStop(1, "#ffb766")
  g.fillStyle = sky; g.fillRect(0, 0, 640, 400)
  // Sixty stars at fixed positions (a repeatable pattern, no randomness, so two paintings are identical). With `moved`,
  // star number 17 is drawn 40 pixels to the right: the one difference the "spot the difference" example hides.
  for (let i = 0; i < 60; i++) {
    const x = (i * 97) % 640, y = (i * 53) % 220
    g.fillStyle = "rgba(255,255,255,.9)"
    g.beginPath(); g.arc(o.moved && i === 17 ? x + 40 : x, y, 1 + (i % 3), 0, Math.PI * 2); g.fill()
  }
  // The dark hills along the bottom: a sine wave closed at the corners.
  g.fillStyle = "#2a1838"; g.beginPath(); g.moveTo(0, 400)
  for (let x = 0; x <= 640; x += 20) g.lineTo(x, 300 + Math.sin(x / 70) * 30)
  g.lineTo(640, 400); g.fill()
  // The thin caption: fine text is where lossy compression shows its damage first.
  g.fillStyle = "#fff"; g.font = "600 28px system-ui, sans-serif"; g.fillText("March · akşam", 24, 370)
  return c
}

// Turns a canvas into a Blob in a given format (PNG by default); `quality` (0 to 1) applies to lossy formats such as JPEG
// and WebP and is how the examples make a smaller, worse copy.
export const toBlob = (c: HTMLCanvasElement, type = "image/png", quality?: number): Promise<Blob> =>
  new Promise((res) => c.toBlob((b) => res(b!), type, quality))

/** A 2-second canvas animation recorded twice at the same time, at a high and a low bitrate (null where recording is impossible). */
export async function clipPair(lowBits = 200_000): Promise<{ a: Blob; b: Blob } | null> {
  // Pick the first video type the browser's recorder supports; with none, there is nothing to record with.
  const MR = globalThis.MediaRecorder
  const type = MR && ["video/webm;codecs=vp8", "video/webm", "video/mp4"].find((m) => MR.isTypeSupported(m))
  if (!MR || !type) return null
  const c = paintScene(), g = c.getContext("2d")!
  // One stream from the canvas (30 frames per second) feeds two recorders, so both see exactly the same frames.
  const stream = c.captureStream(30)
  // Starts a recorder with the given bitrate and returns a function that stops it and resolves with the finished Blob.
  const rec = (bits: number) => {
    const r = new MR(stream, { mimeType: type, videoBitsPerSecond: bits }), parts: Blob[] = []
    r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data) }
    const done = new Promise<Blob>((res) => { r.onstop = () => res(new Blob(parts, { type: type.split(";")[0] })) })
    r.start(500)
    return () => { r.stop(); return done }
  }
  // `hi`: 6 Mbit/s (the original). `lo`: the low bitrate (the copy). Both start together.
  const hi = rec(6_000_000), lo = rec(lowBits), start = performance.now()
  // Animate for two seconds on the motion engine's frame clock (`essential`: it keeps running with reduced motion): the
  // scene's sky tint drifts and a yellow disc travels across. `off()` stops the clock.
  await new Promise<void>((res) => {
    const off = onFrame(() => {
      const t = performance.now() - start
      g.drawImage(paintScene({ tint: t / 40 }), 0, 0)
      g.fillStyle = "#ffd36b"; g.beginPath(); g.arc(80 + t / 4, 120, 26, 0, Math.PI * 2); g.fill()
      if (t >= 2000) { off(); res() }
    }, { essential: true })
  })
  const [a, b] = await Promise.all([hi(), lo()])
  stream.getTracks().forEach((tr) => tr.stop())
  return { a, b }
}

// Writes mono samples (-1 to 1) as a WAV file at the given sample rate and bit depth (8 or 16): the 44-byte header, then
// the samples. 16-bit samples are signed whole numbers; 8-bit ones are unsigned, centred on 128.
function wav(s: Float32Array, rate: number, bits: 8 | 16): Blob {
  const n = bits / 8, buf = new ArrayBuffer(44 + s.length * n), v = new DataView(buf)
  const w = (o: number, t: string) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)) }
  w(0, "RIFF"); v.setUint32(4, 36 + s.length * n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true)
  v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * n, true); v.setUint16(32, n, true); v.setUint16(34, bits, true)
  w(36, "data"); v.setUint32(40, s.length * n, true)
  for (let i = 0; i < s.length; i++) { const x = Math.max(-1, Math.min(1, s[i]!)); if (bits === 16) v.setInt16(44 + i * 2, x * 32767, true); else v.setUint8(44 + i, Math.round((x + 1) * 127.5)) }
  return new Blob([buf], { type: "audio/wav" })
}
// Renders a three-second tune offline (no sound is played): six triangle-wave notes, each with a quick fade-in and a
// longer fade-out, at the given sample rate. Returns the samples.
async function tune(rate: number): Promise<Float32Array> {
  const ctx = new OfflineAudioContext(1, rate * 3, rate)
  ;[392, 494, 587, 784, 587, 494].forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t0 = i * 0.4
    o.type = "triangle"; o.frequency.value = f
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.4, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.8)
    o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + 0.9)
  })
  return (await ctx.startRendering()).getChannelData(0)
}
/** A tune: a 44.1 kHz 16-bit WAV and its 11 kHz 8-bit copy (a quarter of the sample rate, half of the bit depth). */
export async function tunePair(): Promise<{ a: Blob; b: Blob }> {
  const [hi, lo] = await Promise.all([tune(44100), tune(11025)])
  return { a: wav(hi, 44100, 16), b: wav(lo, 11025, 8) }
}
