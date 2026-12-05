// Tests for FeatureBeaconLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FeatureBeaconLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text or has it as its accessible name: the dot is a button
//   named by labels.dot ("Yeni: Temalar"). The tip lives in a layer (a Portal); the screen looks there too.
// - s.wait(() => …) waits until something is true; s.sees(text) checks the page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FeatureBeaconLab } from "./FeatureBeaconLab.tsx"

// The dot opens the tip with our texts; "Anladım" closes it, onSeen runs and the dot goes away.
test("nokta ipucunu açar, anlayınca kaybolur", async () => {
  const s = renderTest(() => <FeatureBeaconLab />)
  await s.click("Yeni: Temalar")
  expect(s.sees("Gece mavisi ve 11 yeni tema geldi.")).toBe(true)
  await s.click("Anladım")
  await s.flush()
  expect(s.sees("Son: görüldü lab-themes")).toBe(true)
  expect(s.find("Yeni: Temalar")).toBe(null)
})

// "Temalara bak" (onLearnMore) runs the hook; the seen state is ours, so "Noktaları geri getir" brings the dot back.
test("daha fazla bilgi ve geri getirme", async () => {
  const s = renderTest(() => <FeatureBeaconLab />)
  await s.click("Yeni: Temalar")
  await s.click("Temalara bak")
  await s.flush()
  expect(s.find("Yeni: Temalar")).toBe(null)
  await s.click("Noktaları geri getir")
  expect(s.find("Yeni: Temalar")).toBeTruthy()
})

// The second beacon hangs on the Share button (target): its dot sits on an overlay beside the button, never inside it.
test("hedefe asılan nokta", async () => {
  const s = renderTest(() => <FeatureBeaconLab />)
  await s.wait(() => s.find("Yeni: Bağlantıyla paylaş"), { timeout: 1000 })
  expect(s.get("#lab-share .m-beacon-dot")).toBe(null)
  expect(s.find("Yeni: Bağlantıyla paylaş")?.closest(".m-beacon-on")).toBeTruthy()
})
