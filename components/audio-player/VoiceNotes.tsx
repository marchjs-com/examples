import { AudioPlayer } from "march/player"
import { Card, Avatar } from "march/ui"

// VoiceNotes: a chat app with a voice message and a music bar at the bottom.
// While the music plays you listen to the voice message you received; as the message plays the music is lowered, and
// when it ends the music comes back. The "new" dot of the message goes out the first time it is listened to.
// Use this pattern for any voice message UI: the voice look brings the waveform, the speed chip and the ducking.
const MUSIC = [
  { src: "/media/track-a.wav", title: "Sabah Kahvesi", artist: "Mavi Kuşlar", cover: "/media/cover-1.jpg" },
  { src: "/media/track-c.wav", title: "Gece Treni", artist: "Ada Sesleri", cover: "/media/cover-3.jpg" },
]
// A made-up waveform: 40 bars between 0.25 and 1, so the message has a shape without an analysed file.
const PEAKS = Array.from({ length: 40 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)))

export function VoiceNotes() {
  // true until the message is played once; the player flips it, the text below only reads it.
  let $fresh = true
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    <Card title="Deniz">
      <div sx={{ flex: "col", gap: 2 }}>
        <div sx={{ flex: ["row", "center"], gap: 2 }}>
          <Avatar name="Deniz Kaya" size="sm" />
          <span>Toplantı notlarını sesli attım, akşam bakarsın 👇</span>
        </div>
        {/* variant="voice" is the chat voice message look. `peaks` is the waveform (0..1 per bar) and bind:unheard
            keeps $fresh true until the first play. A voice player ducks other players by default, which lowers the
            music bar below while the message plays. */}
        <AudioPlayer item={{ src: "/media/voice.wav", title: "Deniz", artist: "Deniz Kaya", peaks: PEAKS }} variant="voice" bind:unheard={$fresh} />
        <small>{() => ($fresh ? "Yeni sesli mesaj" : "Dinlendi")}</small>
      </div>
    </Card>
    {/* The music bar: a plain queue of two tracks in the small docked look (mini). */}
    <AudioPlayer items={MUSIC} variant="mini" />
  </div>
}
