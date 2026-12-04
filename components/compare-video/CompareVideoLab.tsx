import { CompareVideo } from "march/video"

// CompareVideoLab: every CompareVideo prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: before, after, mode / bind:mode, position / bind:position, sync, controls, modeSwitch, badges,
// orientation, ratio, loop, autoplay, onPlayingChange, labels, motion and class.
const A = { src: "/media/video.webm", label: "A" }
const B = { src: "/media/video.webm", label: "B" }

export function CompareVideoLab() {
  let $pos = 30
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* bind:position: the divider (0–100); modeSwitch: the split / side / A-B switch in the bar; orientation vertical: a horizontal divider line; labels: every text. */}
    <span class="lab-main"><CompareVideo before={A} after={B} bind:position={$pos} modeSwitch orientation="vertical" ratio="21 / 9"
      labels={{ group: "Karşılaştırma", mode: "Görünüm", split: "Perde", side: "Yan yana", toggle: "Sırayla" }} /></span>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `bölücü %${Math.round($pos)}`}</span>
    {/* every part off: no bar, no mode switch, no tags, not synced, no motion */}
    <span class="lab-bare"><CompareVideo before={A} after={B} controls={false} modeSwitch={false} badges={false} sync={false} motion={false} class="my-compare" /></span>
  </div>
}
