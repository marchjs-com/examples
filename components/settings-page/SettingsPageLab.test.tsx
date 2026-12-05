// Tests for SettingsPageLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SettingsPageLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) returns an element; s.type(element, text) types like a user; s.click(element or text) clicks and
//   waits for the view to update; s.sees(text) says whether the page shows a text.
// - The page gets the Lab's class `lab-settings`; each row is `.m-setp-row` with `data-key` = the setting's key, a row
//   hidden by the search has the `hidden` attribute, a changed row has the class `is-changed`.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SettingsPageLab } from "./SettingsPageLab.tsx"

const row = (s: { get(sel: string): Element | null }, key: string) => s.get(`.lab-settings .m-setp-row[data-key="${key}"]`) as HTMLElement

// Our labels name the page; the header shows; tabSize starts away from its default, so its reset button shows.
test("sayfa, bölümler ve sıfırla düğmesi", async () => {
  const s = renderTest(() => <SettingsPageLab />)
  expect(s.get(".lab-settings")?.getAttribute("aria-label")).toBe("Düzenleyici ayarları")
  expect(s.sees("Kod düzenleyici ayarları")).toBe(true)
  expect(s.all(".lab-settings .m-setp-sec").length).toBe(3)
  expect(row(s, "tabSize").querySelector(".m-freset")?.getAttribute("title")).toBe("Varsayılan: 2")
  expect(row(s, "saveDelay").hidden).toBe(true)
  s.dispose()
})

// The search filters across sections by label and keywords, marks the words, and has a clear button when empty.
test("arama süzer ve temizlenir", async () => {
  const s = renderTest(() => <SettingsPageLab />)
  await s.type(s.get(".lab-settings .m-setp-search input")!, "girinti")
  await s.flush()
  expect(row(s, "tabSize").hidden).toBe(false)
  expect(row(s, "wordWrap").hidden).toBe(true)
  expect(s.sees("arama: girinti")).toBe(true)
  await s.type(s.get(".lab-settings .m-setp-search input")!, "zzz")
  await s.flush()
  expect(s.sees("“zzz” için ayar yok")).toBe(true)
  await s.click("Aramayı sil")
  await s.flush()
  expect(row(s, "wordWrap").hidden).toBe(false)
  s.dispose()
})

// A change marks the row against `saved`; "Kaydedildi say" makes the current values the saved ones.
test("değişiklik işaretlenir, kaydedince kalkar", async () => {
  const s = renderTest(() => <SettingsPageLab />)
  await s.click(row(s, "wordWrap").querySelector("[role=switch]")!)
  await s.flush()
  expect(row(s, "wordWrap").classList.contains("is-changed")).toBe(true)
  expect(s.sees("Değişen: wordWrap")).toBe(true)
  await s.click("Kaydedildi say")
  await s.flush()
  expect(row(s, "wordWrap").classList.contains("is-changed")).toBe(false)
  expect(s.sees("Değişen: yok")).toBe(true)
  s.dispose()
})

// A deep link (the focus prop) outlines the row and puts the focus in its control.
test("derin bağlantı ayara gider", async () => {
  const s = renderTest(() => <SettingsPageLab />)
  await s.click("Yazı tipine git")
  await s.wait(50)
  expect(row(s, "fontFamily").classList.contains("is-target")).toBe(true)
  expect(document.activeElement).toBe(row(s, "fontFamily").querySelector("input"))
  s.dispose()
})
