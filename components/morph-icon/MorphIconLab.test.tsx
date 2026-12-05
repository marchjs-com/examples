// Tests for MorphIconLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MorphIconLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button that shows that text (or has it as its accessible name) and waits for the update.
// - s.get(selector) looks in the whole page, so every selector starts with the Lab's own class `.lab-morph`.
// - The tests never wait for an animation: they switch the Lab to "Hareketsiz" (motion "none"), so the path's `d` is
//   the new shape as soon as the click is done. morphShape(name, icons) gives the expected path.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected shape.
import { test, expect, renderTest } from "march/testing"
import { morphShape } from "march/animation"
import { MorphIconLab } from "./MorphIconLab.tsx"

const pathOf = (s: { get(sel: string): Element | null }, cls: string) => s.get(`.lab-morph .${cls} path`)!.getAttribute("d")

// Alone with a label it is a named image; without one it is decoration.
test("etiketli simge görsel, etiketsiz süs", async () => {
  const s = renderTest(() => <MorphIconLab />)
  const main = s.get(".lab-morph .lab-main")!
  expect(main.getAttribute("role")).toBe("img")
  expect(main.getAttribute("aria-label")).toBe("Şekil 1")
  expect(s.get(".lab-morph .lab-small")!.getAttribute("aria-hidden")).toBe("true")
  expect(pathOf(s, "lab-main")).toBe(morphShape("menu"))
  s.dispose()
})

// With motion "none" a new name changes the path at once: menu → close, and plus → check on the small icon.
test("hareketsiz: şekil hemen değişir", async () => {
  const s = renderTest(() => <MorphIconLab />)
  await s.click("Hareketsiz")
  await s.click("Sonraki şekil")
  await s.flush()
  expect(pathOf(s, "lab-main")).toBe(morphShape("close"))
  expect(pathOf(s, "lab-small")).toBe(morphShape("check"))
  expect(s.get(".lab-morph .lab-main")!.getAttribute("aria-label")).toBe("Şekil 2")
  s.dispose()
})

// Our own `icons` are looked up by name, and a raw path d is drawn as given.
test("kendi şekillerimiz ve ham yol", async () => {
  const s = renderTest(() => <MorphIconLab />)
  await s.click("Hareketsiz")
  for (let i = 0; i < 4; i++) await s.click("Sonraki şekil")
  await s.flush()
  expect(pathOf(s, "lab-main")).toBe("M4 16L7 16L7 20L4 20ZM10.5 11L13.5 11L13.5 20L10.5 20ZM17 5L20 5L20 20L17 20Z")
  for (let i = 0; i < 2; i++) await s.click("Sonraki şekil")
  await s.flush()
  expect(s.sees("Şimdi: ham yol (d)")).toBe(true)
  expect(pathOf(s, "lab-main")).toBe("M4 16L7 16L7 20L4 20ZM10.5 19L13.5 19L13.5 20L10.5 20ZM17 19L20 19L20 20L17 20Z")
  s.dispose()
})
