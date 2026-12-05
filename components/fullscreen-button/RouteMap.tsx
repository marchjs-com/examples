// RouteMap: a real travel-app screen — a day's walking route on a drawn map, with a "full screen" button on the map
// card and another one in the app bar for the whole page.
//
// What it shows:
// - target as a CSS selector ("#route-map"): the button finds the map by its id, even though the map is drawn after
//   the button would look (it looks again once the page is drawn).
// - No target: the whole page goes full screen (the app-bar button).
// - unsupported="hide": the app-bar button simply disappears where full screen is not available, because the page
//   works fine without it; the map's button keeps the default "disable", so people learn why it does nothing.
// - onChange(full): react to entering or leaving full screen; here a hint about Escape appears while the map is big.
// - icon / exitIcon: our own icons (any icon string such as "lucide:expand").
// Accessibility: each button is named for what it does now and has aria-pressed while its target is full screen;
// Escape always leaves full screen (the browser's rule).
import { FullscreenButton } from "march/device"
import { Badge, Card } from "march/ui"

// The day's stops; the map below is drawn from these points.
const STOPS = [
  { name: "Galata Kulesi", x: 40, y: 120 },
  { name: "Karaköy", x: 110, y: 150 },
  { name: "Eminönü", x: 180, y: 110 },
  { name: "Sultanahmet", x: 260, y: 70 },
]

export function RouteMap() {
  // true while the map is full screen (set by onChange).
  let $big = false
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The app bar: a whole-page button that hides itself where it cannot work. */}
    <div sx={{ flex: "row", gap: 2, p: 2, radius: 2 }} style={{ alignItems: "center", justifyContent: "space-between", background: "var(--m-surface-2)" }}>
      <strong>Gezi planım · 2. gün</strong>
      <FullscreenButton unsupported="hide" labels={{ enter: "Uygulamayı tam ekran aç", exit: "Tam ekrandan çık" }} />
    </div>
    <Card title="Yürüyüş rotası" subtitle="4 durak · 6,2 km">
      {/* The map: id="route-map" is the button's target. In full screen it fills the screen and the SVG scales. */}
      <div id="route-map" sx={{ radius: 2 }} style={{ position: "relative", background: "#e8f1e4", overflow: "hidden" }}>
        <svg viewBox="0 0 300 200" role="img" aria-label={`Rota: ${STOPS.map((s) => s.name).join(", ")}`}
          style={{ display: "block", width: "100%", height: "100%", minHeight: "12rem" }}>
          <path d="M0 175 C80 160 160 190 300 140 V200 H0z" fill="#b9d8f0" />
          <polyline points={STOPS.map((s) => `${s.x},${s.y}`).join(" ")} fill="none" stroke="#e4572e" stroke-width="4"
            stroke-dasharray="8 6" stroke-linecap="round" />
          {STOPS.map((s, i) => <g>
            <circle cx={s.x} cy={s.y} r="9" fill="#fff" stroke="#e4572e" stroke-width="3" />
            <text x={s.x} y={s.y + 4} text-anchor="middle" font-size="10" font-weight="700" fill="#e4572e">{i + 1}</text>
            <text x={s.x} y={s.y - 14} text-anchor="middle" font-size="10" fill="#234">{s.name}</text>
          </g>)}
        </svg>
        <div style={{ position: "absolute", insetBlockStart: "8px", insetInlineEnd: "8px" }}>
          <FullscreenButton target="#route-map" variant="secondary" icon="lucide:expand" exitIcon="lucide:shrink"
            labels={{ enter: "Haritayı tam ekran aç", exit: "Haritayı küçült", unsupported: "Tam ekran bu sayfada kapalı" }}
            onChange={(full: boolean) => { $big = full }} />
        </div>
        {/* Shown only while the map is full screen: a quiet reminder of the way out. */}
        {() => ($big ? <div style={{ position: "absolute", insetBlockEnd: "8px", insetInlineStart: "8px" }}><Badge>Çıkmak için Esc</Badge></div> : null)}
      </div>
    </Card>
  </div>
}
