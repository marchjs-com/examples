// Tests for HandMarkLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <HandMarkLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user, and waits for the view to update;
//   s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The mark gets the Lab's class `lab-hm`, `is-drawn` while it is shown and `m-hmark-<kind>` for its shape. The pen
//   takes time, so tests that wait for onDrawn turn motion off first: the mark then appears at once.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { HandMarkLab } from "./HandMarkLab.tsx"

// trigger="manual": nothing is drawn until `show` is true; then the mark is drawn, and "Sil" erases it.
test("çiz düğmesi işareti çizer, sil kaldırır", async () => {
  const s = renderTest(() => <HandMarkLab />)
  expect(s.get(".lab-hm")?.classList.contains("is-drawn")).toBe(false)
  await s.click("Çiz")
  await s.flush()
  expect(s.get(".lab-hm")?.classList.contains("is-drawn")).toBe(true)
  await s.click("Sil")
  await s.flush()
  expect(s.get(".lab-hm")?.classList.contains("is-drawn")).toBe(false)
})

// With motion off the mark appears at once, so onDrawn has run right after the click.
test("hareket kapalıyken işaret hemen çizilir ve onDrawn çalışır", async () => {
  const s = renderTest(() => <HandMarkLab />)
  await s.click("Hareketi kapat")
  await s.click("Çiz")
  await s.flush(4)
  expect(s.sees("çizildi: evet")).toBe(true)
})

// `kind` is an accessor: the button switches the shape class.
test("tür düğmesi işaretin şeklini değiştirir", async () => {
  const s = renderTest(() => <HandMarkLab />)
  await s.click("Tür: underline")
  await s.flush()
  expect(s.get(".lab-hm")?.classList.contains("m-hmark-wavy")).toBe(true)
})

// `label`: the meaning is said after the text for screen readers; the text itself is unchanged.
test("işaretin anlamı ekran okuyucu için yazılır", async () => {
  const s = renderTest(() => <HandMarkLab />)
  expect(s.get(".lab-hm .m-hmark-text")?.textContent).toBe("en önemli kısım")
  expect(s.get(".lab-hm .m-sr-only")?.textContent).toBe(" (önemli)")
})
