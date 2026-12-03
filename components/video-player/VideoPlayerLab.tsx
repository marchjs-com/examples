import { type VideoControl, type VideoGesture } from "march/media"
import { VideoPlayer } from "march/player"
import { mediaPlayer, usePlayer, type VideoHandle } from "march/av"
import { Badge, Button, Card } from "march/ui"
import { play } from "march/motion"

// VideoPlayerLab: every VideoPlayer prop in one place, so you can see what each one changes and copy the line you need.
// VideoPlayer is a complete video player: a control bar, subtitles, chapters, quality choice, gestures, fullscreen and
// picture-in-picture. Use it whenever you show a video file or a stream and want the controls to match the rest of your
// app. For a bare <video> with your own buttons, drive a mediaPlayer() with PlayButton and Seekbar instead.
//
// Props shown below: src / sources / item / player, poster, title, tracks + lang (bind) + onLangChange, chapters,
// thumbnails, ranges, marks, aspect, fit, autoplay, muted, loop, preload, crossOrigin, chrome, controls, idleMs, skip,
// gestures, holdRate, swipeRange, keys, mediaSession, resume, the slots (top, overlay, center, controlsStart,
// controlsEnd, download, panel, end), spinner + spinnerDelay, animations, motion, labels, the events (onReady,
// onTimeUpdate, onEnded, onChapter, onCue, onControlsVisibleChange, onFullscreenChange, onPipChange, onError), class.

// Two qualities of the same video: the player lists them in its settings menu and setSource(i) switches between them.
const SOURCES = [{ src: "/media/video.webm", height: 720, label: "720p" }, { src: "/media/hadi-waves.webm", height: 360, label: "360p (dalgalar)" }]
// Subtitle tracks. The first two are files; the third is built in code (`track` with cues), no file needed.
const TRACKS = [
  { lang: "tr", label: "Türkçe", src: "/media/video.tr.vtt", default: true },
  { lang: "en", label: "English", src: "/media/video.en.vtt" },
  { lang: "tr-x-sade", label: "Sade Türkçe", track: { lang: "tr", cues: [{ start: 0, end: 12, text: "Bir gün geçiyor." }] } },
]
// The controls of the bar, in order. Leaving out a name removes that control.
const CONTROLS: VideoControl[] = ["play", "skip", "volume", "time", "seek", "speed", "captions", "settings", "pip", "fullscreen"]
// The touch gestures to enable: tap toggles play, double tap skips, swipe scrubs, hold plays faster.
const GESTURES: VideoGesture[] = ["tap", "doubleTap", "swipe", "hold"]
// Every built-in text of the player, replaced. {0} is filled in with a number (seconds) or a name.
const LABELS = {
  region: "Laboratuvar videosu", controls: "Lab denetimleri", back: "{0} saniye geri", forward: "{0} saniye ileri", rewound: "⟲ {0}", forwarded: "⟳ {0}",
  captions: "Altyazı dili", captionsOff: "Altyazı yok", captionStyle: "Yazı görünümü", settings: "Seçenekler", quality: "Çözünürlük", audio: "Dublaj", loop: "Tekrarla",
  pip: "Küçük pencere", fullscreen: "Büyüt", exitFullscreen: "Küçült", close: "Tamam", loading: "Bekleniyor", hls: "HLS yok", dash: "DASH yok", embed: "{0} sitesinde aç",
}
// Your own animations, by name: the controls slide up from below, a flash replaces the tap ripple, the skip bubble is
// switched off (false) and the speed pill pops. A function gets the element (and, for chrome, whether it shows).
const ANIMATIONS = {
  chrome: (el: HTMLElement, o: { on: boolean }) => play(el, [{ opacity: o.on ? 0 : 1, transform: `translateY(${o.on ? 8 : 0}px)` }, { opacity: o.on ? 1 : 0, transform: `translateY(${o.on ? 0 : 8}px)` }], { duration: 240, fill: "none" }),
  ripple: (el: HTMLElement) => play(el, [{ opacity: 0.8 }, { opacity: 0 }], { duration: 400, fill: "none" }),
  bubble: false as const,
  pill: (el: HTMLElement) => play(el, [{ transform: "scale(1.2)" }, { transform: "none" }], { duration: 200, fill: "none" }),
}

