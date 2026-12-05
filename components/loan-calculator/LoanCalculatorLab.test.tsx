// Tests for LoanCalculatorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <LoanCalculatorLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-loan`. s.dispose() removes the Lab at the end.
// - The figures are read from the Lab's status line (onSummary, rounded to whole units), not from the formatted tiles,
//   so the tests pass in any language and any currency format.
// - 100 000 at 12 % a year over 12 months: 8 885 a month with equal payments; 9 333 then down to 8 417 with equal
//   principal; 8 333 without interest. These are plain arithmetic, so the expectations never change.
// To adapt them: copy one test, change the button you click or the expected numbers.
import { test, expect, renderTest } from "march/testing"
import { LoanCalculatorLab } from "./LoanCalculatorLab.tsx"

type Screen = ReturnType<typeof renderTest>
// A Toggle is clicked on its switch (found by the label text): that works in a browser and in a headless test DOM.
const toggle = (s: Screen, name: string) =>
  s.all(".lab-loan-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// Equal payments: onSummary reports the monthly payment, the total and the interest.
test("eşit taksitli plan", async () => {
  const s = renderTest(() => <LoanCalculatorLab />)
  await s.flush()
  expect(s.sees("Durum: annuity · 12 ay · taksit 8885 · son 8885 · toplam 106619 · faiz 6619")).toBe(true)
  await s.click("Faizsiz")
  await s.flush()
  expect(s.sees("taksit 8333 · son 8333 · toplam 100000 · faiz 0")).toBe(true)
  s.dispose()
})

// bind:method: "Eşit anapara" (our labels.linear) switches the method; the first tile is now "İlk taksit".
test("eşit anapara yöntemi", async () => {
  const s = renderTest(() => <LoanCalculatorLab />)
  await s.click("Eşit anapara")
  await s.flush()
  expect(s.sees("Durum: linear · 12 ay · taksit 9333 · son 8417 · toplam 106500 · faiz 6500")).toBe(true)
  expect(s.sees("İlk taksit")).toBe(true)
  s.dispose()
})

// note and chart: our note shows under the figures; the switches hide it and remove the yearly bars.
test("not ve grafik kapanır", async () => {
  const s = renderTest(() => <LoanCalculatorLab />)
  await s.flush()
  expect(s.sees("Yalnız bir tahmindir")).toBe(true)
  expect(s.get(".lab-loan .m-loan-chart") != null).toBe(true)
  await s.click(toggle(s, "Not"))
  await s.click(toggle(s, "Grafik"))
  await s.flush()
  expect(s.get(".lab-loan .m-loan-note")?.hasAttribute("hidden")).toBe(true)
  expect(s.get(".lab-loan .m-loan-chart")).toBe(null)
  s.dispose()
})

// methods: switched off, the equal payments / equal principal switch leaves.
test("yöntem seçici gizlenir", async () => {
  const s = renderTest(() => <LoanCalculatorLab />)
  await s.flush()
  expect(s.get(".lab-loan .m-loan-method") != null).toBe(true)
  await s.click(toggle(s, "Yöntem seçici"))
  await s.flush()
  expect(s.get(".lab-loan .m-loan-method")).toBe(null)
  s.dispose()
})
