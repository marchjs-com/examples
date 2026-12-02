// Tests for SourceEditorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SourceEditorLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements; s.sees(text) says whether the page shows a text; s.click(target) clicks like
//   a user and waits for the view to update; s.wait(fn) waits until fn is true (the engine and the foot line load as
//   chunks of their own, so tests that need them wait for them).
// - They check what a user or a screen reader can see (roles, labels, visible text), not internal state.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SourceEditorLab } from "./SourceEditorLab.tsx"

// The frame is there at once; the foot line shows the source chips and the own hint node.
test("çerçeve, kaynak çipleri ve ipucu", async () => {
  const s = renderTest(() => <SourceEditorLab />)
  expect(s.get(".lab-editor.m-source-editor")).not.toBe(null)
  await s.wait(() => s.sees("Dosya"))
  expect(s.sees("Hepsi")).toBe(true)
  expect(s.get(".lab-editor .lab-hint")?.textContent).toBe("F12 · F2")
})

// eager loads the engine at once; onReady tells the Lab, which shows it in a badge.
test("motor yüklenir, onReady çağrılır", async () => {
  const s = renderTest(() => <SourceEditorLab />)
  await s.wait(() => s.sees("Motor hazır"))
  expect(s.get(".lab-editor .ce")).not.toBe(null)
})

// With onMessage the foot message is a button; pressing it calls the handler, which changes the message.
test("onMessage: mesaj bir düğme olur", async () => {
  const s = renderTest(() => <SourceEditorLab />)
  await s.wait(() => s.sees("8 satır"))
  await s.click("8 satır")
  expect(s.sees("mesaja basıldı")).toBe(true)
})

// The one-line copy has no foot bar of its own: only the Lab's main editor has one.
test("tek satırlık kopya: alt çubuksuz", async () => {
  const s = renderTest(() => <SourceEditorLab />)
  await s.wait(() => s.all(".m-source-editor-foot").length > 0)
  expect(s.all(".m-source-editor.is-one-line").length).toBe(1)
  expect(s.all(".m-source-editor-foot").length).toBe(1)
})
