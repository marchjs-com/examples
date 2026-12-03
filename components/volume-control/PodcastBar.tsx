import { VolumeControl, PlayButton, TimeDisplay, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// PodcastBar: the control bar of a podcast app.
// Play, progress and time, plus a speaker button; hovering the speaker opens a vertical volume slider and the mouse
// wheel works on it too. Use this pattern when the volume control must take almost no room until it is needed.
export function PodcastBar() {
  // A headless 21 second player standing in for the episode, starting at 70 % volume. In your app pass the real player.
  const player = mediaPlayer(null, { duration: 21, volume: 0.7, manager: false })
  return <Card title="Bölüm 12: Yavaş kahve" subtitle="Ayşe ve Mert">
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* Play, a seekbar that takes the free space, and the time, all on the same player. */}
      <PlayButton player={player} />
      <div sx={{ flex: "grow" }}><Seekbar player={player} /></div>
      <TimeDisplay player={player} />
      {/* compact shows only the speaker button; orientation="vertical" makes the slider that opens above it stand up.
          With the player it reads and sets the player's volume and mute state itself. */}
      <VolumeControl player={player} compact orientation="vertical" />
    </div>
  </Card>
}
