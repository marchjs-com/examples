import { VideoPlayer, type VideoHandle } from "march/player"
import { CastButton } from "march/video"

// CastToTv: the cast / AirPlay button in the player's bar. Chrome and Edge offer the Remote Playback API, Safari offers
// AirPlay; elsewhere the button is not drawn at all (hideWhenUnavailable, default on).
// Use this pattern on any player people may want to watch on a TV.
export function CastToTv() {
  // controlsEnd: a slot in the bar; CastButton casts the player's own <video>.
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted controlsEnd={(p: VideoHandle) => <CastButton player={p} />} />
}
