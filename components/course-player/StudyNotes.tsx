import { CoursePlayer, type CourseNote } from "march/video"

// StudyNotes: a lesson with a transcript and notes that sync. Write a note while the video plays: it keeps the moment
// you STARTED typing, so a long note still points at the right second. Press a note's time to jump back there. The
// transcript follows the video; press a word to seek to it.
// Use this pattern for lectures and tutorials where learners study, not just watch.
export function StudyNotes() {
  let $notes: CourseNote[] = []
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* - transcript: a caption file of the lesson (WebVTT, SRT…) shown in the Transcript view.
        - view="notes": open on the notes view.
        - notes / onNotesChange: we own the list here (notesKey={false}: nothing in localStorage). */}
    <CoursePlayer view="notes" notesKey={false} notes={() => $notes} onNotesChange={(n) => { $notes = n }} player={{ muted: true }}
      sections={[{ id: "s", title: "Ders", items: [{ id: "day", title: "Bir gün", src: "/media/video.webm", duration: 12, transcript: "/media/video.tr.vtt" }] }]} />
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$notes.length} not`}</span>
  </div>
}
