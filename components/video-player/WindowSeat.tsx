import { VideoPlayer } from "march/player"
import { Card } from "march/ui"

// WindowSeat: a train window. A muted video loops with no control bar, and a corner text counts the stops that have
// passed. Double tap jumps 5 seconds, holding the video plays it at 2x, and swiping sideways scrubs; everything else
// stays calm.
// Use this pattern for ambient video (a background, a "window", a loop) where the picture matters and chrome would
// only get in the way, yet gestures still make it usable.
export function WindowSeat() {
  // $stops counts how many times the loop restarted; `last` is plain (non reactive) memory of the previous time.
  let $stops = 0
  let last = 0 // when the loop restarts the time jumps backwards
  return <Card title="Pencere kenarı">
    {/* - muted autoplay loop: browsers only autoplay muted video; loop restarts it at the end.
        - chrome={false}: no control bar at all; the gestures below still work on the picture.
        - aspect="21 / 9" and fit="cover": a wide strip, with the video cropped to fill it.
        - skip={5}: the double tap jumps 5 seconds; idleMs={1200}: the overlay hides after 1.2 s without input.
        - overlay: a node drawn above the picture; here the stop counter in the corner.
        - onTimeUpdate: a time drop of more than a second means the loop wrapped, so one more stop has passed. */}
    <VideoPlayer src="/media/hadi-waves.webm" title="Pencereden akan dalgalar" muted autoplay loop
      chrome={false} aspect="21 / 9" fit="cover" skip={5} idleMs={1200}
      overlay={<span style={{ position: "absolute", insetInlineStart: "1rem", bottom: "1rem", color: "white" }} sx={{ text: "lg", weight: "bold" }}>{() => `${$stops} durak geçti`}</span>}
      onTimeUpdate={(t: number) => { if (t < last - 1) $stops++; last = t }} />
  </Card>
}
