// Tests for BlockNotesLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BlockNotesLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element or accessible name) clicks like a user and waits until the
//   view has updated.
// - They check what a user can observe: the blocks by type (`.m-bn-<type>`), the list's name, our status line.
//   BlockNotes' parts (m-bn-block, m-bn-text, m-bn-gutter…) are listed in its docs.
import { test, expect, renderTest } from "march/testing"
import { BlockNotesLab } from "./BlockNotesLab.tsx"

// The Markdown became a heading, a paragraph and two to-dos; the list is named by our label.
test("Markdown bloklara dönüşür", async () => {
  const s = renderTest(() => <BlockNotesLab />)
  await s.flush()
  expect(s.all(".lab-notes .m-bn-block").length).toBe(4)
  expect(s.get(".lab-notes .m-bn-h1 .m-bn-text")?.textContent).toBe("Okuma listesi")
  expect(s.get(".lab-notes .m-bn-list")?.getAttribute("aria-label")).toBe("Okuma listesi")
})

// Our button inserts our own "rating" block through the api; it draws four stars.
test("kendi blok türümüz eklenir", async () => {
  const s = renderTest(() => <BlockNotesLab />)
  await s.flush()
  await s.click(s.get(".lab-add")!)
  expect(s.get(".lab-notes .m-bn-rating .lab-stars")?.textContent).toBe("★★★★")
  expect(s.get(".lab-status")?.textContent).toContain("blok: 5")
})

// Undo takes the inserted block away again (our history drives the UndoRedo buttons).
test("geri al eklenen bloğu kaldırır", async () => {
  const s = renderTest(() => <BlockNotesLab />)
  await s.flush()
  await s.click(s.get(".lab-add")!)
  await s.click(s.get(".lab-history button")!)
  await s.flush()
  // the block leaves with a short exit animation; the page itself (our status line) has it gone at once
  expect(s.get(".lab-status")?.textContent).toContain("blok: 4")
})
