import { test, expect, renderTest } from "march/testing"
import { MomentShareLab } from "./MomentShareLab.tsx"

// Tests for MomentShareLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: opening a shared link at its moment (seekToMoment), the inline panel's link, time format and QR
// slot, the "start at" switch, and picking another time by typing.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or types.
// - renderTest(() => <MomentShareLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text, a selector or an element, then lets the reactive updates settle.
// - s.type(element, text): types text into an input and lets the updates settle (await it).
// - expect(x).toBe(y), toContain…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of MomentShareLab.tsx with the component's own hooks (m-moment-url,
// m-moment-clock, m-moment-time).

// Proves seekToMoment: the lab calls it with a link ending in #t=1:02:03, and the player's clock shows that time.
test("seekToMoment bağlantıdaki ana gider", () => {
  const s = renderTest(() => <MomentShareLab />)
  expect(s.get(".lab-now")?.textContent).toBe("1:02:03")
})

// Proves the inline panel: the link gets the chosen moment as #t=1:23 (an old #t=0:10 in the given url is replaced),
// the clock text uses the custom format function ("83 sn" = "83 s"), and the qr function's node is rendered with the
// final link.
test("yerinde panel: bağlantıda #t=, kendi saat biçimi ve QR yeri", () => {
  const s = renderTest(() => <MomentShareLab />)
  expect((s.get(".lab-inline input.m-moment-url") as HTMLInputElement).value).toBe("https://ornek.test/bolum/4#t=1:23")
  expect(s.get(".lab-inline .m-moment-clock")?.textContent).toBe("83 sn")
  expect(s.get(".lab-qr")?.textContent).toContain("#t=1:23")
})

// Proves the "start at" switch: turning it off removes #t= from the link, bind:startAt writes false back to the
// lab's state, and onStartAtChange logs "an kapalı" (the moment is off); the log line then says "an yok".
test("anı kapatınca bağlantı düz kalır ve bind:startAt yazılır", async () => {
  const s = renderTest(() => <MomentShareLab />)
  await s.click(s.get('.lab-inline [role="switch"]')!)
  expect((s.get(".lab-inline input.m-moment-url") as HTMLInputElement).value).toBe("https://ornek.test/bolum/4")
  expect(s.get(".lab-log")?.textContent).toContain("an yok")
})

// Proves the time field: typing "2:05" parses it and rebuilds the link around that other moment.
test("zaman alanı başka bir an seçer", async () => {
  const s = renderTest(() => <MomentShareLab />)
  await s.type(s.get(".lab-inline input.m-moment-time")!, "2:05")
  expect((s.get(".lab-inline input.m-moment-url") as HTMLInputElement).value).toBe("https://ornek.test/bolum/4#t=2:05")
})
