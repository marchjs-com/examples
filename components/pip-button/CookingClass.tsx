// CookingClass: a real recipe page — the cooking video sits at the top, the steps below. Float the video and it keeps
// playing in a corner while you scroll down to the ingredients or switch to your shopping list.
//
// What it shows:
// - The "class video" is drawn on a canvas (a pot with rising steam and the step's timer) and played through
//   captureStream(), so the example needs no video file; with a real file give the <video> a src instead.
// - onChange(inside): runs when the video enters (true) or leaves (false) picture in picture, however that happened
//   (this button or the floating window's own close). Here it shows a short note above the steps.
// - variant="secondary" and icon: our own look for the button that sits on the player bar.
// Accessibility: the button is named for what it does now and has aria-pressed while the video floats; where picture
// in picture is not available its name says so and it is disabled.
import { onCleanup } from "march"
import { PipButton } from "march/device"
import { Badge, Card } from "march/ui"

const STEPS = ["Soğanı zeytinyağında 5 dakika kavurun.", "Mercimeği ve suyu ekleyip kaynatın.", "Kısık ateşte 25 dakika pişirin.", "Blenderdan geçirip limonla servis edin."]

export function CookingClass() {
  let $video: HTMLVideoElement | null = null
  let $floating = false
  // The class video: a pot, steam that rises and a counting timer, drawn 30 times a second.
  const canvas = document.createElement("canvas")
  canvas.width = 320
  canvas.height = 180
  const ctx = canvas.getContext("2d")
  const start = Date.now()
  const draw = () => {
    const sec = Math.floor((Date.now() - start) / 1000)
    if (ctx) {
      ctx.fillStyle = "#f4e3c3"; ctx.fillRect(0, 0, 320, 180)
      ctx.fillStyle = "#3d405b"; ctx.fillRect(110, 95, 100, 60); ctx.fillRect(100, 88, 120, 10)
      ctx.strokeStyle = "rgba(120,120,120,.5)"; ctx.lineWidth = 4
      for (let i = 0; i < 3; i++) {
        const t = (Date.now() / 600 + i) % 3
        ctx.beginPath(); ctx.moveTo(135 + i * 25, 80 - t * 15); ctx.quadraticCurveTo(145 + i * 25, 70 - t * 15, 135 + i * 25, 60 - t * 15); ctx.stroke()
      }
      ctx.fillStyle = "#222"; ctx.font = "bold 18px sans-serif"
      ctx.fillText(`Adım 3 · ${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`, 12, 26)
    }
    raf = requestAnimationFrame(draw)
  }
  let raf = requestAnimationFrame(draw)
  onCleanup(() => cancelAnimationFrame(raf))
  const attach = (el: HTMLVideoElement) => {
    el.srcObject = canvas.captureStream?.(30) ?? null
    el.muted = true
    void el.play().catch(() => {})
    $video = el
  }
  return <Card title="Süzme mercimek çorbası" subtitle="4 kişilik · 40 dk">
    <div sx={{ flex: "col", gap: 3 }}>
      <div style={{ position: "relative" }}>
        <video ref={attach} muted playsinline aria-label="Tarif videosu" style={{ width: "100%", borderRadius: "0.75rem", display: "block" }} />
        {/* The player bar: the PiP button on the video's corner. */}
        <div style={{ position: "absolute", insetBlockEnd: "8px", insetInlineEnd: "8px" }}>
          <PipButton video={() => $video} variant="secondary" icon="lucide:picture-in-picture-2"
            labels={{ enter: "Videoyu köşeye al", exit: "Videoyu sayfaya geri al", unsupported: "Bu tarayıcıda video köşeye alınamıyor" }}
            onChange={(inside: boolean) => { $floating = inside }} />
        </div>
      </div>
      {() => ($floating ? <Badge>Video köşede oynuyor: tarife rahatça göz atın</Badge> : null)}
      <ol sx={{ flex: "col", gap: 2 }} style={{ margin: 0, paddingInlineStart: "1.25rem" }}>
        {STEPS.map((step) => <li>{step}</li>)}
      </ol>
    </div>
  </Card>
}
