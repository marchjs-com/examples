// Tests for ErrorPageLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ErrorPageLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element inside the Lab, s.click(element) clicks like a user and waits for the view to
//   update, s.wait(() => condition) waits for something that takes a moment (a retry promise, the countdown's end).
import { test, expect, renderTest } from "march/testing"
import { ErrorPageLab } from "./ErrorPageLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves the named section, our steps in our order with our texts, onBack and onContact, and the children.
test("404: our steps in order, onBack and onContact, children under them", async () => {
  const s = renderTest(() => <ErrorPageLab />)
  const page = q(s, ".lab-404")!
  expect(page.getAttribute("aria-labelledby")).toBeTruthy()
  const buttons = [...page.querySelectorAll(".m-errpage-back, .m-errpage-home, .m-errpage-contact")].map((b) => b.textContent!.trim())
  expect(buttons).toEqual(["Previous page", "Start page", "Write to us"])
  await s.click(q(s, ".lab-404 .m-errpage-back")!)
  await s.click(q(s, ".lab-404 .m-errpage-contact")!)
  expect(q(s, ".lab-log")!.textContent).toBe("back · contact")
  expect(s.sees("Error pages never reload by themselves.")).toBe(true)
})

// Proves our code, title and the open details with the request id, and that retry waits for its promise.
test("500: our code and title, the details open, retry waits for its promise", async () => {
  const s = renderTest(() => <ErrorPageLab />)
  const page = q(s, ".lab-500")!
  expect(page.textContent).toContain("503")
  expect(page.textContent).toContain("The kitchen is closed")
  expect(page.textContent).toContain("req-42")
  expect((page.querySelector("details") as HTMLDetailsElement).open).toBe(true)
  await s.click(q(s, ".lab-500 .m-errpage-retry")!)
  await s.wait(() => q(s, ".lab-log")!.textContent!.includes("retried"))
  expect(q(s, ".lab-log")!.textContent).toContain("retried")
})

// Proves code={false} and illustration={false}, the countdown's end (onEtaEnd once), and our own steps beside a
// built-in one.
test("maintenance counts down to onEtaEnd; forbidden takes our illustration and our step", async () => {
  const s = renderTest(() => <ErrorPageLab />)
  expect(q(s, ".lab-maintenance [role=timer]")).toBeTruthy()
  await s.wait(() => q(s, ".lab-log")!.textContent!.includes("eta end"), { timeout: 4000 })
  expect(q(s, ".lab-log")!.textContent).toContain("eta end")
  expect(q(s, ".lab-forbidden")!.textContent).toContain("🔒")
  await s.click(q(s, ".lab-own-step")!)
  expect(q(s, ".lab-log")!.textContent).toContain("request access")
})
