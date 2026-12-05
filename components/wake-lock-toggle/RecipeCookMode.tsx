// RecipeCookMode: a real recipe page with a "Cook mode" switch. With floury hands nobody wants to tap the phone every
// minute to wake it up: while the switch is on the screen stays on, and the steps get bigger.
//
// What it shows:
// - variant="switch" (the default): a labelled Toggle; labels.label is our own wording.
// - onChange(on): our page reacts too (bigger text in cook mode).
// - hint: our own line under the switch while it works ("what it does"); the component still replaces it with the
//   reason when the browser cannot keep the screen on or refuses (battery saver).
// - onError(error): the browser refused the lock; the switch turns itself back off and we may log it.
// - The browser drops the lock while the tab is hidden; the component asks again when the tab comes back.
// When to use it: recipes, workout plans, maps while walking, sheet music, presentations.
import { WakeLockToggle } from "march/device"
import { Card, Badge } from "march/ui"

const STEPS = [
  "Fırını 180 °C'ye ısıtın.",
  "Tereyağı ile şekeri köpük gibi olana dek çırpın.",
  "Yumurtaları tek tek ekleyip karıştırın.",
  "Unu, kabartma tozunu ve kakaoyu eleyerek katın.",
  "Kalıba döküp 35 dakika pişirin.",
]

export function RecipeCookMode() {
  let $cooking = false
  let $note = ""
  return <div style={{ maxWidth: "32rem" }}>
    <Card title="Islak kek">
      <div sx={{ flex: "col", gap: 3 }}>
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          <Badge>45 dk</Badge>
          <Badge tone="info">8 dilim</Badge>
          <Badge tone="success">Kolay</Badge>
        </div>
        {/* Cook mode: the switch keeps the screen on; onChange also enlarges the steps. */}
        <WakeLockToggle labels={{ label: "Pişirme modu (ekran açık kalsın)" }}
          hint="Açıkken telefonunuz kararmaz; un eliyle dokunmanıza gerek yok."
          onChange={(on: boolean) => { $cooking = on; $note = "" }}
          onError={() => { $note = "Ekranı açık tutamadık; telefonunuzun pil tasarrufu modunu kapatmayı deneyin." }} />
        {() => ($note ? <p sx={{ text: "sm", color: "warn" }} role="status">{$note}</p> : null)}
        {/* The steps: an ordered list; bigger text in cook mode so it reads from a step away. */}
        <ol sx={{ flex: "col", gap: 2 }} style={() => ({ fontSize: $cooking ? "1.25rem" : "1rem", paddingInlineStart: "1.5rem" })}>
          {STEPS.map((s) => <li>{s}</li>)}
        </ol>
      </div>
    </Card>
  </div>
}
