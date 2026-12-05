// Tests for HoldButtonLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <HoldButtonLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - A hold is a key held down: s.focus(el) focuses the button and s.press(" ") sends the Space keydown (no keyup
//   follows, so the button stays "held" until the duration has passed).
// - s.wait(() => …) waits until something is true; s.sees(text) says whether the page shows a text.
// - The button gets the Lab's class `lab-hold`; its state is a class: is-idle, is-holding, is-busy, is-done, is-error.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { HoldButtonLab } from "./HoldButtonLab.tsx"

const hold = async (s: ReturnType<typeof renderTest>) => { const b = s.get(".lab-hold") as HTMLElement; await s.focus(b); await s.press(" ", b) }

// Holding Space fills the button, runs onConfirm (a promise), then shows the done text.
test("basılı tutunca gönderir", async () => {
  const s = renderTest(() => <HoldButtonLab />)
  expect(s.sees("Bülteni 2.400 kişiye gönder")).toBe(true)
  await hold(s)
  expect(s.sees("Bırakma…")).toBe(true)
  await s.wait(() => s.sees("Gönderildi"), { timeout: 3000 })
  expect(s.sees("Son: gönderildi")).toBe(true)
})

// A failing server: the error label (a function of the error) shows, and the button can be held again.
test("sunucu hatası gösterilir", async () => {
  const s = renderTest(() => <HoldButtonLab />)
  await s.click("Sunucu hata versin")
  await hold(s)
  await s.wait(() => s.sees("Gönderilemedi: bağlantı yok"), { timeout: 3000 })
  expect(s.get(".lab-hold")?.classList.contains("is-error")).toBe(true)
})

// Locked: disabled ignores the keys; the ring look is a round icon button named by labels.label.
test("kilitli düğme ve halka görünümü", async () => {
  const s = renderTest(() => <HoldButtonLab />)
  await s.click("Kilitle")
  expect((s.get(".lab-hold") as HTMLButtonElement).disabled).toBe(true)
  await s.click("Halka görünümü")
  expect(s.get(".lab-hold")?.classList.contains("m-hold-ring")).toBe(true)
  expect(s.get(".lab-hold")?.getAttribute("aria-label")).toBe("Bülteni gönder")
})
