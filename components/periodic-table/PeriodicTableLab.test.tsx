// Tests for PeriodicTableLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PeriodicTableLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-ptable`. s.dispose() removes the Lab at the end.
// - The cells come in order of atomic number, so cell(s, 26) is iron whatever the page language is (the element
//   names are translated, the symbols and numbers are not).
// - s.click(element) clicks a cell directly; s.click("text") clicks a button by its text or accessible name.
// To adapt them: copy one test, change the atomic number or the expected class.
import { test, expect, renderTest } from "march/testing"
import { PeriodicTableLab } from "./PeriodicTableLab.tsx"

// A Toggle is clicked on its switch (found by the label text): that works in a browser and in a headless test DOM.
const toggle = (s: Screen, name: string) =>
  s.all(".lab-ptable-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

type Screen = ReturnType<typeof renderTest>
const cell = (s: Screen, z: number) => s.all(".lab-ptable .m-ptable-cell")[z - 1]

// 118 cells; choosing iron presses its cell, opens the card (bind:selected + onSelect) and the close button clears it.
test("element seçilir, kart açılır ve kapanır", async () => {
  const s = renderTest(() => <PeriodicTableLab />)
  await s.flush()
  expect(s.all(".lab-ptable .m-ptable-cell").length).toBe(118)
  const fe = cell(s, 26)
  if (fe) await s.click(fe)
  await s.flush()
  expect(cell(s, 26)?.getAttribute("aria-pressed")).toBe("true")
  expect(s.sees("Seçilen: 26 · son seçim: 26 (Fe)")).toBe(true)
  expect(s.get(".lab-ptable .m-ptable-card") != null).toBe(true)
  await s.click("Kartı kapat")
  await s.flush()
  expect(s.get(".lab-ptable .m-ptable-card")).toBe(null)
  expect(s.sees("Seçilen: yok")).toBe(true)
  s.dispose()
})

// highlight with a list: the noble gases stay bright, hydrogen dims.
test("soy gazlar işaretlenir", async () => {
  const s = renderTest(() => <PeriodicTableLab />)
  await s.click("Soy gazlar")
  await s.flush()
  expect(cell(s, 2)?.classList.contains("is-dim")).toBe(false)
  expect(cell(s, 1)?.classList.contains("is-dim")).toBe(true)
  s.dispose()
})

// colorBy="block": iron is a d-block cell, and the category legend steps aside.
test("bloğa göre renk ve gösterge", async () => {
  const s = renderTest(() => <PeriodicTableLab />)
  await s.flush()
  expect(s.get(".lab-ptable .m-ptable-legend")?.getAttribute("aria-label")).toBe("Kategoriler")
  await s.click("Blok")
  await s.flush()
  expect(cell(s, 26)?.classList.contains("is-block-d")).toBe(true)
  expect(s.get(".lab-ptable .m-ptable-legend")).toBe(null)
  s.dispose()
})

// compact and labels.series: the root takes is-compact; the placeholder cells use our words.
test("sıkı görünüm ve seri hücreleri", async () => {
  const s = renderTest(() => <PeriodicTableLab />)
  await s.flush()
  expect(s.get(".lab-ptable .m-ptable-gap")?.textContent).toBe("57–71 aşağıda")
  await s.click(toggle(s, "Sıkı"))
  await s.flush()
  expect(s.get(".lab-ptable")?.classList.contains("is-compact")).toBe(true)
  s.dispose()
})
