import { test, expect, renderTest } from "march/testing"
import { SkipButtonLab } from "./SkipButtonLab.tsx"

// Tests for SkipButtonLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our text for the intro, the press that jumps to the range's end, hide, and a range's own label.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels and onSkip: the intro pill says our text; pressing it jumps to 30 and the pill goes away.
test("kendi metin; basınca aralığın sonuna atlar", async () => {
  const s = renderTest(() => <SkipButtonLab />)
  expect(s.get(".lab-intro .m-skip-text")!.textContent).toBe("Açılışı geç")
  await s.click(".lab-intro .m-skip-btn")
  expect(s.get(".lab-log")!.textContent).toBe("t=30 · atlandı: intro")
  expect(s.get(".lab-intro .m-skip-btn")).toBe(null)
})

// Proves hide and a range's own label: credits never show; the custom range shows its label.
test("hide jeneriği gizler; aralığın kendi metni", () => {
  const s = renderTest(() => <SkipButtonLab />)
  expect(s.get(".lab-hidden .m-skip-btn")).toBe(null)
  expect(s.get(".lab-custom .m-skip-text")!.textContent).toBe("Soğuk açılışı geç")
})
