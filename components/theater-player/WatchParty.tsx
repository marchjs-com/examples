import { TheaterPlayer, type TheaterItem } from "march/video"
import type { TimedComment } from "march/player"

// WatchParty: comments pinned to moments of the video. Avatars sit along the track under the player (and on the
// Seekbar); while it plays, the comment at the current time pops up. Type a comment: it is pinned to the moment you
// started typing, not the moment you pressed Enter.
// Use this pattern for timestamped feedback: reviews of a cut, lessons, music videos.
export function WatchParty() {
  // $comments is the list; onComment appends to it (in an app: send it to your server too)
  let $comments: TimedComment[] = [
    { time: 2, text: "Gün doğumu çok güzel", name: "Ayşe", avatar: "/media/cover-1.jpg" },
    { time: 6, text: "Bu daireler 😍", name: "Mert", avatar: "/media/cover-2.jpg" },
  ]
  // the items are read through a function, so a new comment shows at once
  const videos = (): TheaterItem[] => [{ id: "day", title: "Bir gün", src: "/media/video.webm", poster: "/media/dusk.jpg", duration: 12, comments: $comments }]
  // - me: the viewer's name (and avatar) in the comment field.
  // - onComment(text, seconds, item): shows the field; we add the comment where it was pinned.
  // - parts.queue={false}: one video, no queue column.
  return <TheaterPlayer items={videos} me={{ name: "Sen" }} player={{ muted: true }} parts={{ queue: false }}
    onComment={(text, s) => { $comments = [...$comments, { time: s, text, name: "Sen" }] }} />
}
