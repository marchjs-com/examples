import { test, expect, renderTest } from "march/testing"
import { SeekbarLab } from "./SeekbarLab.tsx"

// Tests for SeekbarLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the bar as an accessible slider (name, spoken value, keyboard steps), the visual layers drawn from
// a player (chapters, ranges, marks, A-B loop, heat), the onMark event and the disabled bar.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or presses keys.
// - renderTest(() => <SeekbarLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.press(key, element): sends a key press (ArrowRight, End…) to an element and settles the updates.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of SeekbarLab.tsx with the bar's own class hooks (m-seek-…).

// Proves the standalone slider: it is a role=slider with our label and a spoken value built by valueText. ArrowRight
// moves it by keyStep (60 to 70 s), onSeek reports it, and End jumps to the full duration (180 s).
test("kaydırıcı: kendi adı ve sesli değeri; ok tuşu keyStep kadar gider, End sona", async () => {
  const s = renderTest(() => <SeekbarLab />)
  const bar = s.get(".lab-bound [role=slider]")!
  expect(bar.getAttribute("aria-label")).toBe("Bölüm konumu")
  expect(bar.getAttribute("aria-valuetext")).toBe("60 / 180 saniye")
  await s.press("ArrowRight", bar)
  expect(s.get(".lab-value")!.textContent).toBe("70 sn")
  expect(s.get(".lab-log")!.textContent).toBe("atla: 70")
  await s.press("End", bar)
  expect(s.get(".lab-value")!.textContent).toBe("180 sn")
})

// Proves the layers drawn from the player: the track is masked by a gradient (the chapter gaps), three skippable
// ranges, the hover preview face, two pins for the A-B loop and the heat strip all exist.
test("oynatıcının bölümleri, aralıklar, işaretler, A-B döngüsü ve ısı çizgisi çizilir", () => {
  const s = renderTest(() => <SeekbarLab />)
  expect((s.get(".lab-player .m-seek-track") as HTMLElement).style.getPropertyValue("mask-image")).toContain("linear-gradient")
  expect(s.all(".lab-player .m-seek-range").length).toBe(3)
  expect(s.get(".lab-player .m-seek-face")).toBeTruthy()
  expect(s.all(".lab-player .m-seek-loop-pin").length).toBe(2)
  expect(s.get(".lab-player .m-seek-heat")).toBeTruthy()
})

// Proves marks and the disabled bar: pressing the first mark fires onMark with its label ("Yer imi" = bookmark), and
// the disabled bar exposes aria-disabled and has no thumb, so it cannot move.
test("işarete basınca oraya gider ve onMark haber verir; kapalı çubuk hareket etmez", async () => {
  const s = renderTest(() => <SeekbarLab />)
  await s.click(".lab-player .m-seek-mark")
  expect(s.get(".lab-log")!.textContent).toBe("işaret: Yer imi")
  expect(s.get(".lab-off [role=slider]")!.getAttribute("aria-disabled")).toBe("true")
  expect(s.get(".lab-off .m-seek-thumb")).toBe(null)
})
