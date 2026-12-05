// TransitApp: a real city-transit screen — the next departures from your stop, an "Install" button in the app bar and
// an install band above the list.
//
// What it shows:
// - installPrompt(): call it early (in a real app: in main.tsx at start-up) so the browser's beforeinstallprompt event
//   is caught; state() says where installing stands here ("unavailable", "available", "ios", "installed") and
//   prompt() opens the browser's dialog from your own UI. The app bar prints the real state.
// - variant="button": one Install button that stays, showing "Installed" afterwards; it draws nothing where the page
//   cannot be installed. Here it follows the real browser (no demo).
// - variant="band": a strip above the content instead of a floating card.
// - demo: the band follows the Segmented choice: "Bu tarayıcı" is the honest one (nothing shows unless this page is
//   really installable), the two previews show the Android/desktop offer and the iPhone/iPad steps (Safari there has
//   no install event, so the steps Share → Add to Home Screen are shown instead).
// - snooze: a real app leaves the default (14 days). It is 0 here so the preview comes back on your next visit.
// Accessibility: the band is a region named "Install …"; the result is a polite status; it never blocks the page.
import { InstallPrompt, installPrompt } from "march/device"
import { Badge, Card, Segmented } from "march/ui"

// Caught from the first call on; calling it again returns the same object.
const install = installPrompt()

const DEPARTURES = [
  { line: "34", to: "Zincirlikuyu", min: 2 },
  { line: "M2", to: "Hacıosman", min: 5 },
  { line: "25E", to: "Sarıyer", min: 11 },
  { line: "T1", to: "Kabataş", min: 14 },
]

export function TransitApp() {
  let $mode = "real"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The app bar: the real install state and the button variant (hidden while the page cannot be installed). */}
    <div sx={{ flex: "row", gap: 2, p: 2, radius: 2 }} style={{ alignItems: "center", justifyContent: "space-between", background: "var(--m-surface-2)" }}>
      <strong>🚌 Durakta</strong>
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <Badge>{() => `Yükleme: ${install.state()}`}</Badge>
        <InstallPrompt variant="button" appName="Durakta" />
      </div>
    </div>
    <Segmented size="sm" aria-label="Yükleme önerisi" bind:value={$mode}
      options={[{ value: "real", label: "Bu tarayıcı" }, { value: "android", label: "Önizleme: Android" }, { value: "ios", label: "Önizleme: iPhone" }]} />
    {/* The band: demo is a function, so it follows the Segmented choice live. */}
    <InstallPrompt variant="band" appName="Durakta" description="Durağına yaklaşan otobüsü tek dokunuşla gör" snooze={0}
      demo={() => ($mode === "android" ? "available" : $mode === "ios" ? "ios" : false)} />
    <Card title="Levent Metro durağı" subtitle="Yaklaşan seferler">
      <div sx={{ flex: "col", gap: 2 }}>
        {DEPARTURES.map((d) => <div sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center" }}>
          <Badge>{d.line}</Badge>
          <span style={{ flex: 1 }}>{d.to}</span>
          <strong>{d.min} dk</strong>
        </div>)}
      </div>
    </Card>
  </div>
}
