import { test, expect, renderTest } from "march/testing"
import { ViewfinderGridLab } from "./ViewfinderGridLab.tsx"

// Tests for ViewfinderGridLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the kind on the element and its decorative role.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves kind and class: the grid says which guide it draws.
test("the kind", () => {
  const s = renderTest(() => <ViewfinderGridLab />)
  expect(s.get(".lab-grid")!.getAttribute("data-kind")).toBe("diagonal")
})

// Proves it is decoration: hidden from screen readers.
test("decorative", () => {
  const s = renderTest(() => <ViewfinderGridLab />)
  expect(s.get(".lab-grid")!.getAttribute("aria-hidden")).toBe("true")
})
