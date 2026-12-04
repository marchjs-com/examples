import { TimeRemapEditor } from "march/components/video/time-remap-editor"
import { installRemap, remapOf, lengthOf, sourceAt, speedRamp, freezeFrame, reverse } from "march/video/pro/remap"
import { studio, emptyProject, addTrack, addClip, addMedia, clipById, type Clip } from "march/studio/core"
import { Button, Badge } from "march/ui"
import { appUrl } from "march/base"
import { onCleanup } from "march"

// SportsReplay: the replay operator's speed panel at a match, wired to a real edit session.
// The goal clip sits in a march/studio project. The panel edits it, and each change goes through studio.do as one
// "updateClip" step, so "Geri al" undoes it and a co-editor would receive it. installRemap() registers the "remap"
// time map with march/studio, so the renderer and the exporter play the curve exactly as the graph shows it.
// The operator's presets are the house style: "Gol anı" (25 % around the shot), "Donmuş kare" (a 1-second hold) and
// "Geri sar" (the play backwards). The badges read the clip's new length and the source time at the goal (2 s).
// Use this pattern to put speed editing into a tool with history: bind the clip from the studio, write back with do().
export function SportsReplay() {
  onCleanup(installRemap())
  let p = emptyProject({ name: "Maç özeti", fps: 25, width: 1280, height: 720 })
  p = addMedia(p, { id: "goal", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Gol" })
  p = addTrack(p, { id: "v1", kind: "video" })
  p = addClip(p, { id: "g", track: "v1", start: 0, in: 2, out: 6, sourceDuration: 12, source: { media: "goal" }, name: "Gol" })
  const s = studio(p)
  const clip = () => clipById(s.project(), "g")!
  // Presets: name → (clip, playhead) => the new clip, written with march/video/pro/remap's pure helpers (the same
  // ones the panel's default presets use). They replace the defaults.
  const presets = {
    "Gol anı": (c: Clip) => speedRamp(c, c.start + 1.5, c.start + 2.5, 0.25),
    "Donmuş kare": (c: Clip, t: number) => freezeFrame(c, t, 1),
    "Geri sar": (c: Clip) => reverse(c),
  }
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "42rem" }}>
    <TimeRemapEditor clip={clip()} fps={25} time={2} presets={presets}
      onChange={(c) => s.do("updateClip", c.id, { in: c.in, out: c.out, speed: c.speed, timeMap: c.timeMap, ext: c.ext })} />
    <div sx={{ flex: "row", gap: 2 }}>
      <Button size="sm" variant="secondary" disabled={() => { s.rev(); return !s.history.canUndo() }} on:click={() => s.undo()}>Geri al</Button>
      <Badge tone="info">{() => `Süre ${lengthOf(clip()).toFixed(2)} sn`}</Badge>
      <Badge tone="warn">{() => { const r = remapOf(clip()); return `Gol karesi: kaynak ${(r ? sourceAt(r, 2) : clip().in + 2).toFixed(2)} sn` }}</Badge>
    </div>
  </div>
}
