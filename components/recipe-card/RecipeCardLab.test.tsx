// Tests for RecipeCardLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <RecipeCardLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-recipe`. s.dispose() removes the Lab at the end.
// - s.click("text") clicks a button by its text or accessible name; the scaler's buttons are named by labels.fewer /
//   labels.more and the step numbers by labels.step.
// - The Lab pins the timers' clock with `now`, so starting a timer never depends on the real time. The amounts used
//   here are whole numbers or kitchen fractions, which read the same in every language.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { RecipeCardLab } from "./RecipeCardLab.tsx"

const qty = (s: { all(sel: string): Element[] }) => s.all(".lab-recipe .m-recipe-qty").map((el) => el.textContent)

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself (a click on
// the label's text reaches the switch in a browser, but not in every test runner).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-recipe .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// bind:servings: from 4 to 6 portions every amount grows by half (½ cup → ¾ cup, 2 eggs → 3).
test("porsiyon ölçekleyici miktarları büyütür", async () => {
  const s = renderTest(() => <RecipeCardLab />)
  await s.flush()
  expect(qty(s)[3]).toBe("2 adet")
  await s.click("Daha çok porsiyon")
  await s.click("Daha çok porsiyon")
  await s.flush()
  expect(s.sees("porsiyon: 6")).toBe(true)
  expect(qty(s)[2]).toBe("¾ cup")
  expect(qty(s)[3]).toBe("3 adet")
  expect(s.get(".lab-recipe .m-recipe-serv")?.textContent).toBe("6 porsiyon")
  s.dispose()
})

// bind:units: "Metrik" turns a cup into its nearest metric unit (1 cup ≈ ¼ L) and writes the choice back.
test("metrik birimler", async () => {
  const s = renderTest(() => <RecipeCardLab />)
  await s.click("Metrik")
  await s.flush()
  expect(s.sees("birim: metric")).toBe(true)
  expect(qty(s)[1]).toBe("¼ L")
  s.dispose()
})

// bind:step + onStep: pressing "Adım 3" makes the third step current; starting a timer selects its step too.
test("adım seçimi ve zamanlayıcı", async () => {
  const s = renderTest(() => <RecipeCardLab />)
  await s.click("Adım 3")
  await s.flush()
  expect(s.all(".lab-recipe .m-recipe-step")[2]?.getAttribute("aria-current")).toBe("step")
  expect(s.sees("olay: adım 3 seçildi")).toBe(true)
  await s.click("8 dk başlat")
  await s.flush()
  expect(s.sees("adım: 2")).toBe(true)
  expect(s.get(".lab-recipe .m-recipe-cd")).toBeTruthy()
  await s.click("Zamanlayıcıyı durdur")
  await s.flush()
  expect(s.get(".lab-recipe .m-recipe-cd")).toBe(null)
  s.dispose()
})

// bind:checked and the switches: "Hepsini işaretle" ticks every ingredient; "Birim anahtarı" off removes the switch.
test("işaretler ve anahtarlar", async () => {
  const s = renderTest(() => <RecipeCardLab />)
  await s.click("Hepsini işaretle")
  await s.flush()
  expect(s.all(".lab-recipe .m-recipe-ing.is-done").length).toBe(6)
  await s.click(toggle(s, "Birim anahtarı"))
  await s.flush()
  expect(s.get(".lab-recipe .m-recipe-units")).toBe(null)
  s.dispose()
})
