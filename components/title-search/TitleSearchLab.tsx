import { TitleSearch, type VideoTitle } from "march/video"

// TitleSearchLab: every TitleSearch prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: titles / search, value / bind:value, placeholder, debounce, minChars, suggestions, genres, genre /
// bind:genre, variant, expand, count, limit, onPick, onPlay, onInfo, onAdd, onLike, motion, labels and class.
const TITLES: VideoTitle[] = [
  { id: "a", title: "Kuzey Işığı", image: "/media/cover-2.jpg", tags: ["Gizem"] },
  { id: "b", title: "Kuzgun", image: "/media/cover-1.jpg", tags: ["Dram"] },
  { id: "c", title: "Dalga Boyu", image: "/media/hadi-waves.jpg", tags: ["Belgesel"] },
]

export function TitleSearchLab() {
  let $q = "kuz"
  let $genre: string | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* bind:value / bind:genre: two-way query and genre; limit: at most this many results; labels: every text */}
    <span class="lab-main"><TitleSearch titles={TITLES} bind:value={$q} bind:genre={$genre} genres={["Gizem", "Dram"]} limit={10} expand={false}
      labels={{ placeholder: "Yapım ara", count: (n) => `${n} sonuç`, all: "Hepsi", noResults: (q) => `“${q}” bulunamadı` }} /></span>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `sorgu: ${$q} · tür: ${$genre ?? "hepsi"}`}</span>
    {/* no count, no motion, own class; a query with no results shows the empty state */}
    <span class="lab-empty"><TitleSearch titles={TITLES} value="zzz" count={false} motion={false} class="my-search" /></span>
  </div>
}
