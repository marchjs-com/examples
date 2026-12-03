import { VolumeControl } from "march/player"

// WhisperMeter: from a whisper to a concert.
// As the volume changes, a face and a short phrase change with it; muting shows the silent face. Above 100 % (max is
// 1.5) the control turns to its warning color.
// Use this pattern when a volume value should drive more than the audio: here it drives text and an emoji.
// moods is sorted by the volume at which each mood begins.
const moods = [
  { at: 0, face: "🤫", say: "Kütüphane sessizliği" },
  { at: 0.01, face: "🙂", say: "Fısıltı" },
  { at: 0.4, face: "😊", say: "Sohbet" },
  { at: 0.75, face: "😃", say: "Parti" },
  { at: 1.01, face: "🤘", say: "Konser! Kulaklarına dikkat" },
]

export function WhisperMeter() {
  // The volume and the mute flag; the control writes both through bind.
  let $vol = 0.5
  let $muted = false
  // The last mood whose threshold the effective volume has reached (a muted control counts as 0).
  const mood = () => [...moods].reverse().find((m) => ($muted ? 0 : $vol) >= m.at)!
  return <div sx={{ flex: ["col", "center"], gap: 3, p: 4 }}>
    <span sx={{ text: "2xl" }}>{() => mood().face}</span>
    <strong>{() => mood().say}</strong>
    {/* No player: the control only edits $vol and $muted. max={1.5} allows boosting to 150 %, and showValue prints the
        percentage next to the slider. */}
    <VolumeControl bind:value={$vol} bind:muted={$muted} max={1.5} showValue />
  </div>
}
