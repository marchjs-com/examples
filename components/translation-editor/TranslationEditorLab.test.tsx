// Tests for TranslationEditorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TranslationEditorLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the
//   whole page, so every selector starts with the Lab's class `.lab-i18n`. s.dispose() removes the Lab at the end.
// - Each key is a row `.m-i18n-row` with its key in data-key; a missing row has the class is-missing.
// - Plural rules come from the browser's Intl.PluralRules (Turkish: one, other), the same on every machine; the
//   tests never read the percentages (their format follows the page's language).
// - s.click("text") clicks a button by its text or accessible name; s.type("Çeviri: tank.empty", …) types into the
//   field named by labels.translation, s.type("Ara", …) into the search box (which waits 250 ms, so s.wait is used).
// To adapt them: copy one test, change the key or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TranslationEditorLab } from "./TranslationEditorLab.tsx"

const keys = (s: { all(sel: string): Element[] }) => s.all(".lab-i18n .m-i18n-row").map((r) => r.getAttribute("data-key"))

// All keys in order; "Eksikler" (bind:filter) keeps the empty one and the plural that lacks Turkish's "one" form.
test("eksik süzgeci", async () => {
  const s = renderTest(() => <TranslationEditorLab />)
  await s.flush()
  expect(keys(s)).toEqual(["app.title", "tank.empty", "tank.fish"])
  await s.click("Eksikler")
  await s.flush()
  expect(keys(s)).toEqual(["tank.empty", "tank.fish"])
  expect(s.sees("süzgeç: missing")).toBe(true)
  s.dispose()
})

// Typing a translation writes bind:catalogs, calls onEdit and the row is no longer missing.
test("çeviri yazılır", async () => {
  const s = renderTest(() => <TranslationEditorLab />)
  await s.flush()
  await s.type("Çeviri: tank.empty", "Akvaryumun boş")
  await s.flush()
  expect(s.sees("son: tr · tank.empty = Akvaryumun boş")).toBe(true)
  const row = s.all(".lab-i18n .m-i18n-row").find((r) => r.getAttribute("data-key") === "tank.empty")
  expect(row?.classList.contains("is-missing")).toBe(false)
  s.dispose()
})

// bind:target: Arabic is written right to left, and its field carries lang="ar".
test("arapça sağdan sola", async () => {
  const s = renderTest(() => <TranslationEditorLab />)
  await s.flush()
  await s.click("Arapça")
  await s.flush()
  const target = s.get(".lab-i18n .m-i18n-target")
  expect(target?.getAttribute("dir")).toBe("rtl")
  expect(target?.getAttribute("lang")).toBe("ar")
  s.dispose()
})

// bind:query: the search finds the key by its Turkish text; a word nobody uses shows labels.empty.
test("arama", async () => {
  const s = renderTest(() => <TranslationEditorLab />)
  await s.flush()
  await s.type("Ara", "akvaryum")
  // the search box waits 250 ms after the last keystroke (debounce) before it writes the query
  await s.wait(() => keys(s).length === 1)
  expect(keys(s)).toEqual(["app.title"])
  expect(s.sees("arama: akvaryum")).toBe(true)
  await s.type("Ara", "zürafa")
  await s.wait(() => s.sees("Gösterilecek anahtar yok."))
  expect(keys(s).length).toBe(0)
  s.dispose()
})
