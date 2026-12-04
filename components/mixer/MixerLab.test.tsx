import { test, expect, renderTest } from "march/testing"
import { MixerLab } from "./MixerLab.tsx"

// Tests for MixerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: one strip per sound track plus the buses and the master, the toggles writing the studio project
// (and undo taking it back), the insert slots reporting through onInsertClick, and the compact consoles (width, sends,
// buses, show, filter, master). None of them needs sound: the console works the same with a silent engine.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <MixerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.flush(): lets pending reactive updates and microtasks settle (await it; undo is asynchronous).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of MixerLab.tsx with Mixer's own m-mixer-* and MixerStrip's
// m-mixer-strip-* classes.

// Proves the layout: three audio strips (the text track gets none), one bus strip and the master; the region is named
// by labels.mixer and the master strip by labels.master.
test("iz başına şerit, veri yolu ve ana şerit; adlar labels'tan", async () => {
  const s = renderTest(() => <MixerLab />)
  expect(s.all(".lab-full .m-mixer-tracks .m-mixer-strip").length).toBe(3)
  expect(s.all(".lab-full .m-mixer-buses .m-mixer-strip").length).toBe(1)
  expect(s.get(".lab-full .m-mixer")!.getAttribute("aria-label")).toBe("Lab karıştırıcı")
  expect(s.get(".lab-full .m-mixer-master .m-mixer-strip")!.getAttribute("aria-label")).toBe("Çıkış")
})

// Proves that the toggles write the project: mute on the first strip and solo on the second change the tracks (the
// readout and the strip classes follow), and undo takes the last change back.
test("sessiz ve solo projeye yazılır; geri al geri alır", async () => {
  const s = renderTest(() => <MixerLab />)
  const strips = s.all(".lab-full .m-mixer-tracks .m-mixer-strip")
  await s.click(strips[0]!.querySelector(".m-mixer-strip-toggle.is-mute")!)
  expect(s.get(".lab-state")!.textContent).toContain("Davul sessiz")
  expect(strips[0]!.classList.contains("is-muted")).toBe(true)
  await s.click(strips[1]!.querySelector(".m-mixer-strip-toggle.is-solo")!)
  expect(s.get(".lab-state")!.textContent).toContain("Bas solo")
  await s.click(".lab-undo")
  await s.flush()
  expect(s.get(".lab-state")!.textContent).toContain("Davul sessiz")
  expect(s.get(".lab-state")!.textContent!.includes("Bas solo")).toBe(false)
})

// Proves the insert slots: pressing the empty slot of the drum strip reports (target, index, null) through
// onInsertClick, the lab adds a compressor, and insertName writes its slot text.
test("boş yuva onInsertClick'i çağırır; insertName yuvayı adlandırır", async () => {
  const s = renderTest(() => <MixerLab />)
  await s.click(s.get(".lab-full .m-mixer-tracks .m-mixer-strip .m-mixer-strip-slot.is-empty .m-mixer-strip-slot-name")!)
  expect(s.get(".lab-slot")!.textContent).toBe("drums 0 boş")
  expect(s.get(".lab-state")!.textContent).toContain("Davul compressor")
  expect(s.get(".lab-full .m-mixer-strip-slot-name")!.textContent).toBe("Kompresör")
})

// Proves the compact consoles: narrow with no sends, buses, record-arm or readout (and the own class); the filtered one
// shows only the vocal track strip (filter picks tracks; bus strips stay) and no master.
test("dar konsol parçaları gizler; filter yalnız vokali gösterir", async () => {
  const s = renderTest(() => <MixerLab />)
  const narrow = s.get(".lab-narrow .m-mixer")!
  expect(narrow.classList.contains("is-narrow")).toBe(true)
  expect(narrow.classList.contains("my-desk")).toBe(true)
  expect(s.get(".lab-narrow .m-mixer-strip-sends")).toBeFalsy()
  expect(s.get(".lab-narrow .m-mixer-buses")).toBeFalsy()
  expect(s.get(".lab-narrow .m-mixer-strip-toggle.is-arm")).toBeFalsy()
  expect(s.get(".lab-narrow .m-mixer-strip-readout")).toBeFalsy()
  expect(s.all(".lab-filter .m-mixer-tracks .m-mixer-strip").length).toBe(1)
  expect(s.get(".lab-filter .m-mixer-tracks .m-mixer-strip")!.getAttribute("aria-label")).toBe("Vokal")
  expect(s.get(".lab-filter .m-mixer-master")).toBeFalsy()
})
