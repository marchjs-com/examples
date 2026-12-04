import { test, expect, renderTest } from "march/testing"
import { CompareVideoLab } from "./CompareVideoLab.tsx"

// Tests for CompareVideoLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the mode switch with our names, switching to side by side, and the bare comparison.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels: the mode switch's options are our names.
test("kip seçici kendi adlarıyla", () => {
  const s = renderTest(() => <CompareVideoLab />)
  const names = s.all('.lab-main .m-cv-mode [role="radio"]').map((b: Element) => b.textContent)
  expect(names.join(",")).toBe("Perde,Yan yana,Sırayla")
})

// Proves the mode: choosing "Yan yana" draws the side-by-side layout.
test("yan yana kipi", async () => {
  const s = renderTest(() => <CompareVideoLab />)
  await s.click(s.all('.lab-main .m-cv-mode [role="radio"]')[1]!)
  expect(s.get(".lab-main .m-cv-side")).toBeTruthy()
})

// Proves the parts: no bar and no mode switch on the bare one.
test("parçalar kapanır", () => {
  const s = renderTest(() => <CompareVideoLab />)
  expect(s.get(".lab-bare .m-cv-bar")).toBe(null)
  expect(s.get(".lab-bare .m-cv-mode")).toBe(null)
})
