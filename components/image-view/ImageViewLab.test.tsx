import { test, expect, renderTest } from "march/testing"
import { ImageViewLab } from "./ImageViewLab.tsx"

// Tests for ImageViewLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the first draw, the backslash key showing the original, the split and side-by-side comparisons, and
// the zoom switch and the API.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <ImageViewLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector): querySelector inside the rendered component. s.find(text) returns the element showing a text,
//   s.sees(text) is true when that text is on screen.
// - s.wait(predicate, { timeout }) waits until a condition is true (the photo is decoded and drawn asynchronously).
// - s.click(target): clicks an element by its text, a selector or an element, then lets the reactive updates settle.
// - expect(x).toBe(y), not.toContain, toBeTruthy…: the assertions, as in Jest or Vitest.

// Proves the first draw: after the photo is decoded and rendered, onRender has fired and the log says "çizim: var".
// The wait gives the asynchronous decode up to three seconds.
test("açılınca fotoğraf çizilir", async () => {
  const s = renderTest(() => <ImageViewLab />)
  await s.wait(() => s.sees("çizim: var"), { timeout: 3000 })
  expect(s.sees("çizim: var")).toBe(true)
})

// Proves hold-to-compare: while the backslash key is down the view shows the original (the "is-original" class is on),
// and when the key comes up the edit returns.
test("\\ tuşu basılıyken asıl görünür, bırakınca düzenleme döner", async () => {
  const s = renderTest(() => <ImageViewLab />)
  const view = s.get(".lab-view")!
  expect(view.className).not.toContain("is-original")
  view.dispatchEvent(new KeyboardEvent("keydown", { key: "\\", bubbles: true }))
  expect(view.className).toContain("is-original")
  view.dispatchEvent(new KeyboardEvent("keyup", { key: "\\", bubbles: true }))
  expect(view.className).not.toContain("is-original")
})

// Proves the comparison modes: with "hold" there is no before / after divider (".m-ba"), picking "Ayırıcı" (divider)
// adds it, and "Yan yana" (side by side) shows the edited side with our label "Yeni" (new).
test("Ayırıcı seçilince önce / sonra ayırıcısı çıkar", async () => {
  const s = renderTest(() => <ImageViewLab />)
  expect(s.get(".m-ba")).toBe(null)
  await s.click("Ayırıcı")
  expect(s.get(".m-ba")).not.toBe(null)
  await s.click("Yan yana")
  expect(s.sees("Yeni")).toBe(true)
})

// Proves zoom and the API: there is no zoom view until the "Yakınlaştır" (zoom) switch is on, then ZoomPan wraps the
// image; the "Aslını göster" button calls the view's API and the original is shown.
test("Yakınlaştır açılınca ZoomPan gelir; Aslını göster API ile aslı açar", async () => {
  const s = renderTest(() => <ImageViewLab />)
  expect(s.get(".m-zp")).toBe(null)
  await s.click(s.find("Yakınlaştır")!.closest("label")!.querySelector("[role=switch]")!)
  expect(s.get(".lab-view .m-zp")).not.toBe(null)
  await s.click("Aslını göster")
  expect(s.get(".lab-view")!.className).toContain("is-original")
})
