import { test, expect, renderTest } from "march/testing"
import { TrRegionPickerLab } from "./TrRegionPickerLab.tsx"

// Tests for TrRegionPickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TrRegionPickerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Each level's input is found inside s.container through its level's class hook (m-trrp-il, m-trrp-ilce,
//   m-trrp-mahalle), so the test does not rely on how the ids are handed to the inputs.
// - The loaders are fake and local, so after s.flush() the lists are there; nothing goes to the network.
// - s.type(input, text) types like a user; s.press("Enter", input) picks the highlighted row of the list.

type Screen = ReturnType<typeof renderTest>
const field = (s: Screen, level: string) => s.container.querySelector(`.lab-trrp .m-trrp-${level} input`) as HTMLInputElement
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves the starting value: the province and the district are shown, and the district level is usable because a
// province is picked (its list came from our loadDistricts).
test("the starting value fills the levels; the district level is usable", async () => {
  const s = renderTest(() => <TrRegionPickerLab />)
  await s.flush()
  expect(q(s, ".lab-trrp")!.getAttribute("role")).toBe("group")
  expect(field(s, "il").value).toBe("İzmir")
  expect(field(s, "ilce").value).toBe("Konak")
  expect(field(s, "ilce").disabled).toBe(false)
})

// Proves the plate search and the reset: typing "06" finds Ankara by its plate code, Enter picks it, onPick reports
// the level, and the district below is cleared.
test("a plate code finds the province; picking it clears the district", async () => {
  const s = renderTest(() => <TrRegionPickerLab />)
  await s.type(field(s, "il"), "06")
  await s.press("Enter", field(s, "il"))
  await s.flush()
  expect(q(s, ".lab-value")!.textContent).toBe("Ankara / — / —")
  expect(q(s, ".lab-log")!.textContent).toContain("il: Ankara")
  expect(field(s, "ilce").value).toBe("")
})

// Proves a value from outside and the third level: İstanbul · Kadıköy opens the neighbourhood level once our
// loadNeighbourhoods has answered.
test("a value from outside opens the neighbourhood level", async () => {
  const s = renderTest(() => <TrRegionPickerLab />)
  await s.click(q(s, ".lab-kadikoy")!)
  await s.flush(4)
  expect(field(s, "il").value).toBe("İstanbul")
  expect(field(s, "ilce").value).toBe("Kadıköy")
  expect(q(s, ".lab-trrp .m-trrp-mahalle")!.getAttribute("aria-busy")).toBe(null)
  expect(field(s, "mahalle").disabled).toBe(false)
})

// Proves disabled: every level is disabled while locked.
test("locked, every level is disabled", async () => {
  const s = renderTest(() => <TrRegionPickerLab />)
  await s.click(q(s, ".lab-lock")!)
  expect(field(s, "il").disabled).toBe(true)
  expect(field(s, "ilce").disabled).toBe(true)
  expect(field(s, "mahalle").disabled).toBe(true)
})
