import { TrimMonitor, type TrimMonitorSide } from "march/components/video/trim-monitor"
import { cutAt } from "march/components/video/pro-video-editor"
import { studio, emptyProject, addTrack, addClip, addMedia, sourceTime } from "march/studio/core"
import { renderer, type Renderer } from "march/studio/render"
import { installPro } from "march/video/pro/ops"
import { Badge } from "march/ui"
import { appUrl } from "march/base"
import { onCleanup } from "march"

// DialogueTrim: tighten the cut between two shots of a scene, the way an editor does in trim mode.
// The sequence is real (a march/studio project): "Sabah" then "Gece" on V1. TrimMonitor shows the last frame of the
// outgoing shot and the first frame of the incoming one, drawn by march/studio/render's renderer from the project
// itself. A trim is a studio operation from march/video/pro/ops (installPro registers them): "rollEdit" moves the cut
// (the total stays), "rippleTrim" lengthens or shortens one side and moves everything after it. Each trim is one undo
// step (Ctrl+Z works on studio.undo()). The badge shows where the cut is now.
// Use this pattern to add trim mode to your own timeline: find the cut, render both sides, apply the op.
export function DialogueTrim() {
  onCleanup(installPro())
  let p = emptyProject({ name: "Sahne 4", fps: 25, width: 640, height: 360 })
  p = addMedia(p, { id: "day", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Bir gün" })
  p = addTrack(p, { id: "v1", kind: "video" })
  p = addClip(p, { id: "a", track: "v1", start: 0, in: 0, out: 4, sourceDuration: 12, source: { media: "day" }, name: "Sabah" })
  p = addClip(p, { id: "b", track: "v1", start: 4, in: 8, out: 12, sourceDuration: 12, source: { media: "day" }, name: "Gece" })
  const s = studio(p)
  // The cut is found again after every edit: cutAt(project, track, near) → { a, b, at }.
  let $at = 4
  const cut = () => cutAt(s.project(), "v1", $at)
  // One renderer per canvas (the monitor gives a canvas per side); the frame is the timeline time around the cut.
  const renderers = new Map<HTMLCanvasElement, Renderer>()
  onCleanup(() => renderers.forEach((r) => r.dispose()))
  const draw = (side: "a" | "b", _t: number, canvas: HTMLCanvasElement) => {
    const k = cut()
    if (!k) return
    let r = renderers.get(canvas)
    if (!r) { r = renderer(() => s.project(), { canvas }); renderers.set(canvas, r) }
    return r.drawAt(side === "a" ? k.at - 1 / 25 : k.at)
  }
  const trim = ({ side, frames }: { side: TrimMonitorSide; frames: number }) => {
    const k = cut()
    if (!k) return
    const d = frames / 25
    if (side === "roll") s.do("rollEdit", "v1", k.a.id, k.b.id, d)
    else if (side === "a") s.do("rippleTrim", { track: "v1", clip: k.a.id, side: "out" }, d)
    else s.do("rippleTrim", { track: "v1", clip: k.b.id, side: "in" }, d)
    const a = s.project().clips.find((c) => c.id === "a")!
    $at = a.start + (a.out - a.in) / (a.speed || 1)
  }
  // aTime / bTime: the source times of the two frames (shown as timecode under each picture).
  const aTime = () => { const k = cut(); return k ? sourceTime(k.a, k.at - 1 / 25) : 0 }
  const bTime = () => { const k = cut(); return k ? sourceTime(k.b, k.at) : 0 }
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "46rem" }}>
    <TrimMonitor renderSide={draw} fps={25} width={640} height={360} onTrim={trim}
      aTime={aTime()} bTime={bTime()} />
    <Badge tone="info">{() => `Kesme ${$at.toFixed(2)} sn · ${s.project().clips.length} klip`}</Badge>
  </div>
}
