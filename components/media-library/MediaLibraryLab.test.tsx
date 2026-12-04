// Tests for MediaLibraryLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MediaLibraryLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements; s.sees(text) / s.text() read the visible text; s.click(target) and
//   s.press(key, target) act like a user (a target is a visible text, a label, a selector or an element) and wait for
//   the view to update, so tests that interact are async.
// - s.wait(fn) waits until fn() is truthy; the library fills itself from a promise, so every test first awaits the
//   Lab's exported `ready` promise, then waits for the tiles to appear.
// - The tests check what a user or a screen reader can see (roles, aria attributes, visible text), not internal state,
//   so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { MediaLibraryLab, ready } from "./MediaLibraryLab.tsx"

// The tag filter starts on one tag, so only the two matching tiles show; the live status line counts items and
// selection with the Lab's own text, and the clear button removes the filter and shows every item.
test("etiket süzgeci ile başlar; sayım kendi metniyle söylenir", async () => {
  await ready
  const s = renderTest(() => <MediaLibraryLab />)
  await s.wait(() => s.all(".lab-full .m-ml-tile").length === 2)
  expect(s.get(".lab-full [role=status]")!.textContent).toBe("2 öğe · 0 seçili")
  await s.click(".lab-full .m-ml-clear")
  await s.wait(() => s.all(".lab-full .m-ml-tile").length >= 5)
  // every item shows again: the status line counts them with the Lab's own text, one tile each
  const n = s.all(".lab-full .m-ml-tile").length
  expect(s.get(".lab-full [role=status]")!.textContent).toBe(`${n} öğe · 0 seçili`)
})

// Clicking a tile selects it (aria-selected); pressing Delete runs the Lab's own replacement action, which only
// writes to the log instead of deleting.
test("bir karoya tıklamak seçer; Delete yerine kendi eylemin çalışır", async () => {
  await ready
  const s = renderTest(() => <MediaLibraryLab />)
  await s.click(".lab-full .m-ml-clear")
  await s.wait(() => s.all(".lab-full .m-ml-tile").length >= 5)
  await s.click(".lab-full .m-ml-tile")
  expect(s.get(".lab-full .m-ml-tile")!.getAttribute("aria-selected")).toBe("true")
  await s.press("Delete", s.get(".lab-full .m-ml-gridwrap"))
  expect(s.get(".lab-log")!.textContent).toContain("Arşivlendi")
})

// The view prop follows the Lab's switch: the grid (role=grid) is replaced by a listbox when the list view is chosen.
test("görünüm değişince ızgara listeye döner", async () => {
  await ready
  const s = renderTest(() => <MediaLibraryLab />)
  expect(s.get(".lab-full [role=grid]")).toBeTruthy()
  await s.click("Liste")
  await s.wait(() => s.get(".lab-full [role=listbox]"))
  expect(s.get(".lab-full [role=grid]")).toBe(null)
})

// The empty library shows the Lab's own empty node, and kind={["image", "audio"]} leaves exactly three options in the
// kind switch (all, image, audio): video is left out.
test("boş kitaplık kendi boş durumunu gösterir; videolar dışarıda", async () => {
  await ready
  const s = renderTest(() => <MediaLibraryLab />)
  await s.wait(() => s.sees("Arşiv boş"))
  const kinds = s.all(".lab-full .m-ml-kinds [role=radio]").map((b) => b.textContent!.trim())
  expect(kinds.length).toBe(3)
})
