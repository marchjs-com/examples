import { ProVideoEditor } from "march/components/video/pro-video-editor"
import { studio, emptyProject, addTrack, addClip, addMedia } from "march/studio/core"
import { appUrl } from "march/base"

// TravelDiary: a one-minute travel diary, cut like a professional editor would cut it.
// The project holds one day of footage ("Bir gün": sunrise, noon and night in twelve seconds) and the waves clip. The
// editor opens on the Source panel with the night shot already loaded and marked (8–10 s): press "Insert at playhead"
// and it lands where the playhead is, pushing the rest of the sequence along on every track (a three-point insert).
// Then select a clip and open Speed (try "Bullet time") or Color (warm it up with Temperature). Ctrl+Z undoes any step.
// Use this pattern for a small, ready-to-edit project: a few media items, a starting cut, a shot waiting in Source.
export function TravelDiary() {
  // The project is plain JSON (march/studio's model): media in the bin, tracks, clips that name their track.
  let p = emptyProject({ name: "Gezi günlüğü", fps: 25, width: 1280, height: 720 })
  p = addMedia(p, { id: "day", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Bir gün" })
  p = addMedia(p, { id: "sea", src: appUrl("media/hadi-waves.webm"), kind: "video", duration: 8, name: "Dalgalar" })
  // V1 holds the picture; A1 would hold the sound (insert puts the source's audio on the first audio track).
  p = addTrack(p, { id: "v1", kind: "video", name: "V1" })
  p = addTrack(p, { id: "a1", kind: "audio", name: "A1" })
  // A starting cut: sunrise (0–4 s of "Bir gün"), then three seconds of the sea.
  p = addClip(p, { track: "v1", start: 0, in: 0, out: 4, sourceDuration: 12, source: { media: "day" }, name: "Gün doğumu" })
  p = addClip(p, { track: "v1", start: 4, in: 1, out: 4, sourceDuration: 8, source: { media: "sea" }, name: "Deniz" })
  // studio: the editing session. We make it ourselves so we can move the playhead before the editor opens.
  const s = studio(p)
  s.setPlayhead(4)
  // effects={false}: no Effects panel (the Color panel's grade still draws). onReady: the pro api; loadSource puts a
  // media item into the source monitor with in / out marks, and opens the Source panel.
  return <div sx={{ p: 3 }}>
    <ProVideoEditor studio={s} effects={false} onReady={(api) => api.loadSource("day", { in: 8, out: 10 })} />
  </div>
}
