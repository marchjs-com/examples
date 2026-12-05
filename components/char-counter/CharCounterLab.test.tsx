// Tests for CharCounterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CharCounterLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click(text) clicks a button by its text; s.type(element or label, text) types like a user; s.get(selector)
//   returns one element; s.sees(text) says whether the page shows a text.
// - The visible count is `.m-chc-num`; the counter carries `is-ok` / `is-warn` / `is-over`; a ring is an `svg.m-ring`.
// To adapt them: copy one test, change the typed text and the expected count.
import { test, expect, renderTest } from "march/testing"
import { CharCounterLab } from "./CharCounterLab.tsx"

const num = (s: ReturnType<typeof renderTest>, cls: string) => s.get(`.${cls} .m-chc-num`)?.textContent

// Our labels.count writes "7/20"; a long text goes over the limit: "-17" and onLevelChange says "over".
test("sayı yazılır, sınır aşılınca eksi gösterir", async () => {
  const s = renderTest(() => <CharCounterLab />)
  expect(num(s, "lab-main")).toBe("7/20")
  await s.click("Uzun metin")
  expect(num(s, "lab-main")).toBe("-17")
  expect(s.get(".lab-main")?.classList.contains("is-over")).toBe(true)
  expect(s.sees("Düzey: over")).toBe(true)
})

// An emoji counts once: 15 letters + "😀" is 16 of 20, past warnAt 0.75, so the level is "warn".
test("emoji bir sayılır; eşikte uyarı", async () => {
  const s = renderTest(() => <CharCounterLab />)
  await s.type("Mesaj", "abcdefghijklmno😀")
  expect(num(s, "lab-main")).toBe("16/20")
  expect(s.sees("Düzey: warn")).toBe(true)
})

// The ring variant draws a ProgressRing.
test("halka görünümü", async () => {
  const s = renderTest(() => <CharCounterLab />)
  await s.click("Halka göster")
  expect(s.get(".lab-main svg.m-ring") !== null).toBe(true)
})

// Wrap mode reads the wrapped field: words and UTF-8 bytes ("ğ" is two bytes).
test("sarılan alanlar: sözcük ve bayt", async () => {
  const s = renderTest(() => <CharCounterLab />)
  await s.type("Beş sözcük", "bir iki üç")
  expect(num(s, "lab-words")).toBe("3 / 5")
  await s.type("Kod", "ğğ")
  expect(num(s, "lab-bytes")).toBe("4 / 10")
})
