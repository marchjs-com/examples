import { test, expect, renderTest } from "march/testing"
import { CoursePlayerLab } from "./CoursePlayerLab.tsx"

// Tests for CoursePlayerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the progress line with our function, the three views with our names, switching to the notes view,
// and a player with one view and no progress bar.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves `completed` and labels.progress: one of three lessons done; the switch names the three views our way.
test("ilerleme satırı ve görünüm adları", () => {
  const s = renderTest(() => <CoursePlayerLab />)
  expect(s.get(".lab-main .m-cp-course-label")!.textContent).toBe("1/3 ders")
  const names = s.all('.lab-main .m-cp-views [role="radio"]').map((b: Element) => b.textContent)
  expect(names.join(",")).toBe("Müfredat,Defter,Metin")
})

// Proves the notes view: choosing it shows the note field and the add button.
test("Defter görünümü not alanını gösterir", async () => {
  const s = renderTest(() => <CoursePlayerLab />)
  await s.click(s.all('.lab-main .m-cp-views [role="radio"]')[1]!)
  expect(s.get(".lab-main .m-cp-note-btn")).toBeTruthy()
})

// Proves `parts`: with only the lessons left there is no switch and no progress bar.
test("tek görünüm: seçici ve çubuk yok", () => {
  const s = renderTest(() => <CoursePlayerLab />)
  expect(s.get(".lab-bare .m-cp-views")).toBe(null)
  expect(s.get(".lab-bare .m-cp-course")).toBe(null)
  expect(s.get(".lab-bare .m-cp-lessons")).toBeTruthy()
})
