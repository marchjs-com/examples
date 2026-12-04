import { StreamPlayer, type StreamSeason } from "march/video"

// MiniSeries: a three-episode series in the streaming player, the whole show in a dozen lines.
// Every episode is the site's own 12-second clip (/media/video.webm), so the streaming moments come fast: "Skip intro"
// shows from 0.5 to 3.5 s, the credits start at 9 s (the picture shrinks aside and the next episode counts down), and
// the episodes button in the bar opens the season list.
// Use this pattern when you have a list of episodes and want the whole streaming experience without wiring any part.
export function MiniSeries() {
  // A season is { id, title, items }. An item is an episode (id, title, image, duration, description) plus what plays:
  // src, and the streaming data: skip (ranges with a kind), credits (where Up next starts), subtitle (the top bar line).
  const episode = (n: number, title: string, image: string) => ({
    id: `e${n}`, number: n, title, subtitle: `S1 · B${n}`, src: "/media/video.webm", image, duration: 12,
    skip: [{ start: 0.5, end: 3.5, kind: "intro" as const }], credits: 9,
  })
  const seasons: StreamSeason[] = [{ id: 1, title: "Sezon 1", items: [
    episode(1, "Fener", "/media/cover-2.jpg"), episode(2, "Mektup", "/media/dusk.jpg"), episode(3, "Fırtına", "/media/cover-1.jpg"),
  ] }]
  // title: the series name in the top bar. player: anything else for the VideoPlayer inside (muted: browsers only
  // autoplay muted video, so the countdown into the next episode keeps playing).
  return <StreamPlayer title="Kuzey Işığı" seasons={seasons} player={{ muted: true }} />
}
