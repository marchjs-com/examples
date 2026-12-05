// Tests for SpeedDialLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SpeedDialLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element with that text or accessible name (an action's label is its name);
//   s.press("Key", element) presses a key; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.all(selector) every match; s.sees(text) says whether the page shows a text.
// - The dial gets the Lab's class `lab-dial`; its button is `.m-dial-trigger` (aria-expanded), the actions are a
//   `role="menu"` list `.m-dial-list` of `.m-dial-btn` menu items.
// To adapt them: copy one test, change the action you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SpeedDialLab } from "./SpeedDialLab.tsx"

// The button is named by `label` and says whether the menu is open.
test("düğme adlandırılmış bir menü düğmesidir", async () => {
  const s = renderTest(() => <SpeedDialLab />)
  const trigger = s.get(".lab-dial .m-dial-trigger")
  expect(trigger?.getAttribute("aria-label")).toBe("Araçlar")
  expect(trigger?.getAttribute("aria-expanded")).toBe("false")
  await s.click(trigger as Element)
  await s.flush()
  expect(trigger?.getAttribute("aria-expanded")).toBe("true")
  expect(s.sees("değişim: 1")).toBe(true)
})

// Picking an action runs onSelect and closes the dial (closeOnSelect).
test("eylem seçilince çalışır ve kapanır", async () => {
  const s = renderTest(() => <SpeedDialLab />)
  await s.click("Dışarıdan aç")
  await s.click("Fotoğraf")
  await s.flush()
  expect(s.sees("seçilen: fotoğraf")).toBe(true)
  expect(s.sees("Durum: kapalı")).toBe(true)
})

// Escape closes it; the disabled action cannot be pressed.
test("Escape kapatır, devre dışı eylem basılmaz", async () => {
  const s = renderTest(() => <SpeedDialLab />)
  await s.click("Dışarıdan aç")
  const magic = s.all(".lab-dial .m-dial-btn").find((b) => b.getAttribute("aria-label") === "Sihir (yakında)")
  expect(magic?.hasAttribute("disabled")).toBe(true)
  await s.press("Escape", s.get(".lab-dial .m-dial-btn") as HTMLElement)
  await s.flush()
  expect(s.sees("Durum: kapalı")).toBe(true)
})

// The direction button switches the layout class.
test("yön değişir", async () => {
  const s = renderTest(() => <SpeedDialLab />)
  await s.click("Yön: up")
  expect(s.get(".lab-dial")?.classList.contains("m-dial-start")).toBe(true)
})
