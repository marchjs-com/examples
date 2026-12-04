// GhostCursors: the creative-but-minimal LiveCursors example.
//
// What it shows: three friendly "ghost" cursors drift around a card on their own paths. Positions arrive only five
// times a second (like a real network), yet the cursors glide smoothly: LiveCursors moves each one on a spring.
// When to use this pattern: you have positions from somewhere (a channel, a recording, a demo) and want them drawn
// over an area. Give `cursors` an array of { id, name, x, y }; x and y are 0–1 fractions of the area by default.
//
// Animation: the glide is one spring per frame on the shared motion clock, writing only `transform`; cursors pop in
// and fade when idle. With "Stop all" or reduced motion they jump instead of gliding.
// Accessibility: the layer is decorative (aria-hidden) and never takes clicks from the content under it.
import { LiveCursors } from "march/ui"
import { onCleanup } from "march"

const friends = [{ id: "g1", name: "Ayşe", speed: 0.7 }, { id: "g2", name: "Mert", speed: 1.1 }, { id: "g3", name: "Ece", speed: 0.5 }]

export function GhostCursors() {
  let $cursors = friends.map((f) => ({ id: f.id, name: f.name, x: 0.5, y: 0.5 }))
  let t = 0
  // Five updates a second: each friend moves along its own Lissajous curve (a simple, pretty path).
  const timer = setInterval(() => {
    t += 0.2
    $cursors = friends.map((f, i) => ({ id: f.id, name: f.name, x: 0.5 + 0.38 * Math.sin(t * f.speed + i * 2), y: 0.5 + 0.34 * Math.sin(t * f.speed * 1.6 + i) }))
  }, 200)
  onCleanup(() => clearInterval(timer))
  // The area must be positioned (relative) so the layer covers it; the card's text stays clickable under the cursors.
  return <div sx={{ p: 5, radius: 3, shadow: 1 }} style={{ position: "relative", minHeight: "220px" }}>
    <strong>Ortak tahta</strong>
    <p sx={{ color: "muted" }}>Üç arkadaş burada geziniyor.</p>
    <LiveCursors cursors={$cursors} />
  </div>
}
