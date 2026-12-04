// Tests for OneHandedLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <OneHandedLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user, and waits for the view to update;
//   s.press("Enter", element) presses a key on an element; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The wrapper gets the Lab's class `lab-oh` and the class `is-active` while one-handed mode is on, which is what
//   most tests read. The tests check what a user or screen reader can perceive, not internal state.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { OneHandedLab } from "./OneHandedLab.tsx"

// The floating button (`button`) is named by labels.toggle ("Erişim modu"). Clicking it turns the mode on: the
// wrapper gets `is-active`, the polite announcement (labels.on) is on the page and onActiveChange ran once.
test("yüzen düğme tek el modunu açar ve duyurur", async () => {
  const s = renderTest(() => <OneHandedLab />)
  await s.click("Erişim modu")
  await s.flush()
  expect(s.get(".lab-oh")?.classList.contains("is-active")).toBe(true)
  expect(s.sees("Erişim modu açık")).toBe(true)
  expect(s.sees("değişim: 1")).toBe(true)
})

// Turn the mode on with the Lab's own button (it writes the bound `active`), then press the empty top area, a real
// button named by labels.back ("Tam ekran"): the app returns to full screen and `is-active` is gone.
test("boş üst alana dokunmak tam ekrana döndürür", async () => {
  const s = renderTest(() => <OneHandedLab />)
  await s.click("Aç")
  await s.click("Tam ekran")
  await s.flush()
  expect(s.get(".lab-oh")?.classList.contains("is-active")).toBe(false)
})

// `guide` draws the thumb-zone heat; its three zones use the names from labels.easy and labels.hard, here "Rahat"
// and "Uzak".
test("kılavuz kendi bölge adlarıyla çizilir", async () => {
  const s = renderTest(() => <OneHandedLab />)
  await s.click("Kılavuzu göster")
  await s.flush()
  expect(s.sees("Rahat")).toBe(true)
  expect(s.sees("Uzak")).toBe(true)
})

// `disabled`: while the Lab is locked, the handle's Enter key does nothing, so the mode stays off.
test("kilitliyken tutamak açmaz", async () => {
  const s = renderTest(() => <OneHandedLab />)
  await s.click("Kilitle")
  await s.press("Enter", s.get(".m-oh-handle"))
  await s.flush()
  expect(s.get(".lab-oh")?.classList.contains("is-active")).toBe(false)
})
