// Tests for MergeResolverLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MergeResolverLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what a user can observe: the conflict cards, their badges, the progress text and our status line.
//   MergeResolver's parts (m-mr-card, m-mr-badge, m-mr-use-ours…) are listed in its docs.
import { test, expect, renderTest } from "march/testing"
import { MergeResolverLab } from "./MergeResolverLab.tsx"

// Two parts of the JSON were changed by both sides: two cards, named with our own label function.
test("çakışmalar kart olarak gelir", () => {
  const s = renderTest(() => <MergeResolverLab />)
  expect(s.all(".lab-merge .m-mr-card").length).toBe(2)
  expect(s.get(".lab-merge .m-mr-badge")?.textContent).toBe("Çakışma #1")
})

// Taking ours for the first conflict counts one change and one decision.
test("bir taraf seçmek kararı yazar", async () => {
  const s = renderTest(() => <MergeResolverLab />)
  await s.click(s.get(".lab-merge .m-mr-use-ours")!)
  expect(s.get(".lab-status")?.textContent).toContain("seçim: 1")
})

// Our button settles everything through the api: onResolve fires and the toolbar says so.
test("hepsini çözmek onResolve çağırır", async () => {
  const s = renderTest(() => <MergeResolverLab />)
  await s.click(s.get(".lab-all")!)
  expect(s.get(".lab-status")?.textContent).toContain("çözüldü")
  expect(s.get(".lab-merge .m-mr-progress-text")?.textContent).toBe("Bitti")
})
