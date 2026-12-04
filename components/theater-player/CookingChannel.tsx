import { TheaterPlayer, type TheaterItem } from "march/video"

// CookingChannel: the watch page of a small cooking channel: the video, its chapters beside it, what plays next.
// Press a chapter to jump there; press T (or the bar button) for theater mode, where the player takes the whole row.
// Use this pattern for a video page with a list of related videos: tutorials, talks, a channel.
export function CookingChannel() {
  // Each item: id, title, src, and for the page: poster (queue thumbnail), channel and duration (queue lines),
  // chapters (the side list and the Seekbar). The first item plays; the rest are the queue.
  const videos: TheaterItem[] = [
    { id: "bread", title: "Ev ekmeği, 12 saniyede", src: "/media/video.webm", poster: "/media/dusk.jpg", channel: "Mutfak", duration: 12,
      chapters: [{ start: 0, end: 4, title: "Un ve su" }, { start: 4, end: 8, title: "Yoğurma" }, { start: 8, end: 12, title: "Fırın" }] },
    { id: "soup", title: "Dalga çorbası", src: "/media/hadi-waves.webm", poster: "/media/hadi-waves.jpg", channel: "Mutfak", duration: 8 },
  ]
  return <TheaterPlayer items={videos} player={{ muted: true }} />
}
