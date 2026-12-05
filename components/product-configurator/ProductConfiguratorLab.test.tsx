// Tests for ProductConfiguratorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ProductConfiguratorLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the
//   whole page, so every selector starts with the Lab's class `.lab-config`. s.dispose() removes the Lab at the end.
// - The configurator's own total glides (a tween), so the tests read the Lab's line instead: it is written by
//   onChange with the exact total, at once. The stage does not spin in the Lab (spin is off until "Dönsün").
// - The Lab's "1. / 2. / 3. adım" switch is bound to the Stepper (bind:step), so a test can jump to any step.
// - s.click("text") clicks a button by its text or accessible name (the colour swatches are named by their label).
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ProductConfiguratorLab } from "./ProductConfiguratorLab.tsx"

// The first option of every step to start with (defaultConfig); onChange reports the base total at once.
test("başlangıç seçimleri ve toplam", async () => {
  const s = renderTest(() => <ProductConfiguratorLab />)
  await s.flush()
  expect(s.sees("abajur: cone · renk: gold · ekler: yok · toplam: 1200")).toBe(true)
  expect(s.all(".lab-config .m-config-lines li").length).toBe(3)
  expect(s.get(".lab-config .m-config-name")?.textContent).toBe("Masa lambası")
  s.dispose()
})

// bind:step jumps to the colour step; the "Mavi" swatch writes bind:value, the total and the stage's tint follow.
test("renk seçimi fiyatı ve sahneyi değiştirir", async () => {
  const s = renderTest(() => <ProductConfiguratorLab />)
  await s.flush()
  await s.click("2. adım")
  await s.flush()
  await s.click("Mavi")
  await s.flush()
  expect(s.sees("renk: blue")).toBe(true)
  expect(s.sees("toplam: 1280")).toBe(true)
  expect((s.get(".lab-config .m-config-face") as HTMLElement | null)?.style.getPropertyValue("--m-config-c")).toBe("var(--m-brand-blue)")
  s.dispose()
})

// The last step's button (labels.done) calls onDone with the price lines and the total.
test("son adım siparişi teslim eder", async () => {
  const s = renderTest(() => <ProductConfiguratorLab />)
  await s.flush()
  await s.click("3. adım")
  await s.flush()
  await s.click("Siparişi tamamla")
  await s.flush()
  expect(s.sees("son: 2 satır, 1200")).toBe(true)
  s.dispose()
})

// preview: our own view replaces the stage's shape; it is handed the current choices.
test("kendi önizleme", async () => {
  const s = renderTest(() => <ProductConfiguratorLab />)
  await s.flush()
  await s.click("Kendi önizlemem")
  await s.flush()
  expect(s.get(".lab-config .lab-config-mine")?.textContent).toBe("Kendi önizlemem: cone")
  expect(s.get(".lab-config .m-config-body")).toBe(null)
  s.dispose()
})
