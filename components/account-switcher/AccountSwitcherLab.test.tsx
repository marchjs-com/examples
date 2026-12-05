// Tests for AccountSwitcherLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AccountSwitcherLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element (the floating panel is in the page too, so `.lab-panel` finds it).
// - Each row carries its name in `data-name`; `row(s, name)` below picks one by it.
// To adapt them: copy one test, change the row you pick or the expected text.
import { test, expect, renderTest } from "march/testing"
import { AccountSwitcherLab } from "./AccountSwitcherLab.tsx"

// The row of an account or workspace, found by the name it carries.
const row = (s: { all(sel: string): Element[] }, name: string) => s.all("[data-name]").find((x) => x.getAttribute("data-name") === name) as Element

// The trigger is named by labels.trigger; clicking it opens our panel with the search field (search is on).
test("tetikleyici paneli açar", async () => {
  const s = renderTest(() => <AccountSwitcherLab />)
  expect(s.get(".lab-switch")?.getAttribute("aria-label")).toBe("Hesap seçici: Kerem Demir, Atölye")
  await s.click(".lab-switch")
  expect(s.get(".lab-panel")).toBeTruthy()
  expect(s.get(".lab-panel input")?.getAttribute("aria-label")).toBe("Hesap ya da alan ara")
})

// Picking a workspace runs onSwitch, then the value changes (bind:value) and onChange hears it.
test("çalışma alanına geçilir", async () => {
  const s = renderTest(() => <AccountSwitcherLab />)
  await s.click(".lab-switch")
  await s.click(row(s, "Okul Projesi"))
  await s.flush(4)
  expect(s.sees("Yer: kerem / okul")).toBe(true)
  expect(s.sees("son istek: değişti: kerem")).toBe(true)
})

// A failing onSwitch keeps us where we were and shows its message in the panel.
test("hata olursa yerinde kalır", async () => {
  const s = renderTest(() => <AccountSwitcherLab />)
  await s.click("Geçiş hata versin")
  await s.click(".lab-switch")
  await s.click(row(s, "Zeynep Arslan"))
  await s.flush(4)
  expect(s.sees("Sunucu yanıt vermedi")).toBe(true)
  expect(s.sees("Yer: kerem / atolye")).toBe(true)
})

// The other hooks: each button calls its own; compact leaves only the avatar on the trigger.
test("kancalar ve dar ray", async () => {
  const s = renderTest(() => <AccountSwitcherLab />)
  await s.click(".lab-switch")
  await s.click("Hepsinden çık")
  expect(s.sees("son istek: hepsinden çıkış")).toBe(true)
  await s.click("Dar ray")
  expect(s.get(".lab-switch")?.classList.contains("is-compact")).toBe(true)
})
