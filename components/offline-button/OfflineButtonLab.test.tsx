// Tests for OfflineButtonLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <OfflineButtonLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.sees(text) reads the visible text; s.click(target) acts like a user
//   (a target is a visible text, a selector or an element) and waits for the view to update, so tests that interact
//   are async; s.wait(fn) waits until fn() is truthy.
// - The tests check what a user or a screen reader can see (the button's name and text, the Lab's log), not internal
//   state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { OfflineButtonLab } from "./OfflineButtonLab.tsx"

// Before a press the button shows the Lab's own text and its accessible name starts with it and the title.
test("başta kendi metniyle bekler", () => {
  const s = renderTest(() => <OfflineButtonLab />)
  expect(s.get(".lab-main button")?.textContent).toContain("Cebime al")
  expect(s.get(".lab-main button")?.getAttribute("aria-label")).toContain("Laboratuvar şarkısı")
})

// A press starts the download (onSave counts it) and the file ends saved: onPhase reports "done".
test("basınca indirir, onSave ve onPhase çağrılır", async () => {
  const s = renderTest(() => <OfflineButtonLab />)
  await s.click(".lab-main button")
  await s.wait(() => s.get(".lab-log")?.textContent?.includes("başlatılan: 1"))
  await s.wait(() => s.get(".lab-log")?.textContent?.includes("aşama: done"), { timeout: 8000 })
  expect(s.get(".lab-main button")?.textContent).toContain("Cebimde")
})

// disabled: the button cannot be pressed.
test("disabled düğmeye basılamaz", () => {
  const s = renderTest(() => <OfflineButtonLab />)
  expect(s.get(".lab-off button")?.hasAttribute("disabled")).toBe(true)
})
