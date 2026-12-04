import { TitleRow, type VideoTitle } from "march/video"

// TitleRowLab: every TitleRow prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: heading, level, titles, variant, perView, peek, arrows, pager, seeAll, onSeeAll, loading, onPlay,
// onInfo, onAdd, onLike, inList, liked, card, motion, labels and class.
const TITLES: VideoTitle[] = Array.from({ length: 8 }, (_, i) => ({ id: `t${i}`, title: `Yapım ${i + 1}`, image: `/media/cover-${(i % 4) + 1}.jpg` }))

export function TitleRowLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 4, p: 3 }}>
    {/* level: the heading level; card: props for every TitleCard (no expanding here); labels: every text */}
    <span class="lab-main"><TitleRow heading="Lab sırası" level={3} titles={TITLES} perView={3} card={{ expand: false }} onSeeAll={() => { $log = "tümü" }}
      labels={{ previous: "Geri", next: "İleri", seeAll: "Hepsini gör", page: (n, c) => `${n}. sayfa / ${c}` }} /></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    {/* every part off: no arrows, pager, explore, peek; motion off */}
    <span class="lab-bare"><TitleRow heading="Sade" titles={TITLES} arrows={false} pager={false} seeAll={false} peek={false} motion={false} class="my-row" /></span>
  </div>
}
