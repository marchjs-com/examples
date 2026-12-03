import { test, expect, renderTest } from "march/testing"
import { ImageHistogramLab } from "./ImageHistogramLab.tsx"

// Tests for ImageHistogramLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the histogram as an accessible image with our own summary, the clip buttons as pressed buttons that
// call onClip, and the view mode showing up as a class.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks.
// - renderTest(() => <ImageHistogramLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector): querySelector inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain…: the assertions, as in Jest or Vitest.

// Proves the accessible name: the histogram is an image (role="img") whose label is the name we gave plus our own summary
// text, so a screen reader hears the tones in words.
test("histogram bir resim; adı kendi özetimizle okunur", () => {
  const s = renderTest(() => <ImageHistogramLab />)
  const img = s.get(".lab-hist [role=img]")!
  expect(img.getAttribute("aria-label")).toContain("Laboratuvar histogramı: ara tonlar %")
})

// Proves the clip buttons: the highlights button starts not pressed, carries our own name ("Patlayan uçlar"), becomes
// pressed after a click, and onClip fired (the log reads "son düğme: parlak açık").
test("kırpılma üçgenleri basılı düğmeler; basınca onClip çalışır", async () => {
  const s = renderTest(() => <ImageHistogramLab />)
  const high = s.get(".lab-hist .m-ih-clip-high")!
  expect(high.getAttribute("aria-pressed")).toBe("false")
  expect(high.getAttribute("aria-label")).toContain("Patlayan uçlar")
  await s.click(high)
  expect(s.get(".lab-hist .m-ih-clip-high")!.getAttribute("aria-pressed")).toBe("true")
  expect(s.sees("son düğme: parlak açık")).toBe(true)
})

// Proves the view switch: choosing "Kanallar" (channels) adds the "m-ih-channels" class to the root, so the styles for
// that mode apply.
test("görünüm değişince kök sınıfı değişir", async () => {
  const s = renderTest(() => <ImageHistogramLab />)
  await s.click("Kanallar")
  expect(s.get(".lab-hist")!.className).toContain("m-ih-channels")
  expect(s.sees("görünüm: channels")).toBe(true)
})
