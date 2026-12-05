// Tests for RelativeTimeLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <RelativeTimeLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.click("text") presses the button with that text and waits for the view.
// - The Lab's clock is a fixed instant moved by its buttons, so the texts are the same on any machine.
// - The rolling number is drawn twice (once to see, once for screen readers): `said` reads the visible sentence.
// To adapt them: copy one test, press another button, expect another sentence.
import { test, expect, renderTest } from "march/testing"
import { RelativeTimeLab } from "./RelativeTimeLab.tsx"

type Screen = ReturnType<typeof renderTest>
const said = (s: Screen, cls: string) => {
  const t = s.container.querySelector(`.${cls}`)!.cloneNode(true) as Element
  for (const x of t.querySelectorAll(".m-sr-only")) x.remove()
  return t.textContent!.replace(/\s+/g, " ").trim()
}

// A <time> element with the moment in datetime and the words in Turkish.
test("time öğesi ve Türkçe metin", () => {
  const s = renderTest(() => <RelativeTimeLab />)
  const el = s.container.querySelector(".lab-rel")!
  expect(el.tagName).toBe("TIME")
  expect(el.getAttribute("datetime")).toBe("2026-06-15T08:57:00.000Z")
  expect(said(s, "lab-rel")).toBe("3 dakika önce")
})

// The clock moves: a minute later it says 4 minutes; a day later "dün", or "1 gün önce" with numeric="always".
test("saat ilerleyince metin değişir", async () => {
  const s = renderTest(() => <RelativeTimeLab />)
  await s.click("+1 dk")
  expect(said(s, "lab-rel")).toBe("4 dakika önce")
  await s.click("+1 gün")
  expect(said(s, "lab-rel")).toBe("dün")
  await s.click("Hep sayı")
  expect(said(s, "lab-rel")).toBe("1 gün önce")
})

// Past absoluteAfter (10 days) the text is a date.
test("on günden sonra tarih", async () => {
  const s = renderTest(() => <RelativeTimeLab />)
  for (let i = 0; i < 11; i++) await s.click("+1 gün")
  expect(said(s, "lab-rel")).toBe("15 Haziran 2026")
})

// formatter: our own text under a minute, the default after.
test("kendi metni", async () => {
  const s = renderTest(() => <RelativeTimeLab />)
  expect(said(s, "lab-own")).toBe("az önce")
  await s.click("+1 saat")
  expect(said(s, "lab-own")).toBe("1 saat önce")
})
