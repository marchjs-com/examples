// Tests for AccessibilityPanelLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AccessibilityPanelLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.click(element) clicks like a user and waits for the view to update.
// - The panel changes the page's real settings, so every test resets them (a11y.reset()) when it ends.
import { test, expect, renderTest } from "march/testing"
import { a11y } from "march/managers/accessibility"
import { AccessibilityPanelLab } from "./AccessibilityPanelLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves sections (our order), hide (no preview, no big pointer), our labels and children.
test("our groups in our order, hidden parts, our labels and children", () => {
  a11y.reset()
  const s = renderTest(() => <AccessibilityPanelLab />)
  const panel = q(s, ".lab-inline")!
  expect(s.all(".lab-inline [data-section]").map((g) => g.getAttribute("data-section"))).toEqual(["reading", "text", "speech"])
  expect(panel.querySelector(".m-a11y-panel-preview")).toBeFalsy()
  expect(panel.querySelector("[data-part=bigCursor]")).toBeFalsy()
  expect(panel.textContent).toContain("Ruler")
  expect(q(s, ".lab-inline .lab-child")).toBeTruthy()
})

// Proves that a switch changes the manager and the page at once, and onChange is called.
test("a switch sets the preference on the page and calls onChange", async () => {
  a11y.reset()
  const s = renderTest(() => <AccessibilityPanelLab />)
  await s.click(q(s, ".lab-inline [data-part=readingRuler] [role=switch]")!)
  expect(a11y.prefs().readingRuler).toBe(true)
  expect(s.sees("changes: 1")).toBe(true)
  a11y.reset()
})

// Proves our speak hook: "Read the page" reads the readTarget's text through it.
test("read aloud goes through our speak with the readTarget's text", async () => {
  a11y.reset()
  const s = renderTest(() => <AccessibilityPanelLab />)
  await s.click(q(s, ".lab-inline .m-a11y-panel-read")!)
  expect(q(s, ".lab-said")!.textContent).toContain("Read this sentence.")
})
