// Tests for ItineraryLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ItineraryLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-itin`. s.dispose() removes the Lab at the end.
// - The Lab pins `now` to 14 July 2027, 11:00 local time, and the stop times are local too, so the done / now / next
//   marks are the same in every time zone.
// - s.click("text") clicks a button by its text or accessible name (the place buttons are named by labels.openPlace).
// To adapt them: copy one test, change the stop or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ItineraryLab } from "./ItineraryLab.tsx"

const marks = (s: { all(sel: string): Element[] }) => s.all(".lab-itin .m-itin-day")[0]?.querySelectorAll(".m-itin-stop") ?? []

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself (a click on
// the label's text reaches the switch in a browser, but not in every test runner).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-itin .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// now: on the first day breakfast is over, the surf lesson runs (10:30–12:00), the hotel is next; today is marked.
test("biten, süren ve sıradaki durak", async () => {
  const s = renderTest(() => <ItineraryLab />)
  await s.flush()
  const stops = [...marks(s)]
  expect(stops.map((el) => ["is-done", "is-now", "is-next"].find((c) => el.classList.contains(c)))).toEqual(["is-done", "is-now", "is-next"])
  expect(s.get(".lab-itin .m-itin-now")?.textContent).toBe("Şimdi")
  expect(s.all(".lab-itin .m-itin-day")[0]?.classList.contains("is-today")).toBe(true)
  expect(s.get(".lab-itin .m-itin-sub")?.textContent).toBe("3 gün")
  s.dispose()
})

// Without now the marks go away: a plan, not a live trip.
test("şimdi olmadan işaret yok", async () => {
  const s = renderTest(() => <ItineraryLab />)
  await s.click(toggle(s, "Şu anı göster"))
  await s.flush()
  expect(s.all(".lab-itin .is-done").length).toBe(0)
  expect(s.get(".lab-itin .m-itin-now")).toBe(null)
  s.dispose()
})

// onPlace: the place button (named "Selçuk haritada aç") calls our hook with the stop and its day.
test("yer düğmesi", async () => {
  const s = renderTest(() => <ItineraryLab />)
  await s.click("Selçuk haritada aç")
  await s.flush()
  expect(s.sees("yer: Selçuk (2027-07-15)")).toBe(true)
  s.dispose()
})

// bind:open: "Hepsini aç" opens every day (the Disclosures' details elements); "Hepsini kapat" closes them.
test("günleri açıp kapatma", async () => {
  const s = renderTest(() => <ItineraryLab />)
  await s.click("Hepsini aç")
  await s.flush()
  const open = () => s.all(".lab-itin details.m-itin-day").filter((d) => (d as HTMLDetailsElement).open).length
  expect(open()).toBe(3)
  expect(s.sees("açık günler: 3")).toBe(true)
  await s.click("Hepsini kapat")
  await s.flush()
  expect(open()).toBe(0)
  s.dispose()
})
