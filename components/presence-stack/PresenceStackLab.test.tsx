// Tests for PresenceStackLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PresenceStackLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what a user or a screen reader observes: the group name, "+N", the pressed state of a followed avatar.
import { test, expect, renderTest } from "march/testing"
import { PresenceStackLab } from "./PresenceStackLab.tsx"

// labels.group names the stack; max=2 leaves two people behind our own "+N".
test("grup adı ve +N görünür", () => {
  const s = renderTest(() => <PresenceStackLab />)
  expect(s.get(".lab-stack")?.getAttribute("aria-label")).toBe("4 kişi burada")
  expect(s.get(".lab-more")?.textContent).toBe("+2")
})

// With onFollow an avatar is a toggle: clicking follows that person (aria-pressed) and onPeerClick / onFollow fire.
test("avatara basınca takip edilir", async () => {
  const s = renderTest(() => <PresenceStackLab />)
  const first = s.get(".lab-stack .m-presence-item")!
  await s.click(first)
  expect(first.getAttribute("aria-pressed")).toBe("true")
  expect(s.get(".lab-log")?.textContent).toContain("follow:")
})

// The row layout has its parts turned off: no state dots.
test("kapalı parçalar çizilmez", () => {
  const s = renderTest(() => <PresenceStackLab />)
  expect(s.get(".lab-row-layout .m-presence-dot")).toBeFalsy()
})
