import { PlayButton, Seekbar, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"
import { Button, Card } from "march/ui"

// The chapters of the lesson video: start in seconds and title.
const CHAPTERS = [
  { start: 0, title: "Giriş" },
  { start: 95, title: "Sinyal nedir?" },
  { start: 310, title: "Türetilmiş değerler" },
  { start: 520, title: "Uygulama" },
]
// Classmates' timed comments, drawn on the bar as marks with a small avatar picture.
const COMMENTS = [
  { time: 140, label: "Ayşe: bu örnek çok açıklayıcı", avatar: "/media/cover-1.jpg" },
  { time: 402, label: "Can: burayı iki kez izledim", avatar: "/media/cover-2.jpg" },
]
// 12 preview thumbnails: tiles of 160 × 90 px cut from one 4 × 3 sprite image, one tile per minute of video. Each
// entry says which seconds it covers, the image url and the tile's x / y / width / height inside it.
const THUMBS = Array.from({ length: 12 }, (_, i) => ({ start: i * 60, end: (i + 1) * 60, url: "/media/video-thumbs.jpg", x: (i % 4) * 160, y: Math.floor(i / 4) * 90, w: 160, h: 90 }))

// LessonNotes: the lesson video of an online course. The bar shows chapters, your own notes (bookmarks) and your
// classmates' timed comments; "Not al" (take a note) marks the current moment, and pressing a mark jumps there.
// Use this pattern when a Seekbar should be a map of a long video, with a preview thumbnail while hovering.
export function LessonNotes() {
  // A 720-second player; chapters and thumbnails travel with the media item so the bar picks them up by itself.
  const lesson = mediaPlayer({ src: "lesson:signals", title: "Sinyallerle durum", chapters: CHAPTERS, thumbnails: THUMBS }, { duration: 720 })
  // Reactive state: the notes, each a time and a label. The bar reads them through the `marks` accessor below.
  let $notes = [{ time: 30, label: "Not: hedefler" }]
  // Adds a note at the player's current time, rounded to whole seconds.
  const addNote = () => { $notes = [...$notes, { time: Math.round(lesson.time()), label: `Not ${$notes.length + 1}` }] }
  return <Card title="Sinyallerle durum · 3. ders">
    <div sx={{ flex: "col", gap: 2 }}>
      {/* player drives the bar (position, buffering, seeking) and supplies the chapters and thumbnails. marks is an
          accessor, so a new note appears at once; pressing a mark seeks to it. ranges highlights 0–20 s as an "intro"
          section with a label (viewers can learn where to skip to). */}
      <Seekbar player={lesson} marks={() => [...$notes, ...COMMENTS]} ranges={[{ start: 0, end: 20, kind: "intro", label: "Açılış" }]} />
      <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
        {/* The transport: play button and time display on the same player. */}
        <div sx={{ flex: ["row", "center"], gap: 2 }}>
          <PlayButton player={lesson} />
          <TimeDisplay player={lesson} />
        </div>
        <Button size="sm" variant="ghost" icon="lucide:bookmark-plus" on:click={addNote}>Not al</Button>
      </div>
      <small>{() => `${$notes.length} not`}</small>
    </div>
  </Card>
}
