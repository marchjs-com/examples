// Tests for PipButtonLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PipButtonLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds an element on the page; every selector starts with one of the Lab's own classes.
// - s.flush() lets the reactive updates (the button picking up its video) settle.
// - s.dispose() removes the Lab (and stops its drawing loop), so the next test starts on an empty page.
// These tests never open a floating window: a test runner may not allow it, and some browsers have no picture in
// picture at all. They check what holds everywhere: the names, the disabled reason and the hidden button.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { PipButtonLab } from "./PipButtonLab.tsx"

// A video with disablePictureInPicture: the button is disabled and named with our "unavailable" label.
test("izin vermeyen video: düğme kapalı, nedeni adında", async () => {
  const s = renderTest(() => <PipButtonLab />)
  await s.flush()
  const b = s.get(".lab-pip-blocked .m-pip-btn") as HTMLButtonElement
  expect(b.getAttribute("aria-label")).toBe("Bu videoda resim içinde resim kapalı")
  expect(b.disabled).toBe(true)
  s.dispose()
})

// No video and unsupported="hide": the button is there but hidden.
test("video yoksa gizli", async () => {
  const s = renderTest(() => <PipButtonLab />)
  await s.flush()
  expect(s.get(".lab-pip-none .m-pip-btn")?.hasAttribute("hidden")).toBe(true)
  s.dispose()
})

// The main button carries our class and variant, is not pressed, and is disabled exactly when it says it cannot work.
test("ana düğme: kendi adı, sınıfı ve görünümü", async () => {
  const s = renderTest(() => <PipButtonLab />)
  await s.flush()
  const b = s.get(".lab-pip-main .lab-mine") as HTMLButtonElement
  const name = b.getAttribute("aria-label") ?? ""
  expect(["Yüzen pencerede oynat", "Resim içinde resim yok"].includes(name)).toBe(true)
  expect(b.disabled).toBe(name === "Resim içinde resim yok")
  expect(b.getAttribute("aria-pressed")).toBe("false")
  expect(b.classList.contains("m-icon-btn-primary")).toBe(true)
  expect(s.get(".lab-pip .lab-log")?.textContent).toBe("Durum: —")
  s.dispose()
})
