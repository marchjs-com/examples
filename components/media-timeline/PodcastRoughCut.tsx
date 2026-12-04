import { MediaTimeline, studio, transport, emptyProject, addTrack, addClip, addMarker, type StudioOp } from "march/studio"
import { decodePeaks } from "march/ui"
import { Button } from "march/ui"
import { appUrl } from "march/base"

// PodcastRoughCut: the first pass over a recorded interview.
// The host and the guest are on their own tracks; their recordings are decoded once (without sound) to draw the
// waveforms, so you can see where each one speaks. Chapters sit on the marker lane. Cut the silences with the blade
// (B), drag a reply closer with Shift held to ripple, press M to drop a marker at the playhead. onEdit gets every
// operation: here it fills an edit log; in a co-editing app you would send it to the other editors.
// Use this pattern for spoken-word editing: per-speaker tracks, chapter markers and an operation log.
export function PodcastRoughCut() {
  let p = emptyProject({ name: "Bölüm 12", fps: 30 })
  p = addTrack(p, { id: "host", kind: "audio", name: "Sunucu" })
  p = addTrack(p, { id: "guest", kind: "audio", name: "Konuk" })
  p = addMarker(p, { time: 0, duration: 6, kind: "chapter", label: "Giriş" })
  p = addMarker(p, { time: 6, duration: 8, kind: "chapter", label: "Soru 1" })
  const s = studio(p)
  const tp = transport({ duration: () => s.duration() })
  let $log: string[] = []
  let $loading = true
  // decodePeaks: fetch + decode on an offline context (no gesture needed). The peaks go into clip.ext.peaks, which the
  // timeline draws as a Waveform. A group makes the two adds one undo step.
  Promise.all([decodePeaks(appUrl("media/podcast-1.wav"), 600), decodePeaks(appUrl("media/voice.wav"), 600)]).then(([a, b]) => {
    s.group("Kayıtları yükle", () => {
      s.do("addClip", { track: "host", start: 0, in: 0, out: a.duration, sourceDuration: a.duration, src: appUrl("media/podcast-1.wav"), name: "Sunucu", ext: { peaks: Array.from(a.peaks) } })
      s.do("addClip", { track: "guest", start: 6, in: 0, out: b.duration, sourceDuration: b.duration, src: appUrl("media/voice.wav"), name: "Konuk", ext: { peaks: Array.from(b.peaks) } })
    })
    $loading = false
  }, () => { $loading = false })
  // onEdit: the operation's name and arguments (plain JSON), newest first
  const logEdit = (op: StudioOp) => { $log = [`${op.op} (${op.rev})`, ...$log].slice(0, 4) }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: "row", gap: 2 }}>
      <Button variant="primary" on:click={() => tp.toggle()}>{() => (tp.playing() ? "Durdur" : "Oynat")}</Button>
      <Button on:click={() => s.undo()}>Geri al</Button>
      <Button on:click={() => s.redo()}>Yinele</Button>
    </div>
    {/* trackHeight 72: taller rows for reading the waveforms. snapThreshold 12: a little more magnetic. */}
    <MediaTimeline studio={s} transport={tp} zoom={40} trackHeight={72} snapThreshold={12} onEdit={logEdit} />
    <span sx={{ text: "sm", color: "muted" }}>{() => ($loading ? "Kayıtlar yükleniyor…" : `Son düzenlemeler: ${$log.join(" · ") || "yok"}`)}</span>
  </div>
}
