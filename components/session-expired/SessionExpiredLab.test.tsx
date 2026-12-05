// Tests for SessionExpiredLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SessionExpiredLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name) and waits for the view
//   to update; s.wait(ms) waits a little (the Lab's sign-in takes 50 ms).
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text (the overlay dialog is
//   portaled to the page body; the handle looks there too).
// - The screen gets the Lab's class `lab-sesx`.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SessionExpiredLab } from "./SessionExpiredLab.tsx"

// The card look by default; the reason changes the title (and the drawing) live.
test("neden değişince başlık değişir", async () => {
  const s = renderTest(() => <SessionExpiredLab />)
  expect(s.get(".lab-sesx.m-sesx-inline")).not.toBe(null)
  expect(s.sees("Hesap: deniz@ornek.com")).toBe(true)
  await s.click("Sonraki neden")
  expect(s.get(".lab-sesx .m-sesx-art-elsewhere")).not.toBe(null)
  s.dispose()
})

// A failing sign-in shows labels.error; a working one runs onSignIn and the screen goes (open becomes false).
test("giriş hatası ve başarılı giriş", async () => {
  const s = renderTest(() => <SessionExpiredLab />)
  await s.click("Giriş başarısız olsun")
  await s.click("Tekrar giriş yap")
  await s.wait(100)
  expect(s.sees("Giriş yapılamadı")).toBe(true)
  await s.click("Giriş çalışsın")
  await s.click("Tekrar giriş yap")
  await s.wait(100)
  expect(s.sees("Son olay: giriş yapıldı")).toBe(true)
  expect(s.get(".lab-sesx")).toBe(null)
  s.dispose()
})

// The overlay look with watch: ending the session opens the dialog over the page.
test("oturum bitince üst katman açılır", async () => {
  const s = renderTest(() => <SessionExpiredLab />)
  await s.click("Oturumu bitir (üst katman)")
  await s.wait(50)
  expect(s.get(".lab-sesx.m-sesx-overlay")).not.toBe(null)
  expect(s.get("[role=dialog] .m-sesx-signin")).not.toBe(null)
  s.dispose()
})
