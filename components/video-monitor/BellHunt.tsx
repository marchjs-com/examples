import { VideoMonitor } from "march/components/video/video-monitor"
import { Badge } from "march/ui"
import { appUrl } from "march/base"

// BellHunt: a little game on the source monitor. The site's 12-second clip rings a bell at 0, 4 and 8 seconds (one for
// each scene). Find them by ear and press I where you hear a bell: the mark lands on the frame you are on, and the
// badge says how close you were (in frames, at 25 fps). The markers on the mark bar show where the bells really are,
// so you can check yourself; J-K-L shuttles (press L twice for 2×), the arrows step one frame.
// Use this pattern when a viewer must find an exact moment: the marks and the frame grid do the precise part.
export function BellHunt() {
  const BELLS = [0, 4, 8]
  // bind:markIn: the monitor writes the in mark back into $mark (null until one is set)
  let $mark: number | null = null
  const verdict = () => {
    if ($mark == null) return "Bir zil sesinde I'ye basın"
    const frames = Math.min(...BELLS.map((b) => Math.round(Math.abs($mark! - b) * 25)))
    return frames === 0 ? "Tam karesinde!" : `${frames} kare uzakta`
  }
  // markers: the bells on the mark bar, labelled; guides="center": a cross in the middle of the picture, for fun.
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <VideoMonitor src={appUrl("media/video.webm")} fps={25} duration={12} width={640} height={360}
      bind:markIn={$mark} guides="center" markers={BELLS.map((at, i) => ({ at, label: `Zil ${i + 1}` }))} />
    <Badge tone={() => ($mark == null ? "info" : "success")}>{verdict}</Badge>
  </div>
}
