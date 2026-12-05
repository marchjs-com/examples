// Tests for TimeZonePickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TimeZonePickerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.click(element or text) presses it like a user; s.focus(element) focuses it; s.type(element, text) types into a field.
// - The Lab pins the instant (15 June 2026 09:00 UTC), the zones and the locale, so offsets and times are the same on
//   any machine. The picker builds its list the first time it is used (focus), so a test focuses the field first.
// - The list opens in a layer outside the Lab, so options are looked up in the document.
// To adapt them: copy one test, change what you type or the zone you expect.
import { test, expect, renderTest } from "march/testing"
import { TimeZonePickerLab } from "./TimeZonePickerLab.tsx"

type Screen = ReturnType<typeof renderTest>
const input = (s: Screen) => s.container.querySelector(".lab-tzp [role=combobox]") as HTMLInputElement
const options = () => [...document.querySelectorAll("[role=option]")] as HTMLElement[]
const open = async (s: Screen, text: string) => {
  await s.focus(input(s))
  await new Promise((r) => setTimeout(r, 20))
  await s.type(input(s), text)
}

// The field shows our city name and the zone's offset and time at the fixed instant.
test("alan şehri, farkı ve saati gösterir", () => {
  const s = renderTest(() => <TimeZonePickerLab />)
  expect(input(s).value).toBe("İstanbul (merkez)")
  expect(s.container.querySelector(".lab-tzp .m-tzp-now")?.textContent).toBe("UTC+3 · 12:00")
})

// Searching by offset finds Tokyo; picking it writes the zone and calls onPick.
test("farkla arama ve seçim", async () => {
  const s = renderTest(() => <TimeZonePickerLab />)
  await open(s, "+9")
  const row = options().find((o) => o.textContent?.includes("Tokyo"))!
  expect(row.textContent).toContain("18:00")
  await s.click(row)
  expect(s.sees("Dilim: Asia/Tokyo · son olay: seçildi Asia/Tokyo")).toBe(true)
})

// Detect uses our hook's zone (Kolkata); the button is named by labels.detect.
test("Bul düğmesi", async () => {
  const s = renderTest(() => <TimeZonePickerLab />)
  await s.click("Bulunduğum dilim")
  expect(s.sees("Dilim: Asia/Kolkata")).toBe(true)
})

// Locked: the field and the Detect button are disabled.
test("kilitli", async () => {
  const s = renderTest(() => <TimeZonePickerLab />)
  await s.click("Kilitle")
  expect(input(s).disabled).toBe(true)
  expect((s.container.querySelector(".lab-tzp .m-tzp-detect") as HTMLButtonElement).disabled).toBe(true)
})
