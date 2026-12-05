// Tests for FunctionPlotLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FunctionPlotLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-fplot`. s.dispose() removes the Lab at the end.
// - s.click("text") clicks a button by its text or accessible name: the zoom buttons and the × of each formula are
//   named by our labels ("Yakınlaştır", "2. formülü kaldır"); a Toggle is clicked by its label.
// - Nothing here waits for the motion clock: no parameter is played, so the tests do not depend on timing.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FunctionPlotLab } from "./FunctionPlotLab.tsx"

type Screen = ReturnType<typeof renderTest>
// A Toggle is clicked on its switch (found by the label text): that works in a browser and in a headless test DOM.
const toggle = (s: Screen, name: string) =>
  s.all(".lab-fplot-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// One row per formula, and bind:functions: "Formül ekle" adds an empty row, a × removes one; the Lab's counter follows.
test("formül ekle ve kaldır", async () => {
  const s = renderTest(() => <FunctionPlotLab />)
  await s.flush()
  expect(s.all(".lab-fplot .m-fplot-row").length).toBe(3)
  await s.click("Formül ekle")
  await s.flush()
  expect(s.all(".lab-fplot .m-fplot-row").length).toBe(4)
  expect(s.sees("Formül sayısı: 4")).toBe(true)
  await s.click("2. formülü kaldır")
  await s.flush()
  expect(s.sees("Formül sayısı: 3")).toBe(true)
  s.dispose()
})

// bind:domain: "Yakınlaştır" halves the x range around its middle, "Görünümü sıfırla" brings back the first one.
test("yakınlaştırma x aralığını yazar", async () => {
  const s = renderTest(() => <FunctionPlotLab />)
  await s.flush()
  await s.click("Yakınlaştır")
  await s.flush()
  expect(s.sees("x aralığı: -2.5 … 2.5")).toBe(true)
  await s.click("Görünümü sıfırla")
  await s.flush()
  expect(s.sees("x aralığı: -5 … 5")).toBe(true)
  s.dispose()
})

// onError: a formula that cannot be read marks its row invalid and is reported by its index; the others keep drawing.
test("hatalı formül işaretlenir ve bildirilir", async () => {
  const s = renderTest(() => <FunctionPlotLab />)
  await s.flush()
  await s.click("Hatalı formül ekle")
  await s.flush()
  expect(s.all(".lab-fplot .m-fplot-row.is-invalid").length).toBe(1)
  expect(s.sees("Okunamayan: 4. formül")).toBe(true)
  expect(s.get(".lab-fplot .m-fplot-row.is-invalid .m-fplot-error")?.textContent ?? "").toContain("Bu formül okunamadı")
  s.dispose()
})

// editable and controls: switched off, the formula list and the zoom buttons leave; the chart stays.
test("düzenleme ve düğmeler kapanır", async () => {
  const s = renderTest(() => <FunctionPlotLab />)
  await s.flush()
  expect(s.all(".lab-fplot .m-fplot-param").length).toBe(2)
  await s.click(toggle(s, "Düzenlenebilir"))
  await s.click(toggle(s, "Yakınlaştırma düğmeleri"))
  await s.flush()
  expect(s.get(".lab-fplot .m-fplot-side")).toBe(null)
  expect(s.get(".lab-fplot .m-fplot-zoom")).toBe(null)
  expect(s.get(".lab-fplot .m-fplot-chart") != null).toBe(true)
  s.dispose()
})
