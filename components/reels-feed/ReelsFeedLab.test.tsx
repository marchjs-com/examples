import { test, expect, renderTest } from "march/testing"
import { ReelsFeedLab } from "./ReelsFeedLab.tsx"

// Tests for ReelsFeedLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: one reel per item with our spoken names, the side actions with our labels, and the bare feed.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves items and labels: two reels, the feed named by our label, the first reel named by our function.
test("videolar ve kendi adları", () => {
  const s = renderTest(() => <ReelsFeedLab />)
  expect(s.all(".lab-main .m-reel").length).toBe(2)
  expect(s.get(".lab-main .m-reels-scroll")!.getAttribute("aria-label")).toBe("Kısa videolar")
  expect(s.get(".lab-main .m-reel")!.getAttribute("aria-label")).toBe("1/2: ada")
})

// Proves the parts: the bare feed has no side actions, no author row, no progress line.
test("parçalar kapanır", () => {
  const s = renderTest(() => <ReelsFeedLab />)
  expect(s.get(".lab-bare .m-reel-side")).toBe(null)
  expect(s.get(".lab-bare .m-reel-author")).toBe(null)
  expect(s.get(".lab-bare .m-reel-progress")).toBe(null)
})
