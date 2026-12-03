import { KaraokeScore, PlayButton, TimeDisplay } from "march/player"
import { Card, Segmented } from "march/ui"
import { mediaPlayer } from "march/av"
import { demoSinger, parseNoteTrack } from "march/av/pitch"
import { onCleanup } from "march"

// KaraokeNight: a karaoke evening. The backing track is /media/melody.wav (a song the site synthesizes), the lyrics are
// /media/melody.lrc (our own words) and the melody is the song's main line. Sing into the microphone (march/audio), or
// listen to the "Demo şarkıcı" (demo singer). Every line gets a grade, and a summary card closes the song.
// Use this pattern for a sing-along: a real audio player gives the clock, KaraokeScore does the pitch matching.

// The melody written as text: "bpm 120" is two beats a second, "@4" starts at beat 4, and each "A4:.5" is a note name
// with its length in beats (.5 is half a beat). The player's own time decides which note is current.
const MELODY = parseNoteTrack(`bpm 120
@4 A4:.5 C5:.5 E5:.5 D5:.25 C5:.25 B4:.5 C5:.5 A4:.75
@8 A4:.5 C5:.5 F5:.5 E5:.25 D5:.25 C5:.5 C5:.25 A4:.5
@12 G5:.5 E5:.5 C5:.5 D5:.5 E5:.5 G5:.75
@16 D5:.5 B4:.5 D5:.5 E5:.5 D5:.5 B4:.5 G4:.75
@24 C5:.5 D5:.5 E5:.5 F5:.5 E5:.5 D5:.5 C5:.5 D5:.25
@28 E5:.5 G5:.5 G5:.5 F5:.25 E5:.25 D5:.5 E5:.5 C5:.75
@32 D5:.5 E5:.5 D5:.5 B4:.5 D5:.5 G5:.5 E5:.5 D5:.25
@36 C5:.5 E5:.5 D5:.5 C5:.5 B4:.5 A4:1.25`)

export function KaraokeNight() {
  // A player over a real <audio> element; its clock drives the score. Release it when the page goes away.
  const player = mediaPlayer(new Audio("/media/melody.wav"))
  onCleanup(() => player.dispose())
  // "mic" means you sing; "demo" means a pretend singer follows the melody.
  let $voice = "mic"
  return <Card title="Karaoke gecesi" subtitle="Birlikte söyle · Deniz ve Ece" style={{ maxWidth: "44rem" }}>
    {/* The transport row: a play button, the time (mode="both" shows elapsed and total), and a switch between singing
        yourself and the demo singer. All of them use the same player. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2, mb: 3 }}>
      <PlayButton player={player} />
      <TimeDisplay player={player} mode="both" />
      <Segmented size="sm" bind:value={$voice} aria-label="Kim söylüyor"
        options={[{ value: "mic", label: "Ben söylüyorum" }, { value: "demo", label: "Demo şarkıcı" }]} />
    </div>
    {/* The score is built inside a function, so it is rebuilt when $voice changes. With the demo voice we create a pretend
        singer that follows the player's clock and start it; with the microphone we pass no source and let the
        component ask for one.
        - player: the clock is the player's time. notes: the melody. lyricsSrc: a .lrc file with timed lyrics.
        - source: the pitch source (the demo singer, or null).
        - requestSource: called when the user starts listening; it loads march/audio on demand and opens the microphone.
        - latency={0.08}: the microphone is heard 80 ms late, so notes are matched with that delay taken off. */}
    {() => {
      const demo = $voice === "demo" ? demoSinger({ notes: MELODY, time: () => player.time() }) : null
      demo?.start?.()
      return <KaraokeScore player={player} notes={MELODY} lyricsSrc="/media/melody.lrc" source={demo}
        requestSource={() => import("march/audio").then((m) => m.audioSource("mic"))} latency={0.08} />
    }}
  </Card>
}
