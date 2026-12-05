// Tests for ThemeSwitchLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ThemeSwitchLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element with that text or accessible name: the switch is named by labels.label
//   ("Gece modu"), the icon button by labels.toDark / toLight. s.get(selector) is scoped to `.lab-tswitch`.
// - The wave is a View Transition that finishes later; to stay independent of timing the tests either pin reduced
//   motion on (setReducedMotion(true), march/motion: the change lands at once) or pick the shape "Yok" (none).
//   setReducedMotion(null) gives the choice back to the browser at the end.
// - The Lab keeps its own value, so every test also checks that the page's theme (data-theme on <html>) is unchanged.
// To adapt them: copy one test, change the control you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { setReducedMotion } from "march/motion"
import { ThemeSwitchLab } from "./ThemeSwitchLab.tsx"

const pageTheme = () => document.documentElement.getAttribute("data-theme")

// The switch is a named role="switch"; pressing it calls onChange with "dark" and leaves the page alone.
test("anahtar kendi değerini değiştirir, sayfa teması aynı kalır", async () => {
  setReducedMotion(true)
  const before = pageTheme()
  const s = renderTest(() => <ThemeSwitchLab />)
  const sw = s.get(".lab-tswitch .lab-main [role=switch]")!
  expect(sw.getAttribute("aria-label")).toBe("Gece modu")
  expect(sw.getAttribute("aria-checked")).toBe("false")
  await s.click(sw)
  expect(s.sees("Mod: dark · Son: dark")).toBe(true)
  expect(sw.getAttribute("aria-checked")).toBe("true")
  expect(s.get(".lab-tswitch .lab-main")!.classList.contains("is-dark")).toBe(true)
  expect(pageTheme()).toBe(before)
  s.dispose()
  setReducedMotion(null)
})

// The icon variant is a button named for what it will do, with aria-pressed for the state.
test("ikon düğmesi ne yapacağını söyler", async () => {
  setReducedMotion(true)
  const before = pageTheme()
  const s = renderTest(() => <ThemeSwitchLab />)
  await s.click("İkon")
  const btn = () => s.get(".lab-tswitch .lab-main button")!
  expect(btn().getAttribute("aria-label")).toBe("Geceye geç")
  await s.click(btn())
  expect(btn().getAttribute("aria-pressed")).toBe("true")
  expect(btn().getAttribute("aria-label")).toBe("Gündüze geç")
  expect(pageTheme()).toBe(before)
  s.dispose()
  setReducedMotion(null)
})

// shape "none" lands the change at once even with motion on; pressing twice comes back to light.
test("şekil yok: değişiklik hemen, iki basışta geri", async () => {
  setReducedMotion(false)
  const before = pageTheme()
  const s = renderTest(() => <ThemeSwitchLab />)
  await s.click("Yok")
  await s.click("Gece modu")
  expect(s.sees("Mod: dark")).toBe(true)
  await s.click("Gece modu")
  expect(s.sees("Mod: light")).toBe(true)
  expect(pageTheme()).toBe(before)
  s.dispose()
  setReducedMotion(null)
})
