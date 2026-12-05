// Tests for WakeLockToggleLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <WakeLockToggleLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) returns an element, scoped here with the Lab's classes (.lab-switch, .lab-button, .lab-quiet).
// - The tests never turn the lock on: a real screen wake lock may be missing or refused in the test browser. They
//   check what is true either way, with wakeLockSupported() deciding which: a working control with our hint, or a
//   disabled one that says why.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { wakeLockSupported } from "march/device"
import { WakeLockToggleLab } from "./WakeLockToggleLab.tsx"

// The switch is a Toggle named by labels.label; the line under it is our hint, or the unsupported reason.
test("anahtar: ad ve altındaki satır", () => {
  const s = renderTest(() => <WakeLockToggleLab />)
  const sw = s.get(".lab-wake .lab-switch [role=switch]") as HTMLButtonElement
  expect(sw).toBeTruthy()
  expect(s.get(".lab-wake .lab-switch")!.textContent).toContain("Ekranı uyanık tut")
  const hint = s.get(".lab-wake .lab-switch .m-wake-hint")!
  if (wakeLockSupported()) {
    expect(sw.disabled).toBe(false)
    expect(hint.textContent).toBe("Sunum yaparken ya da tarif okurken açın.")
  } else {
    expect(sw.disabled).toBe(true)
    expect(hint.textContent).toBe("Bu tarayıcı ekranı uyanık tutamıyor.")
  }
  s.dispose()
})

// The button variant: an icon button named by labels.label, not pressed while off.
test("düğme: erişilebilir ad ve basılı değil", () => {
  const s = renderTest(() => <WakeLockToggleLab />)
  const btn = s.get(".lab-wake .lab-button button")!
  expect(btn.getAttribute("aria-label")).toBe("Ekranı uyanık tut")
  expect(btn.getAttribute("aria-pressed")).toBe("false")
  // the line under it is tied to the button, so a screen reader reads it with the button
  expect(btn.getAttribute("aria-describedby")).toBe(s.get(".lab-wake .lab-button .m-wake-hint")!.id)
  s.dispose()
})

// hint={false}: the line under the quiet switch stays hidden whatever the browser can do.
test("hint={false} satırı gizler", () => {
  const s = renderTest(() => <WakeLockToggleLab />)
  expect((s.get(".lab-wake .lab-quiet .m-wake-hint") as HTMLElement).hidden).toBe(true)
  s.dispose()
})
