// Tests for CodeWalkthroughLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CodeWalkthroughLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.focus(element) moves the keyboard focus there; s.flush() lets pending updates
//   settle.
// - s.get(selector) returns an element, s.all(selector) all of them, s.find(text) the element with that text or
//   name; s.sees(text) says whether the page shows a text.
// - The walkthrough gets the Lab's class `lab-walk`; its head shows `.m-walk-count` ("Adım 1/4" from labels.step) and
//   the arrows are buttons named by labels.prev / labels.next. The Lab turns scrollSync off, so only clicks, keys and
//   the bound step move it: the tests do not depend on scrolling.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { CodeWalkthroughLab } from "./CodeWalkthroughLab.tsx"

// The head counts the steps with labels.step; the first note is the current step.
test("baş adımı ve sayıyı gösterir", async () => {
  const s = renderTest(() => <CodeWalkthroughLab />)
  expect(s.get(".lab-walk .m-walk-count")?.textContent).toBe("Adım 1/4")
  expect(s.get(".lab-walk .m-walk-step")?.getAttribute("aria-current")).toBe("step")
})

// The Lab's button writes the bound step; the component's own "next" arrow moves on and runs onStepChange.
test("dış düğme ve ok adımı ilerletir", async () => {
  const s = renderTest(() => <CodeWalkthroughLab />)
  await s.click("İleri")
  await s.flush()
  expect(s.get(".lab-walk .m-walk-count")?.textContent).toBe("Adım 2/4")
  await s.click("Sonraki not")
  await s.flush()
  expect(s.get(".lab-walk .m-walk-count")?.textContent).toBe("Adım 3/4")
  expect(s.sees("değişim: 1")).toBe(true)
})

// At the first step the "previous" arrow is disabled.
test("ilk adımda önceki ok kapalıdır", async () => {
  const s = renderTest(() => <CodeWalkthroughLab />)
  expect((s.find("Önceki not") as HTMLButtonElement).disabled).toBe(true)
})

// Keyboard readers move with Tab: focusing a note makes it the active step.
test("bir nota odaklanmak onu etkin adım yapar", async () => {
  const s = renderTest(() => <CodeWalkthroughLab />)
  await s.focus(s.all(".lab-walk .m-walk-step")[3])
  await s.flush()
  expect(s.get(".lab-walk .m-walk-count")?.textContent).toBe("Adım 4/4")
})
