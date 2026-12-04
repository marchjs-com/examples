import { AccessibilityPanel } from "march/app"
import { a11y, type A11yPrefs } from "march/managers/accessibility"
import { Badge } from "march/ui"

// The accessibility button of an app's top bar: the real-life use of AccessibilityPanel.
// One icon button in the bar opens every setting a person may need: text, colour (more contrast and colour-vision
// filters for protanopia, deuteranopia and tritanopia), reading aids, motion and reading aloud. view="drawer" opens it
// as a side sheet from the end edge, so the whole page stays visible while the person tries things.
//
// The settings live in the accessibility manager (march/managers/accessibility): `a11y.prefs()` reads them (it is
// reactive), `a11y.set({...})` changes them from code. onChange gets every preference after each change; here it
// shows how many are not the default, a hint you could put on the button.
//
// font: the easy-to-read font is a CSS stack (nothing is downloaded); give your own `{ family, url }` to host one.
// speak: by default the browser's own voice reads the page; give your own `(text) => …` to use your app's voice.

export function AppTopBar() {
  const changed = (p: A11yPrefs) => Object.entries(p).filter(([k, v]) => v !== ({ motion: "system", fontScale: 1, colorFilter: "none", lineHeight: 0, letterSpacing: 0 } as Record<string, unknown>)[k] && v !== false).length
  let $changed = changed(a11y.prefs())
  return <div sx={{ flex: ["row", "between"], gap: 2, p: 2 }}>
    <strong>HADİ Etkinlik</strong>
    <div sx={{ flex: "row", gap: 2 }}>
      <Badge>{() => ($changed ? `${$changed} ayar açık` : "Varsayılan")}</Badge>
      <AccessibilityPanel view="drawer" side="end" font={{ family: "\"Atkinson Hyperlegible\", Verdana, sans-serif" }}
        onChange={(p: A11yPrefs) => { $changed = changed(p) }} />
    </div>
  </div>
}
