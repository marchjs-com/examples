import { PlayButton, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"
import { Card, ListRow } from "march/ui"

// The episode list: source file, title and length in seconds.
const EPISODES = [
  { src: "/media/podcast-1.wav", title: "Sabah kahvesi ve kod", duration: 1860 },
  { src: "/media/podcast-2.wav", title: "Sinyallerle düşünmek", duration: 2410 },
  { src: "/media/voice.wav", title: "Erişilebilirlik sohbetleri", duration: 1325 },
]

// PodcastEpisodes: the episode list of a podcast app. There is one player and every row has its own play button;
// pressing another episode loads it into the player and starts it. Use this pattern when many items share a single
// player: each button is "playing" only while its item is the current one.
export function PodcastEpisodes() {
  const player = mediaPlayer(EPISODES[0], { duration: EPISODES[0].duration })
  // Reactive state: the src of the current episode, so each row can tell whether it is the active one.
  let $current = EPISODES[0].src
  // Pressing the current episode toggles play / pause; pressing a different one makes it current, loads it and plays.
  const pick = (ep: typeof EPISODES[number]) => {
    if ($current !== ep.src) { $current = ep.src; player.load(ep); void player.play() } else void player.toggle()
  }
  return <Card title="Bölümler">
    {/* One ListRow per episode. `sub` shows the remaining time for the current episode and the length in minutes ("dk")
        for the others. The lead is a small PlayButton: its variant is solid for the current row and soft for others;
        playing and waiting are accessors that only follow the player for the current row; onToggle calls pick; labels
        name the button after the episode ("oynat" = play, "duraklat" = pause). */}
    {EPISODES.map((ep) => <ListRow title={ep.title}
      sub={() => ($current === ep.src ? <TimeDisplay player={player} size="sm" mode="remaining" /> : `${Math.round(ep.duration / 60)} dk`)}
      lead={<PlayButton size="sm" variant={() => ($current === ep.src ? "solid" : "soft")}
        playing={() => $current === ep.src && player.playing()} waiting={() => $current === ep.src && player.waiting()}
        onToggle={() => pick(ep)} labels={{ play: `${ep.title}: oynat`, pause: `${ep.title}: duraklat` }} />} />)}
  </Card>
}
