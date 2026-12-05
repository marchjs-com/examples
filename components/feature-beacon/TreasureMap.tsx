// TreasureMap: the smallest fun FeatureBeacon — a map with pulsing dots on the places to explore. Press a dot to read
// its tip; once read, the dot goes away.
//
// What it shows:
// - FeatureBeacon wraps its child (here an emoji on the map) and puts a pulsing dot on one of its corners (`corner`).
// - Pressing the dot opens a tip (a Popover) with the title and the text; "Got it", Escape or a press outside close it.
// - `seen` / `onSeen` keep the seen state ours. Without them the beacon remembers it in localStorage (storage manager)
//   under its `id`, so a real "new feature" dot is shown only once per browser.
// - The pulse runs on the motion engine; with reduced motion the dot stays still.
// When to use it: point at a few things worth discovering without blocking the page with a tour.
import { FeatureBeacon } from "march/guide"
import { Button } from "march/ui"

const PLACES = [
  { id: "cave", emoji: "🕳️", title: "Gizli mağara", text: "İçeride eski bir sandık var." },
  { id: "palm", emoji: "🌴", title: "Yalnız palmiye", text: "Gölgesinde bir harita parçası saklı." },
  { id: "wreck", emoji: "⚓", title: "Batık gemi", text: "Pusulayı burada kaybettiler." },
]

export function TreasureMap() {
  // Which tips were read (ids). Our own state, so the dots come back with the button below.
  let $seen: string[] = []
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ p: 4, gap: 4, radius: 3 }} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", background: "var(--m-surface-2)" }}>
      {PLACES.map((p) => (
        <FeatureBeacon id={p.id} title={p.title} text={p.text} corner="top-end"
          seen={() => $seen.includes(p.id)} onSeen={(id: string) => { $seen = [...$seen, id] }}
          labels={{ badge: "Keşfet", gotIt: "Tamam" }}>
          <span role="img" aria-label={p.title} style={{ fontSize: "2.5rem", padding: "8px" }}>{p.emoji}</span>
        </FeatureBeacon>
      ))}
    </div>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <span sx={{ text: "sm", color: "muted" }}>{() => `${$seen.length} / ${PLACES.length} yer keşfedildi`}</span>
      <Button size="sm" variant="ghost" on:click={() => { $seen = [] }}>Haritayı sıfırla</Button>
    </div>
  </div>
}
