// Tests for TournamentBracketLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TournamentBracketLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the
//   whole page, so every selector starts with the Lab's class `.lab-brk`. s.dispose() removes the Lab at the end.
// - Round titles are `.m-brk-title`; match cards are buttons `.m-brk-match` named by labels.match ("Aslanlar –
//   Kartallar maçı"), so s.click can press them by that name. A card on the lit road has the class is-road.
// - The data is fixed in the Lab, so every run sees the same rounds.
// To adapt them: copy one test, change the match you press or the expected titles.
import { test, expect, renderTest } from "march/testing"
import { TournamentBracketLab } from "./TournamentBracketLab.tsx"

const titles = (s: { all(sel: string): Element[] }) => s.all(".lab-brk .m-brk-title").map((el) => el.textContent)

// Three rounds named by our labels: quarter, semi, final; the final is live.
test("tur adları ve canlı final", async () => {
  const s = renderTest(() => <TournamentBracketLab />)
  await s.flush()
  expect(titles(s)).toEqual(["Çeyrek final", "Yarı final", "Büyük final"])
  expect(s.all(".lab-brk .m-brk-match.is-live").length).toBe(1)
  expect(s.get(".lab-brk .m-brk-live")?.textContent).toBe("Canlı")
  s.dispose()
})

// onMatch: pressing a card (by its labels.match name) gives the match and its round to our handler.
test("maça basınca onMatch çalışır", async () => {
  const s = renderTest(() => <TournamentBracketLab />)
  await s.click("Aslanlar – Kartallar maçı")
  await s.flush()
  expect(s.sees("seçilen: Aslanlar 2–3 Kartallar · tur 1 · kazanan Kartallar")).toBe(true)
  s.dispose()
})

// bind:highlight: "Kartallar'ın yolu" lights the three matches Kartallar played; "Yolu temizle" turns it off.
test("takımın yolu ışıklanır", async () => {
  const s = renderTest(() => <TournamentBracketLab />)
  await s.click("Kartallar'ın yolu")
  await s.flush()
  expect(s.all(".lab-brk .m-brk-match.is-road").length).toBe(3)
  await s.click("Yolu temizle")
  await s.flush()
  expect(s.all(".lab-brk .m-brk-match.is-road").length).toBe(0)
  s.dispose()
})

// bracketFrom with twelve teams: a Round of 16 (labels.roundOf), byes for the top seeds and empty later slots.
test("on iki takım: bay ve belirsiz yerler", async () => {
  const s = renderTest(() => <TournamentBracketLab />)
  await s.click("12 takım (bay)")
  await s.flush()
  expect(titles(s)[0]).toBe("Son 16 turu")
  expect(s.sees("Bay geçer")).toBe(true)
  expect(s.sees("Belli değil")).toBe(true)
  s.dispose()
})
