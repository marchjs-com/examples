import { TitleDetail, type TitleDetailItem } from "march/video"

// TitleDetailLab: every TitleDetail prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: open, onClose, title, from, seasons, current, progress, similar, similarVariant, sections, actions,
// trailer, side, inList, liked, onPlay, onAdd, onLike, onPickSimilar, motion, labels and class.
const TITLE: TitleDetailItem = { id: "x", title: "Lab yapımı", image: "/media/cover-3.jpg", rating: "7+", year: 2026, synopsis: "Lab özeti.", tags: ["Aile"],
  cast: [{ name: "Ada" }], creators: ["Bora"] }

export function TitleDetailLab() {
  let $open = true
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* sections: only "about"; actions: only Play; side={false}: no side column; labels: every text; motion: a fade */}
    <TitleDetail open={() => $open} onClose={() => { $open = false; $log = "kapandı" }} title={TITLE} sections={["about"]} actions={["play"]} side={false}
      onPlay={() => { $log = "oynat" }} labels={{ play: "Başlat", close: "Pencereyi kapat", about: (t) => `${t} üzerine` }} motion="fade" class="lab-detail" />
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
  </div>
}
