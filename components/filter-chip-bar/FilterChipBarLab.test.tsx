// Tests for FilterChipBarLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FilterChipBarLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.all(selector) every match; s.sees(text) says whether the page shows a text.
// - The bar gets the Lab's class `lab-fcb`; each chip's button has the class `m-chip2-hit`, aria-pressed and data-value.
// To adapt them: copy one test, change the chip you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FilterChipBarLab } from "./FilterChipBarLab.tsx"

// A chip by its value: every chip button carries data-value (its label and count are one text, so we do not click by text).
const chip = (value: string) => `.lab-fcb [data-value="${value}"]`

// Two chips on in multiple mode: the bound value and onChange's log both show it.
test("iki filtre seçilir, değer ve günlük güncellenir", async () => {
  const s = renderTest(() => <FilterChipBarLab />)
  await s.click(chip("sun"))
  await s.click(chip("night"))
  await s.flush()
  expect(s.sees("Seçim: sun, night")).toBe(true)
  expect(s.sees("son değişim: sun+night")).toBe(true)
})

// "Sıfırla" (labels.clearAll) empties the selection and only shows while something is on.
test("Sıfırla seçimi temizler", async () => {
  const s = renderTest(() => <FilterChipBarLab />)
  expect(s.sees("Sıfırla")).toBe(false)
  await s.click(chip("sun"))
  await s.click("Sıfırla")
  await s.flush()
  expect(s.sees("Seçim: yok")).toBe(true)
})

// Single mode: a second chip replaces the first one.
test("tek seçimde yeni çip eskisinin yerini alır", async () => {
  const s = renderTest(() => <FilterChipBarLab />)
  await s.click("Tek seçim yap")
  await s.click(chip("sun"))
  await s.click(chip("night"))
  await s.flush()
  expect(s.sees("Seçim: night")).toBe(true)
})

// The bar is a toolbar named by labels.bar; the disabled filter cannot be pressed.
test("araç çubuğu adı ve devre dışı filtre", () => {
  const s = renderTest(() => <FilterChipBarLab />)
  expect(s.get(".lab-fcb")?.getAttribute("aria-label")).toBe("Hava filtreleri")
  expect(s.get(chip("off"))?.hasAttribute("disabled")).toBe(true)
})
