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

// CatalogSearch: search a catalogue as you type. Ranking is fuzzy and folds Turkish letters ("isik" finds "Işığı"),
// genre chips filter, "Top searches" fill the empty state, and the result cards animate in, out and into place (FLIP).
// Use this pattern for a search screen over a list you already have in the page.
export function CatalogSearch() {
  // titles: the catalogue; genres: the chips; suggestions: the "Top searches" chips while the box is empty.
  return <TitleSearch titles={TITLES} genres={["Gizem", "Dram", "Belgesel", "Aile"]} suggestions={["Kuzey Işığı", "Dalga Boyu"]} />
}
