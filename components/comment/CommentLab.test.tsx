// Tests for CommentLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CommentLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what people observe: the name, the mention, the Reply button, the Retry link.
//   Comment's parts (m-comment-name, m-comment-mention, m-comment-reply...) are listed in its docs.
import { test, expect, renderTest } from "march/testing"
import { CommentLab } from "./CommentLab.tsx"

// The author's name heads the comment and only the known name is picked out as a mention.
test("yazar ve bahsetme görünür", () => {
  const s = renderTest(() => <CommentLab />)
  expect(s.get(".lab-comment .m-comment-name")?.textContent).toBe("Ayşe")
  expect(s.get(".lab-comment .m-comment-mention")?.textContent).toBe("@Mert")
})

// Reply is a real button; pressing it calls onReply.
test("Yanıtla düğmesi çalışır", async () => {
  const s = renderTest(() => <CommentLab />)
  await s.click(s.get(".lab-comment .m-comment-reply")!)
  expect(s.get(".lab-log")?.textContent).toBe("reply")
})

// A failed comment offers Retry; pressing it calls onRetry and the failure line goes away.
test("başarısız yorum yeniden denenir", async () => {
  const s = renderTest(() => <CommentLab />)
  await s.click(s.get(".lab-failed .m-comment-retry")!)
  expect(s.get(".lab-log")?.textContent).toBe("retry")
  expect(s.get(".lab-failed .m-comment-retry")).toBeFalsy()
})
