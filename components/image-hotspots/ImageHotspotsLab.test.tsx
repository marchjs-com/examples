// Tests for ImageHotspotsLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ImageHotspotsLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so selectors start with the Lab's classes (`.lab-hot`, `.lab-hot-own`). s.dispose() removes the Lab.
// - s.click("name") also finds buttons by their accessible name: each pin is named by labels.spot ("Kısa ceket
//   ayrıntısı"). The card lives in a Popover layer; s.sees(text) looks there too.
// - Nothing waits for the pulse: the tests check names, texts and classes, never the animation.
// To adapt them: copy one test, change the pin you press or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ImageHotspotsLab } from "./ImageHotspotsLab.tsx"

// Pressing a pin opens its card (title, price, text); onSpot and bind:open report the spot.
test("iğneye basınca kart açılır", async () => {
  const s = renderTest(() => <ImageHotspotsLab />)
  await s.click("Kısa ceket ayrıntısı")
  await s.wait(() => s.sees("Pamuklu kanvas"))
  expect(s.sees("₺2.300")).toBe(true)
  expect(s.sees("Açık: jacket · Son açılan: jacket")).toBe(true)
  s.dispose()
})

// "Etiketleri göster" writes every label on the picture and turns into "Etiketleri gizle"; the tag variant needs no button.
test("etiketleri göster ve etiket biçimi", async () => {
  const s = renderTest(() => <ImageHotspotsLab />)
  await s.click("Etiketleri göster")
  expect(s.get(".lab-hot")?.classList.contains("is-tags")).toBe(true)
  expect(s.get(".lab-hot .m-hot-all")?.textContent).toContain("Etiketleri gizle")
  await s.click("Etiket")
  await s.flush()
  expect(s.get(".lab-hot")?.classList.contains("is-tags")).toBe(true)
  expect(s.get(".lab-hot .m-hot-all")).toBe(null)
  s.dispose()
})

// bind:open from outside opens a card; the second picture is our own drawing (children) with always-visible tags.
test("dışarıdan açma ve kendi görselimiz", async () => {
  const s = renderTest(() => <ImageHotspotsLab />)
  await s.click("Ceketi aç")
  await s.wait(() => s.sees("Pamuklu kanvas"))
  expect(s.get(".lab-hot-own")?.classList.contains("is-tags")).toBe(true)
  expect(s.all(".lab-hot-own .m-hot-pin").length).toBe(2)
  expect(s.get(".lab-hot-own svg")?.getAttribute("aria-label")).toBe("Dizüstü bilgisayar çizimi")
  s.dispose()
})
