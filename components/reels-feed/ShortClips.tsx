import { ReelsFeed, type Reel } from "march/video"

// ShortClips: a vertical feed of short videos in a phone-sized box. One reel per screen (scroll snaps), only the one in
// view plays, tap pauses, double tap likes with a heart burst, and one unmute is kept for the whole feed.
// Use this pattern for a stories / shorts tab.
export function ShortClips() {
  // A reel: id, src, poster, author { name, avatar, verified }, caption, music, likes, comments, liked.
  const reels: Reel[] = [
    { id: "1", src: "/media/video.webm", poster: "/media/dusk.jpg", author: { name: "ayse.cizer", avatar: "/media/cover-1.jpg", verified: true }, caption: "Bir gün, 12 saniye ☀️🌙", likes: 12800, comments: 342 },
    { id: "2", src: "/media/hadi-waves.webm", poster: "/media/hadi-waves.jpg", author: { name: "mert.dalga", avatar: "/media/cover-2.jpg" }, caption: "Dalgaların ritmi 🌊", likes: 5400, comments: 88 },
  ]
  // height: the box's height (one reel fills it); in an app "100dvh" makes a full-screen feed.
  return <div style={{ width: "min(22rem, 100%)", marginInline: "auto", borderRadius: "1.25rem", overflow: "hidden" }}>
    <ReelsFeed items={reels} height="34rem" />
  </div>
}
