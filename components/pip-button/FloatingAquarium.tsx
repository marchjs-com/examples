// FloatingAquarium: the smallest fun PipButton — a little aquarium drawn in code plays as a video; one press and it
// floats in its own small window, so the fish keep swimming while you read another tab.
//
// What it shows:
// - PipButton needs a <video>. There is no video file here: the fish are drawn on a canvas, and the canvas's
//   captureStream() feeds the <video> (srcObject), so picture in picture has something real to show.
// - video={() => $video}: the element, as a function of a signal filled by `ref`, so the button follows it once drawn.
// - The button follows the real state: the floating window's own close button brings its icon and name back.
// - Where the browser has no picture in picture (Firefox, for example) the button is disabled and named so.
// When to use it: any video people may want to keep an eye on while doing something else.
import { onCleanup } from "march"
import { PipButton } from "march/device"

export function FloatingAquarium() {
  let $video: HTMLVideoElement | null = null
  // The canvas lives only in code; nobody sees it directly, the video shows its stream.
  const canvas = document.createElement("canvas")
  canvas.width = 320
  canvas.height = 180
  const ctx = canvas.getContext("2d")
  const fish = [{ y: 60, speed: 1.2, color: "#ff8c42" }, { y: 110, speed: 0.8, color: "#ffd166" }, { y: 140, speed: 1.6, color: "#ef476f" }]
  let frame = 0
  // One frame of the aquarium: water, bubbles, and fish that swim across and wrap around.
  const draw = () => {
    frame++
    if (ctx) {
      ctx.fillStyle = "#0b4f6c"
      ctx.fillRect(0, 0, 320, 180)
      ctx.fillStyle = "rgba(255,255,255,.35)"
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(40 + i * 50, 180 - ((frame * (1 + i % 3)) % 180), 3, 0, Math.PI * 2); ctx.fill() }
      for (const f of fish) {
        const x = (frame * f.speed) % 360 - 20
        const y = f.y + Math.sin(frame / 20 + f.y) * 6
        ctx.fillStyle = f.color
        ctx.beginPath(); ctx.ellipse(x, y, 16, 9, 0, 0, Math.PI * 2); ctx.fill()
        ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x - 26, y - 8); ctx.lineTo(x - 26, y + 8); ctx.fill()
      }
    }
    raf = requestAnimationFrame(draw)
  }
  let raf = requestAnimationFrame(draw)
  // The drawing loop stops when the example goes away (the owner runs onCleanup).
  onCleanup(() => cancelAnimationFrame(raf))
  // The video plays the canvas: muted, so the browser lets it start by itself.
  const attach = (el: HTMLVideoElement) => {
    el.srcObject = canvas.captureStream?.(30) ?? null
    el.muted = true
    void el.play().catch(() => {})
    $video = el
  }
  return <div sx={{ flex: "col", gap: 2 }}>
    <video ref={attach} muted playsinline aria-label="Akvaryum" style={{ width: "100%", borderRadius: "1rem", background: "#0b4f6c" }} />
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <PipButton video={() => $video} labels={{ enter: "Akvaryumu yüzdür", exit: "Akvaryumu geri getir" }} />
      <span sx={{ text: "sm", color: "muted" }}>Balıklar başka sekmede de yüzsün</span>
    </div>
  </div>
}
