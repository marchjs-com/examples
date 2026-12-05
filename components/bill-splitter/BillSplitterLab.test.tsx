// Tests for BillSplitterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BillSplitterLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-split`. s.dispose() removes the Lab at the end.
// - The parts are read from the Lab's status line (onSplit, toFixed(2)), so the tests pass in any language. The Lab
//   starts with a bill of 1 000 for Ayşe, Mert and Can (weights 2, 2, 1), split equally, without a tip.
// - s.click("text") clicks a button by its text or accessible name; a Toggle is clicked by its label.
// To adapt them: copy one test, change the button you click or the expected numbers.
import { test, expect, renderTest } from "march/testing"
import { BillSplitterLab } from "./BillSplitterLab.tsx"

type Screen = ReturnType<typeof renderTest>
// A Toggle is clicked on its switch (found by the label text): that works in a browser and in a headless test DOM.
const toggle = (s: Screen, name: string) =>
  s.all(".lab-split .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// Equal split: 1 000 / 3 to the cent; the leftover cent goes to the first person, the parts add up to 1 000.
test("eşit bölüşüm kuruşu kuruşuna", async () => {
  const s = renderTest(() => <BillSplitterLab />)
  await s.flush()
  expect(s.sees("Durum: equal · parçalar: 333.34 / 333.33 / 333.33 · toplam 1000.00")).toBe(true)
  expect(s.all(".lab-split .m-split-person").length).toBe(3)
  await s.click("10%")
  await s.flush()
  expect(s.sees("parçalar: 366.67 / 366.67 / 366.66 · toplam 1100.00")).toBe(true)
  s.dispose()
})

// bind:mode: "Paya göre" uses the weights 2, 2, 1 and shows a weight field per person.
test("paya göre bölüşüm", async () => {
  const s = renderTest(() => <BillSplitterLab />)
  await s.click("Paya göre")
  await s.flush()
  expect(s.sees("Durum: shares · parçalar: 400.00 / 400.00 / 200.00")).toBe(true)
  expect(s.all(".lab-split .m-split-shares").length).toBe(3)
  s.dispose()
})

// bind:roundUp: every part goes up to a whole unit; the extra shows in our labels.extra line.
test("yukarı yuvarlama farkı", async () => {
  const s = renderTest(() => <BillSplitterLab />)
  await s.click(toggle(s, "Yukarı yuvarla"))
  await s.flush()
  expect(s.sees("parçalar: 334.00 / 334.00 / 334.00 · toplam 1000.00 · fark 2.00")).toBe(true)
  expect(s.get(".lab-split .m-split-extra")?.hasAttribute("hidden")).toBe(false)
  s.dispose()
})

// bind:people: the × (labels.remove) takes a person out; the bill is split between the two left.
test("kişi kaldırılır", async () => {
  const s = renderTest(() => <BillSplitterLab />)
  await s.flush()
  await s.click("Can kişisini kaldır")
  await s.flush()
  expect(s.all(".lab-split .m-split-person").length).toBe(2)
  expect(s.sees("parçalar: 500.00 / 500.00")).toBe(true)
  s.dispose()
})
