// Constellation: the smallest fun PathDraw — the Big Dipper (Büyükayı) on a night sky; its lines draw themselves from
// star to star when it comes into view, and "Yeniden çiz" draws them again.
//
// What it shows:
// - PathDraw can take your own <svg> as its child: every line, polyline, polygon, circle, rect, ellipse and path in it
//   draws in, one after another (the strokes get a normalized length, so nothing is measured).
// - The default trigger is "visible": it draws once when it scrolls into view.
// - `play`: each time this value changes it draws again (here a counter the button raises).
// - `duration` (ms per stroke) and `stagger` (ms between strokes) set the pace.
// - Under reduced motion the drawing is shown complete at once.
// When to use it: a decorative flourish that tells a little story as it draws.
import { PathDraw } from "march/animation"
import { Button } from "march/ui"

// The seven stars of the Big Dipper, in the order the line visits them.
const STARS: [number, number][] = [[20, 40], [62, 30], [96, 42], [124, 64], [176, 58], [196, 96], [146, 104]]

export function Constellation() {
  let $round = 0
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "24rem" }}>
    {/* The night sky is the box's background; the drawing sits on it. Colours come through style objects, so theme
        variables work (they do not work in SVG presentation attributes). */}
    <div sx={{ p: 2, radius: 3 }} style={{ background: "#141a33" }}>
      <PathDraw play={$round} duration={500} stagger={80} label="Büyükayı takımyıldızı">
        <svg viewBox="0 0 220 130">
          {/* The connecting line: one polyline through the stars, closing the dipper's bowl at the end. */}
          <polyline points={[...STARS, STARS[3]!].map((p) => p.join(",")).join(" ")}
            style={{ fill: "none", stroke: "#cfd8ff", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }} />
          {/* The stars: filled circles with no stroke, so they shine from the start while the line finds them. */}
          {STARS.map(([x, y]) => <circle cx={x} cy={y} r={3.5} style={{ fill: "var(--m-brand-gold)" }} />)}
        </svg>
      </PathDraw>
    </div>
    <Button size="sm" variant="ghost" icon="lucide:sparkles" on:click={() => { $round = $round + 1 }}>Yeniden çiz</Button>
  </div>
}
