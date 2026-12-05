// Tests for SpiritLevelLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SpiritLevelLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button with that text and waits for the view to update; s.get(selector) returns an
//   element, scoped here with the Lab's classes (.lab-own, .lab-bar, .lab-device).
// - No test needs real motion sensors: the first levels get our own angles, and the sensor level is switched to its
//   drawn stand-in with the panel's "Denemeye geç" button (that panel is there whether or not the browser has sensors).
// - Nothing waits for an animation: the readout text and classes change at once.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SpiritLevelLab } from "./SpiritLevelLab.tsx"

const read = (s: { get(sel: string): Element | null }) => s.get(".lab-spirit .lab-own .m-spirit-read")!.textContent

// Level at 0°: our word "Dümdüz"; tilted by 2°: the degrees, the is-level class goes and onLevel(false) runs.
test("kendi açılarımız: düz, eğik, yine düz", async () => {
  const s = renderTest(() => <SpiritLevelLab />)
  expect(read(s)).toBe("Dümdüz")
  expect(s.get(".lab-spirit .lab-own")!.classList.contains("is-level")).toBe(true)
  await s.click("Sağı indir")
  await s.flush()
  expect(read(s)).toBe("2.0° · 0.0°")
  expect(s.get(".lab-spirit .lab-own")!.classList.contains("is-level")).toBe(false)
  expect(s.sees("Son: eğik")).toBe(true)
  await s.click("Düzle")
  await s.flush()
  expect(read(s)).toBe("Dümdüz")
  expect(s.sees("Son: düz")).toBe(true)
  s.dispose()
})

// variant="bar" draws the tube; readout={false} leaves the degrees out.
test("tüp terazi ve kapalı derece satırı", () => {
  const s = renderTest(() => <SpiritLevelLab />)
  expect(s.get(".lab-spirit .lab-bar")!.classList.contains("is-bar")).toBe(true)
  expect(s.get(".lab-spirit .lab-bar .m-spirit-read")).toBe(null)
  s.dispose()
})

// The sensor level offers the stand-in in our words; after the switch it is a focusable demo with our hint.
test("algılayıcı yoksa denemeye geçilir", async () => {
  const s = renderTest(() => <SpiritLevelLab />)
  await s.click("Denemeye geç")
  await s.flush()
  const root = s.get(".lab-spirit .lab-device")!
  expect(root.classList.contains("is-demo")).toBe(true)
  expect(root.querySelector(".m-spirit-face")!.getAttribute("tabindex")).toBe("0")
  expect(root.textContent).toContain("Deneme: sürükleyerek eğin.")
  s.dispose()
})
