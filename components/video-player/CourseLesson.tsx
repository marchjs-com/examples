import { VideoPlayer } from "march/player"
import { usePlayer, type VideoHandle } from "march/av"
import { Badge, Button, Card } from "march/ui"

// CourseLesson: an online lesson page built around a VideoPlayer.
// The lesson has chapters, Turkish and English subtitles and preview frames on the seek bar. "Not al" (take a note)
// drops a marker at the current second, a side panel lists the chapters, and a "completed" badge appears when the
// lesson ends. The player remembers where you stopped and continues there (resume).
// Use this pattern for courses, talks and tutorials: video plus your own controls that read and drive the player.

// Subtitle tracks: files in WebVTT format, one per language; `default` is the one shown at first.
const TRACKS = [
  { lang: "tr", label: "Türkçe", src: "/media/video.tr.vtt", default: true },
  { lang: "en", label: "English", src: "/media/video.en.vtt" },
]
// Chapters as plain data (start second + title); the player draws them on the seek bar and reports the current one.
const CHAPTERS = [{ start: 0, title: "Gün doğumu" }, { start: 4, title: "Öğle" }, { start: 8, title: "Gece" }]

// NoteButton: a button for the control bar. A component placed inside a VideoPlayer slot finds its player by itself
// with usePlayer(), so it needs no props to reach the video; it only reports the second of the click to the parent.
function NoteButton(props: { onNote: (t: number) => void }) {
  const p = usePlayer()
  return <Button size="sm" variant="ghost" on:click={() => p && props.onNote(Math.round(p.time()))}>Not al</Button>
}

export function CourseLesson() {
  // Reactive state: the notes the learner took (each becomes a marker on the seek bar), the "lesson finished" flag and
  // the title of the chapter being played.
  let $notes: { time: number; label: string }[] = []
  let $done = false
  let $chapter = "Gün doğumu"
  return <Card title="Işığın günü · 2. ders">
    <div sx={{ flex: "col", gap: 2 }}>
      {/* The player. Props that matter here:
          - src, title: the video file and its accessible name.
          - tracks: the subtitle files; chapters: the chapter list; thumbnails: a WebVTT file that maps times to preview
            frames shown while you hover or drag the seek bar.
          - marks={() => $notes}: markers on the seek bar. It is a function, so the bar redraws whenever a note is added.
          - resume={{ minimum: 2 }}: continue from the last position, but only when it was past 2 seconds.
          - controlsEnd: a slot at the end of the control bar; here our NoteButton, which appends a note.
          - panel: a side panel that receives the player handle `p`; each chapter button calls p.seek(start).
          - onChapter: fires when playback enters a new chapter (null when there is none). onEnded: the lesson is over. */}
      <VideoPlayer src="/media/video.webm" title="Işığın günü" tracks={TRACKS} chapters={CHAPTERS} thumbnails="/media/video-thumbs.vtt"
        marks={() => $notes} resume={{ minimum: 2 }}
        controlsEnd={() => <NoteButton onNote={(t) => { $notes = [...$notes, { time: t, label: `Not ${$notes.length + 1}` }] }} />}
        panel={(p: VideoHandle) => <div sx={{ flex: "col", gap: 1, p: 2 }}>
          <strong>Bölümler</strong>
          {CHAPTERS.map((c) => <Button size="sm" variant="ghost" on:click={() => p.seek(c.start)}>{c.title}</Button>)}
        </div>}
        onChapter={(c: { title: string } | null) => { $chapter = c?.title ?? "" }} onEnded={() => { $done = true }} />
      {/* A status row under the video: the current chapter, and either the "lesson completed" badge or the note count. */}
      <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
        <span>{() => `Şu an: ${$chapter}`}</span>
        {() => ($done ? <Badge tone="success">Ders tamamlandı</Badge> : <small>{`${$notes.length} not`}</small>)}
      </div>
    </div>
  </Card>
}
