// Tests for InlineEditLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <InlineEditLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click(element or text) clicks like a user and waits for the view to update; s.type(element, text) types;
//   s.press("Enter", element) presses a key; s.wait(() => condition) waits for something async (our fake save takes
//   300 ms); s.get(selector) returns one element; s.sees(text) says whether the page shows a text.
// - InlineEdit's text part is `.m-inedit-text`, the editor appears inside `.m-inedit-editor`, the error in
//   `.m-inedit-error`.
// To adapt them: copy one test, change what you type and the expected text.
import { test, expect, renderTest } from "march/testing"
import { InlineEditLab } from "./InlineEditLab.tsx"

const input = (s: ReturnType<typeof renderTest>, cls: string) => s.get(`.${cls} input, .${cls} textarea`) as HTMLInputElement

// A click opens the editor; typing and Enter runs onSave (300 ms), then the new title shows.
test("başlık yerinde düzenlenir ve kaydedilir", async () => {
  const s = renderTest(() => <InlineEditLab />)
  await s.click(s.get(".lab-title .m-inedit-text")!)
  await s.type(input(s, "lab-title"), "Çeyrek raporu")
  await s.press("Enter", input(s, "lab-title"))
  await s.wait(() => s.sees("kaydedildi: Çeyrek raporu"))
  expect(s.sees("Başlık: Çeyrek raporu")).toBe(true)
})

// validate refuses an empty title; a failing onSave shows its message and keeps the editor open.
test("boş başlık ve sunucu hatası düzenleyiciyi açık tutar", async () => {
  const s = renderTest(() => <InlineEditLab />)
  await s.click("Kayıt hata versin")
  await s.click(s.get(".lab-title .m-inedit-text")!)
  await s.type(input(s, "lab-title"), "")
  await s.press("Enter", input(s, "lab-title"))
  expect(s.get(".lab-title .m-inedit-error")?.textContent).toBe("Başlık boş olamaz")
  await s.type(input(s, "lab-title"), "Yeni")
  await s.press("Enter", input(s, "lab-title"))
  await s.wait(() => s.get(".lab-title .m-inedit-error")?.textContent === "Sunucu kapalı")
  expect(input(s, "lab-title")).not.toBe(null)
})

// The controlled `editing` opens the editor from our button; Escape calls onCancel and keeps the old value.
test("dışarıdan açılır, Escape vazgeçer", async () => {
  const s = renderTest(() => <InlineEditLab />)
  await s.click("Başlığı düzenle")
  await s.type(input(s, "lab-title"), "Silinecek")
  await s.press("Escape", input(s, "lab-title"))
  expect(s.sees("son: vazgeçildi")).toBe(true)
  expect(s.sees("Başlık: Yıllık rapor")).toBe(true)
})

// disabled never opens an editor; display draws the number our way.
test("kapalı değer düzenlenmez; display kendi yazımız", async () => {
  const s = renderTest(() => <InlineEditLab />)
  await s.click(s.get(".lab-locked .m-inedit-text")!)
  expect(s.get(".lab-locked input")).toBe(null)
  expect(s.get(".lab-pages .m-inedit-value")?.textContent).toBe("12 sayfa")
})
