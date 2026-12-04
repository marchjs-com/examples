import { VideoPlayer, type VideoHandle } from "march/player"
import { StillWatching } from "march/video"

// SleepyViewer: after the video looped three times without a touch, the player asks "Are you still watching?" and
// pauses. Continue resets the count and plays on; Exit stays paused.
// Use this pattern for autoplaying content, so nobody streams to an empty room.
export function SleepyViewer() {
  let $loops = 0
  let last = 0
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted autoplay loop
    // count a loop each time the time jumps back to the start
    onTimeUpdate={(t: number) => { if (t < last - 1) $loops++; last = t }}
    // player: StillWatching pauses it when it opens. open: an accessor. image: a still behind the question.
    overlay={(p: VideoHandle) => <StillWatching player={p} open={() => $loops >= 3} title="Bir gün" image="/media/dusk.jpg"
      onContinue={() => { $loops = 0; void p.play() }} onExit={() => { $loops = 0 }} />} />
}
