// Tests for SpreadsheetLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SpreadsheetLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what a user can observe: the values a cell shows (`.m-ss-v[data-a="C2"]` is cell C2), the status line,
//   the sheet's accessible name. Spreadsheet's parts (m-ss-v, m-ss-frame, m-ss-status…) are listed in its docs.
import { test, expect, renderTest } from "march/testing"
import { SpreadsheetLab } from "./SpreadsheetLab.tsx"

const cell = (s: { get(sel: string): Element | null }, a: string) => s.get(`.m-ss-v[data-a="${a}"]`)?.textContent ?? ""

// Our own function KDV() is used by the formulas in column C: 120 × 1.2 = 144.
test("kendi fonksiyonumuz formülde çalışır", async () => {
  const s = renderTest(() => <SpreadsheetLab />)
  await s.flush()
  expect(cell(s, "C2")).toContain("144")
  expect(s.get(".lab-sheet [role=grid]")?.getAttribute("aria-label")).toBe("Fiyat listesi")
})

// The button writes new prices through the api: the formulas recalculate and onChange counts the change.
test("fiyatlar artınca formüller yeniden hesaplanır", async () => {
  const s = renderTest(() => <SpreadsheetLab />)
  await s.flush()
  await s.click(s.get(".lab-raise")!)
  await s.flush()
  expect(cell(s, "C2")).toContain("180")
  expect(cell(s, "B4")).toBe("190")
  expect(s.get(".lab-status")?.textContent).toContain("değişiklik: 1")
})

// The undo button (the first one in our UndoRedo pair) takes the price change back.
test("geri al eski fiyatları getirir", async () => {
  const s = renderTest(() => <SpreadsheetLab />)
  await s.flush()
  await s.click(s.get(".lab-raise")!)
  await s.click(s.get(".lab-history button")!)
  await s.flush()
  expect(cell(s, "B2")).toBe("120")
})
