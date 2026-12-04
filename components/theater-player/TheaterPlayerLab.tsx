import { TheaterPlayer, type TheaterItem } from "march/video"

// TheaterPlayerLab: every TheaterPlayer prop in one place, so you can see what each one changes and copy the line you need.
// TheaterPlayer is VideoPlayer (march/player) with a side column (chapters, the queue with an Autoplay switch),
// TimedComments under it, a theater mode and UpNext at the end.
//
// Props shown below: items, current, onItemChange, theater / bind:theater, onTheaterChange, autoplay / bind:autoplay,
// onAutoplayChange, onComment, me, upNextSeconds, parts, player, labels, motion and class.
const ITEMS: TheaterItem[] = [
  { id: "a", title: "Birinci video", src: "/media/video.webm", poster: "/media/dusk.jpg", channel: "Lab", duration: 12,
    chapters: [{ start: 0, end: 6, title: "Başlangıç" }, { start: 6, end: 12, title: "Son" }], comments: [{ time: 3, text: "Merhaba", name: "Ada" }] },
  { id: "b", title: "İkinci video", src: "/media/hadi-waves.webm", poster: "/media/hadi-waves.jpg", channel: "Lab", duration: 8 },
  { id: "c", title: "Üçüncü video", src: "/media/video.webm", poster: "/media/cover-4.jpg", channel: "Lab", duration: 12 },
]

export function TheaterPlayerLab() {
  let $wide = false
  let $auto = true
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - bind:theater / bind:autoplay: two-way; the button, the T key and the switch write them back.
          - onItemChange: every start (a queue pick, Up next). upNextSeconds: the countdown at the end.
          - labels: every text of its own. */}
      <TheaterPlayer items={ITEMS} bind:theater={$wide} bind:autoplay={$auto} upNextSeconds={5} me={{ name: "Sen" }}
        onItemChange={(it) => { $log = `başladı: ${it.title}` }} onComment={(text) => { $log = `yorum: ${text}` }}
        labels={{ theater: "Geniş görünüm", exitTheater: "Dar görünüm", chapters: "Kısımlar", queue: "Sonra", autoplay: "Kendiliğinden", comments: "Notlar" }}
        player={{ muted: true }} />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `geniş: ${$wide} · otomatik: ${$auto} · ${$log}`}</span>
    <div class="lab-bare">
      {/* parts: every part can be turned off; current: start on the second video. */}
      <TheaterPlayer items={ITEMS} current="b" player={{ muted: true }} motion={false} parts={{ theater: false, chapters: false, comments: false, upNext: false }} />
    </div>
  </div>
}
