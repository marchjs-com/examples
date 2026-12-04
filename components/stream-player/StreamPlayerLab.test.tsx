import { test, expect, renderTest } from "march/testing"
import { StreamPlayerLab } from "./StreamPlayerLab.tsx"

// Tests for StreamPlayerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the top bar with our labels, the item given by `current`, the panels' buttons and their panels,
// the back callback, and a player with every part turned off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of StreamPlayerLab.tsx with StreamPlayer's own m-sp-* classes.

// Proves the top bar and `current`: the series name, the second episode (current="s1e2") and our back label.
test("üst çubuk: dizi, current ile seçilen bölüm, kendi geri metni", async () => {
  const s = renderTest(() => <StreamPlayerLab />)
  expect(s.get(".lab-main .m-sp-series")!.textContent).toBe("Lab dizisi")
  expect(s.get(".lab-main .m-sp-episode")!.textContent).toBe("S1 · B2 Mektup")
  expect(s.get(".lab-main .m-sp-back")!.getAttribute("aria-label")).toBe("Geri dön")
  await s.click(".lab-main .m-sp-back")
  expect(s.get(".lab-log")!.textContent).toBe("geri")
})

// Proves the panels: the episodes button (our label) opens EpisodeList with the season picker; the tracks button
// swaps it for TrackPanel.
test("bölümler ve dil paneli çubuktaki düğmelerle açılır", async () => {
  const s = renderTest(() => <StreamPlayerLab />)
  expect(s.get(".lab-main .m-sp-episodes-btn")!.getAttribute("aria-label")).toBe("Bölüm listesi")
  await s.click(".lab-main .m-sp-episodes-btn")
  expect(s.get(".lab-main .m-sp-panel .m-epl")).toBeTruthy()
  await s.click(".lab-main .m-sp-tracks-btn")
  expect(s.get(".lab-main .m-sp-panel .m-tp")).toBeTruthy()
})

// Proves `parts`: the bare player has no top bar, no panel buttons and no buffering veil, but keeps VideoPlayer's bar.
test("parts ile her parça kapanır", () => {
  const s = renderTest(() => <StreamPlayerLab />)
  expect(s.get(".lab-bare .m-sp-top")).toBe(null)
  expect(s.get(".lab-bare .m-sp-episodes-btn")).toBe(null)
  expect(s.get(".lab-bare .m-buf")).toBe(null)
  expect(s.get(".lab-bare .m-vp-bar")).toBeTruthy()
})
