// Tests for DiffViewerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DiffViewerLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element or its accessible name) clicks like a user and waits until
//   the view has updated.
// - They check what a user can observe: the stats, the change counter, a decision, our status line. DiffViewer's parts
//   (m-dv-row, m-dv-count, m-dv-review…) are listed in its docs.
import { test, expect, renderTest } from "march/testing"
import { DiffViewerLab } from "./DiffViewerLab.tsx"

// Two lines of the function and the version changed: our own stats text is read out, the titles are ours.
test("farkın özeti ve başlıklar bizim metinlerimizle", () => {
  const s = renderTest(() => <DiffViewerLab />)
  expect(s.get(".lab-diff .m-dv-stats")?.textContent).toContain("3 eklendi, 3 silindi")
  expect(s.get(".lab-diff .m-dv-title")?.textContent).toBe("Dün")
})

// Our button moves to the first change: the navigator shows "1 / 2".
test("sonraki değişikliğe gider", async () => {
  const s = renderTest(() => <DiffViewerLab />)
  await s.click(s.get(".lab-next")!)
  expect(s.get(".lab-diff .m-dv-count")?.textContent).toBe("1 / 2")
})

// Accepting the first change counts a decision and hands back the reviewed text.
test("bir değişikliği almak kararı sayar", async () => {
  const s = renderTest(() => <DiffViewerLab />)
  await s.click(s.get(".lab-diff .m-dv-accept")!)
  expect(s.get(".lab-status")?.textContent).toContain("karar: 1")
  expect(s.get(".lab-out")?.textContent).toContain("satır")
})
