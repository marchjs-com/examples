import { FollowChip, scrollFollower } from "march/player"
import { onCleanup } from "march"
import { onFrame } from "march/motion"

// ChatCatchUp: a live chat. New messages arrive and the list scrolls down by itself; when you scroll up to read older
// messages the auto-scroll stops, a "Yeni mesajlar" ("New messages") chip appears, and pressing it jumps back to the
// bottom and resumes following.
// Use this pattern for any growing list (chat, logs, live captions) where the view should follow the newest item
// until the user takes over, and should hand control back with one click.
// The messages are Turkish content and stay as they are.
const WORDS = ["Merhaba!", "Yayın çok iyi 👏", "Ses biraz kısık", "Şimdi düzeldi", "İstanbul'dan selamlar", "Bir sonraki bölüm ne zaman?"]

export function ChatCatchUp() {
  // Reactive state: the messages shown. The chat starts with three.
  let $msgs = WORDS.slice(0, 3)
  // A fake incoming stream: onFrame runs every animation frame with the elapsed milliseconds; every 1.4 seconds one
  // more message is added. onCleanup stops the timer when the component goes away.
  let acc = 0
  onCleanup(onFrame((_t: number, dt: number) => { acc += dt; if (acc > 1400) { acc = 0; $msgs = [...$msgs, WORDS[$msgs.length % WORDS.length]!] } }))
  // The element of the newest message; the ref below keeps it up to date and the follower scrolls to it.
  let last: HTMLElement | null = null
  // The scroll container. Fixed height and overflow: auto make it scroll by itself. Each message row stores itself in
  // `last` when it is the final one.
  const list = <div sx={{ flex: "col", gap: 1, p: 2 }} style={{ height: "14rem", overflow: "auto" }}>
    {() => $msgs.map((m, i) => <div ref={(el: HTMLElement) => { if (i === $msgs.length - 1) last = el }} sx={{ p: 1, radius: 2 }}>💬 {m}</div>)}
  </div> as HTMLElement
  // scrollFollower keeps the list scrolled to the element returned by `current` while the user does not scroll away.
  // align: 1 puts that element at the bottom edge of the view. It exposes following(), follow(el) and back().
  const f = scrollFollower(list, { current: () => last, align: 1 })
  // A tiny render-time hook: reading $msgs.length subscribes it to new messages, and after each one it asks the
  // follower to scroll to the newest row (queueMicrotask waits until the row exists in the DOM). It renders nothing.
  const follow = () => { void $msgs.length; queueMicrotask(() => f.follow(last)); return null }
  return <div style={{ position: "relative", maxWidth: "22rem" }}>
    {list}
    {follow}
    {/* The chip is shown while the follower is NOT following. direction="down" draws the arrow pointing down, because
        the new messages are below. onClick={f.back} scrolls back to the newest message and resumes following. label is
        the text, tone="info" the color. The chip floats over the list because its parent is position: relative. */}
    <FollowChip show={() => !f.following()} direction="down" onClick={f.back} label="Yeni mesajlar" tone="info" />
  </div>
}
