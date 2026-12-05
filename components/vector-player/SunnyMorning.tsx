// SunnyMorning: the smallest fun VectorPlayer — a little morning scene written as plain data: the sun rises and its
// rays turn, a bird flaps across the sky, "Günaydın!" fades in, then everything sets and it starts again.
//
// What it shows:
// - A march.vector/v1 document is a plain object (VectorDoc): a box (width, height), a duration in ms, and layers.
//   Nothing to download: no third-party file format, no runtime; a designer, a script or an AI can write it.
// - Each layer's `keys` animate it: y (moves), rotate (degrees), opacity, draw (how much of the stroke is drawn, 0–1)
//   and d (one path morphing into another: the bird's wings). A key is [time, value, easing to the next key].
// - Colours are theme tokens ("brand-gold", "cat-3", "text"), so the scene follows the theme and dark mode.
// - `loop: true` in the document plays it again and again; `label` names the drawing for screen readers.
// - It plays only while on screen; under reduced motion it shows its poster frame (the first frame for a loop) and
//   waits for someone to press play, so `controls` gives that press.
// When to use it: a lively illustration for a welcome screen, an empty state or an onboarding step.
import { VectorPlayer, type VectorDoc, type VectorKey } from "march/animation"

// The bird's two poses; the player morphs between them (same commands, so the points pair up one to one).
const WINGS_UP = "M0 40 Q10 28 20 40 Q30 28 40 40"
const WINGS_DOWN = "M0 40 Q10 48 20 40 Q30 48 40 40"
// A flap every 250 ms for the whole 4 s loop, written by code instead of by hand: the document is just data.
const flaps: VectorKey<string>[] = Array.from({ length: 17 }, (_, i): VectorKey<string> => [i * 250, i % 2 ? WINGS_DOWN : WINGS_UP, "in-out"])
// The sun and its rays rise together, stay up, then set: one track shared by two layers.
const rise: VectorKey[] = [[0, 70, "out"], [1400, 0], [3500, 0, "in"], [4000, 70]]

const MORNING: VectorDoc = {
  format: "march.vector/v1", width: 240, height: 160, duration: 4000, loop: true, background: "surface-2",
  layers: [
    // The rays: a group of short lines turning slowly around the sun's centre (origin).
    { shape: "group", origin: [120, 80], keys: { y: rise, rotate: [[0, 0], [4000, 90, "linear"]] }, children: [
      { shape: "line", x1: 120, y1: 38, x2: 120, y2: 50, stroke: "brand-gold", strokeWidth: 4 },
      { shape: "line", x1: 120, y1: 110, x2: 120, y2: 122, stroke: "brand-gold", strokeWidth: 4 },
      { shape: "line", x1: 78, y1: 80, x2: 90, y2: 80, stroke: "brand-gold", strokeWidth: 4 },
      { shape: "line", x1: 150, y1: 80, x2: 162, y2: 80, stroke: "brand-gold", strokeWidth: 4 },
    ] },
    { shape: "circle", cx: 120, cy: 80, r: 22, fill: "brand-gold", keys: { y: rise } },
    // The hills cover the sun while it is low; their outline draws itself in the first second.
    { shape: "path", d: "M0 120 Q60 90 120 118 T240 112 L240 160 L0 160 Z", fill: "cat-3" },
    { shape: "path", d: "M0 120 Q60 90 120 118 T240 112", fill: "none", stroke: "text", strokeWidth: 2, keys: { draw: [[0, 0], [1000, 1, "out"]] } },
    // The bird: its wings morph (d), and it crosses the sky (x).
    { shape: "path", d: WINGS_UP, fill: "none", stroke: "text", strokeWidth: 3, keys: { d: flaps, x: [[0, -40, "linear"], [4000, 250]] } },
    { shape: "text", x: 120, y: 22, text: "Günaydın!", size: 18, fill: "text", keys: { opacity: [[1000, 0], [1600, 1], [3400, 1], [4000, 0]] } },
  ],
}

export function SunnyMorning() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "22rem" }}>
    {/* controls adds play / pause, a scrub bar and the time; drag the bar to walk through the morning by hand. */}
    <VectorPlayer src={MORNING} label="Güneş doğuyor, bir kuş uçuyor" controls />
  </div>
}
