// Tests for IndexRailLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <IndexRailLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.press("Key", element) presses a key on an element; s.click("text") clicks a button by its text;
//   s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.all(selector) every match; s.sees(text) says whether the page shows a text.
// - The rail gets the Lab's class `lab-rail`; it is a slider (role="slider") whose aria-valuetext is the spoken
//   letter; each letter is an `.m-index-rail-letter`.
// To adapt them: copy one test, change the key you press or the expected text.
import { test, expect, renderTest } from "march/testing"
import { IndexRailLab } from "./IndexRailLab.tsx"

// The rail is a named slider and speaks its letter through labels.letter.
test("ray adlandırılmış bir kaydırıcıdır", () => {
  const s = renderTest(() => <IndexRailLab />)
  expect(s.get(".lab-rail")?.getAttribute("role")).toBe("slider")
  expect(s.get(".lab-rail")?.getAttribute("aria-label")).toBe("Rehber dizini")
  expect(s.get(".lab-rail")?.getAttribute("aria-valuetext")).toBe("A harfi")
})

// ArrowDown moves to the next letter: bind:value and onPick both see it.
test("aşağı ok sonraki harfe geçer", async () => {
  const s = renderTest(() => <IndexRailLab />)
  await s.press("ArrowDown", s.get(".lab-rail"))
  await s.flush()
  expect(s.sees("Harf: B · seçim: 1")).toBe(true)
})

// Typing a letter jumps to it; Q has no entries here, so the nearest letter is picked instead.
test("harf yazmak o harfe atlar, boş harf atlanır", async () => {
  const s = renderTest(() => <IndexRailLab />)
  await s.press("m", s.get(".lab-rail"))
  await s.flush()
  expect(s.sees("Harf: M")).toBe(true)
  await s.press("q", s.get(".lab-rail"))
  await s.flush()
  expect(s.sees("Harf: Q")).toBe(false)
})

// The alphabet button switches to English: the Turkish-only letters go away (# + 26 letters).
test("alfabe değişince harfler değişir", async () => {
  const s = renderTest(() => <IndexRailLab />)
  await s.click("Alfabe: tr")
  await s.flush()
  expect(s.all(".lab-rail .m-index-rail-letter").length).toBe(27)
})
