// Tests for CommentThreadLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CommentThreadLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what people observe: our own header with the count, the folded replies, the Reply button text.
import { test, expect, renderTest } from "march/testing"
import { CommentThreadLab } from "./CommentThreadLab.tsx"

// header is ours: it receives the number of comments.
test("başlık yorum sayısını gösterir", () => {
  const s = renderTest(() => <CommentThreadLab />)
  expect(s.get(".lab-head")?.textContent).toBe("Tartışma (3)")
})

// collapseAfter={1}: one reply is shown, the other is behind "View 1 more replies".
test("uzun yanıtlar katlanır ve açılır", async () => {
  const s = renderTest(() => <CommentThreadLab />)
  const more = s.get(".m-thread-more")!
  expect(more).toBeTruthy()
  await s.click(more)
  expect(s.sees("Yanıt 2 (benim)")).toBe(true)
})

// commentLabels changes each Comment's own texts: the Reply button says "Cevapla".
test("yorum metinleri değiştirilebilir", () => {
  const s = renderTest(() => <CommentThreadLab />)
  expect(s.get(".m-comment-reply")?.textContent).toBe("Cevapla")
})
