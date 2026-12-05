// Tests for LeagueTableLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <LeagueTableLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-league`. s.dispose() removes the Lab at the end.
// - The component draws a real HTML table: team names are `.m-league-name`, points `.m-league-pts`,
//   moves `.m-league-move` (named by labels.up / down), detail columns `.m-league-detail`.
// - With onTeam every team is a button (`.m-league-teambtn`); its text also holds the crest's letters, so the test
//   finds the button by the team name inside it and clicks that element.
// To adapt them: copy one test, change the toggle you click or the expected order.
import { test, expect, renderTest } from "march/testing"
import { LeagueTableLab } from "./LeagueTableLab.tsx"

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself.
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-league .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

const names = (s: { all(sel: string): Element[] }) => s.all(".lab-league .m-league-name").map((el) => el.textContent)

// 3 / 1 / 0: Aslanlar lead with 15; the caption, our team's mark and the up arrow use our labels.
test("puana göre sıra ve işaretler", async () => {
  const s = renderTest(() => <LeagueTableLab />)
  await s.flush()
  expect(names(s)).toEqual(["Aslanlar", "Kartallar", "Kurtlar", "Yunuslar", "Ayılar"])
  expect(s.get(".lab-league tbody tr .m-league-pts")?.textContent).toBe("15")
  expect(s.get(".lab-league caption")?.textContent).toBe("Lab ligi")
  expect(s.get(".lab-league tr[aria-current=true] .m-league-name")?.textContent).toBe("Kartallar")
  expect(s.get(".lab-league .m-league-move.is-up")?.getAttribute("aria-label")).toBe("1 sıra yükseldi")
  s.dispose()
})

// points: with 2 / 1 / 0 the draws weigh more and Kartallar go top.
test("puan sistemi sırayı değiştirir", async () => {
  const s = renderTest(() => <LeagueTableLab />)
  await s.click("2-1-0")
  await s.flush()
  expect(names(s)[0]).toBe("Kartallar")
  expect(s.sees("lider: Kartallar")).toBe(true)
  s.dispose()
})

// compact: the detail and form columns go away; sort by name orders the teams alphabetically.
test("sade görünüm ve ada göre sıralama", async () => {
  const s = renderTest(() => <LeagueTableLab />)
  await s.click(toggle(s, "Sade"))
  await s.flush()
  expect(s.all(".lab-league .m-league-detail").length).toBe(0)
  expect(s.all(".lab-league .m-league-form").length).toBe(0)
  await s.click(toggle(s, "Ada göre"))
  await s.flush()
  expect(names(s)).toEqual(["Aslanlar", "Ayılar", "Kartallar", "Kurtlar", "Yunuslar"])
  s.dispose()
})

// onTeam: pressing Yunuslar gives its standing (4th, 9 points) to our handler.
test("takıma basınca onTeam çalışır", async () => {
  const s = renderTest(() => <LeagueTableLab />)
  await s.flush()
  const btn = s.all(".lab-league .m-league-teambtn").find((el) => el.querySelector(".m-league-name")?.textContent === "Yunuslar")
  if (btn) await s.click(btn)
  await s.flush()
  expect(s.sees("seçilen: Yunuslar · 4. sıra · 9 puan")).toBe(true)
  s.dispose()
})
