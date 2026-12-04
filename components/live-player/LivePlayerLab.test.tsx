import { test, expect, renderTest } from "march/testing"
import { LivePlayerLab } from "./LivePlayerLab.tsx"

// Tests for LivePlayerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the badge and the viewer count with our labels, the chat and its two-way toggle, and a recording
// with its parts turned off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves the labels: our badge text and the spoken viewer count.
test("rozet ve izleyici sayısı kendi metinleriyle", () => {
  const s = renderTest(() => <LivePlayerLab />)
  expect(s.get(".lab-main .m-lp-badge")!.textContent!.trim()).toBe("YAYINDA")
  expect(s.get(".lab-main .m-lp-viewers")!.getAttribute("aria-label")).toBe("1500 izleyici")
})

// Proves bind:chat: the chat shows, the bar button hides it and writes false back.
test("sohbet düğmesi bind:chat'i yazar", async () => {
  const s = renderTest(() => <LivePlayerLab />)
  expect(s.get(".lab-main .m-lp-chat")).toBeTruthy()
  await s.click(".lab-main .m-lp-chat-btn")
  expect(s.get(".lab-main .m-lp-chat")).toBe(null)
  expect(s.get(".lab-state")!.textContent).toBe("sohbet: false")
})

// Proves live={false} and `parts`: a recording has no badge, no viewers and no chat.
test("kayıt: rozet, izleyici ve sohbet yok", () => {
  const s = renderTest(() => <LivePlayerLab />)
  expect(s.get(".lab-bare .m-lp-badge")).toBe(null)
  expect(s.get(".lab-bare .m-lp-viewers")).toBe(null)
  expect(s.get(".lab-bare .m-lp-chat")).toBe(null)
})
