// NewsReaderHeader: a real news reader's top bar with the page's light / dark switch as a small icon button, and the
// same choice again as a switch in the reading settings. Both change the page's theme for real (and the choice is
// remembered for the next visit), the new look growing as a circle out of the control that was pressed.
//
// What it shows:
// - Without value / onChange, ThemeSwitch drives the page's theme (theme.set, remembered); both switches stay in sync
//   because they read the same page theme.
// - variant="icon": an IconButton whose sun's rays draw away while a shadow slides over it into a crescent. Its name
//   says what it does ("Koyu temaya geç" / "Açık temaya geç") and aria-pressed says the state.
// - variant="switch" (default) with shape="sweep": the new look sweeps across instead of the circle.
// - duration: the wave's length in ms.
// When to use it: the one place in an app's header (icon) and the appearance settings (switch).
import { ThemeSwitch } from "march/animation"
import { Card, Badge, Button } from "march/ui"

const STORIES = [
  { tag: "Bilim", title: "Ay'da su buzu haritası çıkarıldı", time: "08:40" },
  { tag: "Spor", title: "Genç voleybolcular finalde", time: "09:15" },
  { tag: "Kültür", title: "Kapadokya'da açık hava film festivali", time: "10:02" },
]

export function NewsReaderHeader() {
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ p: 3, gap: 2, radius: 3 }} style={{ display: "flex", alignItems: "center", border: "1px solid var(--m-border)", background: "var(--m-surface)" }}>
      <span style={{ fontWeight: 700, fontSize: "1.2rem" }}>Sabah Bülteni</span>
      <span style={{ flex: 1 }} />
      <Button size="sm" variant="ghost" icon="lucide:search">Ara</Button>
      {/* The page's theme, as an icon in the header (the circle grows from it). */}
      <ThemeSwitch variant="icon" />
    </div>
    {STORIES.map((s) => <Card>
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <Badge tone="info">{s.tag}</Badge>
        <span sx={{ text: "sm", color: "muted" }}>{s.time}</span>
      </div>
      <p style={{ fontWeight: 600, marginTop: "0.4rem" }}>{s.title}</p>
    </Card>)}
    <Card title="Okuma ayarları">
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        {/* The same page theme as a switch; its own texts and a slower sweep. */}
        <ThemeSwitch shape="sweep" duration={900} labels={{ label: "Gece okuma modu" }} />
        <span>Gece okuma modu</span>
      </div>
    </Card>
  </div>
}
