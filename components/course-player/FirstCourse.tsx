import { CoursePlayer, type CourseSection } from "march/video"

// FirstCourse: a two-lesson course in the lesson player. The side column lists the lessons; a lesson is ticked once
// 90 % of it was watched, and the next one starts at the end.
// Use this pattern for any ordered set of videos a learner works through.
export function FirstCourse() {
  // sections → items: a lesson is an EpisodeList episode (id, title, image, duration, description) plus src.
  // locked: shown with a lock, not playable yet.
  const course: CourseSection[] = [{ id: "s1", title: "Başlangıç", items: [
    { id: "l1", title: "Işık", src: "/media/video.webm", image: "/media/dusk.jpg", duration: 12, description: "Gün boyunca ışığın rengi." },
    { id: "l2", title: "Ritim", src: "/media/hadi-waves.webm", image: "/media/hadi-waves.jpg", duration: 8, description: "Tekrarla ritim kurmak." },
    { id: "l3", title: "Sınav", src: "/media/video.webm", image: "/media/cover-4.jpg", duration: 12, locked: true },
  ] }]
  // parts: a first course needs only the lessons (no notes, no transcript views)
  return <CoursePlayer sections={course} parts={{ notes: false, transcript: false }} player={{ muted: true }} />
}
