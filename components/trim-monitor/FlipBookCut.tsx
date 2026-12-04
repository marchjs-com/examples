import { TrimMonitor, type TrimMonitorSide } from "march/components/video/trim-monitor"

// FlipBookCut: trim a cut between two hand-drawn flip books, frame by frame.
// The outgoing book counts a ball falling, the incoming one shows it bouncing back; each "frame" is drawn by
// renderSide (a canvas per side) from the frame number. Pick the edge with [ (A), ] (B) or \ (both: roll), then the
// buttons or Ctrl / ⌘ + arrows move it one frame (Shift: five). Watch the ball: a good cut is where the motion flows.
// Use this pattern whenever the "frames" are yours to draw: TrimMonitor only reports the trims, you decide the pictures.
export function FlipBookCut() {
  const FPS = 12
  // The cut: the last frame of A and the first frame of B, in seconds of each book.
  let $a = 1
  let $b = 0.25
  let $side: TrimMonitorSide = "roll"
  // Each side draws its book's frame: a ball whose height follows the frame number.
  const draw = (side: "a" | "b", t: number, canvas: HTMLCanvasElement) => {
    const g = canvas.getContext?.("2d")
    if (!g) return
    const w = canvas.width || 320, h = canvas.height || 180, f = Math.round(t * FPS)
    g.fillStyle = side === "a" ? "#1e1b4b" : "#052e16"; g.fillRect(0, 0, w, h)
    const y = side === "a" ? Math.min(1, f / 12) : Math.max(0, 1 - f / 6)
    g.fillStyle = side === "a" ? "#fbbf24" : "#34d399"
    g.beginPath(); g.arc(w / 2, 20 + y * (h - 50), 16, 0, Math.PI * 2); g.fill()
    g.fillStyle = "#fff"; g.font = "600 14px system-ui"; g.fillText(`${side.toUpperCase()} · kare ${f}`, 10, 20)
  }
  // onTrim: + moves the edge later, − earlier; a roll moves both (the total length stays).
  const trim = ({ side, frames }: { side: TrimMonitorSide; frames: number }) => {
    const d = frames / FPS
    if (side !== "b") $a = Math.max(1 / FPS, $a + d)
    if (side !== "a") $b = Math.max(0, $b + d)
  }
  return <div sx={{ p: 3 }} style={{ maxWidth: "40rem" }}>
    <TrimMonitor renderSide={draw} aTime={$a} bTime={$b} fps={FPS} width={320} height={180} bind:side={$side} onTrim={trim}
      labels={{ a: "Düşüş", b: "Sekme" }} />
  </div>
}
