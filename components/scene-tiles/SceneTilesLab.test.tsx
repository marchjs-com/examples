// Tests for SceneTilesLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SceneTilesLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-scenes`. s.dispose() removes the Lab at the end.
// - A tile is a toggle button `.m-scene` with aria-pressed; its name is `.m-scene-name`. A tile's text also holds its
//   icon and detail line, so the tests find a tile by its name (tile(s, "Film")) and click that element.
// - The Lab's onActivate is synchronous and "Garaj" always fails, so no timers are needed.
// To adapt them: copy one test, change the tile you press or the expected names.
import { test, expect, renderTest } from "march/testing"
import { SceneTilesLab } from "./SceneTilesLab.tsx"

type Screen = { all(sel: string): Element[] }
const tile = (s: Screen, name: string) => s.all(".lab-scenes .m-scene").find((el) => el.querySelector(".m-scene-name")?.textContent === name)
const pressed = (s: Screen) => s.all(".lab-scenes .m-scene[aria-pressed=true] .m-scene-name").map((el) => el.textContent)

// The group's name comes from labels.label; "Sabah" starts active; the disabled "Parti" tile cannot be pressed.
test("başlangıç sahnesi ve grup", async () => {
  const s = renderTest(() => <SceneTilesLab />)
  await s.flush()
  expect(s.get(".lab-scenes .m-scenes")?.getAttribute("aria-label")).toBe("Lab sahneleri")
  expect(pressed(s)).toEqual(["Sabah"])
  expect((tile(s, "Parti") as HTMLButtonElement | undefined)?.disabled).toBe(true)
  s.dispose()
})

// Pressing "Film" runs onActivate and bind:active moves to it.
test("sahneye basınca etkin olur", async () => {
  const s = renderTest(() => <SceneTilesLab />)
  await s.flush()
  const film = tile(s, "Film")
  if (film) await s.click(film)
  await s.flush(4)
  expect(pressed(s)).toEqual(["Film"])
  expect(s.sees("son: Film açıldı")).toBe(true)
  s.dispose()
})

// "Garaj" throws: the active scene stays "Sabah" and the tile shows our labels.failed line.
test("hata karoya yazılır", async () => {
  const s = renderTest(() => <SceneTilesLab />)
  await s.flush()
  const garage = tile(s, "Garaj")
  if (garage) await s.click(garage)
  await s.flush(4)
  expect(pressed(s)).toEqual(["Sabah"])
  expect(s.get(".lab-scenes .m-scene-detail.is-error")?.textContent).toBe("Garaj: Kapı yanıt vermiyor")
  s.dispose()
})

// multiple: after "Çoklu seçim" two scenes can be on together.
test("çoklu seçim", async () => {
  const s = renderTest(() => <SceneTilesLab />)
  await s.click("Çoklu seçim")
  const film = tile(s, "Film")
  if (film) await s.click(film)
  await s.flush(4)
  const dinner = tile(s, "Yemek")
  if (dinner) await s.click(dinner)
  await s.flush(4)
  expect(pressed(s)).toEqual(["Film", "Yemek"])
  expect(s.sees("etkin: film, yemek")).toBe(true)
  s.dispose()
})
