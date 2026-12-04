import { test, expect, renderTest } from "march/testing"
import { AgeBadgeLab } from "./AgeBadgeLab.tsx"

// Tests for AgeBadgeLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the face text, the spoken name with descriptors, the lock, and our class.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves rating, label and descriptors: the face shows the rating; the hidden spoken text joins label and descriptors.
test("derece ve söylenen ad", () => {
  const s = renderTest(() => <AgeBadgeLab />)
  expect(s.get(".lab-said .m-age-rating")!.textContent).toBe("13+")
  expect(s.get(".lab-said .m-sr-only")!.textContent).toBe("13 yaş ve üstü: dil")
})

// Proves locked and class.
test("kilit ve sınıf", () => {
  const s = renderTest(() => <AgeBadgeLab />)
  expect(s.get(".lab-locked .m-age-lock")).toBeTruthy()
  expect(s.get(".lab-tone .m-age")!.classList.contains("my-age")).toBe(true)
})
