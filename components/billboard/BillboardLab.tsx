import { Billboard } from "march/video"

// BillboardLab: every Billboard prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: title, autoplay, delay, logo, synopsis, lines, rating, mute, play, info, muted, onPlay, onInfo,
// onTrailer, height, motion, labels and class.
const TITLE = { id: "kuzey", title: "Kuzey Işığı", image: "/media/cover-2.jpg", trailer: "/media/video.webm", rating: "13+", synopsis: "Bir fener kasabasında bir bekçi." }

export function BillboardLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* delay: ms before the trailer starts once in view; onTrailer: playing or not; labels: every text */}
    <span class="lab-main"><Billboard title={TITLE} height="18rem" delay={500} onTrailer={(on) => { $log = on ? "fragman oynuyor" : "fragman durdu" }}
      onPlay={() => { $log = "oynat" }} labels={{ play: "Başlat", info: "Ayrıntılar", mute: "Sessiz", replay: "Yeniden" }} /></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    {/* every part off: no trailer, synopsis, rating, buttons; motion off */}
    <span class="lab-bare"><Billboard title={TITLE} height="12rem" autoplay={false} synopsis={false} rating={false} mute={false} play={false} info={false} motion={false} class="my-hero" /></span>
  </div>
}
