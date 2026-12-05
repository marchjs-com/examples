// Tests for AgeGateLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AgeGateLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element with that text or accessible name (or a CSS selector) and waits for the view.
// - s.type(element, text) types like a user; s.press("Enter", element) presses a key; s.flush() settles updates.
// - The gate gets the Lab's class `lab-age`; its state is a class too (`is-ask`, `is-passed`, `is-blocked`); the three
//   fields sit in `.m-age-day`, `.m-age-month` and `.m-age-year`.
// The Lab's clock is fixed (now={() => NOW}, 15 June 2026), so the ages below never change. Each test first presses
// "Unut", which forgets a pass an earlier test remembered.
// To adapt them: copy one test, change the date you type or the expected text.
import { test, expect, renderTest } from "march/testing"
import { AgeGateLab } from "./AgeGateLab.tsx"

const input = (s: ReturnType<typeof renderTest>, part: string) => s.get(`.lab-age .m-age-${part} input`) as HTMLInputElement
const birth = async (s: ReturnType<typeof renderTest>, d: string, m: string, y: string) => {
  await s.type(input(s, "day"), d)
  await s.type(input(s, "month"), m)
  await s.type(input(s, "year"), y)
}

// Exactly 18 on the fixed day: Enter passes, the content shows, onPass gets the age and (keepBirthDate) the date.
test("18 yaşını dolduran geçer", async () => {
  const s = renderTest(() => <AgeGateLab />)
  await s.click("Unut")
  await birth(s, "15", "06", "2008")
  await s.press("Enter", input(s, "year"))
  await s.flush()
  expect(s.get(".lab-age")?.classList.contains("is-passed")).toBe(true)
  expect(s.sees("Gizli içerik")).toBe(true)
  expect(s.sees("Son istek: geçti · 18 · 2008-06-15")).toBe(true)
})

// One day short is blocked: our own blocked content, our exit and retry labels.
test("bir gün eksik engellenir", async () => {
  const s = renderTest(() => <AgeGateLab />)
  await s.click("Unut")
  await birth(s, "16", "06", "2008")
  await s.click("Doğrula")
  await s.flush()
  expect(s.get(".lab-age")?.classList.contains("is-blocked")).toBe(true)
  expect(s.sees("Bu sayfa yalnız yetişkinler için.")).toBe(true)
  await s.click("Çık")
  expect(s.sees("Son istek: çıkış")).toBe(true)
  await s.click("Tekrar dene")
  await s.flush()
  expect(s.get(".lab-age")?.classList.contains("is-ask")).toBe(true)
})

// The yes / no mode uses our own question and answers.
test("evet / hayır kipi", async () => {
  const s = renderTest(() => <AgeGateLab />)
  await s.click("Unut")
  await s.click("Evet / hayır")
  await s.flush()
  expect(s.sees("18 yaşında ya da büyük müsün?")).toBe(true)
  await s.click("Evet, 18 yaşından büyüğüm")
  await s.flush()
  expect(s.sees("Gizli içerik")).toBe(true)
})

// A remembered pass (session, our key) opens a new gate without asking; "Unut" forgets it.
test("geçiş hatırlanır ve unutulur", async () => {
  const s = renderTest(() => <AgeGateLab />)
  await s.click("Unut")
  await s.click("Evet / hayır")
  await s.click("Evet, 18 yaşından büyüğüm")
  await s.flush()
  s.dispose()
  const again = renderTest(() => <AgeGateLab />)
  expect(again.get(".lab-age")?.classList.contains("is-passed")).toBe(true)
  await again.click("Unut")
  await again.flush()
  expect(again.get(".lab-age")?.classList.contains("is-ask")).toBe(true)
})
