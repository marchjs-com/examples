// Tests for FullscreenButtonLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FullscreenButtonLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds an element on the page; every selector starts with one of the Lab's own classes.
// - s.flush() lets the button's after-draw check (a microtask) run.
// - s.dispose() removes the Lab, so the next test starts on an empty page.
// These tests never enter full screen: a test runner (and many iframes) may not allow it. They check what holds in
// both cases: the button is named by our labels, and it is disabled exactly when it says full screen is not available.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FullscreenButtonLab } from "./FullscreenButtonLab.tsx"

// Our labels, class and variant reach the button; it is not pressed, and disabled only with the "unavailable" name.
test("kendi adı, sınıfı ve görünümü; çalışamazsa nedenini söyler", async () => {
  const s = renderTest(() => <FullscreenButtonLab />)
  await s.flush()
  const b = s.get(".lab-fs .lab-mine") as HTMLButtonElement
  const name = b.getAttribute("aria-label") ?? ""
  expect(["Panoyu büyüt", "Tam ekran bu çerçevede kapalı"].includes(name)).toBe(true)
  expect(b.disabled).toBe(name === "Tam ekran bu çerçevede kapalı")
  expect(b.getAttribute("aria-pressed")).toBe("false")
  expect(b.classList.contains("m-icon-btn-secondary")).toBe(true)
  s.dispose()
})

// onChange has not run: nothing entered full screen, the log shows the starting value and no button is "is-full".
test("başlangıçta tam ekran yok", async () => {
  const s = renderTest(() => <FullscreenButtonLab />)
  await s.flush()
  expect(s.get(".lab-fs .lab-log")?.textContent).toBe("Durum: —")
  expect(s.get(".lab-fs .is-full")).toBe(null)
  s.dispose()
})

// unsupported="hide": either the page's button is there, enabled and named (the default, translated name), or only a
// hidden placeholder.
test("gizle seçeneği: ya düğme ya gizli yer tutucu", async () => {
  const s = renderTest(() => <FullscreenButtonLab />)
  await s.flush()
  const btn = s.get(".lab-fs-hide .m-fs-btn") as HTMLButtonElement | null
  if (btn) { expect(btn.disabled).toBe(false); expect(!!btn.getAttribute("aria-label")).toBe(true) }
  else expect(s.get(".lab-fs-hide .m-fs-none")?.hasAttribute("hidden")).toBe(true)
  s.dispose()
})
