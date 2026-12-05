// Tests for SmartLockLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SmartLockLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-lock`. s.dispose() removes the Lab at the end.
// - Unlocking needs a long press, so the tests open the door with the Lab's "Uzaktan aç" button (it flips the bound
//   state, as a phone app would). The Lab's hooks are synchronous and auto-lock is off: no timers, no waiting.
// - The state word is `.m-lock-state` (labels.locked / unlocked / jammed), the error `.m-lock-error`.
// - s.click("text") clicks a button by its text; a Toggle is clicked through the toggle() helper below.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SmartLockLab } from "./SmartLockLab.tsx"

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself.
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-lock .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

const state = (s: { get(sel: string): Element | null }) => s.get(".lab-lock .m-lock-state")?.textContent

// Locked at the start: our words, the battery badge and the last event by Ayşe.
test("kilitli kapı, pil ve son olay", async () => {
  const s = renderTest(() => <SmartLockLab />)
  await s.flush()
  expect(state(s)).toBe("Kilitli")
  expect(s.get(".lab-lock .m-lock-name")?.textContent).toBe("Ön kapı")
  expect(s.get(".lab-lock .m-lock-battery")?.textContent).toBe("Pil %64")
  expect(s.get(".lab-lock .m-lock-event")?.textContent).toContain("Ayşe kilitledi")
  expect(s.get(".lab-lock .m-lock-hold")).not.toBe(null)
  s.dispose()
})

// Opened remotely, the lock shows "Şimdi kilitle"; pressing it runs onLock and bind:locked turns back to locked.
test("uzaktan aç, sonra kilitle", async () => {
  const s = renderTest(() => <SmartLockLab />)
  await s.click("Uzaktan aç")
  await s.flush()
  expect(state(s)).toBe("Açık")
  await s.click("Şimdi kilitle")
  await s.flush(4)
  expect(state(s)).toBe("Kilitli")
  expect(s.sees("son: kilitlendi")).toBe(true)
  s.dispose()
})

// "Sıkışsın" makes onLock throw: the lock says "Sıkıştı", shows the message and stays open.
test("sıkışınca hata gösterir", async () => {
  const s = renderTest(() => <SmartLockLab />)
  await s.click(toggle(s, "Sıkışsın"))
  await s.click("Uzaktan aç")
  await s.click("Şimdi kilitle")
  await s.flush(4)
  expect(state(s)).toBe("Sıkıştı")
  expect(s.get(".lab-lock .m-lock-error")?.textContent).toBe("Sürgü takıldı")
  expect(s.get(".lab-lock .m-lock")?.classList.contains("is-jammed")).toBe(true)
  s.dispose()
})

// disabled: the root is marked, so nothing can be pressed.
test("devre dışı", async () => {
  const s = renderTest(() => <SmartLockLab />)
  await s.click(toggle(s, "Devre dışı"))
  await s.flush()
  expect(s.get(".lab-lock .m-lock")?.classList.contains("is-disabled")).toBe(true)
  s.dispose()
})
