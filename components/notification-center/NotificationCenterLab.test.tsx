// Tests for NotificationCenterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <NotificationCenterLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what a user or a screen reader observes: the bell's name with the count, the rows of the inline list.
import { test, expect, renderTest } from "march/testing"
import { NotificationCenterLab } from "./NotificationCenterLab.tsx"

// The bell's accessible name comes from labels.bellCount: three unread notifications.
test("zilin adı okunmamış sayısını söyler", () => {
  const s = renderTest(() => <NotificationCenterLab />)
  expect(s.get(".lab-bell .m-notif-bell")?.getAttribute("aria-label")).toBe("3 yeni bildirim")
})

// The inline list does not stack or group: every notification is its own article.
test("satır içi liste her bildirimi gösterir", () => {
  const s = renderTest(() => <NotificationCenterLab />)
  expect(s.all(".lab-inline article").length).toBe(3)
})

// Opening a notification marks it read: the inline copy has no hooks, so the change stays in the view.
test("bildirime basınca okundu olur", async () => {
  const s = renderTest(() => <NotificationCenterLab />)
  const first = s.get(".lab-inline article")!
  expect(first.className).toContain("is-unread")
  await s.click(first)
  expect(s.get(".lab-inline article")?.className.includes("is-unread")).toBe(false)
})
