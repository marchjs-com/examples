// Tests for UpdatePromptLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UpdatePromptLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.click(element) clicks like a user and waits for the view to update,
//   s.wait(() => condition) waits for something that takes a moment (Reload's promise, an exit).
import { test, expect, renderTest } from "march/testing"
import { UpdatePromptLab } from "./UpdatePromptLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves the installing state: our text, the version through our function, a progress bar at 40 that becomes
// indeterminate (no aria-valuenow) when progress is null, and no Reload button yet.
test("installing: our text and version, the bar's value and the indeterminate bar", async () => {
  const s = renderTest(() => <UpdatePromptLab />)
  const card = q(s, ".lab-card")!
  expect(card.textContent).toContain("Downloading…")
  expect(card.textContent).toContain("v5.0")
  expect(card.querySelector("[role=progressbar]")!.getAttribute("aria-valuenow")).toBe("40")
  expect(card.querySelector(".m-update-prompt-reload")).toBeFalsy()
  await s.click(q(s, ".lab-unknown")!)
  expect(card.querySelector("[role=progressbar]")!.getAttribute("aria-valuenow")).toBe(null)
})

// Proves the ready state: our title and buttons, the notes open with our list, and Reload calling onUpdate.
test("ready: our texts and notes; Reload calls onUpdate", async () => {
  const s = renderTest(() => <UpdatePromptLab />)
  await s.click(q(s, ".lab-ready")!)
  const card = q(s, ".lab-card")!
  expect(card.textContent).toContain("Version ready")
  expect((card.querySelector("details") as HTMLDetailsElement).open).toBe(true)
  expect(card.textContent).toContain("Offline mode")
  await s.click(card.querySelector(".m-update-prompt-reload") as HTMLElement)
  await s.wait(() => s.sees("updates: 1"))
  expect(s.sees("updates: 1")).toBe(true)
})

// Proves Later (onSnooze, the card goes away) and snooze={false} (no Later on the band).
test("Later snoozes the card; the band has no Later", async () => {
  const s = renderTest(() => <UpdatePromptLab />)
  await s.click(q(s, ".lab-ready")!)
  expect(q(s, ".lab-band .m-update-prompt-later")).toBeFalsy()
  await s.click(q(s, ".lab-card .m-update-prompt-later")!)
  expect(s.sees("snoozes: 1")).toBe(true)
  await s.wait(() => !q(s, ".lab-card"))
  expect(q(s, ".lab-card")).toBeFalsy()
})
