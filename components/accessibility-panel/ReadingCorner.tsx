import { AccessibilityPanel } from "march/app"
import { Card } from "march/ui"

// A reading corner: the creative, minimal use of AccessibilityPanel.
// The panel shows only the reading settings here (sections={["text", "reading"]}): text size, line height, letter
// spacing, the easy-to-read font, the reading ruler, the big pointer and highlighted links. Every change is applied to
// the whole page at once by March's accessibility manager and remembered on this device, so the poem beside it is a
// live preview. "Reset all" puts everything back.
//
// view="inline" draws the panel itself; the default is a button that opens it as a popover (view="drawer": a side
// sheet). Neither is modal: the page behind stays usable while the panel is open.

export function ReadingCorner() {
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }}>
    <AccessibilityPanel view="inline" sections={["text", "reading"]} hide={["preview"]} />
    <Card>
      <div sx={{ flex: "col", gap: 2 }}>
        <strong>Rüzgâr</strong>
        <p sx={{ m: 0 }}>Kordon'da akşam, deniz tuz kokar;<br />martılar yazar gökyüzüne adını.<br />Bir bisiklet geçer, zil sesi kalır<br />ve sen satır satır okursun ışığı.</p>
      </div>
    </Card>
  </div>
}
