// Tests for SpoilerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SpoilerLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.press("Enter", element) presses a key on an element; s.flush() lets pending
//   updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The spoiler gets the Lab's class `lab-sp`, `is-hidden` or `is-revealed`, and while hidden it is a button named by
//   labels.show ("Sonu göster") whose content is aria-hidden.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SpoilerLab } from "./SpoilerLab.tsx"

// A click on the hidden spoiler (its accessible name is labels.show) reveals it and runs onRevealedChange.
test("tıklamak sürprizi açar ve sayar", async () => {
  const s = renderTest(() => <SpoilerLab />)
  expect(s.get(".lab-sp")?.classList.contains("is-hidden")).toBe(true)
  expect(s.get(".lab-sp .m-spoiler-content")?.getAttribute("aria-hidden")).toBe("true")
  await s.click("Sonu göster")
  await s.flush()
  expect(s.get(".lab-sp")?.classList.contains("is-revealed")).toBe(true)
  expect(s.sees("değişim: 1")).toBe(true)
})

// Keyboard: Enter on the focused spoiler reveals it; with hideAgain a second Enter hides it again.
test("Enter açar, hideAgain ile ikinci Enter gizler", async () => {
  const s = renderTest(() => <SpoilerLab />)
  await s.press("Enter", s.get(".lab-sp"))
  expect(s.get(".lab-sp")?.classList.contains("is-revealed")).toBe(true)
  await s.press("Enter", s.get(".lab-sp"))
  expect(s.get(".lab-sp")?.classList.contains("is-hidden")).toBe(true)
})

// The Lab's own button writes the bound `revealed`; the block's hint goes away.
test("dışarıdan gösterilince ipucu kalkar", async () => {
  const s = renderTest(() => <SpoilerLab />)
  expect(s.get(".lab-sp .m-spoiler-hint")?.textContent).toBe("Dizinin sonu burada: görmek için dokun")
  await s.click("Dışarıdan göster")
  await s.flush()
  expect(s.get(".lab-sp .m-spoiler-hint")).toBe(null)
  expect(s.sees("Durum: açık")).toBe(true)
})

// Without hideAgain an open spoiler is ordinary content: no button role any more.
test("tek yönlüyken açılan sürpriz düz içeriğe döner", async () => {
  const s = renderTest(() => <SpoilerLab />)
  await s.click("Tek yönlü yap")
  await s.click("Sonu göster")
  await s.flush()
  expect(s.get(".lab-sp")?.getAttribute("role")).toBe(null)
})
