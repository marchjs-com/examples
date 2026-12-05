// Tests for ThermostatDialLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ThermostatDialLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-tdial`. s.dispose() removes the Lab at the end.
// - The dial is a slider (`.m-tdial-dial`): aria-valuenow is the target as a plain number, so the checks do not depend
//   on the number format of your language. The root (`.m-tdial`) carries the action as a class (is-heating…).
// - s.click("text") clicks a button by its text or accessible name: the − / + buttons are named by labels.cooler /
//   labels.warmer, the mode options by labels.heat… No timers are involved: every change is immediate.
// To adapt them: copy one test, change the button you click or the expected value.
import { test, expect, renderTest } from "march/testing"
import { ThermostatDialLab } from "./ThermostatDialLab.tsx"

const dial = (s: { get(sel: string): Element | null }) => s.get(".lab-tdial .m-tdial-dial")
const root = (s: { get(sel: string): Element | null }) => s.get(".lab-tdial .m-tdial")

// Target 21, room 19, heat: the dial heats and says so with our labels.heating.
test("hedef, oda ve ısıtma", async () => {
  const s = renderTest(() => <ThermostatDialLab />)
  await s.flush()
  expect(dial(s)?.getAttribute("aria-valuenow")).toBe("21")
  expect(root(s)?.classList.contains("is-heating")).toBe(true)
  expect(s.get(".lab-tdial .m-tdial-status")?.textContent).toContain("hedefine ısıtılıyor")
  expect(s.sees("durum: heating")).toBe(true)
  s.dispose()
})

// "Daha sıcak" adds one step (0.5 °C) and fires onCommit once with the new target.
test("daha sıcak düğmesi ve onCommit", async () => {
  const s = renderTest(() => <ThermostatDialLab />)
  await s.click("Daha sıcak")
  await s.flush()
  expect(dial(s)?.getAttribute("aria-valuenow")).toBe("21.5")
  expect(s.sees("son: 21.5° · heat")).toBe(true)
  s.dispose()
})

// The mode switch: "Soğut" with the room colder than the target holds; "Kapat" turns it off and locks the dial.
test("soğutma ve kapalı kip", async () => {
  const s = renderTest(() => <ThermostatDialLab />)
  await s.click("Soğut")
  await s.flush()
  expect(root(s)?.classList.contains("is-holding")).toBe(true)
  await s.click("Kapat")
  await s.flush()
  expect(root(s)?.classList.contains("is-off")).toBe(true)
  expect(dial(s)?.getAttribute("aria-disabled")).toBe("true")
  expect(s.sees("Termostat kapalı")).toBe(true)
  s.dispose()
})

// unit="F": the Lab converts the target (21 °C → 70 °F) and the range becomes 50–86.
test("fahrenhayt birimi", async () => {
  const s = renderTest(() => <ThermostatDialLab />)
  await s.click("°F")
  await s.flush()
  expect(dial(s)?.getAttribute("aria-valuenow")).toBe("70")
  expect(dial(s)?.getAttribute("aria-valuemax")).toBe("86")
  s.dispose()
})
