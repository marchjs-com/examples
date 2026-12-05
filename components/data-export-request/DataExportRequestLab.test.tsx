// Tests for DataExportRequestLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DataExportRequestLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The panel gets the Lab's class `lab-export`; its status is also a class on it (`is-ready`, `is-failed`…).
// The Lab's clock is fixed (now={() => NOW}), so dates and "expired" never depend on the day the tests run.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DataExportRequestLab } from "./DataExportRequestLab.tsx"

// selected leaves photos out; the starting format is our own XML; Request sends exactly that.
test("seçim ve biçim isteğe gider", async () => {
  const s = renderTest(() => <DataExportRequestLab />)
  expect(s.sees("Eski sistemlere aktarmak için")).toBe(true)
  await s.click("Arşivi hazırla")
  await s.flush()
  expect(s.sees("Son istek: xml: profile, posts")).toBe(true)
  expect(s.get(".lab-export")?.classList.contains("is-requested")).toBe(true)
  expect(s.sees("Genelde 6 saat sürer.")).toBe(true)
})

// A ready request (from the "server" buttons) shows Download; the hook gets the request.
test("hazır arşiv indirilir", async () => {
  const s = renderTest(() => <DataExportRequestLab />)
  await s.click("Sunucu: hazır")
  await s.flush()
  expect(s.get(".lab-export")?.classList.contains("is-ready")).toBe(true)
  expect(s.sees("Your archive is ready") || s.sees("Arşivin hazır")).toBe(true)
  await s.click(".lab-export .m-dx-ready button")
  await s.flush()
  expect(s.sees("Son istek: indir r9")).toBe(true)
})

// Preparing has a Cancel button (onCancel); failing brings the form back with our "again" label.
test("iptal ve yeniden deneme", async () => {
  const s = renderTest(() => <DataExportRequestLab />)
  await s.click("Sunucu: hazırlanıyor")
  await s.flush()
  expect(s.get(".lab-export [role=progressbar]")?.getAttribute("aria-valuenow")).toBe("60")
  await s.click(".lab-export .m-dx-status .m-dx-actions button")
  await s.flush()
  expect(s.sees("Son istek: iptal")).toBe(true)
  await s.click("Sunucu: hata")
  await s.flush()
  expect(s.sees("Depolama dolu")).toBe(true)
  expect(s.sees("Bir daha dene")).toBe(true)
})

// The earlier request is listed under our own heading, with its own Download (it expires after the fixed now).
test("geçmiş istekler listelenir", async () => {
  const s = renderTest(() => <DataExportRequestLab />)
  expect(s.sees("Geçmiş istekler")).toBe(true)
  expect(s.get(".lab-export")?.getAttribute("aria-label")).toBe("Veri arşivi")
  await s.click(".lab-export .m-dx-past button")
  await s.flush()
  expect(s.sees("Son istek: indir r1")).toBe(true)
})
