// Tests for KineticTextLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <KineticTextLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user, and waits for the view to update;
//   s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The moving text gets the Lab's class `lab-kt`. Animations take time, so the tests first turn motion off: then the
//   text is written out at once and the result does not depend on timing.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { KineticTextLab } from "./KineticTextLab.tsx"

// motion={false}: no animation at all, the element holds exactly the text.
test("hareket kapalıyken metin hemen tam görünür", async () => {
  const s = renderTest(() => <KineticTextLab />)
  await s.click("Hareketi kapat")
  await s.flush()
  expect(s.get(".lab-kt")?.textContent).toBe("Hızlı, küçük, erişilebilir.")
})

// A new `text` replaces the old one (and would play again with motion on).
test("metni değiştirmek yeni metni gösterir", async () => {
  const s = renderTest(() => <KineticTextLab />)
  await s.click("Hareketi kapat")
  await s.click("Metni değiştir")
  await s.flush()
  expect(s.get(".lab-kt")?.textContent).toBe("Metin her zaman okunur kalır.")
})

// `as="h2"`: the moving text is a real heading, so screen readers and the page outline list it.
test("metin gerçek bir başlıktır", async () => {
  const s = renderTest(() => <KineticTextLab />)
  expect(s.get("h2.lab-kt")).not.toBe(null)
})

// The replay button bumps the counter given to `play`; the Lab shows it.
test("yeniden oynat sayacı artırır", async () => {
  const s = renderTest(() => <KineticTextLab />)
  await s.click("Yeniden oynat")
  await s.click("Yeniden oynat")
  expect(s.sees("oynatma: 2")).toBe(true)
})
