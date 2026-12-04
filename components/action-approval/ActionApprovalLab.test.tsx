// Tests for ActionApprovalLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ActionApprovalLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.type(element, text) types, s.click(element) clicks like a user and waits for
//   the view to update, s.wait(() => condition) waits for the countdown.
import { test, expect, renderTest } from "march/testing"
import { ActionApprovalLab } from "./ActionApprovalLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves our texts over the request's, the risk wording, the editable parameters and our button labels, and that
// Approve sends the note with the decision and folds the card into a receipt.
test("our title, tool and labels; approve with a note folds into a receipt", async () => {
  const s = renderTest(() => <ActionApprovalLab />)
  const card = q(s, ".lab-full")!
  expect(card.textContent).toContain("Delete the old build folder")
  expect(card.textContent).toContain("fs.rm")
  expect(card.textContent).toContain("Danger zone")
  expect(card.querySelectorAll(".m-approval-param").length).toBe(3)
  expect(q(s, ".lab-full .m-approval-approve")!.textContent).toContain("Yes, delete")
  await s.type(q(s, ".lab-full .m-approval-note input")!, "thanks")
  await s.click(q(s, ".lab-full .m-approval-approve")!)
  expect(q(s, ".lab-log")!.textContent).toContain(`approve true "thanks"`)
  await s.wait(() => q(s, ".m-approval-receipt.lab-full"))
  expect(q(s, ".m-approval-receipt.lab-full")).toBeTruthy()
})

// Proves Undo on the receipt (onUndo, the card opens again) and lineDiff.
test("Undo calls onUndo and opens the card again; lineDiff marks the lines", async () => {
  const s = renderTest(() => <ActionApprovalLab />)
  expect(q(s, ".lab-diff")!.textContent).toBe("same,del,add")
  await s.click(q(s, ".lab-full .m-approval-deny")!)
  await s.wait(() => q(s, ".lab-full .m-approval-undo"))
  await s.click(q(s, ".lab-full .m-approval-undo")!)
  expect(q(s, ".lab-log")!.textContent).toContain("undo")
  await s.wait(() => q(s, ".lab-full .m-approval-approve"))
  expect(q(s, ".lab-full .m-approval-approve")).toBeTruthy()
})

// Proves allowAlways={false}, the countdown that denies by itself, and `decision` from outside (receipt, then null
// reopens the card).
test("no always button; the countdown denies; a restored decision shows the receipt", async () => {
  const s = renderTest(() => <ActionApprovalLab />)
  expect(q(s, ".lab-list .m-approval-always")).toBeFalsy()
  await s.wait(() => q(s, ".lab-log")!.textContent!.includes("list timeout"), { timeout: 5000 })
  expect(q(s, ".lab-log")!.textContent).toContain("list timeout")
  expect(q(s, ".m-approval-receipt.lab-restored")).toBeTruthy()
  await s.click(q(s, ".lab-reopen")!)
  expect(q(s, ".lab-restored .m-approval-approve")).toBeTruthy()
})
