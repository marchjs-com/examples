import { AccessibilityPanel } from "march/app"
import { a11y, type A11yPrefs } from "march/managers/accessibility"
import { Button, Badge } from "march/ui"

// AccessibilityPanelLab: every AccessibilityPanel prop in one place, the full-featured reference example.
// Props used: view (inline, popover, drawer), sections, hide, font, speak, stopSpeaking, readTarget, onChange, motion
// (true, "fade", false), trigger (our own button), open, onOpenChange, placement, side, labels, children, class.
// Use it to look up a prop and as the fixture AccessibilityPanelLab.test.tsx checks (the lab-… classes are its hooks).
// The settings are the page's real ones (the accessibility manager): "Reset" in the Lab puts them back.

export function AccessibilityPanelLab() {
  let $said: string[] = []
  let $changes = 0
  let $open = false
  let target: HTMLElement | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-said">{() => `said: ${$said.join(" | ") || "—"}`}</Badge>
      <Badge class="lab-changes">{() => `changes: ${$changes}`}</Badge>
      <Button class="lab-reset" size="sm" variant="ghost" on:click={() => a11y.reset()}>Reset (a11y.reset)</Button>
    </div>
    <p class="lab-read" ref={(el: HTMLElement) => { target = el }}>Read this sentence.</p>

    {/* .lab-inline: the panel itself. sections: our order (reading first); hide: no preview card, no big pointer;
        speak: our own voice (it just records the text); readTarget: what "Read the page" reads; labels: our texts;
        children: our own control after the groups; motion "fade". */}
    <AccessibilityPanel class="lab-inline" view="inline" sections={["reading", "text", "speech"]} hide={["preview", "bigCursor"]}
      speak={(text: string) => { $said = [...$said, text] }} stopSpeaking={() => { $said = [...$said, "(stopped)"] }} readTarget={() => target}
      font={{ family: "Verdana, sans-serif" }} onChange={(_p: A11yPrefs) => { $changes = $changes + 1 }} motion="fade"
      labels={{ title: "Reading settings", readingRuler: "Ruler", reset: "Back to normal" }}>
      <small class="lab-child">Settings are saved on this device.</small>
    </AccessibilityPanel>

    {/* .lab-pop: our own trigger button, the open state ours (open + onOpenChange), placement, no motion. */}
    <AccessibilityPanel class="lab-pop" view="popover" placement="bottom-start" motion={false}
      trigger={<Button class="lab-trigger" size="sm">Open settings</Button>}
      open={() => $open} onOpenChange={(v: boolean) => { $open = v }} />

    {/* .lab-drawer: the side sheet from the start edge; the default trigger (an IconButton with the accessibility mark). */}
    <AccessibilityPanel class="lab-drawer" view="drawer" side="start" motion />
  </div>
}
