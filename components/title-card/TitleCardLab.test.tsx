import { test, expect, renderTest } from "march/testing"
import { TitleCardLab } from "./TitleCardLab.tsx"

// Tests for TitleCardLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the caption and watched bar, the action list we chose, and a locked card without its parts.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves caption, progress and actions: the name under the card, the bar, only Play and More info in the panel.
test("başlık, izlenen çizgi, seçilen eylemler", () => {
  const s = renderTest(() => <TitleCardLab />)
  expect(s.get(".lab-main .m-tcard-caption")).toBeTruthy()
  expect(s.get(".lab-main .m-tcard-progress")).toBeTruthy()
  expect(s.get(".lab-main .m-tcard-play")).toBeTruthy()
  expect(s.get(".lab-main .m-tcard-add")).toBe(null)
})

// Proves locked and the parts: a lock, no caption, no bar.
test("kilitli kart, parçalar kapalı", () => {
  const s = renderTest(() => <TitleCardLab />)
  expect(s.get(".lab-bare .m-tcard-lock")).toBeTruthy()
  expect(s.get(".lab-bare .m-tcard-caption")).toBe(null)
  expect(s.get(".lab-bare .m-tcard-progress")).toBe(null)
})
