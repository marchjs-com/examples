import { test, expect, renderTest } from "march/testing"
import { TimedCommentsLab } from "./TimedCommentsLab.tsx"

// Tests for TimedCommentsLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the pins and their accessible names, seeking from a pin, the popup while playing, the custom
// waveform slot, the add field, and the comment added at the current time.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <TimedCommentsLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.type(input, text): types into an input and returns it; s.press(key, el) sends a key press to an element.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of TimedCommentsLab.tsx with the component's own class hooks (m-tc-…).

// Proves the pins: the group has the label we gave ("Notlar" = notes), a pin is found by its accessible name built from
// the template ("Bora (50 sn): Orta"), and pressing it calls onSeek with 50 and leaves the lab state "50 3"
// (playhead 50, three comments).
test("iğneler kendi adlarıyla; basınca onSeek o ana gider", async () => {
  const s = renderTest(() => <TimedCommentsLab />)
  expect(s.get(".lab-main .m-tc-pins")?.getAttribute("aria-label")).toBe("Notlar")
  await s.click("Bora (50 sn): Orta")
  expect(s.get(".lab-state")?.textContent).toBe("50 3")
})

// Proves the popup rule: before playing nothing is popped; after "playing" starts and the playhead moves past the
// 50 s note by normal progress (not by a seek jump), that note's popup opens. A jump must not trigger it.
test("çalarken o andaki not açılır (atlamada değil)", async () => {
  const s = renderTest(() => <TimedCommentsLab />)
  await s.click(".lab-play")
  expect(s.get(".lab-main .m-tc-spot.is-popped")).toBe(null)
  await s.click(".lab-play")
  expect(s.get(".lab-main .m-tc-spot.is-popped")?.textContent).toContain("Orta")
})

// Proves two slots: our own waveform node renders inside the main component, and the add field exists only where
// requested (the grouped one has add={false}, the main one has add).
test("kendi dalga yuvası; alan yalnız istenen bileşende", async () => {
  const s = renderTest(() => <TimedCommentsLab />)
  expect(s.get(".lab-main .lab-wave")).toBeTruthy()
  expect(s.get(".lab-group .m-tc-add")).toBe(null)
  expect(s.get(".lab-main .m-tc-add")).toBeTruthy()
})

// Proves onAdd: typing in the field and pressing Enter adds a comment at the time typing began, so the state shows the
// playhead (still 0) and four comments.
test("yorum alanı yazmaya başlanan ana not ekler", async () => {
  const s = renderTest(() => <TimedCommentsLab />)
  const box = await s.type(s.get(".lab-main input.m-tc-field")!, "Yeni not")
  await s.press("Enter", box)
  expect(s.get(".lab-state")?.textContent).toBe("0 4")
})
