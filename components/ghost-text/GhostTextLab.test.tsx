// Tests for GhostTextLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <GhostTextLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.type(element, text) types like a user (the input event fires), s.press(key, element) presses a key,
//   s.wait(() => condition) waits for the suggestion to arrive.
// - The Lab's suggest answers at once and only after "Hel", so the tests know what will be shown.
import { test, expect, renderTest } from "march/testing"
import { GhostTextLab } from "./GhostTextLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null
const field = (s: ReturnType<typeof renderTest>) => q(s, ".lab-field input") ?? q(s, "input.lab-field")

// Proves the suggestion: drawn faintly after the caret in our ghost class, while the value stays what was typed.
test("typing asks suggest; the ghost shows the rest, the value is unchanged", async () => {
  const s = renderTest(() => <GhostTextLab />)
  const input = field(s) as HTMLInputElement
  await s.type(input, "Hel")
  await s.wait(() => q(s, ".lab-ghost.is-shown"))
  expect(q(s, ".lab-ghost .m-ghost-text-hint")!.textContent).toBe("lo world")
  expect(input.value).toBe("Hel")
})

// Proves acceptKeys ["Tab"]: Tab takes the whole suggestion and onAccept reports it.
test("Tab takes the suggestion and onAccept reports it", async () => {
  const s = renderTest(() => <GhostTextLab />)
  const input = field(s) as HTMLInputElement
  await s.type(input, "Hel")
  await s.wait(() => q(s, ".lab-ghost.is-shown"))
  await s.press("Tab", input)
  expect(input.value).toBe("Hello world")
  expect(q(s, ".lab-log")!.textContent).toContain("accept all lo world")
})

// Proves Escape (onDismiss) and the GhostText layer on its own (our text, drawn as long as `text` has one).
test("Escape dismisses; the layer alone draws our text", async () => {
  const s = renderTest(() => <GhostTextLab />)
  const input = field(s) as HTMLInputElement
  await s.type(input, "Hel")
  await s.wait(() => q(s, ".lab-ghost.is-shown"))
  await s.press("Escape", input)
  expect(q(s, ".lab-log")!.textContent).toContain("dismiss lo world")
  await s.wait(() => q(s, ".lab-layer"))
  expect(q(s, ".lab-layer .m-ghost-text-hint")!.textContent).toBe("orld")
})
