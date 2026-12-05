// Tests for UnitConverterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UnitConverterLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-uconv`. s.dispose() removes the Lab at the end.
// - The numbers are read from the Lab's own status line (onConvert, written with toFixed), not from the formatted
//   result, so the tests pass whatever language the page is in ("8.05" vs "8,05").
// - s.click("text") clicks a button by its text or accessible name; the swap button is named by labels.swap.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { UnitConverterLab } from "./UnitConverterLab.tsx"

type Screen = ReturnType<typeof renderTest>
// A Toggle is clicked on its switch (found by the label text): that works in a browser and in a headless test DOM.
const toggle = (s: Screen, name: string) =>
  s.all(".lab-uconv-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// The starting pair: 5 miles in kilometres, reported through onConvert.
test("mil kilometreye döner", async () => {
  const s = renderTest(() => <UnitConverterLab />)
  await s.flush()
  expect(s.sees("Durum: 5 mi → km (length) · sonuç: 8.047")).toBe(true)
  expect(s.get(".lab-uconv .m-uconv-result")?.getAttribute("aria-live")).toBe("polite")
  s.dispose()
})

// The swap button turns the pair around and writes the result back as the new amount (bind:value, bind:from, bind:to).
test("değiştir düğmesi çifti çevirir", async () => {
  const s = renderTest(() => <UnitConverterLab />)
  await s.flush()
  await s.click("Birimleri değiştir")
  await s.flush()
  expect(s.sees("Durum: 8.04672 km → mi")).toBe(true)
  expect(s.sees("sonuç: 5.000")).toBe(true)
  s.dispose()
})

// Writing the bound signals from outside: 100 °C is 212 °F (temperatures go by formula, not by a factor).
test("sıcaklık formülle dönüşür", async () => {
  const s = renderTest(() => <UnitConverterLab />)
  await s.flush()
  await s.click("Kaynayan su")
  await s.flush()
  expect(s.sees("Durum: 100 degC → degF (temperature) · sonuç: 212.000")).toBe(true)
  s.dispose()
})

// table: named by labels.table, one row per other unit; the "Tablo" switch removes it.
test("tablo açılır ve kapanır", async () => {
  const s = renderTest(() => <UnitConverterLab />)
  await s.flush()
  expect(s.get(".lab-uconv .m-uconv-table")?.getAttribute("aria-label")).toBe("Bütün birimlerde")
  expect(s.all(".lab-uconv .m-uconv-row").length > 3).toBe(true)
  await s.click(toggle(s, "Tablo"))
  await s.flush()
  expect(s.get(".lab-uconv .m-uconv-table")).toBe(null)
  s.dispose()
})
