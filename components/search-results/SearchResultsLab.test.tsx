// Tests for SearchResultsLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SearchResultsLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks a button by its text (or accessible name); s.type("label", "text") types into the field
//   with that label; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.all(selector) every match; s.sees(text) says whether the page shows a text.
// - SearchResults gets the Lab's class `lab-sr`; marks are `mark.m-search-hit`, rows `.m-sres-item`, group headers
//   `.m-sres-group-title`.
// To adapt them: copy one test, change the query or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SearchResultsLab } from "./SearchResultsLab.tsx"

// Three results under two group headers, with the query marked and our count line.
test("gruplu sonuçlar ve işaretler", () => {
  const s = renderTest(() => <SearchResultsLab />)
  expect(s.all(".lab-sr .m-sres-item").length).toBe(3)
  expect(s.all(".lab-sr .m-sres-group-title").map((x) => x.textContent).join()).toBe("Rehberler,Topluluk")
  expect(s.all(".lab-sr mark.m-search-hit").length > 2).toBe(true)
  expect(s.sees("3 sonuç · 20 ms")).toBe(true)
})

// The type tab "Soru" (bound type) leaves only the thread.
test("tür sekmesi sonuçları süzer", async () => {
  const s = renderTest(() => <SearchResultsLab />)
  await s.click(s.all(".lab-sr .m-chip2-hit").find((b) => b.textContent?.startsWith("Soru")) as Element)
  await s.flush()
  expect(s.all(".lab-sr .m-sres-item").length).toBe(1)
})

// Saving the query adds a chip in the "Kayıtlılar" group.
test("arama kaydedilir", async () => {
  const s = renderTest(() => <SearchResultsLab />)
  await s.click("Kaydet")
  await s.flush()
  expect(s.get(".lab-sr .m-sres-saved")?.getAttribute("aria-label")).toBe("Kayıtlılar")
  expect(s.sees("kedi")).toBe(true)
})

// Loading shows the skeleton instead of the results; "Load more" and opening a result reach our log.
test("yükleniyor, daha fazla ve açma", async () => {
  const s = renderTest(() => <SearchResultsLab />)
  await s.click("Devamını yükle")
  expect(s.sees("olay: daha fazla")).toBe(true)
  await s.click(s.get(".lab-sr .m-sres-row") as Element)
  expect(s.sees("olay: aç: a")).toBe(true)
  await s.click("Yükleniyor yap")
  await s.flush()
  expect(s.get(".lab-sr .m-sres-loading")).not.toBe(null)
})
