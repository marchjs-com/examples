import { test, expect, renderTest } from "march/testing"
import { TeleprompterLab } from "./TeleprompterLab.tsx"

// Tests for TeleprompterLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our names, the scene note, play / pause written back, and the bare prompter.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels and the [note] line.
test("own name and a scene note", () => {
  const s = renderTest(() => <TeleprompterLab />)
  expect(s.get(".lab-prompter")!.getAttribute("aria-label")).toBe("Lab prompter")
  expect(s.get(".lab-main .m-tp-note-pill")!.textContent).toBe("note")
})

// Proves onPlayingChange: the play button writes "playing" back.
test("play is written back", async () => {
  const s = renderTest(() => <TeleprompterLab />)
  await s.click(".lab-main .m-tp-play")
  expect(s.get(".lab-state")!.textContent!.includes("playing")).toBeTruthy()
})

// Proves controls={false} and marker={false}.
test("bare prompter", () => {
  const s = renderTest(() => <TeleprompterLab />)
  expect(s.get(".lab-bare .m-tp-bar")).toBe(null)
  expect(s.get(".lab-bare .m-tp-marker")).toBe(null)
})
