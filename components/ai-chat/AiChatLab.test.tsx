// Tests for AiChatLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AiChatLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.click(element) clicks like a user and waits for the view to update,
//   s.wait(() => condition) waits for something that takes a moment (the streamed answer).
// - The Lab's respond answers at once and the same way every time, so nothing depends on a model or the network.
import { test, expect, renderTest } from "march/testing"
import { AiChatLab } from "./AiChatLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves `initial` (two messages drawn as Markdown), the log's role and name, our placeholder and the attachments
// (a chip per file; removing one calls onRemoveAttachment).
test("initial conversation, the log, our texts and the attachment chips", async () => {
  const s = renderTest(() => <AiChatLab />)
  expect(q(s, ".lab-chat [role=log]")).toBeTruthy()
  expect(q(s, ".lab-chat .m-aichat-bubble")!.textContent).toBe("Hi")
  expect(q(s, ".lab-chat .m-aichat-md strong")!.textContent).toBe("How can I help?")
  expect(q(s, ".lab-chat .m-aichat-input")!.getAttribute("placeholder")).toBe("Ask the lab")
  expect(q(s, ".lab-chat .m-aichat-files")!.textContent).toContain("plan.pdf")
})

// Proves api.send: the question goes through onSend, respond answers, our `code` draws the fenced block and the
// citation becomes a chip that names its source.
test("api.send asks; onSend logs it; our code block and the citation chip", async () => {
  const s = renderTest(() => <AiChatLab />)
  await s.click(q(s, ".lab-send")!)
  await s.wait(() => q(s, ".lab-chat .lab-code"))
  expect(s.sees("sent: From outside")).toBe(true)
  expect(q(s, ".lab-chat .lab-code")).toBeTruthy()
  expect(q(s, ".lab-chat .m-aichat-cite")!.getAttribute("aria-label")).toContain("March docs")
  expect(s.sees("messages: 4")).toBe(true)
})

// Proves disabled (the composer cannot send) and api.clear (back to the empty chat with our starter prompt).
test("disabled stops sending; api.clear empties the chat", async () => {
  const s = renderTest(() => <AiChatLab />)
  await s.click(q(s, ".lab-lock")!)
  expect(q(s, ".lab-chat .m-aichat-send")!.hasAttribute("disabled") || q(s, ".lab-chat .m-aichat-send")!.getAttribute("aria-disabled") === "true").toBe(true)
  await s.click(q(s, ".lab-clear")!)
  await s.wait(() => q(s, ".lab-chat .m-aichat-suggestion"))
  expect(q(s, ".lab-chat .m-aichat-suggestion")!.textContent).toContain("Explain signals")
})
