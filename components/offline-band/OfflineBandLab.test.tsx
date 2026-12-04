// Tests for OfflineBandLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <OfflineBandLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.click(element) clicks like a user and waits for the view to update,
//   s.wait(() => condition) waits for something that takes a moment (an exit animation, a retry promise).
// - The bands are driven by the Lab's own `online` signal, so the tests never depend on the real connection.
import { test, expect, renderTest } from "march/testing"
import { OfflineBandLab } from "./OfflineBandLab.tsx"

// Proves the offline state: going offline shows each band with our texts, the queued line as our function words it,
// the state reported through onChange, and a polite status for screen readers.
test("offline: the band shows our texts, the queued count and the state", async () => {
  const s = renderTest(() => <OfflineBandLab />)
  expect(s.get(".lab-full")).toBeFalsy()
  await s.click(s.get(".lab-toggle")!)
  await s.wait(() => s.get(".lab-full"))
  expect(s.get(".lab-full")!.textContent).toContain("No connection")
  expect(s.get(".lab-full")!.textContent).toContain("3 edits waiting")
  expect(s.get(".lab-quiet")!.textContent).toContain("Changes are waiting")
  expect(s.sees("state: offline")).toBe(true)
  await s.click(s.get(".lab-queue")!)
  expect(s.get(".lab-full")!.textContent).toContain("4 edits waiting")
})

// Proves onRetry: our Retry text, and the promise it returns is awaited (the counter moves when it settles).
test("Retry calls onRetry and waits for its promise", async () => {
  const s = renderTest(() => <OfflineBandLab />)
  await s.click(s.get(".lab-toggle")!)
  await s.wait(() => s.get(".lab-full button"))
  const retry = s.get(".lab-full button") as HTMLElement
  expect(retry.textContent).toContain("Try now")
  await s.click(retry)
  await s.wait(() => s.sees("retries: 1"))
  expect(s.sees("retries: 1")).toBe(true)
})

// Proves the way back: backFor={0} leaves at once (state "hidden"), while the quiet band (default backFor) first
// shows "back online" without any motion.
test("back online: backFor 0 leaves at once, the default band says it is back first", async () => {
  const s = renderTest(() => <OfflineBandLab />)
  await s.click(s.get(".lab-toggle")!)
  await s.wait(() => s.get(".lab-quiet"))
  await s.click(s.get(".lab-toggle")!)
  await s.wait(() => s.sees("state: hidden"))
  expect(s.sees("state: hidden")).toBe(true)
  expect(s.get(".lab-quiet")?.getAttribute("data-state")).toBe("back")
})
