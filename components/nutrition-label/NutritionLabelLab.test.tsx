// Tests for NutritionLabelLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <NutritionLabelLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-nutri`. s.dispose() removes the Lab at the end.
// - The Lab's bar is 50 g with whole-number amounts, so "250 kcal" and "500 kcal" read the same in every language.
// - s.click("text") clicks a button by its text: the Lab's own Segmented buttons and the panel's per-serving switch.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { NutritionLabelLab } from "./NutritionLabelLab.tsx"

// The data rows: every row but the column-header row.
const rows = (s: { all(sel: string): Element[] }) => s.all(".lab-nutri .m-nutri-row").filter((el) => !el.classList.contains("is-headrow"))
// A Toggle is a switch button inside a label element: find it by its text and click the switch itself (a click on
// the label's text reaches the switch in a browser, but not in every test runner).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-nutri .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name


// The boxed panel: our title, the eight nutrients and the two extra rows; energy per serving.
test("etiket: başlık, satırlar ve enerji", async () => {
  const s = renderTest(() => <NutritionLabelLab />)
  await s.flush()
  expect(s.get(".lab-nutri .m-nutri-title")?.textContent).toBe("Besin değerleri")
  expect(s.sees("Pakette 6 porsiyon")).toBe(true)
  expect(rows(s).length).toBe(10)
  expect(rows(s)[0]?.querySelector(".m-nutri-amount")?.textContent).toBe("250 kcal")
  await s.click(toggle(s, "Vitaminler"))
  await s.flush()
  expect(rows(s).length).toBe(8)
  s.dispose()
})

// bind:per: "100 g başına" doubles the 50 g serving's amounts and writes "100g" back to the Lab.
test("100 g başına", async () => {
  const s = renderTest(() => <NutritionLabelLab />)
  await s.click("100 g başına")
  await s.flush()
  expect(s.sees("temel: 100g")).toBe(true)
  expect(rows(s)[0]?.querySelector(".m-nutri-amount")?.textContent).toBe("500 kcal")
  s.dispose()
})

// variant="traffic": five circles; fat is 20 g per 100 g (high), salt 1 g per 100 g (medium), sugars low.
test("trafik ışıkları", async () => {
  const s = renderTest(() => <NutritionLabelLab />)
  await s.click("Trafik")
  await s.flush()
  const lights = s.all(".lab-nutri .m-nutri-light")
  expect(lights.length).toBe(5)
  expect(lights[1]?.classList.contains("is-high")).toBe(true)
  expect(lights[3]?.classList.contains("is-low")).toBe(true)
  expect(lights[4]?.classList.contains("is-medium")).toBe(true)
  expect(lights[1]?.textContent).toContain("Yüksek")
  s.dispose()
})

// reference: the Lab's line shows the fat reference of the chosen table (EU 70 g, US 78 g); bars draw Progress bars.
test("referans ve çubuklar", async () => {
  const s = renderTest(() => <NutritionLabelLab />)
  await s.click("ABD")
  await s.flush()
  expect(s.sees("yağ referansı: 78 g")).toBe(true)
  await s.click("Çubuk")
  await s.flush()
  expect(s.all(".lab-nutri .m-nutri-bar").length).toBe(8)
  s.dispose()
})
