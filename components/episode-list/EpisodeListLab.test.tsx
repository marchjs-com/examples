import { test, expect, renderTest } from "march/testing"
import { EpisodeListLab } from "./EpisodeListLab.tsx"

// Tests for EpisodeListLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the rows of the chosen season with our minute text, a pick, and the bare list.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves the season's rows and labels.minutes.
test("sezonun satırları, kendi dakika metni", () => {
  const s = renderTest(() => <EpisodeListLab />)
  expect(s.all(".lab-main .m-epl-row").length).toBe(2)
  expect(s.sees("10 dakika")).toBe(true)
})

// Proves onPick: a press on the second row reports it.
test("satıra basmak onPick verir", async () => {
  const s = renderTest(() => <EpisodeListLab />)
  await s.click(s.all(".lab-main .m-epl-row")[1]!)
  expect(s.get(".lab-state")!.textContent).toBe("sezon 1 · seçildi: İki")
})

// Proves the parts: no thumbnails, no picker, no synopsis.
test("parçalar kapanır", () => {
  const s = renderTest(() => <EpisodeListLab />)
  expect(s.get(".lab-bare .m-epl-thumb")).toBe(null)
  expect(s.get(".lab-bare .m-epl-seasons")).toBe(null)
  expect(s.get(".lab-bare .m-epl-synopsis")).toBe(null)
})
