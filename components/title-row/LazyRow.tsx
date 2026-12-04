import { TitleRow, type VideoTitle } from "march/video"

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

// LazyRow: a row that loads its titles: skeleton cards while `loading`, then the titles animate in with a stagger.
// "Explore all" calls onSeeAll; perView fixes how many cards a view shows.
// Use this pattern for rows fed by a network request.
export function LazyRow() {
  let $loading = true
  let $titles: VideoTitle[] = []
  setTimeout(() => { $titles = TITLES; $loading = false }, 1200) // pretend a request
  let $said = ""
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <TitleRow heading="Yeni eklenenler" titles={() => $titles} loading={() => $loading} perView={4} onSeeAll={() => { $said = "Tümü açılır" }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => $said}</span>
  </div>
}
