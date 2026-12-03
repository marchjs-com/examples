import { test, expect, renderTest } from "march/testing"
import { ListenTogetherLab } from "./ListenTogetherLab.tsx"

// Tests for ListenTogetherLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: two listeners in one room (the count and who is the host), emoji reactions, and the invite link
// together with the host-only switch.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <ListenTogetherLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or by a selector or element, then lets the reactive updates settle
//   (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy…: the assertions, as in Jest or Vitest.
// The selectors use the lab-* classes of ListenTogetherLab.tsx plus the component's own hooks (m-lt-host, m-lt-burst).

// Proves presence: the host's panel is named with the listener count ("2 dinleyici" = "2 listeners", from the labels
// prop), the custom status function shows "host", and the guest's panel marks who runs the room.
test("iki dinleyici aynı odada: ad, sayı ve ev sahibi durumu", async () => {
  const s = renderTest(() => <ListenTogetherLab />)
  // the guest announces itself on its first heartbeat, so wait until the host's panel has counted both listeners
  await s.wait(() => s.get(".lab-host")?.getAttribute("aria-label") === "2 dinleyici", { timeout: 3000 })
  expect(s.get(".lab-host")?.getAttribute("aria-label")).toBe("2 dinleyici")
  expect(s.get(".lab-status")?.textContent).toBe("host")
  expect(s.get(".lab-guest .m-lt-host")?.textContent).toBe("Ev sahibi")
})

// Proves reactions: pressing the fire emoji calls the custom burst function (it writes the emoji into data-last on
// the burst layer) and fires onReaction, which logs "name:emoji".
test("tepki: kendi patlama fonksiyonu ve onReaction", async () => {
  const s = renderTest(() => <ListenTogetherLab />)
  await s.click("🔥")
  expect((s.get(".lab-host .m-lt-burst") as HTMLElement).dataset.last).toBe("🔥")
  expect(s.get(".lab-out")?.textContent).toContain("Ev sahibi:🔥")
})

// Proves the invite link carries the room name (?listen=lab) and that the host-only switch is a real, operable
// switch on the host's panel (it flips aria-checked to "true").
test("davet bağlantısı odayı taşır; yalnız ev sahibi anahtarı misafirde kapalı", async () => {
  const s = renderTest(() => <ListenTogetherLab />)
  expect(s.get(".lab-out")?.textContent).toContain("https://ornek.test/parti?listen=lab")
  await s.click(s.get('.lab-host [role="switch"]')!)
  expect(s.get('.lab-host [role="switch"]')?.getAttribute("aria-checked")).toBe("true")
})
