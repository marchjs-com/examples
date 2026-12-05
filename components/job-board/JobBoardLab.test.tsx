// Tests for JobBoardLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <JobBoardLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-jobs`. s.dispose() removes the Lab at the end.
// - The Lab pins "today" with now={NOW} (5 Dec 2026), so the New badges are the same on every day.
// - The Lab's own buttons write the bound query and filters; the board must follow them.
// To adapt them: copy one test, change the button you click or the expected titles.
import { test, expect, renderTest } from "march/testing"
import { JobBoardLab } from "./JobBoardLab.tsx"

const titles = (s: { all(sel: string): Element[] }) => s.all(".lab-jobs .m-jobs-title").map((el) => el.textContent)
const newOnes = (s: { all(sel: string): Element[] }) => s.all(".lab-jobs .m-jobs-card").filter((c) => (c.querySelector(".m-jobs-head")?.textContent ?? "").includes("Yeni")).length

// Five cards, our counter text, New badges by newDays (7 days: two jobs; 3 days: one).
test("ilanlar, sayaç ve yeni rozetleri", async () => {
  const s = renderTest(() => <JobBoardLab />)
  await s.flush()
  expect(titles(s).length).toBe(5)
  expect(s.get(".lab-jobs .m-jobs-count")?.textContent).toBe("5 açık pozisyon")
  expect(newOnes(s)).toBe(2)
  await s.click("3 gün yeni")
  await s.flush()
  expect(newOnes(s)).toBe(1)
  s.dispose()
})

// bind:filters and bind:query: our buttons narrow the board; the Apply button calls onApply with the job.
test("süzgeç, arama ve başvuru", async () => {
  const s = renderTest(() => <JobBoardLab />)
  await s.click("Yalnız tasarım ekibi")
  await s.flush()
  expect(titles(s)).toEqual(["Ürün tasarımcısı", "Tasarım stajyeri"])
  await s.click("Stajyer ara")
  await s.flush()
  expect(titles(s)).toEqual(["Tasarım stajyeri"])
  await s.click("Başvur")
  expect(s.sees("son: başvuru: Tasarım stajyeri")).toBe(true)
  s.dispose()
})

// Nothing found: our empty texts, and the clear button resets both binds.
test("sonuç yoksa süzgeçler temizlenir", async () => {
  const s = renderTest(() => <JobBoardLab />)
  await s.click("Astronot ara")
  await s.flush()
  expect(s.sees("Uyan pozisyon yok")).toBe(true)
  expect(s.get(".lab-jobs .m-jobs-count")?.textContent).toBe("0 açık pozisyon")
  await s.click("Süzgeçleri temizle")
  await s.flush()
  expect(titles(s).length).toBe(5)
  expect(s.sees(`arama: ""`)).toBe(true)
  s.dispose()
})
