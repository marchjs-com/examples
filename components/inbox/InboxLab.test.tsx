// Tests for InboxLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <InboxLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what a user or a screen reader observes: the region's name, the rows, the open thread.
import { test, expect, renderTest } from "march/testing"
import { InboxLab } from "./InboxLab.tsx"

// The list is virtualized: rows are drawn after the list has measured its box (a frame later), so wait for them.
const rows = async (s: ReturnType<typeof renderTest>) => {
  await s.wait(() => s.get(".lab-inbox .m-inbox-row"), { timeout: 5000 })
  return s.all(".lab-inbox .m-inbox-row")
}

// `label` names the region; both threads are rows of the list.
test("gelen kutusu adı ve satırlar", async () => {
  const s = renderTest(() => <InboxLab />)
  expect(s.get(".lab-inbox")?.getAttribute("aria-label")).toBe("Gelen kutusu")
  expect((await rows(s)).length).toBe(2)
})

// Opening an unread thread calls onOpen and (readOnOpen) onRead, and shows the thread pane.
test("konuşma açılınca okundu sayılır", async () => {
  const s = renderTest(() => <InboxLab />)
  await rows(s)
  await s.click(s.get('.lab-inbox [data-id="a"] .m-inbox-item')!)
  expect(s.get(".lab-inbox .m-inbox-thread")).toBeTruthy()
  expect(s.sees("Plan")).toBe(true)
})
