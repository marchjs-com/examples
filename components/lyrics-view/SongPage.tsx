import { LyricsView, PlayButton, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { Card, Toggle } from "march/ui"
import type { CueTrack } from "march/captions"

// The lyrics as a CueTrack: each cue has a start and end (seconds), the sung text and a translation. LyricsView shows
// the translation under the line when its `translation` prop is on.
const TRACK: CueTrack = {
  lang: "tr",
  cues: [
    { start: 0, end: 4, text: "Sabah çayı demlenirken", translation: "While the morning tea is brewing" },
    { start: 4, end: 8, text: "Balkonda bir serçe öter", translation: "A sparrow sings on the balcony" },
    { start: 8, end: 12, text: "Şehir yavaşça uyanır", translation: "The city slowly wakes" },
    { start: 12, end: 16, text: "Biz yine aynı şarkıdayız", translation: "We are in the same song again" },
    { start: 16, end: 20, text: "Pazar sabahı, ağır ağır", translation: "Sunday morning, slow and easy" },
  ],
}

// SongPage: a song page as a music app would show it. The lyrics sit in a scrolling block with the English translation
// under each line, a play button and a seekbar control the song, and a switch turns the translation on and off.
// The user clicks a line and the player jumps there. Use this pattern when lyrics, transport controls and one shared
// player belong on the same screen.
export function SongPage() {
  // A player with no media element (null) and a fake 21 s length, so the demo runs without audio; in your app pass
  // mediaPlayer(audio) or give LyricsView a src. manager: false keeps it out of the one-player-at-a-time manager.
  const player = mediaPlayer(null, { duration: 21, manager: false })
  // Reactive state: whether the translation lines show. The Toggle writes it and LyricsView reads it.
  let $translate = true
  return <Card title="Pazar Sabahı" subtitle="Balkon Topluluğu · 2026">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* player: LyricsView reads the time from it and seeks it on a line click, so no time / onSeek is needed.
          look="scroll" is the coloured block of lines; translation is a function so the lines follow the switch. */}
      <LyricsView track={TRACK} player={player} look="scroll" translation={() => $translate} style={{ height: "18rem" }} />
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        {/* The play button and the seekbar share the same player as the lyrics. */}
        <PlayButton player={player} />
        <div sx={{ flex: "grow" }}><Seekbar player={player} /></div>
      </div>
      {/* A switch bound to $translate (its label reads "Show the translation"). */}
      <Toggle bind:value={$translate} label="Çeviriyi göster" />
    </div>
  </Card>
}
