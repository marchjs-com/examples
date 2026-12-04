import { VideoPlayer, type VideoHandle } from "march/player"
import { BufferingVeil } from "march/video"

// SlowStream: the liquid veil instead of the spinner. It follows the player: it shows only after the player has waited
// for data longer than `delay` (300 ms), so a quick hiccup never flashes it. Throttle the network in the browser's
// developer tools and seek to see it.
// Use this pattern on any player where a stall should feel calm, not broken.
export function SlowStream() {
  // spinner={false}: turn VideoPlayer's own ring off, the veil replaces it (in the overlay slot, with the handle).
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted spinner={false} overlay={(p: VideoHandle) => <BufferingVeil player={p} />} />
}
