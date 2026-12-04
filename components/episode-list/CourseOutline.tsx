import { EpisodeList } from "march/video"

// CourseOutline: the same component as a course outline: mode="lessons" says "Lessons", a completed lesson gets a
// tick, a locked one a lock; layout="compact" drops the thumbnails into small number circles.
// Use this pattern for any ordered list of videos with progress.
export function CourseOutline() {
  const done = new Set(["a", "b"])
  // items: one flat list (no seasons, so no picker); completed: a function of the item.
  return <EpisodeList mode="lessons" layout="compact" completed={(l) => done.has(String(l.id))} current="c" items={[
    { id: "a", title: "Kurulum", duration: 240 }, { id: "b", title: "İlk bileşen", duration: 410 },
    { id: "c", title: "Sinyaller", duration: 530 }, { id: "d", title: "Final projesi", duration: 900, locked: true },
  ]} />
}
