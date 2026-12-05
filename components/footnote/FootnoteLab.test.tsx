// Tests for FootnoteLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FootnoteLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The footnote gets the Lab's class `lab-fn` and `is-open` while open; the number is the button `.m-fn-btn`, named
//   by labels.ref ("Kaynak 1"); an open note is `.m-fn-note`.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FootnoteLab } from "./FootnoteLab.tsx"

// The Lab's own button writes the bound `open`: the note appears after the words.
test("dışarıdan açılan not kelimeden sonra görünür", async () => {
  const s = renderTest(() => <FootnoteLab />)
  expect(s.get(".lab-fn .m-fn-note")).toBe(null)
  await s.click("Notu aç")
  await s.flush()
  expect(s.get(".lab-fn .m-fn-note")?.textContent).toContain("Gzip ile sıkıştırılmış boyut")
})

// The number is a real button named by labels.ref; pressing it opens the note, says so with aria-expanded and runs
// onOpenChange once.
test("numara düğmesi notu açar ve duyurur", async () => {
  const s = renderTest(() => <FootnoteLab />)
  await s.flush()
  await s.click("Kaynak 1")
  await s.flush()
  expect(s.get(".lab-fn")?.classList.contains("is-open")).toBe(true)
  expect(s.get(".lab-fn .m-fn-btn")?.getAttribute("aria-expanded")).toBe("true")
  expect(s.sees("değişim: 1")).toBe(true)
})

// Without a marker the note counts itself (the first in its scope is "1"); `marker` replaces it with a sign.
test("işaret sayıların yerine geçer", async () => {
  const s = renderTest(() => <FootnoteLab />)
  await s.flush()
  expect(s.get(".lab-fn .m-fn-btn")?.textContent).toBe("1")
  await s.click("İşareti değiştir")
  await s.flush()
  expect(s.get(".lab-fn .m-fn-btn")?.textContent).toBe("†")
})
