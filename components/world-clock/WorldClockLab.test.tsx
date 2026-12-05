// Tests for WorldClockLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <WorldClockLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-wclock`. s.dispose() removes the Lab at the end.
// - The Lab starts frozen at a fixed instant (5 Dec 2026, 22:30 UTC) with Istanbul as the reference, so the
//   differences, the day / night marks and "Yarın / Dün" are the same on every machine and in every time zone.
// - s.click("text") clicks a button by its text or accessible name (the × buttons are named by labels.remove).
// To adapt them: copy one test, change the city or the expected text.
import { test, expect, renderTest } from "march/testing"
import { WorldClockLab } from "./WorldClockLab.tsx"

const texts = (s: { all(sel: string): Element[] }, sel: string) => s.all(`.lab-wclock ${sel}`).map((el) => el.textContent)

// Names (our label for Tokyo), the differences counted from Istanbul with our words, and night at 01:30 in Istanbul.
test("şehirler, farklar ve gece", async () => {
  const s = renderTest(() => <WorldClockLab />)
  await s.flush()
  expect(texts(s, ".m-wclock-name")).toEqual(["Istanbul", "New York", "Tokyo ofisi"])
  const diffs = texts(s, ".m-wclock-diff")
  expect(diffs[0]).toBe("Aynı saat")
  expect(diffs[1]).toContain("Dün")
  expect(diffs[2]).toContain("+6")
  const cities = s.all(".lab-wclock .m-wclock-city")
  expect(cities[0].classList.contains("is-night")).toBe(true)
  expect(cities[1].classList.contains("is-night")).toBe(false)
  expect(s.get(".lab-wclock .m-wclock-list")?.getAttribute("aria-label")).toBe("Laboratuvar saatleri")
  s.dispose()
})

// editable: the × of a city (named "Tokyo ofisi kaldır") removes it through bind:zones; the Lab's counter follows.
test("düzenlenebilir: şehir kaldırılır", async () => {
  const s = renderTest(() => <WorldClockLab />)
  await s.flush()
  await s.click("Tokyo ofisi kaldır")
  await s.flush()
  expect(s.all(".lab-wclock .m-wclock-city").length).toBe(2)
  expect(s.sees("Şehir sayısı: 2")).toBe(true)
  await s.click("Şehirleri sıfırla")
  await s.flush()
  expect(s.all(".lab-wclock .m-wclock-city").length).toBe(3)
  s.dispose()
})

// variant: "Kadran" redraws the cities as analog dials (AnalogClock, one per city); "Liste" switches the layout class.
test("görünüm ve düzen", async () => {
  const s = renderTest(() => <WorldClockLab />)
  await s.click("Kadran")
  await s.flush()
  expect(s.all(".lab-wclock .m-clock").length).toBe(3)
  await s.click("Liste")
  await s.flush()
  expect(s.get(".lab-wclock")?.classList.contains("is-list")).toBe(true)
  s.dispose()
})
