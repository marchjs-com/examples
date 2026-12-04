import { test, expect, renderTest } from "march/testing"
import { CastButtonLab } from "./CastButtonLab.tsx"

// Tests for CastButtonLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: a button shown with our label and class, and the default hiding without an element.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves hideWhenUnavailable={false}, label and class (in a browser that can cast: Chrome, Edge, Safari).
test("gösterilen düğme kendi adı ve sınıfıyla", () => {
  const s = renderTest(() => <CastButtonLab />)
  const b = s.get(".lab-shown .m-cast")!
  expect(b.getAttribute("aria-label")).toBe("Ekrana yansıt")
  expect(b.classList.contains("my-cast")).toBe(true)
})

// Proves the default: without an element to cast, nothing is drawn.
test("varsayılan: yansıtılamazsa gizli", () => {
  const s = renderTest(() => <CastButtonLab />)
  expect(s.get(".lab-hidden .m-cast")).toBe(null)
})
