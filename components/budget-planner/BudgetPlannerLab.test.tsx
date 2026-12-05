// Tests for BudgetPlannerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BudgetPlannerLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-budget`. s.dispose() removes the Lab at the end.
// - The sums are read from the Lab's status line (onSummary, rounded), not from the formatted money, so the tests pass
//   in any language. The Lab starts with 10 000 income and 4 000 + 3 000 + 1 000 planned.
// - s.click("text") clicks a button by its text or accessible name: each row's × is named by labels.remove.
// To adapt them: copy one test, change the button you click or the expected numbers.
import { test, expect, renderTest } from "march/testing"
import { BudgetPlannerLab } from "./BudgetPlannerLab.tsx"

type Screen = ReturnType<typeof renderTest>
// A Toggle is clicked on its switch (found by the label text): that works in a browser and in a headless test DOM.
const toggle = (s: Screen, name: string) =>
  s.all(".lab-budget-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// The sums through onSummary; 80 % is past our 75 % warnAt, so the bar takes its warning tone.
test("toplamlar ve uyarı rengi", async () => {
  const s = renderTest(() => <BudgetPlannerLab />)
  await s.flush()
  expect(s.sees("Durum: 3 satır · harcanan 8000 · kalan 2000 · pay %80")).toBe(true)
  expect(s.get(".lab-budget .m-budget-bar .m-progress2-warn") != null || s.get(".lab-budget .m-budget-bar.m-progress2-warn") != null).toBe(true)
  s.dispose()
})

// bind:items: the × of a row removes it, "Satır ekle" adds "Yeni kalem" with 0; the sums follow.
test("satır kaldır ve ekle", async () => {
  const s = renderTest(() => <BudgetPlannerLab />)
  await s.flush()
  await s.click("Kira satırını kaldır")
  await s.flush()
  expect(s.sees("Durum: 2 satır · harcanan 4000 · kalan 6000 · pay %40")).toBe(true)
  await s.click("Satır ekle")
  await s.flush()
  expect(s.all(".lab-budget .m-budget-row").length).toBe(3)
  expect(s.sees("Durum: 3 satır · harcanan 4000")).toBe(true)
  s.dispose()
})

// Over budget: the root takes is-over and the "left" tile says our labels.over.
test("bütçe aşılır", async () => {
  const s = renderTest(() => <BudgetPlannerLab />)
  await s.click("Fazla harca")
  await s.flush()
  expect(s.get(".lab-budget")?.classList.contains("is-over")).toBe(true)
  expect(s.sees("Bütçe aşıldı")).toBe(true)
  expect(s.sees("kalan -2000")).toBe(true)
  s.dispose()
})

// editable off: rows become read-only lines and the add button leaves.
test("yalnız okuma", async () => {
  const s = renderTest(() => <BudgetPlannerLab />)
  await s.click(toggle(s, "Düzenlenebilir"))
  await s.flush()
  expect(s.all(".lab-budget .m-budget-row.is-read").length).toBe(3)
  expect(s.get(".lab-budget .m-budget-add")).toBe(null)
  s.dispose()
})
