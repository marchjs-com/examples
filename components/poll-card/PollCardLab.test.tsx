// Tests for PollCardLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PollCardLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what people observe: the radio answers, the result bars, the "final" badge.
import { test, expect, renderTest } from "march/testing"
import { PollCardLab } from "./PollCardLab.tsx"

// Before voting the answers are radios; one tap votes, calls onVote and shows the bars.
test("oy verince sonuçlar görünür", async () => {
  const s = renderTest(() => <PollCardLab />)
  await s.click(s.get('.lab-poll [data-option="b"]')!)
  expect(s.get(".lab-log")?.textContent).toBe("b")
  expect(s.get(".lab-poll .m-poll-bar")).toBeTruthy()
})

// closed shows the final results with our own label.
test("kapalı anket kesin sonuç gösterir", async () => {
  const s = renderTest(() => <PollCardLab />)
  await s.click(s.get(".lab-close")!)
  expect(s.get(".lab-poll .m-poll-final")?.textContent).toBe("Sonuçlar kesin")
})

// The quiz has no vote yet, so no answer is marked right; its bars show from the start (results="always").
test("test kartı sonuçları baştan gösterir", () => {
  const s = renderTest(() => <PollCardLab />)
  expect(s.get(".lab-quiz .m-poll-bar")).toBeTruthy()
})
