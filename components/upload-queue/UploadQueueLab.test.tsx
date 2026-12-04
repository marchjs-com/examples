// Tests for UploadQueueLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UploadQueueLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.all(selector) finds all of them; s.click(target) acts like a
//   user (a target is a selector, a visible text or an element) and waits for the view to update, so tests that
//   interact are async.
// - The tests check what a user or a screen reader can see (summary text, row classes, aria labels), not internal
//   state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { UploadQueueLab } from "./UploadQueueLab.tsx"

// The list's summary starts with the Lab's own count text, every task is one row, the paused row's badge uses the
// Lab's own word, and the compact queue shows the Lab's own summary node.
test("özet ve satırlar: kendi sayım metni, her görev bir satır", () => {
  const s = renderTest(() => <UploadQueueLab />)
  expect(s.get(".lab-list .m-uq-summary")?.textContent?.startsWith("1/3 tamam")).toBe(true)
  expect(s.all(".lab-list .m-transfer").length).toBe(3)
  expect(s.get(".lab-list .m-transfer.is-paused .m-transfer-badge")?.textContent).toBe("Bekliyor")
  expect(s.get(".lab-compact .lab-sum")?.textContent).toBe("%75 indi")
})

// "Pause all" stops the running row (none is uploading afterwards); "clear finished" calls onClear with the finished
// task, which the Lab reports in its log.
test("toplu düğmeler: hepsini durdur, bitenleri temizle", async () => {
  const s = renderTest(() => <UploadQueueLab />)
  await s.click(".lab-list .m-uq-pauseAll")
  expect(s.all(".lab-list .m-transfer.is-uploading").length).toBe(0)
  await s.click(".lab-list .m-uq-clearDone")
  expect(s.get(".lab-log")?.textContent).toBe("1 temizlendi")
})

// The empty queue shows the Lab's empty node and the queue with `row` shows the Lab's own row; folding the tray
// leaves only the ring button (named with the Lab's text) and pressing it opens the tray again (onCollapsedChange).
test("boş kuyruk, kendi satır ve yüzen tepsinin halkası", async () => {
  const s = renderTest(() => <UploadQueueLab />)
  expect(s.get(".lab-empty .m-uq-empty")?.textContent).toBe("Henüz dosya yok")
  expect(s.get(".lab-own-row .lab-row")?.textContent).toBe("deniz.png")
  await s.click(".lab-fold")
  expect(s.get(".lab-float .m-uq-ring")?.getAttribute("aria-label")?.startsWith("Yüklemeleri aç")).toBe(true)
  await s.click(".lab-float .m-uq-ring")
  expect(s.get(".lab-log")?.textContent).toBe("açıldı")
})
