import { test, expect, renderTest } from "march/testing"
import { TimeZoneConverterLab } from "./TimeZoneConverterLab.tsx"

// Tests for TimeZoneConverterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TimeZoneConverterLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - The Lab pins the instant (16:30 UTC on 10 March 2026), the zones and the locale, so the times are the same on any
//   machine in any time zone. Rows are found by their zone: [data-zone="Asia/Tokyo"].
// - s.press(key, element) sends a key to the cursor's handle, a role="slider".

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)
const row = (s: Screen, zone: string, part: string) => q(s, `.lab-tzc [data-zone="${zone}"] ${part}`)!.textContent

// Proves the conversion: each row shows its own local time, the difference to home (our `difference` text) and the
// day change (our `dayShift` text). New York is on summer time that day, Tokyo is already on the next day.
test("each row shows its time, the difference and the day change", () => {
  const s = renderTest(() => <TimeZoneConverterLab />)
  expect(row(s, "Europe/Istanbul", ".m-tzc-time")).toBe("19:30")
  expect(row(s, "America/New_York", ".m-tzc-time")).toBe("12:30")
  expect(row(s, "America/New_York", ".m-tzc-diff")).toBe("−7 sa")
  expect(row(s, "Asia/Tokyo", ".m-tzc-time")).toBe("01:30")
  expect(row(s, "Asia/Tokyo", ".m-tzc-shift")).toBe("+1 gün")
  expect(row(s, "Europe/London", ".m-tzc-city")).toBe("Londra")
})

// Proves the keyboard and bind:instant: ArrowRight on the handle moves one step (30 min), every row follows, the
// instant is written back and onChange is called.
test("an arrow key moves the cursor one step; bind:instant and onChange follow", async () => {
  const s = renderTest(() => <TimeZoneConverterLab />)
  const handle = q(s, ".lab-tzc .m-tzc-handle")!
  expect(handle.getAttribute("role")).toBe("slider")
  await s.press("ArrowRight", handle)
  expect(row(s, "Europe/Istanbul", ".m-tzc-time")).toBe("20:00")
  expect(q(s, ".lab-at")!.textContent).toBe("2026-03-10T17:00")
  expect(q(s, ".lab-count")!.textContent).toContain("1 hareket")
})

// Proves bind:zones both ways: the row tool removes a zone and onZonesChange counts it; a list written from outside
// adds a row.
test("remove a zone with its row tool; a list from outside adds one", async () => {
  const s = renderTest(() => <TimeZoneConverterLab />)
  await s.click(q(s, '.lab-tzc [data-zone="Europe/London"] .m-row-tool-remove')!)
  // the row leaves with its exit animation: wait until it is gone instead of expecting it on the next frame
  await s.wait(() => q(s, '.lab-tzc [data-zone="Europe/London"]') === null)
  expect(q(s, '.lab-tzc [data-zone="Europe/London"]')).toBe(null)
  expect(q(s, ".lab-count")!.textContent).toContain("3 bölge")
  expect(q(s, ".lab-count")!.textContent).toContain("1 düzenleme")
  await s.click(q(s, ".lab-sydney")!)
  expect(q(s, '.lab-tzc [data-zone="Australia/Sydney"]')).toBeTruthy()
})

// Proves the day bar and the read-only board: "Sonraki gün" moves a whole day; the board has no search, no row tools
// and no day bar, and it follows the shared instant.
test("next day moves a day; the read-only board has no tools", async () => {
  const s = renderTest(() => <TimeZoneConverterLab />)
  await s.click(q(s, '.lab-tzc .m-tzc-nav [aria-label="Sonraki gün"]')!)
  expect(q(s, ".lab-at")!.textContent).toBe("2026-03-11T16:30")
  expect(q(s, ".lab-board .m-tzc-add")).toBe(null)
  expect(q(s, ".lab-board .m-tzc-tools")).toBe(null)
  expect(q(s, ".lab-board .m-tzc-nav")).toBe(null)
  expect(q(s, '.lab-board [data-zone="America/New_York"]')).toBeTruthy()
})
