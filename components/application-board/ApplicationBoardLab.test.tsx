// Tests for ApplicationBoardLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ApplicationBoardLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-apply`. s.dispose() removes the Lab at the end.
// - The Lab pins "today" with now={NOW} (5 Dec 2026), so the days in stage are the same on every day.
// - A keyboard move is Alt + → on a focused card; s.press has no Alt, so the test sends that keydown itself.
// To adapt them: copy one test, change the candidate or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ApplicationBoardLab } from "./ApplicationBoardLab.tsx"

const cards = (s: { all(sel: string): Element[] }) => s.all(".lab-apply .m-apply-card")
const cardOf = (s: { all(sel: string): Element[] }, name: string) => cards(s).find((c) => (c.textContent ?? "").includes(name))

// Six columns with our stage names; Ayşe waited 4 days and has a read-only rating named by labels.rating;
// Mert waited more than two weeks, so his days are marked stale.
test("aşamalar, günler ve puanlar", async () => {
  const s = renderTest(() => <ApplicationBoardLab />)
  await s.flush()
  expect(s.all(".lab-apply .m-kanban-col").map((c) => c.getAttribute("aria-label"))).toEqual(["Başvuru", "Ön eleme", "Mülakat", "Teklif", "İşe alındı", "Devam edilmiyor"])
  expect(cards(s).length).toBe(3)
  expect(cardOf(s, "Ayşe")?.querySelector(".m-apply-days")?.textContent).toBe("4 gün")
  expect(cardOf(s, "Ayşe")?.querySelector(".m-rating")?.getAttribute("aria-label")).toBe("4 / 5 puan")
  expect(cardOf(s, "Mert")?.querySelector(".m-apply-days.is-stale") === null).toBe(false)
  s.dispose()
})

// bind:position and bind:query: our buttons narrow the cards.
test("pozisyon ve arama süzer", async () => {
  const s = renderTest(() => <ApplicationBoardLab />)
  await s.click("Yalnız mühendis")
  await s.flush()
  expect(cards(s).length).toBe(2)
  await s.click("Panoyu sıfırla")
  await s.click("Ayşe'yi ara")
  await s.flush()
  expect(cards(s).length).toBe(1)
  s.dispose()
})

// Alt + → on Ece's card moves her to the next stage: onMove runs and setCandidates writes the new stage.
test("klavyeyle taşıma", async () => {
  const s = renderTest(() => <ApplicationBoardLab />)
  await s.flush()
  const card = s.get('.lab-apply .m-kanban-card[data-key="c"]') as HTMLElement | null
  card?.focus()
  card?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", altKey: true, bubbles: true, cancelable: true }))
  await s.flush()
  expect(s.sees("son: taşıma: Ece Demir applied → screening")).toBe(true)
  expect(s.sees("Ece: screening")).toBe(true)
  s.dispose()
})

// onOpen turns each name into a button; pressing it calls our hook.
test("ada basınca profil", async () => {
  const s = renderTest(() => <ApplicationBoardLab />)
  await s.flush()
  await s.click("Mert Kaya")
  expect(s.sees("son: profil: Mert Kaya")).toBe(true)
  s.dispose()
})
