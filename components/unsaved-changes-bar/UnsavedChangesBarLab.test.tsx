// Tests for UnsavedChangesBarLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UnsavedChangesBarLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.wait(ms) lets the pretend save (50 ms) finish.
// - The leave question is the dirty-state manager's confirm dialog; we answer it by clicking its "Stay" button.
// - The bar gets the Lab's class `lab-unsaved`; it is `hidden` while nothing is unsaved; its message is in
//   `.m-unsaved-text`; `is-alert` is set for a moment after a refused leave.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { UnsavedChangesBarLab } from "./UnsavedChangesBarLab.tsx"

// Nothing unsaved: hidden. Two changes: shown with our own sentence and name.
test("değişiklik olunca çubuk görünür", async () => {
  const s = renderTest(() => <UnsavedChangesBarLab />)
  expect(s.get(".lab-unsaved")?.hasAttribute("hidden")).toBe(true)
  await s.click("Bir değişiklik")
  await s.click("Bir değişiklik")
  await s.flush()
  expect(s.get(".lab-unsaved")?.hasAttribute("hidden")).toBe(false)
  expect(s.get(".lab-unsaved .m-unsaved-text")?.textContent).toBe("2 değişiklik bekliyor")
  expect(s.get(".lab-unsaved")?.getAttribute("aria-label")).toBe("Belge değişiklikleri")
  s.dispose()
})

// A failing save shows its reason (labels.error) and calls onError; the next save succeeds.
test("başarısız kayıt hatayı gösterir, sonra kaydeder", async () => {
  const s = renderTest(() => <UnsavedChangesBarLab />)
  await s.click("Bir değişiklik")
  await s.click("Kayıt başarısız olsun")
  await s.click(s.get(".lab-unsaved .m-unsaved-save")!)
  await s.wait(120)
  expect(s.sees("Kaydedilemedi (disk dolu)")).toBe(true)
  expect(s.sees("son: hata: disk dolu")).toBe(true)
  await s.click("Kayıt başarılı olsun")
  await s.click(s.get(".lab-unsaved .m-unsaved-save")!)
  await s.wait(120)
  expect(s.sees("son: kaydedildi")).toBe(true)
  expect(s.sees("Hepsi kaydedildi")).toBe(true)
  s.dispose()
})

// Discard calls onDiscard; the Lab sets the count back to 0.
test("vazgeç değişiklikleri atar", async () => {
  const s = renderTest(() => <UnsavedChangesBarLab />)
  await s.click("Bir değişiklik")
  await s.click(s.get(".lab-unsaved .m-unsaved-discard")!)
  await s.flush()
  expect(s.sees("Değişiklik: 0 · son: atıldı")).toBe(true)
  s.dispose()
})

// A refused leave: the dirty-state manager asks, we answer "Stay", and the bar draws the eye.
test("ayrılma reddedilince çubuk dikkat çeker", async () => {
  const s = renderTest(() => <UnsavedChangesBarLab />)
  await s.click("Bir değişiklik")
  await s.click("Ayrılmayı dene")
  // the question is a dialog that loads on first use: give it a few short waits to open
  for (let i = 0; i < 40 && !s.get("[role=alertdialog]"); i++) await s.wait(50)
  // answer "Stay" ("Kal"; in English "Stay")
  await s.click(s.sees("Kal") ? "Kal" : "Stay")
  await s.flush()
  expect(s.sees("son: kalındı")).toBe(true)
  expect(s.get(".lab-unsaved")?.classList.contains("is-alert")).toBe(true)
  s.dispose()
})
