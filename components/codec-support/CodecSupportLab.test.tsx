// Tests for CodecSupportLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CodecSupportLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements; s.click(target) acts like a user (a target is a visible text, a selector or
//   an element) and waits for the view to update, so tests that interact are async.
// - s.wait(fn) waits until fn() is truthy; the matrix fills in after the report is read, so the tests wait for the rows.
// - The tests check what a user or a screen reader can see (the rows, the dots' accessible names, the table head),
//   not internal state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { CodecSupportLab } from "./CodecSupportLab.tsx"

// The made-up report is drawn: four rows, the Lab's counter says four codecs, the H.264 encode cell is a hardware
// "yes" (its dot is named so) and the table head uses the Lab's own column text.
test("hazır rapor çizilir: dört satır, donanım işareti, kendi metinler", async () => {
  const s = renderTest(() => <CodecSupportLab />)
  await s.wait(() => s.all(".lab-matrix tbody tr").length === 4)
  expect(s.get(".lab-count")!.textContent).toContain("Rapordaki kodek: 4")
  const enc = s.get('.lab-matrix [data-codec="h264-high"] [data-col="encode"] .m-status-dot')!
  expect(enc.getAttribute("aria-label")).toBe("Var, donanımla")
  expect(s.get(".lab-matrix thead")!.textContent).toContain("Kodla")
})

// The motion function runs once per cell (4 rows x 4 columns = 16), and the ribbon, with the preference for H.264,
// recommends H.264 for video.
test("hücreler kendi hareketimizle belirir; şerit uyum önceliğiyle H.264 seçer", async () => {
  const s = renderTest(() => <CodecSupportLab />)
  await s.wait(() => !!s.get('.lab-matrix .m-codecs-ribbon [data-kind="video"]'))
  expect(s.get(".lab-count")!.textContent).toContain("beliren hücre: 16")
  expect(s.get('.lab-matrix .m-codecs-ribbon [data-kind="video"]')!.textContent).toContain("H.264")
})

// Choosing "audio" in the picker leaves one row (Opus); the second matrix (dark card) has no ribbon and no copy button
// because those props are off.
test("seçici yalnız sesi gösterir; koyu kartta şerit ve düğmeler yok", async () => {
  const s = renderTest(() => <CodecSupportLab />)
  await s.wait(() => s.all(".lab-matrix tbody tr").length === 4)
  await s.click("Ses")
  expect(s.all(".lab-matrix tbody tr").length).toBe(1)
  const dark = s.all(".m-codecs")[1]!
  expect(dark.querySelector(".m-codecs-ribbon")).toBe(null)
  expect(dark.querySelector(".m-codecs-copy")).toBe(null)
})
