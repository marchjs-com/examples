import { VideoPlayer, type VideoHandle } from "march/player"
import { SkipButton, type SkipRange } from "march/video"

// SkipTheIntro: the classic "Skip intro" pill on a video. It shows while the time is inside the intro (0.5–4 s), a thin
// fill shows how much of the intro is left, and pressing it jumps to the intro's end.
// Use this pattern on any video with a part people skip: intros, recaps, sponsor segments.
export function SkipTheIntro() {
  // A range: start and end in seconds, and a kind ("intro", "recap", "credits", "ad") that picks the default text.
  const ranges: SkipRange[] = [{ start: 0.5, end: 4, kind: "intro" }]
  // overlay: a VideoPlayer slot drawn above the picture; as a function it receives the player handle, which
  // SkipButton reads (its time) and drives (seek). ranges on the VideoPlayer also marks the intro on the Seekbar.
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted ranges={ranges} overlay={(p: VideoHandle) => <SkipButton player={p} ranges={ranges} />} />
}
