import { TitleCard, type VideoTitle } from "march/video"

// TitleCardLab: every TitleCard prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: title, variant, rank, expand, preview, delay, actions, tags, caption, progress, inList, liked,
// locked, onPlay, onAdd, onLike, onInfo, onOpenChange, motion, labels and class.
const T: VideoTitle = { id: "k", title: "Kuzey Işığı", image: "/media/cover-2.jpg", rating: "13+", seasons: 2, quality: "4K", match: 97, progress: 0.4, tags: ["Gizem"] }

export function TitleCardLab() {
  let $log = "—"
  return <div sx={{ flex: ["row", "start"], gap: 4, p: 4, wrap: true }}>
    {/* continue: a watched bar; actions / tags: which of them show; labels: every text (watched as a function) */}
    <div class="lab-main" style={{ width: "15rem" }}><TitleCard title={T} variant="continue" actions={["play", "info"]} tags={["rating", "match"]} delay={0}
      onPlay={() => { $log = "oynat" }} onOpenChange={(o) => { $log = o ? "açık" : "kapalı" }} labels={{ play: "Başlat", watched: (p) => `%${p} izlendi` }} /></div>
    {/* locked, no expanding, no caption, no progress, own class */}
    <div class="lab-bare" style={{ width: "15rem" }}><TitleCard title={T} locked expand={false} caption={false} progress={false} motion={false} class="my-card" /></div>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
  </div>
}
