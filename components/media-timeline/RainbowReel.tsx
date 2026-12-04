import { MediaTimeline, studio, transport, emptyProject, addTrack, addClip, type Clip } from "march/studio"
import { Button } from "march/ui"

// RainbowReel: a reel of colours you rearrange like playing cards.
// Seven colour clips (march/studio's built-in "color" generator: no footage needed) sit on one video track and a
// word for each on the text track above. Drag a colour to swap the order (magnetic snapping lines the edges up), press
// B and click to cut one in two, Delete to lift it, Ctrl+Z to bring it back. renderClip paints each clip in its own
// colour instead of the default gradient. The Shuffle button is one edit too: studio.group makes it a single undo step.
// Use this pattern when the clips are not media files: generators, slides, scenes of a story.
const COLORS = ["#ff4d4d", "#ff9f1a", "#ffd60a", "#3ddc84", "#2ec4ff", "#5b6cff", "#b15cff"]
const WORDS = ["Kırmızı", "Turuncu", "Sarı", "Yeşil", "Mavi", "Lacivert", "Mor"]

export function RainbowReel() {
  let p = emptyProject({ name: "Gökkuşağı", fps: 30 })
  p = addTrack(p, { id: "w", kind: "text", name: "Sözcük" })
  p = addTrack(p, { id: "c", kind: "video", name: "Renk" })
  COLORS.forEach((color, i) => {
    // source: { kind: "color" } is drawn by the renderer; the clip keeps its colour for renderClip below
    p = addClip(p, { track: "c", start: i, in: 0, out: 1, source: { kind: "color", color }, color, name: WORDS[i] })
    p = addClip(p, { track: "w", start: i, in: 0, out: 1, text: WORDS[i] })
  })
  const s = studio(p)
  const tp = transport({ duration: () => s.duration(), loop: true })
  // Shuffle: move every colour clip to a random slot, all inside one undo step.
  const shuffle = () => s.group("Karıştır", () => {
    const clips = s.project().clips.filter((c) => c.track === "c")
    const order = clips.map((_, i) => i).sort(() => Math.random() - 0.5)
    clips.forEach((c, i) => s.do("updateClip", c.id, { start: order[i]! }))
  })
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: "row", gap: 2 }}>
      <Button variant="primary" on:click={() => tp.toggle()}>{() => (tp.playing() ? "Durdur" : "Oynat")}</Button>
      <Button on:click={shuffle}>Karıştır</Button>
      <Button on:click={() => s.undo()}>Geri al</Button>
    </div>
    {/* zoom: 90 px per second, so the whole reel fits. renderClip returns the inside of a clip: here a block in the
        clip's own colour for the colour track, null (the default drawing) for the words. */}
    <MediaTimeline studio={s} transport={tp} zoom={90} trackHeight={48}
      renderClip={(c: Clip) => (c.color ? <div style={{ background: c.color, position: "absolute", inset: "0", borderRadius: "inherit", opacity: "0.85" }} /> : null)} />
  </div>
}
