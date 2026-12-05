// Tests for FieldRepeaterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FieldRepeaterLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click(text or element) clicks like a user (a button's text or accessible name finds it); s.type(element, text)
//   types; s.get(selector) returns one element; s.sees(text) says whether the page shows a text.
// - Each row is a `.m-frep-row` (named by labels.row); the add button is `.m-frep-add`, the hint `.m-frep-hint`.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FieldRepeaterLab } from "./FieldRepeaterLab.tsx"

const rows = (s: ReturnType<typeof renderTest>, cls: string) => [...s.get(`.${cls}`)!.querySelectorAll(".m-frep-row")] as HTMLElement[]
const button = (row: HTMLElement, name: string) => [...row.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === name || b.textContent?.trim() === name) as HTMLElement

// Add uses the template and the addLabel; at max (3) the add button switches off with our hint.
test("ekle şablondan satır açar, en çokta durur", async () => {
  const s = renderTest(() => <FieldRepeaterLab />)
  await s.click("Numara ekle")
  expect(rows(s, "lab-phones").length).toBe(2)
  expect(s.sees("son: eklendi 2")).toBe(true)
  await s.click(button(rows(s, "lab-phones")[0], "Kopyala"))
  expect(rows(s, "lab-phones").length).toBe(3)
  expect((s.get(".lab-phones .m-frep-add") as HTMLButtonElement).disabled).toBe(true)
  expect(s.get(".lab-phones .m-frep-hint")?.textContent).toBe("En fazla 3 numara")
})

// Typing goes into the row's record; the row tools move it ("↑ başa" uses tools.move).
test("satır alanları değeri değiştirir, satır taşınır", async () => {
  const s = renderTest(() => <FieldRepeaterLab />)
  await s.click("Numara ekle")
  await s.type(rows(s, "lab-phones")[1].querySelectorAll("input")[1] as HTMLInputElement, "0212 111 11 11")
  await s.click(button(rows(s, "lab-phones")[1], "↑ başa"))
  expect(s.sees("Ev: 0212 111 11 11 · Cep: 0532 000 00 00")).toBe(true)
})

// min={1}: the last phone cannot be removed (its Sil button is off, the hint says why).
test("en az bir satır kalır", async () => {
  const s = renderTest(() => <FieldRepeaterLab />)
  expect((button(rows(s, "lab-phones")[0], "Sil") as HTMLButtonElement).disabled).toBe(true)
  expect(s.get(".lab-phones .m-frep-hint")?.textContent).toBe("En az 1 numara")
})

// Our own empty state shows while the tags are empty; a value set from outside draws its row; locked lists have no tools.
test("boş durum, dışarıdan değer, kilitli liste", async () => {
  const s = renderTest(() => <FieldRepeaterLab />)
  expect(s.sees("Etiket yok")).toBe(true)
  await s.click("Dışarıdan etiket ekle")
  expect(rows(s, "lab-tags").length).toBe(1)
  expect(s.sees("Etiket yok")).toBe(false)
  expect(s.get(".lab-locked .m-frep-tools")).toBe(null)
})
