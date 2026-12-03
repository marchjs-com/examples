import { test, expect, renderTest } from "march/testing"
import { PlaylistLab } from "./PlaylistLab.tsx"

// Tests for PlaylistLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the queue-backed list (title, summary, sections, current row), keyboard play and delete, shuffle and
// repeat bound to your own state, custom labels, virtualization and the locked list.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks, presses keys or waits.
// - renderTest(() => <PlaylistLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.focus(el) / s.press(key, el): focus an element and send a key press to it (await both).
// - s.flush(n): lets pending reactive and timer work finish (n rounds); use it after render for lazily built parts.
// - s.sees(text): true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of PlaylistLab.tsx with the list's own hooks (m-pl-…, data-m-row).

// Proves the queue-backed list: the title slot text, the summary function (4 tracks, 42+37+51+64 = 194 s), the
// "Played" section being open because playedOpen is set, and aria-current on the current row (the queue starts at
// index 1, the second track).
test("sıra: başlık, özet, Sırada / Çaldı bölümleri; çalan satır aria-current", async () => {
  const s = renderTest(() => <PlaylistLab />)
  await s.flush()
  expect(s.get(".lab-main .m-pl-title")!.textContent).toBe("Laboratuvar sırası")
  expect(s.get(".lab-main .m-pl-summary")!.textContent).toBe("4 parça, 194 sn")
  expect(s.get(".lab-main details.m-pl-played")!.hasAttribute("open")).toBe(true)
  expect(s.get(".lab-main [aria-current=true]")!.textContent).toContain("Vapur Düdüğü")
})

// Proves keyboard play: focusing the third row and pressing Enter plays it, which fires onPlay (the log line) and moves
// aria-current to that row.
test("Enter bir satırı çalar; onPlay günlüğe yazar", async () => {
  const s = renderTest(() => <PlaylistLab />)
  await s.flush()
  const rows = s.all(".lab-main [data-m-row]")
  await s.focus(rows[2] as HTMLElement)
  await s.press("Enter", rows[2])
  expect(s.get(".lab-log")!.textContent).toBe("çalıyor: Gece Treni")
  expect(s.get(".lab-main [aria-current=true]")!.textContent).toContain("Gece Treni")
})

// Proves removal on the plain list: Delete on a focused row removes it, and bind:items writes the shorter array back
// (the state line reports 2 lessons and only 2 custom rows remain).
test("Delete satırı çıkarır; düz listede bind:items güncellenir", async () => {
  const s = renderTest(() => <PlaylistLab />)
  await s.flush()
  const row = s.all(".lab-plain [data-m-row]")[0] as HTMLElement
  await s.focus(row)
  await s.press("Delete", row)
  expect(s.get(".lab-state")!.textContent).toContain("2 ders")
  expect(s.all(".lab-row").length).toBe(2)
})

// Proves two-way binding of the header controls: clicking shuffle and repeat updates the bound $shuffle / $repeat
// (shown in the state line), and the `labels` prop renamed the queue list's shuffle button for screen readers.
test("karıştır ve tekrar düz listede bind ile yazılır; kendi adlar", async () => {
  const s = renderTest(() => <PlaylistLab />)
  await s.click(".lab-plain .m-pl-shuffle")
  await s.click(".lab-plain .m-pl-repeat")
  expect(s.get(".lab-state")!.textContent).toContain("karışık · all")
  expect(s.get(".lab-main .m-pl-shuffle")!.getAttribute("aria-label")).toBe("Karışık çal")
})

// Proves the remaining modes: a 40-row list with virtualize renders through a virtual list, and the readonly + disabled
// list has no row tools while its `header` function renders our own title with the track count.
test("uzun liste sanal; kilitli listede araç yok, kendi başlık", async () => {
  const s = renderTest(() => <PlaylistLab />)
  await s.flush(4)
  expect(s.get(".lab-virtual .m-vlist")).toBeTruthy()
  expect(s.get(".lab-locked .m-pl-tools")).toBe(null)
  expect(s.get(".lab-locked strong")!.textContent).toBe("4 parça (kilitli)")
})
