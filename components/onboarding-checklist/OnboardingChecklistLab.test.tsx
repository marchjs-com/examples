// Tests for OnboardingChecklistLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <OnboardingChecklistLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.wait(() => …) waits until something is true; s.sees(text) checks the page.
// - The root gets the Lab's class `lab-ob`; while folded it holds the pill (`.m-ob-pill`), else the card.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { OnboardingChecklistLab } from "./OnboardingChecklistLab.tsx"

// The step's action (a promise of true) marks it done through bind:done; the count follows.
test("eylem adımı bitirir", async () => {
  const s = renderTest(() => <OnboardingChecklistLab />)
  expect(s.sees("0/3 tamam")).toBe(true)
  await s.click("Profili düzenle")
  await s.wait(() => s.sees("1/3 tamam"), { timeout: 2000 })
  expect(s.sees("Biten: profile")).toBe(true)
})

// Skipping counts as finished; at 100% onComplete runs and our final message replaces the steps.
test("atlayınca biter, bitiş mesajı çıkar", async () => {
  const s = renderTest(() => <OnboardingChecklistLab />)
  await s.click("Profili düzenle")
  await s.wait(() => s.sees("1/3 tamam"), { timeout: 2000 })
  await s.click("Şimdi değil")
  await s.click("Şimdi değil")
  await s.wait(() => s.sees("son: tamamlandı"), { timeout: 2000 })
  expect(s.sees("🎉 Hepsi tamam! Keyfini çıkar.")).toBe(true)
})

// bind:collapsed: folding from outside shows the pill; the card's own fold button does the same; dismiss hides it.
test("küçülür, açılır, kapanır", async () => {
  const s = renderTest(() => <OnboardingChecklistLab />)
  await s.click("Dışarıdan küçült")
  expect(s.get(".lab-ob .m-ob-pill")).toBeTruthy()
  await s.click(s.get(".lab-ob .m-ob-pill") as Element)
  await s.flush()
  expect(s.get(".lab-ob .m-ob-card")).toBeTruthy()
  await s.click("Listeyi kapat")
  expect(s.sees("Liste kapatıldı.")).toBe(true)
})
