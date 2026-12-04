import { TitleDetail, type TitleDetailItem, type Season, type VideoTitle } from "march/video"
import { Button } from "march/ui"

// SeriesPage: the full detail of a series: episodes with a season picker (EpisodeList), "More like this" (a grid of
// TitleCards), cast and about. A press on a similar title swaps the dialog's content.
// Use this pattern as a title's page inside a browse app.
export function SeriesPage() {
  const seasons: Season[] = [{ id: 1, title: "Sezon 1", items: [
    { id: "e1", title: "Fener", image: "/media/cover-2.jpg", duration: 2580, description: "Fener kendiliğinden yanar." },
    { id: "e2", title: "Mektup", image: "/media/dusk.jpg", duration: 2490, description: "Kumsalda bir şişe." },
  ] }]
  const similar: VideoTitle[] = [
    { id: "halka", title: "Mor Halkalar", image: "/media/cover-4.jpg", rating: "16+" }, { id: "alaca", title: "Alacakaranlık", image: "/media/cover-1.jpg", rating: "18+" },
  ]
  let $title: TitleDetailItem = { id: "kuzey", title: "Kuzey Işığı", image: "/media/cover-2.jpg", rating: "13+", seasons: 1, year: 2026, creators: ["Deniz Kaya"], moods: ["Gizemli"],
    synopsis: "Bir fener kasabasında bir bekçi." }
  let $open = false
  return <div sx={{ p: 3 }}>
    <Button on:click={() => { $open = true }}>Kuzey Işığı'nı aç</Button>
    {/* seasons / similar: the two lower sections; onPickSimilar: a similar title was pressed; onPlay(title, episode?) */}
    <TitleDetail open={() => $open} onClose={() => { $open = false }} title={() => $title} seasons={seasons} similar={similar}
      onPickSimilar={(t) => { $title = { ...t, synopsis: `${t.title} hakkında kısa bir özet.` } }} />
  </div>
}
