// Tests for GroupedListLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <GroupedListLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click(target) clicks a button by its text or an element; s.press("Key", element) presses a key on an
//   element; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.all(selector) every match; s.sees(text) says whether the page shows a text.
// - The list gets the Lab's class `lab-gl`; each group is `.m-glist-group[data-group]`, its header button
//   `.m-glist-toggle`, each row `.m-glist-row` (a ListRow) inside an `li[data-key]`.
// To adapt them: copy one test, change the row you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { GroupedListLab } from "./GroupedListLab.tsx"

// Given groups keep their order; each header has a count spoken by labels.count.
test("durum grupları sırasıyla ve sayılarıyla", () => {
  const s = renderTest(() => <GroupedListLab />)
  expect(s.all(".lab-gl .m-glist-group").map((g) => g.getAttribute("data-group")).join()).toBe("todo,doing,done")
  expect(s.get(".lab-gl [data-group=doing] .m-glist-count")?.getAttribute("aria-label")).toBe("2 görev")
})

// Clicking a row selects it (bind:value) and runs onOpen.
test("satıra tıklamak seçer ve açar", async () => {
  const s = renderTest(() => <GroupedListLab />)
  await s.click(s.get(".lab-gl .m-glist-row") as Element)
  await s.flush()
  expect(s.sees("Seçili: 1")).toBe(true)
  expect(s.sees("açılan: Giriş sayfası")).toBe(true)
})

// A header folds its group: the controlled collapsed list shows it.
test("başlık grubu katlar", async () => {
  const s = renderTest(() => <GroupedListLab />)
  await s.click(s.get(".lab-gl [data-group=done] .m-glist-toggle") as Element)
  await s.flush()
  expect(s.sees("katlı: done")).toBe(true)
  expect(s.get(".lab-gl [data-group=done] .m-glist-toggle")?.getAttribute("aria-expanded")).toBe("false")
})

// Keyboard drag: Space lifts the first task, ArrowRight moves it to the next group, Space drops it there.
test("klavyeyle görev başka gruba taşınır", async () => {
  const s = renderTest(() => <GroupedListLab />)
  const row = s.get(".lab-gl [data-group=todo] li[data-key]") as HTMLElement
  await s.press(" ", row)
  await s.press("ArrowRight", row)
  await s.press(" ", row)
  await s.flush()
  expect(s.sees("taşıma: t1: todo → doing")).toBe(true)
  expect(s.all(".lab-gl [data-group=doing] li[data-key]").length).toBe(3)
})

// The people view groups by owner with own rows; an empty list shows the `empty` content.
test("kişi görünümü ve boş durum", async () => {
  const s = renderTest(() => <GroupedListLab />)
  await s.click("Kişilere göre")
  expect(s.all(".lab-gl .m-glist-group").map((g) => g.getAttribute("data-group")).join()).toBe("Ayşe,Burak,Can")
  await s.click("Listeyi boşalt")
  expect(s.sees("Görev yok. Yeni bir görev ekleyin.")).toBe(true)
})
