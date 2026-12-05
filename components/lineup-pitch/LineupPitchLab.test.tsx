// Tests for LineupPitchLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <LineupPitchLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-lineup`. s.dispose() removes the Lab at the end.
// - Each shirt is a button named by labels.player ("9 Kerem, Forvet"), so s.click finds it by that name.
// - The Lab's text lines show the bound signals (formation, selected, order), so the binds are checked through them.
// To adapt them: copy one test, change the shirt you press or the expected text.
import { test, expect, renderTest } from "march/testing"
import { LineupPitchLab } from "./LineupPitchLab.tsx"

// The Lab's Toggles: the switch inside the toggle whose text is `name` (a click on the switch itself works in every DOM).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-lineup-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

const shirts = (s: { all(sel: string): Element[] }) => s.all(".lab-lineup .m-lineup-player")

// Eleven shirts with their roles in words; the pitch is a group named with the formation; the captain has a "C".
test("oyuncular rolleriyle adlandırılır", async () => {
  const s = renderTest(() => <LineupPitchLab />)
  await s.flush()
  expect(shirts(s).length).toBe(11)
  expect(shirts(s)[0]?.getAttribute("aria-label")).toBe("1 Barış, Kaleci")
  expect(shirts(s)[2]?.getAttribute("aria-label")).toBe("4 Serkan, Defans, Kaptan")
  expect(shirts(s)[9]?.getAttribute("aria-label")).toBe("9 Kerem, Forvet")
  expect(s.get(".lab-lineup .m-lineup-pitch")?.getAttribute("aria-label")).toBe("Laboratuvar kadrosu · 4-3-3")
  expect(s.all(".lab-lineup .m-lineup-c").length).toBe(1)
  s.dispose()
})

// bind:formation: our button sets 3-5-2; the shirts get the new roles (three defenders, two forwards).
test("diziliş değişir", async () => {
  const s = renderTest(() => <LineupPitchLab />)
  await s.click("Üçlü savunmaya geç")
  await s.flush()
  expect(s.sees("diziliş: 3-5-2 (4 hat)")).toBe(true)
  const roles = shirts(s).map((b) => b.getAttribute("aria-label") ?? "")
  expect(roles.filter((r) => r.includes("Defans")).length).toBe(3)
  expect(roles.filter((r) => r.includes("Forvet")).length).toBe(2)
  s.dispose()
})

// editable: pressing two shirts swaps them through bind:players; onPlayer and bind:selected follow.
test("iki oyuncu takas edilir", async () => {
  const s = renderTest(() => <LineupPitchLab />)
  await s.flush()
  await s.click("2 Onur, Defans")
  await s.click("11 Ozan, Forvet")
  await s.flush()
  expect(s.sees("sıra: 1,11,4,5,3,6,8,10,7,9,2")).toBe(true)
  expect(s.sees("seçili: 11")).toBe(true)
  expect(s.sees("son basılan: Ozan")).toBe(true)
  s.dispose()
})

// Without editable a press only selects; a second press on the same shirt clears it. "Hareketsiz" adds is-still.
test("seçim ve hareketsiz kip", async () => {
  const s = renderTest(() => <LineupPitchLab />)
  await s.click(toggle(s, "Takas"))
  await s.click(toggle(s, "Hareketsiz"))
  await s.flush()
  await s.click("9 Kerem, Forvet")
  expect(s.sees("seçili: 9")).toBe(true)
  expect(s.sees("sıra: 1,2,4,5,3,6,8,10,7,9,11")).toBe(true)
  await s.click("9 Kerem, Forvet")
  expect(s.sees("seçili: yok")).toBe(true)
  expect(s.get(".lab-lineup")?.classList.contains("is-still")).toBe(true)
  s.dispose()
})
