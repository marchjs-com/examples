import { test, expect, renderTest } from "march/testing"
import { MenuBarLab } from "./MenuBarLab.tsx"

// Tests for MenuBarLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MenuBarLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds one element by CSS selector and s.all("selector") every match; s.sees("text") says whether
//   text is visible. s.click(element or "text") clicks like a user and waits until the view has updated.
// - A menu panel is drawn in a floating layer, outside the root the test mounted into, so panelOf() finds it through
//   the id in the bar button's aria-controls (the same link a screen reader follows).
// - They check what a user or a screen reader can observe (roles, states, the text the Lab writes after a command).

const panelOf = (button: Element) => document.getElementById(button.getAttribute("aria-controls") ?? "")
// The bar's buttons (role="menuitem" inside role="menubar").
const barButtons = (s: ReturnType<typeof renderTest>) => s.all(".lab-bar [role=menuitem]")

// The bar is a menubar named by `label`, with one button per visible menu and a single Tab stop.
test("menü çubuğu adını taşır, her menü bir düğme, tek sekme durağı", () => {
  const s = renderTest(() => <MenuBarLab />)
  const bar = s.get("[role=menubar]")!
  expect(bar.getAttribute("aria-label")).toBe("Belge menüsü")
  expect(barButtons(s).length).toBe(3)
  expect(barButtons(s).filter((b: Element) => b.getAttribute("tabindex") === "0").length).toBe(1)
})

// Opening a menu: aria-expanded turns true and its panel is a role="menu"; choosing an entry runs onSelect with args.
test("Dosya › Yeni komutu args ile çalışır", async () => {
  const s = renderTest(() => <MenuBarLab />)
  const file = barButtons(s)[0]!
  await s.click(file)
  expect(file.getAttribute("aria-expanded")).toBe("true")
  const panel = panelOf(file)!
  expect(panel.getAttribute("role")).toBe("menu")
  const item = [...panel.querySelectorAll("[role=menuitem]")].find((x) => (x.textContent ?? "").includes("Yeni"))!
  await s.click(item)
  expect(s.get(".lab-last")?.textContent).toBe("son komut: Yeni (rapor.md)")
})

// A hidden menu leaves the bar: turning "Yardım menüsü" (Help menu) off removes its button.
test("Yardım menüsü kapanınca çubuktan kalkar", async () => {
  const s = renderTest(() => <MenuBarLab />)
  await s.click("Yardım menüsü")
  expect(barButtons(s).length).toBe(2)
})

// The size setting is read live: "Orta" puts the md class on the bar.
test("Orta boyut çubuğun sınıfını değiştirir", async () => {
  const s = renderTest(() => <MenuBarLab />)
  await s.click("Orta")
  expect(s.get(".lab-bar")?.classList.contains("m-menubar-md")).toBe(true)
})
