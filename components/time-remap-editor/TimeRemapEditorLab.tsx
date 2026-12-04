import { TimeRemapEditor, remapPresets } from "march/components/video/time-remap-editor"
import { setSpeed, lengthOf, remapOf } from "march/video/pro/remap"
import type { Clip } from "march/studio/core"

// TimeRemapEditorLab: every TimeRemapEditor prop in one place, so you can see what each one changes and copy the line
// you need. TimeRemapEditor is the speed panel of a clip: a speed graph (drag a segment's pill up / down, a key
// sideways, double-click to add a key) or the source-time graph, the duration before → after, a speed field, reverse,
// curve and frame-blending pickers, a freeze frame at the playhead, a pitch hint and ramp presets. The curve lives in
// clip.ext.remap with clip.timeMap = "remap"; all maths is march/video/pro/remap.
//
// Props shown below: clip / bind:clip, onChange, onPreview, fps, time, presets (yours, the defaults, or false), mode,
// graph, modeToggle, speedField, pitch, reverse, frames, curve, freeze, duration, readonly, motion (named animations
// replaced), labels and class. remapPresets() returns the default presets in the current language.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

const CLIP: Clip = { id: "c", track: "v1", source: { media: "m" }, start: 0, in: 0, out: 4 }

export function TimeRemapEditorLab() {
  let $clip = CLIP
  let $previewing = false
  let $morphs = 0
  // presets: the default ones plus our own "Yarım" (a constant 50 %)
  const presets = { ...remapPresets(), "Yarım": (c: Clip) => setSpeed(c, 0.5) }
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:clip, onPreview, fps, time, presets, mode, labels, motion (curve replaced), class">
      {/* labels: every text; segmentSpeed(n) and key(n) name the sliders. motion.curve: our own function runs instead of
          the built-in morph (it gets the element and the from / to points). */}
      <span class="lab-main"><TimeRemapEditor bind:clip={$clip} fps={30} time={1} presets={presets} mode="speed" class="my-remap"
        labels={{ panel: "Lab hız", speed: "Tempo", segmentSpeed: (n) => `Bölüm ${n}`, key: (n) => `Nokta ${n}` }}
        onPreview={() => { $previewing = true }} motion={{ curve: () => { $morphs++ } }} /></span>
      <span class="lab-main-state">{() => `süre ${lengthOf($clip).toFixed(2)} sn · eğri ${remapOf($clip)?.keys.length ?? 0} anahtar · önizleme ${$previewing ? "evet" : "hayır"} · dönüşüm ${$morphs}`}</span>
    </Row>
    <Row title="mode value, modeToggle / pitch / frames / freeze false, presets false">
      {/* mode="value": the source-time graph first. The parts a simple speed panel does not need are off. */}
      <span class="lab-value"><TimeRemapEditor clip={CLIP} mode="value" modeToggle={false} pitch={false} frames={false} freeze={false} presets={false} /></span>
    </Row>
    <Row title="graph / speedField / reverse / curve / duration false, readonly, motion false">
      {/* No graph and nothing to change: read-only, still. */}
      <span class="lab-bare"><TimeRemapEditor clip={CLIP} graph={false} speedField={false} reverse={false} curve={false} duration={false} readonly motion={false} /></span>
    </Row>
  </div>
}
