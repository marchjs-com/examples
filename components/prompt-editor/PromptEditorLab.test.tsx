// Tests for PromptEditorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PromptEditorLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.click(element) clicks like a user and waits for the view to update,
//   s.wait(() => condition) waits for the run to finish.
// - The Lab's run answers at once with the variant's label, so the outputs are known in advance.
import { test, expect, renderTest } from "march/testing"
import { PromptEditorLab } from "./PromptEditorLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves the helpers, the chips (one per placeholder), a field per variable typed by its default, and our counter.
test("helpers, chips, typed variable fields and our counter", () => {
  const s = renderTest(() => <PromptEditorLab />)
  expect(q(s, ".lab-helpers")!.textContent).toBe("name,age,vip · Hi Grace")
  expect(s.all(".lab-full .m-prompt-user .m-prompt-mirror .m-prompt-chip").length).toBe(3)
  expect(s.all(".lab-full .m-prompt-var").map((r) => r.getAttribute("data-var"))).toEqual(["name", "age", "vip"])
  expect(q(s, '.lab-full [data-var="vip"] [role=switch], .lab-full [data-var="vip"] input[type=checkbox]')).toBeTruthy()
  expect(q(s, ".lab-full .m-prompt-count")!.textContent).toContain("words")
  expect(q(s, ".lab-still .m-prompt-count")?.textContent ?? "").toBe("")
})

// Proves Run: both columns get their answer from run(), onRunEnd lists them, and our Run label.
test("Run fills one column per variant and calls onRunEnd", async () => {
  const s = renderTest(() => <PromptEditorLab />)
  const go = q(s, ".lab-full .m-prompt-run-btn")!
  expect(go.textContent).toContain("Go")
  await s.click(go)
  await s.wait(() => s.sees("done a+b"))
  const cols = s.all(".lab-full .m-prompt-col .m-prompt-out-text").map((c) => c.textContent)
  expect(cols[0]!.startsWith("A: Hello Ada")).toBe(true)
  expect(cols[1]!.startsWith("B: Hello Ada")).toBe(true)
})

// Proves templates: picking one loads its text and calls onPick; Keep (our save label) calls onSave.
test("a template loads on pick; Keep saves", async () => {
  const s = renderTest(() => <PromptEditorLab />)
  await s.click(q(s, ".lab-full .m-prompt-template button")!)
  expect((q(s, ".lab-full .m-prompt-user textarea") as HTMLTextAreaElement).value).toBe("Hi {{name}}")
  await s.click(q(s, ".lab-full .m-prompt-save")!)
  expect(q(s, ".lab-log")!.textContent).toContain("pick t1 · save Greeting")
})
