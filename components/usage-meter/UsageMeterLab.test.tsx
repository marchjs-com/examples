// Tests for UsageMeterLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UsageMeterLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get(selector) finds one element, s.click(element) clicks like a user and waits for the view to update.
// - Values glide on a spring, so the tests read the meter's ARIA values (the target) rather than the drawn numbers.
import { test, expect, renderTest } from "march/testing"
import { UsageMeterLab } from "./UsageMeterLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null

// Proves the meter role and its values, our level words, onLevel and the upgrade button that appears at warn.
test("one resource: meter values, levels past our thresholds, onLevel and upgrade", async () => {
  const s = renderTest(() => <UsageMeterLab />)
  const meter = q(s, ".lab-one [role=meter]")!
  expect(meter.getAttribute("aria-label")).toBe("Credits")
  expect(meter.getAttribute("aria-valuenow")).toBe("60")
  expect(meter.getAttribute("aria-valuemax")).toBe("100")
  // the level follows the gliding value: wait for the spring to pass the warn threshold
  await s.wait(() => q(s, ".lab-one .m-um-item")!.classList.contains("is-warn"))
  expect(q(s, ".lab-one .m-um-item")!.classList.contains("is-warn")).toBe(true)
  await s.click(q(s, ".lab-more")!)
  expect(meter.getAttribute("aria-valuenow")).toBe("80")
  await s.wait(() => q(s, ".lab-one .m-um-item")!.classList.contains("is-danger"))
  expect(q(s, ".lab-one .m-um-item")!.classList.contains("is-danger")).toBe(true)
  expect(q(s, ".lab-levels")!.textContent).toContain("danger")
  await s.click(q(s, ".lab-one .m-um-upgrade")!)
  expect(s.sees("upgrades: 1")).toBe(true)
})

// Proves several items: the unlimited and over wordings, our badge function, the resets line and formatUsage.
test("many resources: unlimited, over, our badge, resets line", () => {
  const s = renderTest(() => <UsageMeterLab />)
  const many = q(s, ".lab-many")!
  expect(many.querySelectorAll("[role=meter]").length).toBe(3)
  expect(many.querySelectorAll("[role=meter]")[1]!.getAttribute("aria-valuetext")).toContain("No limit")
  expect(many.textContent).toContain("too many")
  expect(many.querySelector(".lab-badge")).toBeTruthy()
  expect(many.textContent).toContain("Fresh again")
  expect(q(s, ".lab-format")!.textContent).toContain("GB")
})

// Proves the stacked bar's legend and the ring variant without a badge.
test("parts draw a legend; the ring has no badge", () => {
  const s = renderTest(() => <UsageMeterLab />)
  expect(q(s, ".lab-parts .m-um-legend")!.textContent).toContain("Photos")
  expect(q(s, ".lab-ring .m-um-item")!.classList.contains("is-ring")).toBe(true)
  expect(q(s, ".lab-ring .m-um-badge")).toBeFalsy()
})
