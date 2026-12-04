import { TimeRemapEditor } from "march/components/video/time-remap-editor"
import { speedRamp, lengthOf } from "march/video/pro/remap"
import { Badge } from "march/ui"

// SlowMoMoment: the "wow" second of a skate clip, slowed down like a music video.
// The 4-second clip starts with a ready-made ramp: normal speed, then 25 % for the trick (1.2–2 s), then normal
// again. The pills on the graph show each part's speed: drag the slow one lower for more drama, or press a preset
// ("Mermi zamanı" speeds up the edges and slows the middle). The badge shows how long the clip now lasts.
// Use this pattern when one moment deserves more time: a ramp keeps the rest of the clip at its own pace.
export function SlowMoMoment() {
  // A plain march/studio clip; speedRamp (march/video/pro/remap) writes the curve into clip.ext.remap.
  const clip = { id: "trick", track: "v1", source: { media: "skate" }, start: 0, in: 0, out: 4, name: "Kickflip" }
  let $clip = speedRamp(clip, 1.2, 2, 0.25)
  // bind:clip: the panel writes every change back. time: where the playhead is (the cursor line, "freeze here").
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "40rem" }}>
    <TimeRemapEditor bind:clip={$clip} fps={30} time={1.6} />
    <Badge tone="warn">{() => `Klip artık ${lengthOf($clip).toFixed(2)} sn`}</Badge>
  </div>
}
