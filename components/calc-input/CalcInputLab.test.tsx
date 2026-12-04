// Tests for CalcInputLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CalcInputLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.type("Tutar", text) finds a field by its label (or aria-label), types like a user and returns the <input>;
//   s.press("Enter", input) presses a key on it; s.text() is all visible text; s.get(selector) returns one element.
// - The expression parser is a separate module that loads lazily the first time an expression is typed, so the pill
//   (".m-calc-preview") is NOT there synchronously. The tests wait for it with s.wait(() => condition).
// - The tests type decimals only into fields that have locale="tr" in the Lab, so they do not depend on the language of
//   the machine that runs them.
// To adapt them: copy one test, change the typed text and the expected text.
import { test, expect, renderTest } from "march/testing"
import { CalcInputLab } from "./CalcInputLab.tsx"

// "=1,5*4" is read with Turkish decimals: the pill (our `preview` function: "text -> result") shows the result 6, but
// nothing is stored yet. Enter keeps it: the stored value becomes 6 and onCalc's report appears.
test("işlem yazınca canlı sonuç görünür; Enter sonucu tutar ve onCalc bildirir", async () => {
  const s = renderTest(() => <CalcInputLab />)
  const input = await s.type("Tutar", "=1,5*4") as HTMLInputElement
  await s.wait(() => s.get(".lab-main")?.closest(".m-calc")?.querySelector(".m-calc-preview")?.textContent === "=1,5*4 → 6")
  expect(s.text().includes("Değer: 7")).toBe(true)
  await s.press("Enter", input)
  expect(s.text().includes("Değer: 6")).toBe(true)
  expect(s.text().includes("Son hesap: =1,5*4 = 6")).toBe(true)
})

// `max={1000}`: the result of 999+5 is clamped to 1000 when committed. Escape does the opposite of Enter: it drops the
// expression and the stored value stays as it was.
test("sonuç max'a kırpılır; Escape işlemi bırakır", async () => {
  const s = renderTest(() => <CalcInputLab />)
  const input = await s.type("Tutar", "999+5") as HTMLInputElement
  await s.wait(() => s.get(".lab-main")?.closest(".m-calc")?.querySelector(".m-calc-preview") !== null)
  await s.press("Enter", input)
  expect(s.text().includes("Değer: 1000")).toBe(true)
  await s.type("Tutar", "5+5")
  await s.wait(() => s.get(".lab-main")?.closest(".m-calc")?.querySelector(".m-calc-preview") !== null)
  await s.press("Escape", input)
  expect(s.text().includes("Değer: 1000")).toBe(true)
})

// `trigger="="`: plain "2+2" is not an expression, so the field is invalid and shows no pill. "=2+2" is calculated and
// the pill is drawn by that field's own `preview` function ("-> 4").
test("trigger \"=\": yalnız eşittirle başlayan metin hesaplanır", async () => {
  const s = renderTest(() => <CalcInputLab />)
  const input = await s.type("Yalnız eşittir", "2+2") as HTMLInputElement
  expect(input.getAttribute("aria-invalid")).toBe("true")
  expect(input.closest(".m-calc")?.querySelector(".m-calc-preview")).toBe(null)
  await s.type("Yalnız eşittir", "=2+2")
  await s.wait(() => input.closest(".m-calc")?.querySelector(".m-calc-preview")?.textContent === "→ 4")
  expect(input.getAttribute("aria-invalid")).toBe(null)
})

// `preview={false}`: there is no visible pill, but the result is still announced in the polite live region
// (role="status"), which is what a screen reader reads.
test("preview false: görünür hap yok ama sonuç duyurulur", async () => {
  const s = renderTest(() => <CalcInputLab />)
  const input = await s.type("Sessiz alan", "3*3") as HTMLInputElement
  const box = input.closest(".m-calc") as HTMLElement
  await s.wait(() => box.querySelector("[role=status]")?.textContent === "= 9")
  expect(box.querySelector(".m-calc-preview")).toBe(null)
})
