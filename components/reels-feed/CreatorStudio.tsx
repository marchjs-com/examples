import { ReelsFeed, type Reel } from "march/video"

// CreatorStudio: the feed wired to an app: likes, comments, shares and follows reach your handlers; the index is
// two-way (bind:index), so a counter outside the feed follows, and the side actions you do not need are turned off.
// Use this pattern when the feed talks to your backend.
export function CreatorStudio() {
  const reels: Reel[] = [1, 2, 3].map((n) => ({ id: String(n), src: n % 2 ? "/media/video.webm" : "/media/hadi-waves.webm", poster: `/media/cover-${n}.jpg`,
    author: { name: `yaratici.${n}`, avatar: `/media/cover-${n}.jpg` }, caption: `Deneme ${n}`, likes: n * 100 }))
  let $index = 0
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2, align: "center" }}>
    <div style={{ width: "min(22rem, 100%)", borderRadius: "1.25rem", overflow: "hidden" }}>
      {/* bind:index: the reel in view; onLike / onComment / onShare / onFollow: your handlers. more={false}: no ⋯ button.
          music={false}: no music line. remember={false}: the unmute choice is not kept between visits. */}
      <ReelsFeed items={reels} height="30rem" bind:index={$index} more={false} music={false} remember={false}
        onLike={(r, on) => { $log = `${on ? "beğenildi" : "beğeni geri alındı"}: ${r.id}` }} onComment={(r) => { $log = `yorumlar: ${r.id}` }}
        onShare={(r) => { $log = `paylaş: ${r.id}` }} onFollow={(r) => { $log = `takip: ${r.author.name}` }} />
    </div>
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$index + 1} / ${reels.length} · ${$log}`}</span>
  </div>
}
