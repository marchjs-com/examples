import { TitleSearch, type VideoTitle } from "march/video"

// A small made-up catalogue over the site's own media: nothing here is a real show.
const TITLES: VideoTitle[] = [
  { id: "kuzey", title: "Kuzey Işığı", image: "/media/cover-2.jpg", preview: "/media/video.webm", rating: "13+", seasons: 2, year: 2026, tags: ["Gizem", "Dram"], quality: "4K", match: 97, progress: 0.4,
    synopsis: "Bir fener kasabasında her gece yanan ışığın kime yol gösterdiğini çözmeye çalışan bir bekçi." },
  { id: "dalga", title: "Dalga Boyu", image: "/media/hadi-waves.jpg", preview: "/media/hadi-waves.webm", rating: "7+", duration: 5820, year: 2025, tags: ["Belgesel"], quality: "HD", match: 91 },
  { id: "gun", title: "Bir Gün", image: "/media/dusk.jpg", preview: "/media/video.webm", rating: "0+", duration: 720, year: 2026, tags: ["Kısa film"], match: 88, progress: 0.8 },
  { id: "halka", title: "Mor Halkalar", image: "/media/cover-4.jpg", rating: "16+", seasons: 1, year: 2024, tags: ["Bilim kurgu"], quality: "4K", match: 84 },
  { id: "geo", title: "Yeşil Geometri", image: "/media/cover-3.jpg", rating: "7+", duration: 6240, year: 2023, tags: ["Animasyon", "Aile"], match: 79 },
  { id: "alaca", title: "Alacakaranlık", image: "/media/cover-1.jpg", rating: "18+", seasons: 3, year: 2022, tags: ["Suç", "Dram"], match: 72 },
]

// RemoteSearch: the same box over a server: `search(query, signal)` returns a promise of titles; typing is debounced
// and an older request is aborted (signal) when a newer one starts, so results never arrive out of order. Skeleton
// cards show while it waits.
// Use this pattern when the catalogue is too big for the page.
export function RemoteSearch() {
  // a pretend server: 400 ms later, the titles whose name contains the query
  const search = (q: string, signal: AbortSignal) => new Promise<VideoTitle[]>((ok, fail) => {
    const id = setTimeout(() => ok(TITLES.filter((t) => t.title.toLocaleLowerCase("tr").includes(q.toLocaleLowerCase("tr")))), 400)
    signal.addEventListener("abort", () => { clearTimeout(id); fail(new DOMException("aborted", "AbortError")) })
  })
  // debounce: ms after the last key; minChars: letters before searching; variant="poster": 2:3 cards.
  return <TitleSearch search={search} debounce={250} minChars={2} variant="poster" placeholder="Sunucuda ara…" />
}
