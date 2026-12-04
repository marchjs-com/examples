// testClip: the test material of the FlashReport examples (a helper, not an example).
// What it holds: a three-second clip drawn on a canvas that is never put on the screen (so nothing flashes at you while
// it is made). It is calm colours, with a deliberate flash in the middle second: black and white swapping six times
// per second, twice the limit of three flashes per second that the accessibility guideline WCAG 2.3.1 allows.
// What it exports: testFrames (the clip as a list of pictures, instantly), testClip (the same clip recorded as a video,
// which takes about three seconds) and calmCanvas (an endless gentle animation on a canvas, with no flashes).
// Use it as a recipe for making your own test clips; the three functions share one drawing function.
import { onFrame } from "march/motion"

// The size of the drawing in pixels. A small canvas keeps the analysis fast.
const W = 160, H = 90

// Draws the picture for time `t` (milliseconds) on the canvas. With `strobe` on, the second between 1 s and 2 s is a
// full-screen black or white, swapping 12 times a second (the floor of (k - 1) * 12 changes every 1/12 s, so each colour
// shows for a twelfth of a second: six black-white pairs per second). All other times (and always when `strobe`
// is off) it paints a slowly shifting two-colour gradient with a small circle moving across it.
function draw(g: CanvasRenderingContext2D, t: number, strobe: boolean): void {
  const k = t / 1000
  if (strobe && k >= 1 && k < 2) { g.fillStyle = Math.floor((k - 1) * 12) % 2 ? "#fff" : "#000"; g.fillRect(0, 0, W, H); return }
  const bg = g.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, `hsl(${200 + k * 30} 45% 40%)`); bg.addColorStop(1, `hsl(${260 + k * 30} 45% 30%)`)
  g.fillStyle = bg; g.fillRect(0, 0, W, H)
  g.fillStyle = "rgba(255,255,255,.6)"; g.beginPath(); g.arc(W / 2 + Math.cos(k * 2) * 40, H / 2, 10, 0, Math.PI * 2); g.fill()
}

/** The clip's frames (ImageData), without waiting for a recording: 30 fps, 3 seconds. */
export function testFrames(strobe = true): ImageData[] {
  const c = document.createElement("canvas")
  c.width = W; c.height = H
  // willReadFrequently: the canvas is read back on every frame, so ask the browser to keep it in memory (faster reads).
  const g = c.getContext("2d", { willReadFrequently: true })!
  // 90 frames = 3 seconds at 30 fps; frame i is drawn for time i / 30 seconds, then copied out with getImageData.
  return Array.from({ length: 90 }, (_, i) => { draw(g, (i * 1000) / 30, strobe); return g.getImageData(0, 0, W, H) })
}

/** The same clip as a video (recorded from the canvas, takes about 3 seconds); null when the browser cannot record. */
export async function testClip(strobe = true): Promise<Blob | null> {
  // Pick the first video type the browser's recorder supports; with none, there is nothing to record with.
  const MR = globalThis.MediaRecorder
  const type = MR && ["video/webm;codecs=vp8", "video/webm", "video/mp4"].find((m) => MR.isTypeSupported(m))
  if (!MR || !type) return null
  const c = document.createElement("canvas")
  c.width = W; c.height = H
  const g = c.getContext("2d")!
  // captureStream(30): turns the canvas into a live video stream at 30 frames per second; the recorder collects it in
  // chunks (every 500 ms, see start below) and the pieces are joined into one Blob at the end.
  const stream = c.captureStream(30)
  const r = new MR(stream, { mimeType: type }), parts: Blob[] = []
  r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data) }
  // `done` resolves when the recorder has really stopped and delivered its last chunk.
  const done = new Promise<void>((res) => { r.onstop = () => res() })
  draw(g, 0, strobe)
  r.start(500)
  const start = performance.now()
  // Draw the animation on the motion engine's frame clock until 3 seconds have passed. `essential: true` keeps the clock
  // running even when the user prefers reduced motion (this is data, not decoration). `off()` stops the clock.
  await new Promise<void>((res) => {
    const off = onFrame(() => { const t = performance.now() - start; draw(g, t, strobe); if (t >= 3000) { off(); res() } }, { essential: true })
  })
  r.stop()
  await done
  stream.getTracks().forEach((tr) => tr.stop())
  return new Blob(parts, { type: type.split(";")[0] })
}

/** A calm canvas animation that runs on and on (for the live-meter example); call the returned function to stop it. */
export function calmCanvas(): { canvas: HTMLCanvasElement; stop: () => void } {
  const c = document.createElement("canvas")
  c.width = W; c.height = H
  const g = c.getContext("2d")!
  const start = performance.now()
  // The frame clock calls `draw` every frame with strobe off; onFrame returns its own stop function.
  const stop = onFrame(() => draw(g, performance.now() - start, false))
  return { canvas: c, stop }
}
