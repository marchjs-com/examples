// Tests for ProfileCompletionLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ProfileCompletionLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - Each step's button is named "<action>: <step>" ("Yaz: Kendini anlat"), so s.click finds it by that name.
// - s.sees(text) says whether the page shows a text; s.get(selector) returns an element.
// To adapt them: copy one test, change the step you press or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ProfileCompletionLab } from "./ProfileCompletionLab.tsx"

// Our labels: the heading, "2 adım daha"; `next="bio"` highlights "Kendini anlat" with "Önce bu".
test("başlık ve öne çıkan adım", async () => {
  const s = renderTest(() => <ProfileCompletionLab />)
  expect(s.sees("Profilini doldur")).toBe(true)
  expect(s.sees("2 adım daha")).toBe(true)
  expect(s.get(".lab-profile .is-next")?.textContent?.includes("Önce bu")).toBe(true)
})

// A step's button runs onAction; we mark the step done, so one step is left.
test("adım tamamlanır", async () => {
  const s = renderTest(() => <ProfileCompletionLab />)
  await s.click("Yaz: Kendini anlat")
  expect(s.sees("son istek: bio")).toBe(true)
  expect(s.sees("1 adım daha")).toBe(true)
})

// The last step completes the profile: onComplete runs once and the toggle can open the folded list again.
test("hepsi bitince bir kez kutlanır", async () => {
  const s = renderTest(() => <ProfileCompletionLab />)
  await s.click("Yaz: Kendini anlat")
  await s.click("Yükle: Fotoğraf ekle")
  await s.flush(4)
  expect(s.sees("Hepsi tamam")).toBe(true)
  expect(s.sees("Tamamlanma: 1")).toBe(true)
  await s.click("Adımları aç")
  expect(s.get(".lab-profile .m-completion-steps")?.hasAttribute("hidden")).toBe(false)
})

// The live switches: the bar variant and hideDone.
test("çubuk ve tamamlananları gizle", async () => {
  const s = renderTest(() => <ProfileCompletionLab />)
  await s.click("Çubuk")
  expect(s.get(".lab-profile [role=progressbar]")).toBeTruthy()
  await s.click("Tamamlananları gizle")
  expect(s.sees("Adını yaz")).toBe(false)
})
