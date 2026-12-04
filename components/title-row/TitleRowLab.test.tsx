import { test, expect, renderTest } from "march/testing"
import { TitleRowLab } from "./TitleRowLab.tsx"

// Tests for TitleRowLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the heading at our level, all the cards, Explore all with our text, and the bare row.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves heading / level and the cards.
test("başlık seviyesi ve kartlar", () => {
  const s = renderTest(() => <TitleRowLab />)
  expect(s.get(".lab-main h3")!.textContent).toBe("Lab sırası")
  expect(s.all(".lab-main .m-tcard").length).toBe(8)
})

// Proves seeAll: our text, the event.
test("Hepsini gör olay verir", async () => {
  const s = renderTest(() => <TitleRowLab />)
  await s.click(".lab-main .m-trow-all")
  expect(s.get(".lab-log")!.textContent).toBe("tümü")
})

// Proves the parts: no pager, no Explore all.
test("parçalar kapanır", () => {
  const s = renderTest(() => <TitleRowLab />)
  expect(s.get(".lab-bare .m-trow-pager")).toBe(null)
  expect(s.get(".lab-bare .m-trow-all")).toBe(null)
})
