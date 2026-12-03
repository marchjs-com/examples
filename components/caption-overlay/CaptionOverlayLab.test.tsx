import { test, expect, renderTest } from "march/testing"
import { CaptionOverlayLab } from "./CaptionOverlayLab.tsx"

// Tests for CaptionOverlayLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the cue shown at the playhead and the second language, language switching (including a right to
// left one), speaker chips and sound descriptions, the dictionary bubble and text to speech, inline meanings, live
// lines and the custom look.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <CaptionOverlayLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (a selector, or an element you pass), then lets the updates settle (await it).
// - s.flush(): lets pending reactive updates and lazy parts finish (await it after something opens asynchronously).
// - expect(x).toBe(y), toEqual, toContain, toBeTruthy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of CaptionOverlayLab.tsx with the overlay's own hooks (m-cap-…, m-spk-chip,
// m-gloss-…). The dictionary bubble is drawn in a layer outside the lab, so it is found with document.querySelector.

// Proves the active cue and the second language: at second 1 both lines show; the region is a polite live region
// with our label; switching to English leaves one line; Arabic gets its language attribute on the cue.
test("zamandaki satır, çift altyazı ve dil değişimi", async () => {
  const s = renderTest(() => <CaptionOverlayLab />)
  const lines = () => s.all(".lab-main .m-cap-flow .m-cap-text").map((c: Element) => c.textContent)
  expect(lines()).toEqual(["Merhaba, kahve hazır.", "Hello, the coffee is ready."])
  expect(s.get(".lab-main .m-cap")!.getAttribute("aria-live")).toBe("polite")
  expect(s.get(".lab-main .m-cap")!.getAttribute("aria-label")).toBe("Lab altyazısı")
  await s.click(".lab-lang")
  expect(lines()).toEqual(["Hello, the coffee is ready."])
  await s.click(".lab-lang")
  expect(s.get(".lab-main .m-cap-cue")!.getAttribute("lang")).toBe("ar")
})

// Proves SDH: after moving 4 seconds the speaker name becomes a chip and onCue reports the cue text; turning SDH off
// removes the chip.
test("SDH: konuşan çipi ve ses; kapatınca gizlenir", async () => {
  const s = renderTest(() => <CaptionOverlayLab />)
  await s.click(".lab-next")
  expect(s.get(".lab-main .m-spk-chip")!.textContent).toBe("AYŞE")
  expect(s.get(".lab-cue")!.textContent).toContain("Kim o?")
  await s.click(".lab-sdh")
  expect(s.get(".lab-main .m-spk-chip")).toBe(null)
})

// Proves the dictionary: tapping a word calls onWord and opens the bubble (the word is marked expanded and the
// meaning is "hello"); the bubble's speaker button speaks the word, the line's speaker button speaks the whole line,
// both with the language; and hints="inline" writes the meaning as ruby text.
test("sözlük: kelime anlam balonu açar, kelimeyi ve satırı seslendirir; satır içi anlamlar", async () => {
  const s = renderTest(() => <CaptionOverlayLab />)
  const word = s.all(".lab-main .m-cap-word")[0]!
  await s.click(word)
  await s.flush()
  expect(s.get(".lab-word")!.textContent).toBe("Kelime: Merhaba")
  expect(word.getAttribute("aria-expanded")).toBe("true")
  expect(document.querySelector(".m-gloss-text")!.textContent).toBe("hello")
  await s.click(document.querySelector(".m-gloss-say")!)
  expect(s.get(".lab-said")!.textContent).toBe("Seslendirilen: Merhaba (tr)")
  await s.click(s.get(".lab-main .m-cap-say")!)
  expect(s.get(".lab-said")!.textContent).toBe("Seslendirilen: Merhaba, kahve hazır. (tr)")
  expect(s.get(".lab-inline rt")!.textContent).toBe("hello")
})

// Proves live captions and the custom look: a pushed final line appears in the live overlay, and settings with
// position "top" gives the other overlay the is-top class.
test("canlı satırlar ve kendi görünüm", async () => {
  const s = renderTest(() => <CaptionOverlayLab />)
  await s.click(".lab-push")
  expect(s.get(".lab-live .m-cap-line")!.textContent).toBe("Canlı yayın başladı")
  expect(s.get(".lab-look .m-cap")!.classList.contains("is-top")).toBe(true)
})
