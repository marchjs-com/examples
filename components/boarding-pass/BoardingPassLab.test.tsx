// Tests for BoardingPassLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BoardingPassLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-bpass`. s.dispose() removes the Lab at the end.
// - Every text the tests read comes from the Lab's labels, so they do not depend on the page's language; the date is
//   never compared (its format follows the language).
// - s.click("text") clicks a button by its text or accessible name (the flip buttons are named by labels.more /
//   labels.front).
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { BoardingPassLab } from "./BoardingPassLab.tsx"

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself (a click on
// the label's text reaches the switch in a browser, but not in every test runner).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-bpass .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// The front: the two codes, the route's accessible name from labels.route and the status from labels.status.
test("kodlar, rota ve durum", async () => {
  const s = renderTest(() => <BoardingPassLab />)
  await s.flush()
  expect(s.all(".lab-bpass .m-bpass-code").map((el) => el.textContent)).toEqual(["IST", "NAV"])
  expect(s.get(".lab-bpass .m-bpass-route")?.getAttribute("aria-label")).toBe("İstanbul çıkışlı, Nevşehir varışlı")
  expect(s.get(".lab-bpass .m-bpass-status")?.textContent).toContain("Zamanında")
  expect(s.get(".lab-bpass .m-qr")).toBeTruthy()
  s.dispose()
})

// status + statusText: "Rötar" colours the card as delayed; our own text replaces the status word.
test("durum ve kendi metni", async () => {
  const s = renderTest(() => <BoardingPassLab />)
  await s.click("Rötar")
  await s.flush()
  expect(s.get(".lab-bpass .m-bpass")?.classList.contains("is-delayed")).toBe(true)
  expect(s.get(".lab-bpass .m-bpass-status")?.textContent).toContain("Rötarlı")
  await s.click(toggle(s, "Kendi durum metni"))
  await s.flush()
  expect(s.get(".lab-bpass .m-bpass-status")?.textContent).toContain("25 dk rötar")
  s.dispose()
})

// bind:side: the flip button turns the card; the back shows our notes; the other button turns it back.
test("kart çevrilir", async () => {
  const s = renderTest(() => <BoardingPassLab />)
  await s.click("Arka yüzü göster")
  await s.flush()
  expect(s.sees("yüz: back")).toBe(true)
  expect(s.get(".lab-bpass .m-bpass-card")?.classList.contains("is-flipped")).toBe(true)
  expect(s.get(".lab-bpass .m-bpass-notes")?.textContent).toBe("Kapı kalkıştan 20 dakika önce kapanır.")
  await s.click("Ön yüzü göster")
  await s.flush()
  expect(s.sees("yüz: front")).toBe(true)
  s.dispose()
})

// onWallet: the button exists because the hook is given; each press runs it.
test("cüzdana ekle", async () => {
  const s = renderTest(() => <BoardingPassLab />)
  await s.click("Cüzdana ekle")
  await s.flush()
  expect(s.sees("cüzdan: 1")).toBe(true)
  s.dispose()
})
