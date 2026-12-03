import { test, expect, renderTest } from "march/testing"
import { closeStickyPlayer } from "march/player"
import { AudioPlayerLab } from "./AudioPlayerLab.tsx"

// Tests for AudioPlayerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the player's region name and slots, the play / pause and track-change events, the voice message's
// "unheard" flag and speed chip, the audiobook's bookmarks and chapters, and the docked sticky mini player.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <AudioPlayerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.flush(): lets pending reactive updates and lazy parts finish (await it after rendering or clicking).
// - expect(x).toBe(y), toContain, toBeTruthy…: the assertions, as in Jest or Vitest.
// closeStickyPlayer("lab") ends the docked player the lab opens, so one test never leaks a player into the next.
// The selectors combine the lab-* classes of AudioPlayerLab.tsx with the player's own hooks (m-ap, m-play, m-ap-…).

// Proves the main player: the region is named from the label and the title, every slot is drawn, onReady filled the
// title, and play / pause fire the events the log shows.
test("ana oynatıcı: bölge adı, yuvalar, onReady; oynat / duraklat olayları", async () => {
  const s = renderTest(() => <AudioPlayerLab />)
  await s.flush()
  const root = s.get(".lab-main .m-ap")!
  expect(root.getAttribute("aria-label")).toBe("Lab oynatıcı: Sabah Kahvesi")
  expect(s.get(".lab-title")!.textContent).toBe("Sabah Kahvesi")
  // every slot we filled (top, controlsStart, controlsEnd, actions, download, footer) must exist inside the player
  for (const sel of [".lab-top", ".lab-start", ".lab-end", ".lab-act", ".lab-dl", ".lab-foot"]) expect(s.get(`.lab-main ${sel}`)).toBeTruthy()
  await s.click(".lab-main button.m-play")
  expect(s.get(".lab-log")!.textContent).toBe("çalıyor")
  await s.click(".lab-main button.m-play")
  expect(s.get(".lab-log")!.textContent).toBe("durdu")
  closeStickyPlayer("lab")
})

// Proves the queue: the next button moves to the second track, onTrackChange logs it and the region name follows.
test("sonraki parça: onTrackChange ve bölge adı değişir", async () => {
  const s = renderTest(() => <AudioPlayerLab />)
  await s.flush()
  await s.click(".lab-main .m-ap-next")
  await s.flush()
  expect(s.get(".lab-log")!.textContent).toBe("parça: Vapur Düdüğü")
  expect(s.get(".lab-main .m-ap")!.getAttribute("aria-label")).toBe("Lab oynatıcı: Vapur Düdüğü")
  closeStickyPlayer("lab")
})

// Proves the voice message: bind:unheard starts true and flips to false after the first play, and the speed chip
// cycles from 1x to 2x from the `rates` list.
test("sesli mesaj: ilk çalışta 'yeni' söner; hız çipi 1× → 2×", async () => {
  const s = renderTest(() => <AudioPlayerLab />)
  await s.flush()
  expect(s.get(".lab-fresh")!.textContent).toBe("yeni")
  await s.click(".lab-voice button.m-play")
  await s.flush()
  expect(s.get(".lab-fresh")!.textContent).toBe("dinlendi")
  // The player remembers the speed in the app-wide audio preferences, so an earlier run may have left it at 2×:
  // bring it back to 1× first, then check the 1× → 2× step.
  if (!s.get(".lab-voice .m-ap-rate")!.textContent!.includes("1×")) await s.click(".lab-voice .m-ap-rate button")
  await s.click(".lab-voice .m-ap-rate button")
  expect(s.get(".lab-voice .m-ap-rate")!.textContent).toContain("2×")
  await s.click(".lab-voice .m-ap-rate button") // back to 1× so the remembered speed stays clean for the next run
  await s.click(".lab-voice button.m-play")
  closeStickyPlayer("lab")
})

// Proves the audiobook: the one bound bookmark is drawn, "add bookmark" appends a second one to the bound state, and
// the first chapter's title is shown.
test("sesli kitap: bölümler ve bağlı yer imleri; yeni yer imi eklenir", async () => {
  const s = renderTest(() => <AudioPlayerLab />)
  await s.flush()
  expect(s.all(".lab-book .m-ap-mark").length).toBe(1)
  await s.click(".lab-book .m-ap-add-mark")
  expect(s.all(".lab-book .m-ap-mark").length).toBe(2)
  expect(s.get(".lab-book .m-ap-book-chapter")!.textContent).toBe("Önsöz")
  closeStickyPlayer("lab")
})

// Proves the remaining pieces: the sticky mini player lives in the dock layer outside the page (and disappears when
// closed), the `meta` slot replaces the title block of the shared player, and the full look is drawn.
test("görünüm seçici her görünümü çizer; sabit mini oynatıcı sayfanın dışında", async () => {
  const s = renderTest(() => <AudioPlayerLab />)
  await s.flush()
  expect(document.querySelector(".m-ap-dock .lab-dock")).toBeTruthy()
  expect(s.get(".lab-meta")!.textContent).toBe("Paylaşılan oynatıcı")
  expect(s.get(".lab-main .m-ap-full")).toBeTruthy()
  closeStickyPlayer("lab")
  expect(document.querySelector(".m-ap-dock .lab-dock")).toBe(null)
})
