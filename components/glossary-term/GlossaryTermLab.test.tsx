// Tests for GlossaryTermLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <GlossaryTermLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user; s.focus(element) moves the keyboard focus
//   there; s.press("Escape", element) presses a key on an element; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The word gets the Lab's class `lab-gloss`; its tip is the tooltip `.m-gloss-tip` with `.m-gloss-title` and
//   `.m-gloss-def` inside. Keyboard focus shows the tip at once (no hover delay), so the tests use focus.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { GlossaryTermLab } from "./GlossaryTermLab.tsx"

// Focus shows the tip with the glossary's definition, and the word is described by it.
test("odaklanınca sözlükteki tanım görünür", async () => {
  const s = renderTest(() => <GlossaryTermLab />)
  await s.focus(s.get(".lab-gloss")!)
  await s.flush()
  expect(s.get(".m-gloss-tip .m-gloss-def")?.textContent).toBe("Değişince yalnız onu okuyan yerleri güncelleyen değer.")
  expect(s.get(".lab-gloss")?.getAttribute("aria-describedby")).toBeTruthy()
})

// Escape hides the tip again.
test("Escape ipucunu gizler", async () => {
  const s = renderTest(() => <GlossaryTermLab />)
  await s.focus(s.get(".lab-gloss")!)
  await s.press("Escape", s.get(".lab-gloss"))
  await s.flush()
  expect(s.get(".m-gloss-tip")).toBe(null)
})

// `definition` wins over the glossary.
test("kendi tanımı sözlüğün önüne geçer", async () => {
  const s = renderTest(() => <GlossaryTermLab />)
  await s.click("Kendi tanımı")
  await s.focus(s.get(".lab-gloss")!)
  await s.flush()
  expect(s.get(".m-gloss-tip .m-gloss-def")?.textContent).toBe("Bu cümleye özel, elle yazılmış bir tanım.")
})

// title={false} removes the tip's heading; the definition stays.
test("başlık gizlenebilir", async () => {
  const s = renderTest(() => <GlossaryTermLab />)
  await s.click("Başlığı gizle")
  await s.focus(s.get(".lab-gloss")!)
  await s.flush()
  expect(s.get(".m-gloss-tip .m-gloss-title")).toBe(null)
  expect(s.get(".m-gloss-tip .m-gloss-def")).not.toBe(null)
})
