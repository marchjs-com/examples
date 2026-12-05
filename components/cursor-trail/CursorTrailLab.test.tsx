// Tests for CursorTrailLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CursorTrailLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) / s.all(selector) find elements; we scope them to `.lab-trail` because the page may hold other
//   copies. s.click("text") clicks a button or a switch's label; s.dispose() removes the Lab.
// - The trail is off under reduced motion, and the test browser may ask for it: setReducedMotion(false) (march/motion)
//   pins it for the test and setReducedMotion(null) gives the choice back to the browser at the end.
// - We never wait for the trail to move (that is timing); we check the pieces that are drawn and the active state a
//   mouse move turns on.
// To adapt them: copy one test, change the control you click or the expected count.
import { test, expect, renderTest } from "march/testing"
import { setReducedMotion } from "march/motion"
import { CursorTrailLab } from "./CursorTrailLab.tsx"

// The area wraps our content; the trail layer is decoration (aria-hidden) with `count` dots.
test("alan ve süs katmanı: 12 nokta", () => {
  setReducedMotion(false)
  const s = renderTest(() => <CursorTrailLab />)
  expect(s.sees("Fareyi bu alanda gezdir")).toBe(true)
  const layer = s.get(".lab-trail .lab-area .m-trail-layer")!
  expect(layer.getAttribute("aria-hidden")).toBe("true")
  expect(s.all(".lab-trail .lab-area .m-trail-dot").length).toBe(12)
  s.dispose()
  setReducedMotion(null)
})

// A mouse move over the area wakes the trail up; "Şerit" swaps the dots for one ribbon (an SVG polyline).
test("fare hareketi izi uyandırır, şerit türü", async () => {
  setReducedMotion(false)
  const s = renderTest(() => <CursorTrailLab />)
  const area = s.get(".lab-trail .lab-area")!
  area.dispatchEvent(new PointerEvent("pointermove", { pointerType: "mouse", clientX: 40, clientY: 40, bubbles: true }))
  await s.flush()
  expect(s.get(".lab-trail .lab-area .m-trail-layer")!.classList.contains("is-active")).toBe(true)
  await s.click("Şerit")
  expect(s.all(".lab-trail .lab-area .m-trail-dot").length).toBe(0)
  expect(s.get(".lab-trail .lab-area polyline")).toBeTruthy()
  s.dispose()
  setReducedMotion(null)
})

// motion={false} (our "Hareket" switch) removes every piece: the content stays, the decoration is gone.
test("hareket kapalıyken iz yok", async () => {
  setReducedMotion(false)
  const s = renderTest(() => <CursorTrailLab />)
  await s.click("Hareket")
  expect(s.all(".lab-trail .lab-area .m-trail-dot").length).toBe(0)
  expect(s.sees("Fareyi bu alanda gezdir")).toBe(true)
  s.dispose()
  setReducedMotion(null)
})
