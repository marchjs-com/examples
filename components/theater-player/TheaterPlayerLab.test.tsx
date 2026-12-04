import { test, expect, renderTest } from "march/testing"
import { TheaterPlayerLab } from "./TheaterPlayerLab.tsx"

// Tests for TheaterPlayerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the chapters and the queue with our labels, the two-way theater mode, a queue pick, and a page
// with its parts turned off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves the side column: two chapters, two videos in the queue, our headings.
test("bölüm başlıkları ve kuyruk kendi başlıklarıyla", () => {
  const s = renderTest(() => <TheaterPlayerLab />)
  expect(s.all(".lab-main .m-th-chapter").length).toBe(2)
  expect(s.all(".lab-main .m-th-next").length).toBe(2)
  expect(s.sees("Kısımlar")).toBe(true)
  expect(s.sees("Sonra")).toBe(true)
})

// Proves bind:theater: the bar button turns theater mode on (the root class and the state line follow).
test("sinema modu düğmesi bind:theater'ı yazar", async () => {
  const s = renderTest(() => <TheaterPlayerLab />)
  await s.click(".lab-main .m-th-theater-btn")
  expect(s.get(".lab-main .m-th")!.classList.contains("is-theater")).toBe(true)
  expect(s.get(".lab-state")!.textContent!.startsWith("geniş: true")).toBe(true)
})

// Proves a queue pick and `parts`: picking the last video empties the queue; the bare page has no chapters, comments
// or theater button.
test("kuyruktan seçim; parts ile kapanan parçalar", async () => {
  const s = renderTest(() => <TheaterPlayerLab />)
  await s.click(s.all(".lab-main .m-th-next")[1]!)
  expect(s.all(".lab-main .m-th-next").length).toBe(0)
  expect(s.get(".lab-bare .m-th-chapters")).toBe(null)
  expect(s.get(".lab-bare .m-th-comments")).toBe(null)
  expect(s.get(".lab-bare .m-th-theater-btn")).toBe(null)
})
