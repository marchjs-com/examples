import { CoursePlayer, type CourseSection } from "march/video"

// CoursePlayerLab: every CoursePlayer prop in one place, so you can see what each one changes and copy the line you need.
// CoursePlayer is VideoPlayer (march/player) with a side column: Lessons (EpisodeList in lessons mode), Notes and the
// Transcript (TranscriptView), switched by a Segmented control, and a course progress bar.
//
// Props shown below: sections, lesson, onLessonChange, completed, onComplete, completeAt, autoNext, notes,
// onNotesChange, notesKey, view, parts, player, labels, motion and class.
const COURSE: CourseSection[] = [
  { id: "a", title: "Bölüm A", items: [
    { id: "l1", title: "Birinci ders", src: "/media/video.webm", duration: 12, transcript: "/media/video.tr.vtt" },
    { id: "l2", title: "İkinci ders", src: "/media/hadi-waves.webm", duration: 8 },
  ] },
  { id: "b", title: "Bölüm B", items: [{ id: "l3", title: "Üçüncü ders", src: "/media/video.webm", duration: 12 }] },
]

export function CoursePlayerLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - completed: lessons done before (merged with the ones done here); onComplete at completeAt (0.5 here).
          - lesson: start here; onLessonChange: every start. autoNext: the next lesson at the end.
          - labels: every text, the progress line a function of (done, total). */}
      <CoursePlayer sections={COURSE} completed={["l1"]} lesson="l2" completeAt={0.5} autoNext notesKey={false}
        onLessonChange={(l) => { $log = `ders: ${l.title}` }} onComplete={(l) => { $log = `bitti: ${l.title}` }}
        labels={{ lessons: "Müfredat", notes: "Defter", transcript: "Metin", progress: (d, t) => `${d}/${t} ders` }}
        player={{ muted: true }} />
    </div>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    <div class="lab-bare">
      {/* parts: one view left (lessons) → no switch; no progress bar. */}
      <CoursePlayer sections={COURSE} notesKey={false} parts={{ notes: false, transcript: false, progress: false }} player={{ muted: true }} motion={false} />
    </div>
  </div>
}
