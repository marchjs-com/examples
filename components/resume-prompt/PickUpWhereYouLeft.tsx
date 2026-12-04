import { VideoPlayer, type VideoHandle } from "march/player"
import { ResumePrompt } from "march/video"

// PickUpWhereYouLeft: before the video plays, a glass panel over the poster offers "Resume from 0:07" or "Start over".
// The choice seeks the player and plays.
// Use this pattern whenever you saved where a viewer stopped (localStorage, your server).
export function PickUpWhereYouLeft() {
  let $ask = true
  const saved = 7 // seconds, as if read from storage
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted overlay={(p: VideoHandle) =>
    // position / duration: where they stopped and the length (the watched bar). image: the poster behind the panel.
    <ResumePrompt open={() => $ask} position={saved} duration={12} title="Bir gün" image="/media/dusk.jpg"
      onResume={(s) => { $ask = false; p.seek(s); void p.play() }} onRestart={() => { $ask = false; p.seek(0); void p.play() }} />} />
}
