import { test, expect, renderTest } from "march/testing"
import { BillboardLab } from "./BillboardLab.tsx"

// Tests for BillboardLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the title, our button texts and the play event, and the bare hero.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves the title and labels; Başlat calls onPlay.
test("başlık ve kendi düğme metinleri", async () => {
  const s = renderTest(() => <BillboardLab />)
  expect(s.sees("Kuzey Işığı")).toBe(true)
  expect(s.get(".lab-main .m-bb-play")!.textContent).toBe("Başlat")
  await s.click(".lab-main .m-bb-play")
  expect(s.get(".lab-log")!.textContent).toBe("oynat")
})

// Proves the parts: no buttons, no synopsis.
test("parçalar kapanır", () => {
  const s = renderTest(() => <BillboardLab />)
  expect(s.get(".lab-bare .m-bb-play")).toBe(null)
  expect(s.get(".lab-bare .m-bb-info")).toBe(null)
  expect(s.get(".lab-bare .m-bb-synopsis")).toBe(null)
})
