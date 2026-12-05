// Tests for DeviceCompassLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DeviceCompassLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button with that text and waits for the view to update; s.get(selector) returns an
//   element, scoped here with the Lab's classes (.lab-own, .lab-device).
// - The guide line is `.m-dcompass-guide` (a polite status); it is hidden when there is no bearing.
// - No test needs a real compass: the first one gets our own heading, the sensor one is switched to its stand-in with
//   the panel's "Denemeye geç" button (the panel is there whether or not the browser has sensors).
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DeviceCompassLab } from "./DeviceCompassLab.tsx"

const guide = (s: { get(sel: string): Element | null }) => s.get(".lab-dcompass .lab-own .m-dcompass-guide") as HTMLElement

// Facing north with the target east: "90° sağa dön"; facing 88°: within 5°, "Rotadasın!" and onHeading saw 88.
test("hedefe yönlendirir, rotaya gelince söyler", async () => {
  const s = renderTest(() => <DeviceCompassLab />)
  expect(guide(s).textContent).toBe("90° sağa dön")
  await s.click("Doğuya bak")
  await s.flush()
  expect(guide(s).textContent).toBe("Rotadasın!")
  expect(guide(s).classList.contains("is-on")).toBe(true)
  expect(s.sees("Yön: 88°")).toBe(true)
  await s.click("Güneybatıya bak")
  await s.flush()
  expect(guide(s).textContent).toBe("135° sola dön")
  s.dispose()
})

// bearing={null}: no target, so the guide line is hidden.
test("hedef yokken yönlendirme satırı gizli", async () => {
  const s = renderTest(() => <DeviceCompassLab />)
  expect(guide(s).hidden).toBe(false)
  await s.click("Hedefi kaldır")
  await s.flush()
  expect(guide(s).hidden).toBe(true)
  s.dispose()
})

// The sensor compass offers the stand-in in our words; after the switch the dial takes focus and shows our hint.
test("algılayıcı yoksa denemeye geçilir", async () => {
  const s = renderTest(() => <DeviceCompassLab />)
  await s.click("Denemeye geç")
  await s.flush()
  const root = s.get(".lab-dcompass .lab-device")!
  expect(root.classList.contains("is-demo")).toBe(true)
  expect(root.querySelector(".m-dcompass-dial")!.getAttribute("tabindex")).toBe("0")
  expect(root.textContent).toContain("Deneme: sürükleyerek döndürün.")
  s.dispose()
})
