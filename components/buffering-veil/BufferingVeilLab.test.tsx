import { test, expect, renderTest } from "march/testing"
import { BufferingVeilLab } from "./BufferingVeilLab.tsx"

// Tests for BufferingVeilLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the status role and our label, the variants and dim, and an inactive veil.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves the status role and label.
test("durum rolü ve kendi metin", () => {
  const s = renderTest(() => <BufferingVeilLab />)
  const v = s.get(".lab-liquid .m-buf-veil")!
  expect(v.getAttribute("role")).toBe("status")
  expect(v.getAttribute("aria-label")).toBe("Sıvı")
})

// Proves variant and dim: the ring veil has its variant class and no dim layer.
test("çizim türü ve karartma", () => {
  const s = renderTest(() => <BufferingVeilLab />)
  expect(s.get(".lab-ring .m-buf-ring")).toBeTruthy()
  expect(s.get(".lab-ring .m-buf-dim")).toBe(null)
  expect(s.get(".lab-pulse .m-buf-pulse")).toBeTruthy()
})

// Proves active={false}: no veil.
test("etkin değilken görünmez", () => {
  const s = renderTest(() => <BufferingVeilLab />)
  expect(s.get(".lab-off .m-buf-veil")).toBe(null)
})
