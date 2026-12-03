import { test, expect, renderTest } from "march/testing"
import { ZoomPanLab } from "./ZoomPanLab.tsx"

// Tests for ZoomPanLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the bound zoom value and onZoom, the keyboard shortcuts, your own texts and turning the bar off, and
// the pixel grid opened through the API.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or presses keys.
// - renderTest(() => <ZoomPanLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector): querySelector inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.press(key, target): sends a key press to an element. s.flush(n): waits for pending updates (n frames; the zoom
//   animation needs a few).
// - s.find(text) returns the element showing a text; s.sees(text) is true when it is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy…: the assertions, as in Jest or Vitest.

// Proves the bound zoom: the "2×" button assigns 2 to $zoom, the readout shows 200 %, onZoom fired (the "olay:" counter
// is shown), and the percentage control in the bar speaks the same value.
test("zoom değeri görünümü büyütür ve onZoom haber verir", async () => {
  const s = renderTest(() => <ZoomPanLab />)
  await s.click("2×")
  expect(s.sees("oran: 200")).toBe(true)
  expect(s.sees("olay:")).toBe(true)
  expect(s.get(".lab-zoom .m-zp-pct")!.getAttribute("aria-label")).toContain("200")
})

// Proves the keys on the view: "1" goes to actual size (100 %), "+" zooms in one step (125 %), and "0" fits the content, so
// the fit button in the bar is pressed.
test("tuşlar: 1 gerçek boyut, + yaklaştırır, 0 sığdırır", async () => {
  const s = renderTest(() => <ZoomPanLab />)
  const view = s.get(".lab-zoom .m-zp-view")!
  await s.press("1", view)
  expect(s.sees("oran: 100")).toBe(true)
  await s.press("+", view)
  expect(s.sees("oran: 125")).toBe(true)
  await s.press("0", view)
  expect(s.get(".lab-zoom .m-zp-bar [aria-label=Tamamı]")!.getAttribute("aria-pressed")).toBe("true")
})

// Proves our own texts and the bar switch: the view carries our name and spoken role ("büyüteç" = magnifier), the zoom-in
// button carries our text "Yaklaş", and turning the "Çubuk" (bar) switch off removes the bar.
test("kendi metinler ve çubuk kapatma", async () => {
  const s = renderTest(() => <ZoomPanLab />)
  const view = s.get(".lab-zoom .m-zp-view")!
  expect(view.getAttribute("aria-label")).toBe("Portre")
  expect(view.getAttribute("aria-roledescription")).toBe("büyüteç")
  expect(s.get(".lab-zoom [aria-label=Yaklaş]")).toBeTruthy()
  await s.click(s.find("Çubuk")!.closest("label")!.querySelector("[role=switch]")!)
  expect(s.get(".lab-zoom .m-zp-bar")).toBe(null)
})

// Proves the API and the grid: with motion off ("Hareketsiz") the zoom lands at once; "API: 10×" calls zoomTo(10), which
// is past the 8x threshold, so the view gets the "is-grid" class (the pixel grid is on).
test("API ile 10× piksel ızgarasını açar", async () => {
  const s = renderTest(() => <ZoomPanLab />)
  await s.click(s.find("Hareketsiz")!.closest("label")!.querySelector("[role=switch]")!)
  await s.click("API: 10×")
  await s.flush(4)
  expect(s.get(".lab-zoom .m-zp-view")!.className).toContain("is-grid")
})
