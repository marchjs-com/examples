// Tests for VectorPlayerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <VectorPlayerLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button with that text or accessible name: the player's play button is named by
//   labels.play / labels.pause ("Oynat" / "Duraklat").
// - s.get(selector) looks in the whole page, so every selector starts with the Lab's class `.lab-vec`.
// - No test waits for the animation clock: the Lab has autoplay={false} and poster={0}, and bind:time jumps to an exact
//   frame, so what is drawn is known at once. Each layer carries data-id (its `id` in the document).
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected value.
import { test, expect, renderTest } from "march/testing"
import { VectorPlayerLab } from "./VectorPlayerLab.tsx"

const ring = (s: { get(sel: string): Element | null }) => s.get('.lab-vec [data-id="ring"]') as SVGElement

// Before playing it shows the poster frame (0: the ring not drawn yet); the drawing is named; play / pause share
// bind:playing with the Lab.
test("afiş karesi, ad ve oynat / duraklat", async () => {
  const s = renderTest(() => <VectorPlayerLab />)
  expect(s.get(".lab-vec .m-vec-svg")!.getAttribute("aria-label")).toBe("Halka, nokta ve dalga")
  expect(ring(s).style.getPropertyValue("stroke-dashoffset")).toBe("1")
  await s.click("Oynat")
  expect(s.sees("Durum: oynuyor")).toBe(true)
  expect(s.find("Duraklat")).toBeTruthy()
  await s.click("Duraklat")
  expect(s.sees("Durum: duruyor")).toBe(true)
  s.dispose()
})

// bind:time jumps to 500 ms: the ring is half drawn (draw 0 → 1 over the first second) and the time reads 0.5 s.
test("bind:time ile bir kareye atla", async () => {
  const s = renderTest(() => <VectorPlayerLab />)
  await s.click("0,5 s'ye git")
  await s.flush()
  expect(ring(s).style.getPropertyValue("stroke-dashoffset")).toBe("0.5")
  expect(s.get(".lab-vec .m-vec-time")!.textContent).toContain("0.5 s / 2.0 s")
  s.dispose()
})

// An invalid document is not played: labels.invalid and the first problem are shown as an alert.
test("bozuk belge nedenini söyler", async () => {
  const s = renderTest(() => <VectorPlayerLab />)
  await s.click("Bozuk belge")
  await s.flush()
  const alert = s.get(".lab-vec [role=alert]")!
  expect(alert.textContent!.startsWith("Bu animasyon oynatılamıyor: layers[0].shape")).toBe(true)
  await s.click("Belgeyi düzelt")
  expect(s.get(".lab-vec [role=alert]")).toBe(null)
  s.dispose()
})
