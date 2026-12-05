// Tests for DimmerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DimmerLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-dim`. s.dispose() removes the Lab at the end.
// - The pill is a role="slider" element; s.press(key, pill) sends a key to it, exactly like a keyboard user.
// - The Lab's line under the Dimmer prints the bound signals, so s.sees("…") checks that bind:value / bind:on wrote
//   back. No timers are involved: the keys change the value at once.
// To adapt them: copy one test, change the key or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DimmerLab } from "./DimmerLab.tsx"

const pill = (s: { get(sel: string): Element | null }) => s.get(".lab-dim [role=slider]") as HTMLElement | null

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself (a click on
// the label's text reaches the switch in a browser, but not in every test runner).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-dim .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

// label and room under the pill, and labels.value as the spoken value.
test("ad, oda ve okunan değer", async () => {
  const s = renderTest(() => <DimmerLab />)
  await s.flush()
  expect(s.get(".lab-dim .m-dim-text")?.textContent).toContain("Laboratuvar lambası")
  expect(s.get(".lab-dim .m-dim-text")?.textContent).toContain("Atölye")
  expect(pill(s)?.getAttribute("aria-valuetext")).toBe("Parlaklık yüzde 60")
  s.dispose()
})

// step={10}: ArrowUp adds 10, bind:value writes it back and onCommit counts the change.
test("ok tuşu adım kadar artırır", async () => {
  const s = renderTest(() => <DimmerLab />)
  await s.flush()
  await s.press("ArrowUp", pill(s))
  await s.flush()
  expect(pill(s)?.getAttribute("aria-valuenow")).toBe("70")
  expect(s.sees("Değer: 70")).toBe(true)
  expect(s.sees("onCommit: 1 (son: %70)")).toBe(true)
  s.dispose()
})

// Enter toggles the light: off speaks labels.off; on again brings back the last level.
test("Enter aç / kapa yapar", async () => {
  const s = renderTest(() => <DimmerLab />)
  await s.flush()
  await s.press("Enter", pill(s))
  await s.flush()
  expect(pill(s)?.getAttribute("aria-valuetext")).toBe("Kapalı")
  expect(s.sees("onCommit: 1 (son: kapalı)")).toBe(true)
  await s.press("Enter", pill(s))
  await s.flush()
  expect(pill(s)?.getAttribute("aria-valuenow")).toBe("60")
  s.dispose()
})

// The panel: "Büyük" switches the size class, "Kilitli" disables the pill and takes it out of the tab order.
test("boyut ve kilit", async () => {
  const s = renderTest(() => <DimmerLab />)
  await s.click("Büyük")
  await s.flush()
  expect(s.get(".lab-dim .m-dim")?.classList.contains("is-lg")).toBe(true)
  await s.click(toggle(s, "Kilitli"))
  await s.flush()
  expect(pill(s)?.getAttribute("aria-disabled")).toBe("true")
  expect(pill(s)?.getAttribute("tabindex")).toBe("-1")
  s.dispose()
})
