import { VideoPlayer, type VideoHandle } from "march/player"
import { UpNext } from "march/video"

// BingeNight: the next episode counts down in the last seconds of the video. At 0 the next one starts (here: the
// player loads the waves clip). Hover the card or tab into it and the countdown waits; Esc or Cancel dismisses it.
// Use this pattern at the end of any episode, lesson or playlist item.
export function BingeNight() {
  let $src = "/media/video.webm"
  let $dismissed = false
  return <VideoPlayer src={() => $src} title="Bölüm 1" muted overlay={(p: VideoHandle) =>
    // open: an accessor; true in the last 4 seconds unless dismissed. Each opening restarts the countdown.
    <UpNext open={() => !$dismissed && p.duration() > 0 && p.time() > p.duration() - 4} seconds={6}
      item={{ title: "Dalgalar", subtitle: "Bölüm 2", image: "/media/hadi-waves.jpg", duration: 8 }}
      onPlay={() => { $src = "/media/hadi-waves.webm"; $dismissed = true; void p.play() }} onCancel={() => { $dismissed = true }} />} />
}
