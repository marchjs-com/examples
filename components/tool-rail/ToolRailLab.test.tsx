import { test, expect, renderTest } from "march/testing"
import { ToolRailLab } from "./ToolRailLab.tsx"

// Tests for ToolRailLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: picking a tool with a click, the shortcut keys (and turning them off), arrow-key focus movement, and
// the toolbar's role, name and orientation.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or presses keys.
// - renderTest(() => <ToolRailLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector): querySelector inside the rendered component. Each tool button carries data-tool with its id.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.press(key, target): sends a key press (to document.body for page-wide shortcuts). s.focus(selector) focuses an element.
// - s.find(text) returns the element showing a text; s.sees(text) is true when it is on screen.
// - expect(x).toBe(y)…: the assertions, as in Jest or Vitest.

// Proves picking: a click on a tool makes it the bound value, the button reports itself as pressed (aria-pressed), and
// onChange counted one pick.
test("araca basınca seçilir, basılı durumu ve onChange güncellenir", async () => {
  const s = renderTest(() => <ToolRailLab />)
  await s.click("[data-tool=filters]")
  expect(s.sees("araç: filters")).toBe(true)
  expect(s.sees("seçim: 1")).toBe(true)
  expect(s.get("[data-tool=filters]")!.getAttribute("aria-pressed")).toBe("true")
})

// Proves the shortcuts: pressing "a" anywhere on the page picks the adjust tool; with the "Kısayollar" (shortcuts)
// switch off, pressing "f" no longer picks the filters tool, so the pick stays "adjust".
test("kısayol tuşu aracı seçer; kısayollar kapanınca seçmez", async () => {
  const s = renderTest(() => <ToolRailLab />)
  await s.press("a", document.body)
  expect(s.sees("araç: adjust")).toBe(true)
  await s.click(s.find("Kısayollar")!.closest("label")!.querySelector("[role=switch]")!)
  await s.press("f", document.body)
  expect(s.sees("araç: adjust")).toBe(true)
})

// Proves keyboard navigation and semantics: the rail is a toolbar with our own accessible name, ArrowDown moves focus
// from the first tool to the next one (the rail is vertical), and turning on "Yatay" (horizontal) changes the
// reported orientation.
test("oklar odağı taşır; rayın adı ve yönü okunur", async () => {
  const s = renderTest(() => <ToolRailLab />)
  const rail = s.get(".lab-rail")!
  expect(rail.getAttribute("role")).toBe("toolbar")
  expect(rail.getAttribute("aria-label")).toBe("Lab araçları")
  await s.focus("[data-tool=crop]")
  await s.press("ArrowDown")
  expect(document.activeElement?.getAttribute("data-tool")).toBe("adjust")
  await s.click(s.find("Yatay")!.closest("label")!.querySelector("[role=switch]")!)
  expect(s.get(".lab-rail")!.getAttribute("aria-orientation")).toBe("horizontal")
})
