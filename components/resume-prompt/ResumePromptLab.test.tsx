import { test, expect, renderTest } from "march/testing"
import { ResumePromptLab } from "./ResumePromptLab.tsx"

// Tests for ResumePromptLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our texts with the formatted time, both events, and a prompt without a bar.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.resume receives the formatted time (75 s → 1:15).
test("devam düğmesi biçimlenmiş zamanla", () => {
  const s = renderTest(() => <ResumePromptLab />)
  expect(s.get(".lab-full .m-resume-go")!.textContent).toBe("Devam: 1:15")
  expect(s.get(".lab-full .m-resume-restart")!.textContent).toBe("Sıfırdan")
})

// Proves the events: Devam gives the position, Sıfırdan calls onRestart.
test("iki seçim olay verir", async () => {
  const s = renderTest(() => <ResumePromptLab />)
  await s.click(".lab-full .m-resume-go")
  expect(s.get(".lab-log")!.textContent).toBe("devam 75")
  await s.click(".lab-full .m-resume-restart")
  expect(s.get(".lab-log")!.textContent).toBe("baştan")
})

// Proves progress={false}: no watched bar.
test("çizgisiz istem", () => {
  const s = renderTest(() => <ResumePromptLab />)
  expect(s.get(".lab-plain .m-resume-progress")).toBe(null)
})
