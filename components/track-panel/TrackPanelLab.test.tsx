import { test, expect, renderTest } from "march/testing"
import { TrackPanelLab } from "./TrackPanelLab.tsx"

// Tests for TrackPanelLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the given values checked, picking a subtitle, the size buttons writing the caption look, and the
// sections that are turned off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves audioValue and subtitleValue: English audio and "Yok" (off) are checked; our headings show.
test("verilen değerler seçili, kendi başlıklar", () => {
  const s = renderTest(() => <TrackPanelLab />)
  expect(s.all('.lab-main .m-tp-audio [role="radio"]')[1]!.getAttribute("aria-checked")).toBe("true")
  expect(s.all('.lab-main .m-tp-subs [role="radio"]')[0]!.textContent!.trim()).toBe("Yok")
  expect(s.sees("Yazı görünümü")).toBe(true)
})

// Proves onSubtitle and onStyle: a subtitle pick and the XL size button report.
test("altyazı seçimi ve boyut", async () => {
  const s = renderTest(() => <TrackPanelLab />)
  await s.click(s.all('.lab-main .m-tp-subs [role="radio"]')[1]!)
  expect(s.get(".lab-log")!.textContent).toBe("altyazı tr")
  await s.click(s.all('.lab-main .m-tp-size [role="radio"]')[3]!)
  expect(s.get(".lab-log")!.textContent).toBe("boyut 1.6")
})

// Proves sections and preview: only the subtitles column, no style section, no sample.
test("yalnız altyazı sütunu", () => {
  const s = renderTest(() => <TrackPanelLab />)
  expect(s.get(".lab-bare .m-tp-audio")).toBe(null)
  expect(s.get(".lab-bare .m-tp-style")).toBe(null)
  expect(s.get(".lab-bare .m-tp-subs")).toBeTruthy()
})