// Chip: a piece placed in a slot by a function. It finds the player with usePlayer() and shows the current second.
// (A ready-made node would be built before the player exists, which is why the slots take functions for this.)
function Chip() {
  const p = usePlayer()
  return <Badge tone="info" class="lab-chip">{() => (p ? `${Math.round(p.time())} sn` : "—")}</Badge>
}

export function VideoPlayerLab() {
  // Reactive state: the chosen subtitle language (null means off), the time text, a short event log and the handle that
  // onReady gives, which lets the page drive the player (here setSource).
  let $lang: string | null = "tr"
  let $time = ""
  let $events: string[] = []
  let $handle: VideoHandle | null = null
  // Keep the latest six events, newest last.
  const log = (e: string) => { $events = [...$events.slice(-5), e] }
  // Your own controller (the `player` prop): a virtual player without a media element and a duration of 30 seconds.
  const own = mediaPlayer({ src: "lab:virtual", title: "Sanal", duration: 30 }, { manager: false })
  return <div sx={{ flex: "col", gap: 3 }}>
    <Card title="Bütün özellikler">
      {/* 1. The fully dressed player.
          - sources: several qualities of one video; poster: the image shown before playing; title: the accessible name.
          - tracks + bind:lang: the subtitle tracks and the chosen language, two-way (set $lang from outside and the
            button follows; pick in the menu and $lang follows). onLangChange also fires on a pick.
          - chapters / thumbnails: WebVTT files for the chapter list and the preview frames. ranges: stretches that get a
            kind (an intro to skip, a recap). marks: markers with a time, a label and an optional avatar.
          - aspect, fit: the frame shape and how the video fills it. muted, preload, crossOrigin, loop: the media
            element's own settings.
          - chrome, controls, idleMs: draw the bar, choose its controls, hide it after 3 s without input.
          - skip, gestures, holdRate, swipeRange: the skip step in seconds, which gestures work, the speed while holding
            and the seconds a swipe covers.
          - keys: keyboard shortcuts (step and the caption key). mediaSession={false}: do not publish to the OS media
            controls. resume: continue where you stopped, stored under the given key.
          - top, overlay, center, controlsStart, controlsEnd, download, panel, end: slots, that is places where you put
            your own nodes. A slot given as a function gets the player handle `p` (p.toggle(), p.seek(), p.source()…).
            m-vp-hide-idle on the overlay button makes it fade out with the bar.
          - spinner + spinnerDelay: your own loading mark, shown after 150 ms of waiting. animations, motion, labels:
            replace animations and texts, or switch motion off.
          - onReady… onError: events; each one is written to the log below. */}
      <VideoPlayer class="lab-main" sources={SOURCES} poster="/media/dusk.jpg" title="Lab: bir gün" tracks={TRACKS} bind:lang={$lang}
        onLangChange={(l: string | null) => log(`dil: ${l ?? "kapalı"}`)}
        chapters="/media/video.chapters.vtt" thumbnails="/media/video-thumbs.vtt"
        ranges={[{ start: 0, end: 1, kind: "intro", label: "Giriş" }, { start: 5, end: 6, kind: "recap", label: "Özet" }]}
        marks={[{ time: 3, label: "Yer imi" }, { time: 9, label: "Ece", avatar: "/media/cover-3.jpg" }]}
        aspect="16 / 9" fit="contain" muted preload="auto" crossOrigin="anonymous" loop={false}
        chrome controls={CONTROLS} idleMs={3000} skip={5} gestures={GESTURES} holdRate={3} swipeRange={10}
        keys={{ step: 2, captions: "c" }} mediaSession={false} resume={{ minimum: 2, key: "lab.resume" }}
        top={(p: VideoHandle) => <div sx={{ flex: ["row", "center"], gap: 2 }}><strong>Lab</strong><Chip /><small>{() => (p.fullscreen() ? "tam ekran" : "")}</small></div>}
        overlay={<Button size="sm" variant="secondary" class="lab-overlay m-vp-hide-idle">Üst katman</Button>}
        center={(p: VideoHandle) => <Button class="lab-center" on:click={() => p.toggle()}>{() => (p.playing() ? "Durdur" : "Başlat")}</Button>}
        controlsStart={<small class="lab-start">başlangıç</small>} controlsEnd={() => <Chip />}
        download={(p: VideoHandle) => <Button size="sm" variant="ghost" class="lab-download" href={p.item()?.src ?? "#"}>İndir</Button>}
        panel={(p: VideoHandle) => <div class="lab-panel" sx={{ p: 2 }}>{() => `Kaynak ${p.source() + 1} / ${p.sources().length}`}</div>}
        end={(p: VideoHandle) => <Button class="lab-end" on:click={() => { p.seek(0); void p.play() }}>Tekrar</Button>}
        spinner={<strong class="lab-spinner">…</strong>} spinnerDelay={150}
        animations={ANIMATIONS} motion labels={LABELS}
        onReady={(p: VideoHandle) => { $handle = p; log("hazır") }} onTimeUpdate={(t: number) => { $time = `${t.toFixed(1)} sn` }}
        onEnded={() => log("bitti")} onChapter={(c: { title: string } | null) => log(`bölüm: ${c?.title ?? "-"}`)}
        onCue={(cs: { text: string }[]) => { if (cs[0]) log(`altyazı: ${cs[0].text}`) }}
        onControlsVisibleChange={(v: boolean) => log(v ? "denetimler göründü" : "denetimler gizlendi")}
        onFullscreenChange={(v: boolean) => log(`tam ekran: ${v}`)} onPipChange={(v: boolean) => log(`pip: ${v}`)} onError={(e: string) => log(`hata: ${e}`)} />
      {/* Controls outside the player: the time from onTimeUpdate, a button that flips the bound language between off and
          English, and a button that switches to the second source through the handle from onReady. */}
      <div sx={{ flex: ["row", "center", "between"], gap: 2, mt: 2 }}>
        <small class="lab-time">{() => $time}</small>
        <Button size="sm" variant="ghost" class="lab-cc" on:click={() => { $lang = $lang ? null : "en" }}>{() => `Altyazı: ${$lang ?? "kapalı"}`}</Button>
        <Button size="sm" variant="ghost" class="lab-quality" on:click={() => $handle?.setSource(1)}>360p kaynağına geç</Button>
      </div>
      <small class="lab-events">{() => $events.join(" · ")}</small>
    </Card>
    {/* 2. Your own controller and the leanest bars.
        - player={own}: the video follows a mediaPlayer you created. chrome={false} removes the bar; gestures, keys and
          motion are off and idleMs={0} never hides anything, which gives a bare picture.
        - item: one media item with its own cover and chapters instead of a src. controls keeps only play, seek and
          fullscreen. autoplay + muted: start at once (browsers allow it only when muted). */}
    <Card title="Kendi denetleyicin, öğe ve sade çubuk">
      <div sx={{ flex: "col", gap: 2 }}>
        <VideoPlayer class="lab-own" player={own} chrome={false} gestures={false} keys={false} motion={false} idleMs={0} />
        <VideoPlayer class="lab-item" item={{ src: "/media/video.webm", title: "Öğe ile", cover: "/media/dusk.jpg", chapters: [{ start: 0, title: "Tek bölüm" }] }}
          controls={["play", "seek", "fullscreen"]} autoplay muted />
      </div>
    </Card>
    {/* 3. Streams and embeds: an .m3u8 address plays through HLS (or shows an error where it cannot), and a YouTube
        address becomes an embed with an "open on the site" link instead of our own controls. */}
    <Card title="Akış ve gömme">
      <div sx={{ flex: "col", gap: 2 }}>
        <VideoPlayer class="lab-hls" src="/media/canli.m3u8" />
        <VideoPlayer class="lab-embed" src="https://www.youtube.com/watch?v=abcdefghijk" title="Bir YouTube videosu" />
      </div>
    </Card>
  </div>
}
