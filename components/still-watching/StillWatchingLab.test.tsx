import { test, expect, renderTest } from "march/testing"
import { StillWatchingLab } from "./StillWatchingLab.tsx"

// Tests for StillWatchingLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the question from our function, the two buttons' events, and a plain prompt without an image.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.question and the alert dialog role.
test("soru kendi fonksiyonumuzdan", () => {
  const s = renderTest(() => <StillWatchingLab />)
  expect(s.get(".lab-own .m-still-q")!.textContent).toBe("Lab hâlâ açık mı?")
  expect(s.get(".lab-own .m-still-veil")!.getAttribute("role")).toBe("alertdialog")
})

// Proves the events: Evet → onContinue, Hayır → onExit.
test("Evet ve Hayır olay verir", async () => {
  const s = renderTest(() => <StillWatchingLab />)
  await s.click(".lab-own .m-still-continue")
  expect(s.get(".lab-log")!.textContent).toBe("devam")
  await s.click(".lab-own .m-still-exit")
  expect(s.get(".lab-log")!.textContent).toBe("çık")
})

// Proves image is optional: the plain prompt draws no still.
test("görselsiz perde", () => {
  const s = renderTest(() => <StillWatchingLab />)
  expect(s.get(".lab-plain .m-still-img")).toBe(null)
})
