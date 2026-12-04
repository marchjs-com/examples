// Tests for SwipeActionsLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SwipeActionsLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click(target) clicks like a user (a visible text or an element) and waits for the view to update;
//   s.flush(2) lets the open / close movement settle (two animation frames).
// - s.get(selector) returns one element; s.sees(text) says whether the page shows a text.
// - A swipe needs a finger, which tests do not have, so they open the row through the Lab's buttons (the controlled
//   `open` prop) and the keyboard menu: the same state a swipe would produce.
// - The tests check classes, attributes and visible texts, not internal state.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SwipeActionsLab } from "./SwipeActionsLab.tsx"

// "Sondakileri aç" sets the controlled `open` to "trailing". The row gets the class is-open-trailing, its trailing
// actions are no longer `inert` (so they can take focus) and the Lab's output says "açık: trailing".
test("denetimli açılış: sondaki eylemler görünür ve odaklanabilir olur", async () => {
  const s = renderTest(() => <SwipeActionsLab />)
  await s.click("Sondakileri aç")
  await s.flush(2)
  expect(s.get(".lab-swipe")?.classList.contains("is-open-trailing")).toBe(true)
  expect(s.get(".lab-swipe .m-swipe-trailing")?.hasAttribute("inert")).toBe(false)
  expect(s.sees("açık: trailing")).toBe(true)
})

// With the row open, pressing "Arşivle" runs the action: onAction reports side and index (trailing, 1). That action has
// `keepOpen`, so the row is still open afterwards.
test("açıkken eyleme basmak onAction'ı çağırır; keepOpen satırı açık bırakır", async () => {
  const s = renderTest(() => <SwipeActionsLab />)
  await s.click("Sondakileri aç")
  await s.flush(2)
  await s.click("Arşivle")
  await s.flush(2)
  expect(s.sees("son: trailing 1")).toBe(true)
  expect(s.sees("açık: trailing")).toBe(true)
})

// The `menu` button (named by labels.menu) is the keyboard and screen-reader way to reach the actions: it opens a
// menu that lists the actions of both sides.
test("klavye menüsü bütün eylemleri listeler", async () => {
  const s = renderTest(() => <SwipeActionsLab />)
  await s.click(s.get('[aria-label="Satır eylemleri"]') as Element)
  await s.flush(2)
  expect(s.sees("Okundu")).toBe(true)
  expect(s.sees("İşaretle")).toBe(true)
})

// `disabled`: flipping the "Kapalı" toggle disables the row, and its menu button becomes disabled too.
test("kapalıyken menü düğmesi devre dışı", async () => {
  const s = renderTest(() => <SwipeActionsLab />)
  await s.click("Kapalı")
  await s.flush(2)
  expect((s.get('[aria-label="Satır eylemleri"]') as HTMLButtonElement | null)?.disabled).toBe(true)
})
