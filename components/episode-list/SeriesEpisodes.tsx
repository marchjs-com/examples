import { EpisodeList, type Season } from "march/video"

// SeriesEpisodes: the episodes of a two-season series. The season picker switches the list (it slides on the motion
// engine), each row shows a thumbnail, number, title, run time and synopsis, a watched line, and the playing one an
// equalizer. A press picks the episode.
// Use this pattern beside a player, or on a title's page.
export function SeriesEpisodes() {
  const seasons: Season[] = [
    { id: 1, title: "Sezon 1", items: [
      { id: "s1e1", title: "Fener", image: "/media/cover-2.jpg", duration: 2580, description: "Bekçi, fenerin kendiliğinden yandığını fark eder." },
      { id: "s1e2", title: "Mektup", image: "/media/dusk.jpg", duration: 2490, description: "Kumsala vuran bir şişede eski bir mektup." },
    ] },
    { id: 2, title: "Sezon 2", items: [{ id: "s2e1", title: "Dönüş", image: "/media/cover-3.jpg", duration: 2700, description: "Bekçinin kızı kasabaya döner." }] },
  ]
  let $playing: string | number = "s1e2"
  // progress: the watched share of an episode (0–1); current: the one playing; onPick: a press (or Enter).
  return <EpisodeList seasons={seasons} current={() => $playing} progress={(e) => (e.id === "s1e1" ? 1 : e.id === "s1e2" ? 0.4 : 0)} onPick={(e) => { $playing = e.id }} />
}
