import { VideoViewer, studio, transport, emptyProject, addTrack, addClip } from "march/studio"
import { vfxEffects } from "march/studio/vfx"
import "march/vfx/filters/neon-glow"
import { onCleanup } from "march"

// NeonMusicVideo: a square lyric video made of nothing but colour and words.
// Three gradient clips (march/studio's "gradient" generator: no footage) glow through a neon filter given as a clip
// effect, and the lyrics come in word by word on the text track. The transport loops, so the video plays forever: press
// Space (or the play button) on the monitor; J / K / L shuttle, the arrows step frames.
// Use this pattern for motion graphics made in code: generators, text clips and effects, previewed live.
const LINES = ["Gece", "parlıyor", "neon", "şehir", "uyumaz"]

export function NeonMusicVideo() {
  let p = emptyProject({ name: "Neon şehir", fps: 30, width: 1080, height: 1080 })
  p = addTrack(p, { id: "words", kind: "text" })
  p = addTrack(p, { id: "bg", kind: "video" })
  const skies = [["#ff2e88", "#3a0ca3"], ["#00f5d4", "#7209b7"], ["#fee440", "#f15bb5"]]
  skies.forEach((colors, i) => {
    // source: a generator; effects: EffectRefs whose id is a march/vfx filter type (imported above to register it)
    p = addClip(p, { track: "bg", start: i * 2, in: 0, out: 2, source: { kind: "gradient", colors, angle: 45 + i * 60 },
      effects: [{ id: "neon-glow", params: { palette: "rainbow", cycle: true } }] })
  })
  LINES.forEach((text, i) => {
    // style: size in project pixels, the block centred and moved up or down by y, a soft shadow
    p = addClip(p, { track: "words", start: i * 1.2, in: 0, out: 1.2, text, style: { size: 140, weight: 900, anchor: "center", y: (i % 2 ? 120 : -120), shadow: true } })
  })
  const s = studio(p)
  // loop: true plays the whole length again and again
  const tp = transport({ duration: () => s.duration(), loop: true })
  const fx = vfxEffects({ quality: 0.75 })
  onCleanup(() => { fx.dispose(); tp.dispose() })
  return <div sx={{ p: 3 }} style={{ maxWidth: "520px" }}>
    {/* timecode={false}: a clean picture for a music video; background: what shows around the square stage. */}
    <VideoViewer studio={s} transport={tp} effects={fx} timecode={false} guides={false} quality={false} background="#090014" />
  </div>
}
