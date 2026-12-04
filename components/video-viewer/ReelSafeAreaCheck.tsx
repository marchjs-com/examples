import { VideoViewer, studio, transport, emptyProject, addTrack, addClip, type GuideMode } from "march/studio"
import { Segmented, Toggle } from "march/ui"
import { appUrl } from "march/base"

// ReelSafeAreaCheck: check a vertical short before you post it.
// A 9:16 project: the site's landscape video fills the tall frame (style.fit "cover") and a caption sits low. Social
// apps draw their own buttons over the right edge and the bottom, so the monitor shows the safe areas (guideMode) and
// an overlay marks where the app's buttons will be. If the caption runs under them, move it in your editor.
// Use this pattern for a "preview as it will appear" step: guides plus an overlay of the destination's UI.
export function ReelSafeAreaCheck() {
  let p = emptyProject({ name: "Kısa video", fps: 30, width: 1080, height: 1920 })
  p = addTrack(p, { id: "cap", kind: "text" })
  p = addTrack(p, { id: "v", kind: "video" })
  p = addClip(p, { track: "v", start: 0, in: 0, out: 12, sourceDuration: 12, src: appUrl("media/video.webm"), style: { fit: "cover" } })
  p = addClip(p, { track: "cap", start: 0, in: 0, out: 12, text: "Bir günü 12 saniyede yaşa", style: { size: 70, anchor: "bottom", y: -160, background: "rgba(0,0,0,.6)", maxWidth: 0.8 } })
  const s = studio(p)
  const tp = transport({ duration: () => s.duration(), loop: true })
  let $guides: GuideMode = "safe"
  let $appUi = true
  return <div sx={{ flex: "col", gap: 3, p: 3 }} style={{ maxWidth: "420px" }}>
    <div sx={{ flex: "row", gap: 3 }}>
      <Segmented bind:value={$guides} aria-label="Kılavuz" options={[{ value: "safe", label: "Güvenli alan" }, { value: "thirds", label: "Üçte bir" }, { value: "none", label: "Yok" }]} />
      <Toggle bind:value={$appUi} label="Uygulama düğmeleri" />
    </div>
    {/* guideMode follows the picker; onGuideModeChange keeps the picker in step when the monitor's own button is used.
        overlay: drawn in the frame's box, so percentages are of the picture, whatever the stage size. */}
    <VideoViewer studio={s} transport={tp} guideMode={$guides} onGuideModeChange={(m) => { $guides = m }}
      overlay={<div aria-hidden="true" hidden={() => !$appUi} style={{ position: "absolute", right: "3%", bottom: "12%", width: "14%", height: "38%", border: "2px dashed rgba(255,255,255,.8)", borderRadius: "12px" }} />} />
  </div>
}
