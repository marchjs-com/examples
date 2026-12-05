// DeliveryRoute: PathDraw in a real food-delivery app — the order card shows a little street map, and the courier's
// route draws itself from the restaurant to your door; when it is complete, the pin fills in and the ETA appears.
//
// What it shows:
// - `paths` is data: a list of strokes drawn in order. A stroke is a path string, or { d, stroke, width, fill } to give
//   that one stroke its own colour, width or fill (the pin: its fill fades in after the strokes are drawn).
// - `viewBox` is the drawing's coordinate box; `stroke` and `width` style the strokes that do not set their own.
//   Colours are theme tokens ("accent", "danger"), so dark mode just works.
// - onDone runs when the drawing is complete (under reduced motion too, at once), so the ETA never waits forever.
// - The street map is a separate, plain SVG behind the route: PathDraw draws every shape it holds, and the streets
//   should simply be there.
// When to use it: show a path that matters (a route, a progress line, a signature) with a little life.
import { PathDraw } from "march/animation"
import { Card, Badge, Button } from "march/ui"

// The route: out of the restaurant, along two streets, into your street. Rounded corners read as roads.
const ROUTE = "M24 118 L24 82 Q24 72 34 72 L110 72 Q120 72 120 62 L120 32 Q120 22 130 22 L210 22"
// The pin at your door: a teardrop, filled after the route has reached it.
const PIN = "M210 22 c-7 -8 -10 -12 -10 -16 a10 10 0 0 1 20 0 c0 4 -3 8 -10 16 Z"

export function DeliveryRoute() {
  let $arrived = false
  return <Card title="Siparişin yolda" subtitle="Lezzet Durağı · 2 ürün">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The map: streets underneath (static), the route on top (PathDraw). Both use the same 240 × 140 box. */}
      <div sx={{ radius: 3 }} style={{ position: "relative", overflow: "hidden", background: "var(--m-surface-2)" }}>
        <svg viewBox="0 0 240 140" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto" }}>
          <g style={{ stroke: "var(--m-border)", strokeWidth: "10", fill: "none" }}>
            <path d="M24 140 L24 0 M0 72 L240 72 M120 140 L120 0 M0 22 L240 22" />
          </g>
          <rect x="10" y="118" width="28" height="18" rx="3" style={{ fill: "var(--m-cat-1)" }} />
        </svg>
        <div style={{ position: "absolute", inset: "0" }}>
          <PathDraw viewBox="0 0 240 140" stroke="accent" width={4} label="Kuryenin rotası: restorandan kapına"
            paths={[ROUTE, { d: PIN, stroke: "danger", width: 2, fill: "danger" }]} duration={1600} stagger={0}
            onDone={() => { $arrived = true }} />
        </div>
      </div>
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center", justifyContent: "space-between" }}>
        {/* The ETA appears with onDone; aria-live reads it out when it does. */}
        <span aria-live="polite">{() => ($arrived ? "Tahmini varış: 12 dk" : "Rota hesaplanıyor…")}</span>
        {() => $arrived && <Badge color="success">Kurye yolda</Badge>}
      </div>
      <Button variant="ghost" icon="lucide:phone">Kuryeyi ara</Button>
    </div>
  </Card>
}
