import { test, expect, renderTest } from "march/testing"
import { Video360Lab } from "./Video360Lab.tsx"

// Tests for Video360Lab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the viewer named by our label (whether or not the browser has WebGL), and the bare viewer without
// its control bar.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.viewer names the viewer (an image region either way: the WebGL view or the poster fallback).
test("görüntüleyici kendi adıyla", () => {
  const s = renderTest(() => <Video360Lab />)
  expect(s.get(".lab-main .m-v360-view")!.getAttribute("aria-label")).toBe("Panorama")
})

// Proves controls={false}: no control bar.
test("denetimsiz görüntüleyici", () => {
  const s = renderTest(() => <Video360Lab />)
  expect(s.get(".lab-bare .m-v360-bar")).toBe(null)
  expect(s.get(".lab-bare .m-v360")!.classList.contains("my-360")).toBe(true)
})
