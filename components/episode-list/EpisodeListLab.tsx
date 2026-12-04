import { EpisodeList, type Season } from "march/video"

// EpisodeListLab: every EpisodeList prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: seasons / items, season / bind:season, onSeasonChange, current, progress, completed, mode, layout,
// thumbnails, synopsis, duration, picker, nowPlaying, inverse, onPick, labels, motion and class.
const SEASONS: Season[] = [
  { id: 1, title: "Birinci", items: [{ id: "a", title: "Bir", duration: 600, description: "Özet bir", image: "/media/cover-1.jpg" }, { id: "b", title: "İki", duration: 660, image: "/media/cover-2.jpg" }] },
  { id: 2, title: "İkinci", items: [{ id: "c", title: "Üç", duration: 700, image: "/media/cover-3.jpg" }] },
]

export function EpisodeListLab() {
  let $season: string | number | null = 1
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* bind:season: two-way season; labels: own texts (season picker name, minutes as a function). */}
    <span class="lab-main"><EpisodeList seasons={SEASONS} bind:season={$season} current="a" progress={(e) => (e.id === "a" ? 0.5 : 0)}
      onPick={(e) => { $log = `seçildi: ${e.title}` }} labels={{ season: "Sezon seç", minutes: (n) => `${n} dakika` }} /></span>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `sezon ${$season} · ${$log}`}</span>
    {/* every part off: no thumbnails, synopsis, durations, picker, playing mark; inverse (light text), motion off */}
    <div style={{ background: "var(--m-scrim)", padding: ".5rem", borderRadius: ".75rem" }}>
      <span class="lab-bare"><EpisodeList seasons={SEASONS} current="a" thumbnails={false} synopsis={false} duration={false} picker={false} nowPlaying={false} inverse motion={false} class="my-list" /></span>
    </div>
  </div>
}
