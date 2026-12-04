// Tests for GestureHintLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <GestureHintLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The hint appears after its `delay` and is drawn in a layer on the page, so we wait for it with
//   s.wait(() => s.sees("text"), { timeout }) instead of assuming it is there at once.
// - s.sees(text) says whether the page shows a text; s.get(selector) returns an element; s.click(text) clicks the
//   element that shows that text, like a user, and waits for the view to update; s.flush() lets updates settle.
// - The tests check what a user can see (captions, buttons, the reported close reason), not internal state.
// To adapt them: copy one test, change the text you wait for or the text you expect.
import { test, expect, renderTest } from "march/testing"
import { GestureHintLab } from "./GestureHintLab.tsx"

// The hint plays on the target card: the caption function builds "İpucu: drag", and the finger (`.m-gh-finger`) and the
// dotted drag path (`.m-gh-path`, from the `path` prop) are drawn inside the hint that got our class `lab-gh`.
test("ipucu hedef kartın üstünde kendi açıklamasıyla görünür", async () => {
  const s = renderTest(() => <GestureHintLab />)
  await s.wait(() => s.sees("İpucu: drag"), { timeout: 2000 })
  expect(s.get(".lab-gh .m-gh-finger")).not.toBe(null)
  expect(s.get(".lab-gh .m-gh-path")).not.toBe(null)
})

// The "Tamam" button (labels.gotIt) closes the hint; onClose gets the reason "dismiss", which the Lab prints.
test("Tamam ipucunu kapatır ve nedeni bildirir", async () => {
  const s = renderTest(() => <GestureHintLab />)
  await s.wait(() => s.sees("Tamam"), { timeout: 2000 })
  await s.click("Tamam")
  await s.flush()
  expect(s.sees("kapanma: dismiss")).toBe(true)
  expect(s.sees("İpucu: drag")).toBe(false)
})

// `dismissOnInteract`: a real press on the target closes the hint with the reason "interact". The test sends the
// pointerdown event straight to the target card, as a finger would.
test("hedefe dokunmak ipucunu kapatır ve hatırlanır", async () => {
  const s = renderTest(() => <GestureHintLab />)
  await s.wait(() => s.sees("Gösterme"), { timeout: 2000 })
  s.get(".lab-target")?.dispatchEvent(new Event("pointerdown", { bubbles: true }))
  await s.flush()
  expect(s.sees("kapanma: interact")).toBe(true)
})

// The Lab's button moves to the next gesture kind and reopens the hint through `bind:open`; the caption follows the
// `gesture` accessor ("tap" is the second kind in the list).
test("sonraki hareket ipucunu yeniden açar", async () => {
  const s = renderTest(() => <GestureHintLab />)
  await s.wait(() => s.sees("Tamam"), { timeout: 2000 })
  await s.click("Tamam")
  await s.click("Sonraki hareket")
  await s.wait(() => s.sees("İpucu: tap"), { timeout: 2000 })
  expect(s.sees("İpucu: tap")).toBe(true)
})
