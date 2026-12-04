// Tests for DownloadQueueLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DownloadQueueLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements; s.sees(text) reads the visible text; s.click(target) acts like a user (a
//   target is a visible text, a selector or an element) and waits for the view to update, so tests that interact are
//   async; s.wait(fn) waits until fn() is truthy.
// - The tests check what a user or a screen reader can see (the region's name, the rows, the Lab's log), not internal
//   state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DownloadQueueLab } from "./DownloadQueueLab.tsx"

// The region is named with the Lab's title, the header is the Lab's own node and the own empty state shows.
test("kendi başlık ve boş durum", async () => {
  const s = renderTest(() => <DownloadQueueLab />)
  expect(s.get(".lab-queue")?.getAttribute("aria-label")).toBe("Laboratuvar")
  expect(s.get(".lab-head")?.textContent).toBe("Laboratuvar indirmeleri")
  await s.wait(() => s.get(".lab-empty"))
  expect(s.sees("Henüz indirilen yok.")).toBe(true)
})

// İndir saves two files; they end in the "Cihazda" list as two rows.
test("indirilenler cihazdakiler listesine düşer", async () => {
  const s = renderTest(() => <DownloadQueueLab />)
  await s.click(".lab-save")
  await s.wait(() => s.all(".lab-queue section[aria-label='Cihazda'] .m-dlq-item").length === 2, { timeout: 8000 })
  expect(s.all(".lab-queue section[aria-label='Cihazda'] .m-dlq-item").length).toBe(2)
})

// onOpen: a saved file's cover is a play button; pressing it reports the file's title.
test("kapağa basınca onOpen çağrılır", async () => {
  const s = renderTest(() => <DownloadQueueLab />)
  await s.click(".lab-save")
  await s.wait(() => s.all(".lab-queue .m-dlq-open").length === 2, { timeout: 8000 })
  await s.click(s.all(".lab-queue .m-dlq-open")[0]!)
  expect(s.get(".lab-log")?.textContent).toContain("açılan: Bir")
})
