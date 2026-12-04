import { ReelsFeed, type Reel } from "march/video"

// ReelsFeedLab: every ReelsFeed prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: items, index / bind:index, onIndexChange, loop, muted / bind:muted, remember, actions, like,
// comment, share, more, muteButton, unmuteHint, author, caption, captionLines, music, progress, doubleTapLike, onLike,
// onComment, onShare, onMore, onFollow, height, labels, motion and class.
const REELS: Reel[] = [
  { id: "a", src: "/media/video.webm", author: { name: "ada" }, caption: "Birinci", likes: 10, music: "Özgün ses" },
  { id: "b", src: "/media/hadi-waves.webm", author: { name: "bora" }, caption: "İkinci", likes: 20 },
]

export function ReelsFeedLab() {
  let $muted = true
  let $log = "—"
  return <div sx={{ flex: ["row", "start"], gap: 3, wrap: true }}>
    <div class="lab-main" style={{ width: "18rem" }}>
      {/* labels: every text; reel(reel, i, count) is each reel's spoken name. bind:muted: the feed's one sound switch. */}
      <ReelsFeed items={REELS} height="26rem" bind:muted={$muted} remember={false} onMore={(r) => { $log = `daha: ${r.id}` }}
        labels={{ feed: "Kısa videolar", like: "Kalp", share: "Gönder", reel: (r, i, n) => `${i + 1}/${n}: ${r.author.name}` }} />
    </div>
    <div class="lab-bare" style={{ width: "18rem" }}>
      {/* every part off: a quiet looping feed of pictures */}
      <ReelsFeed items={REELS} height="26rem" actions={false} author={false} caption={false} music={false} progress={false} muteButton={false}
        unmuteHint={false} doubleTapLike={false} remember={false} motion={false} class="my-reels" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `sessiz: ${$muted} · ${$log}`}</span>
  </div>
}
