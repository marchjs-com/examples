// Tests for TeamGridLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TeamGridLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-team`. s.dispose() removes the Lab at the end.
// - Card faces are buttons named by labels.open ("Ayşe Yılmaz kartını aç"); team chips read "Tasarım · 2".
// - s.type("Kişi ara", …) fills the search box by its placeholder; s.press("Escape", el) sends a key to an element.
// To adapt them: copy one test, change the person or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TeamGridLab } from "./TeamGridLab.tsx"

const names = (s: { all(sel: string): Element[] }) => s.all(".lab-team .m-team-name").map((el) => el.textContent)

// Five people, the chips with their counts, the announced number of people.
test("kişiler, ekip çipleri ve sayı", async () => {
  const s = renderTest(() => <TeamGridLab />)
  await s.flush()
  expect(names(s).length).toBe(5)
  expect(s.sees("Herkes · 5")).toBe(true)
  expect(s.sees("Tasarım · 2")).toBe(true)
  expect(s.get(".lab-team [role=status]")?.textContent).toBe("5 kişi")
  s.dispose()
})

// bind:team: a chip writes our signal and narrows the grid; pressing it again shows everyone.
test("ekip süzgeci bağlanır", async () => {
  const s = renderTest(() => <TeamGridLab />)
  await s.click("Tasarım · 2")
  await s.flush()
  expect(names(s)).toEqual(["Ayşe Yılmaz", "Kerem Aksoy"])
  expect(s.sees("ekip: Tasarım")).toBe(true)
  await s.click("Tasarım · 2")
  await s.flush()
  expect(names(s).length).toBe(5)
  s.dispose()
})

// bind:open + onContact: a card opens with its bio, the e-mail button calls our hook, Escape closes the card.
test("kart açılır, e-posta kancası, Escape kapatır", async () => {
  const s = renderTest(() => <TeamGridLab />)
  await s.click("Ayşe Yılmaz kartını aç")
  await s.flush()
  expect(s.sees("açık: ayse")).toBe(true)
  expect(s.get(".lab-team .m-team-item.is-open .m-team-bio")?.textContent).toBe("Renkleri ve boşlukları sever.")
  await s.click("E-posta yaz")
  expect(s.sees("son: iletişim: Ayşe Yılmaz")).toBe(true)
  await s.press("Escape", s.find("Ayşe Yılmaz kartını aç"))
  await s.flush()
  expect(s.get(".lab-team .m-team-item.is-open")).toBe(null)
  s.dispose()
})

// bind:query: typing in the search box narrows the grid; no match shows our labels.none text. The search box waits
// a moment after the last key (debounce), so the test waits for the result with s.wait.
test("arama ve boş durum", async () => {
  const s = renderTest(() => <TeamGridLab />)
  await s.type("Kişi ara", "izmir")
  await s.wait(() => names(s).length === 1)
  expect(names(s)).toEqual(["Ece Demir"])
  await s.type("Kişi ara", "astronot")
  await s.wait(() => s.sees("Kimse bulunamadı."))
  expect(s.sees(`arama: "astronot"`)).toBe(true)
  s.dispose()
})
