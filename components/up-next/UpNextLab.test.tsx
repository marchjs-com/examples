import { test, expect, renderTest } from "march/testing"
import { UpNextLab } from "./UpNextLab.tsx"

// Tests for UpNextLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our texts and the countdown line, Play now and Cancel, and a card with every part off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels: our heading, the countdown written by our function, the buttons' texts.
test("kendi metinler ve geri sayım", () => {
  const s = renderTest(() => <UpNextLab />)
  expect(s.sees("Sonraki")).toBe(true)
  expect(s.get(".lab-full .m-upnext-count")!.textContent).toBe("20 sn")
  expect(s.get(".lab-full .m-upnext-play")!.textContent).toBe("Hemen")
})

// Proves the events: Play now gives the item, Cancel calls onCancel.
test("Hemen ve İptal olay verir", async () => {
  const s = renderTest(() => <UpNextLab />)
  await s.click(".lab-full .m-upnext-play")
  expect(s.get(".lab-log")!.textContent).toBe("oynat: Mektup")
  await s.click(".lab-full .m-upnext-cancel")
  expect(s.get(".lab-log")!.textContent).toBe("vazgeç")
})

// Proves the parts: no image, no synopsis, no bar, no cancel button.
test("parçalar kapanır", () => {
  const s = renderTest(() => <UpNextLab />)
  for (const sel of [".m-upnext-img", ".m-upnext-desc", ".m-upnext-bar", ".m-upnext-cancel"]) expect(s.get(".lab-bare " + sel)).toBe(null)
})
