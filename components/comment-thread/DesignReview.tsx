// DesignReview: the real-life CommentThread example.
//
// What it shows: review comments on a design. The team can @mention each other (type "@" in the box), pin the main
// decision, resolve finished threads (they fold into one line) and sort by oldest, newest or top. The "server" here
// fails every third send, so you can see a failed comment with Retry.
// When to use this pattern: reviews of documents, designs, pull requests, tasks: discussions that end in decisions.
//
// Optimistic hooks: every action changes the list at once and calls your hook. A hook that returns a rejected promise
// puts the list back (here onSend rejects now and then to show it).
//
// Animation: new comments slide in, deleted ones leave first, resolved threads fold; all on the motion engine.
// Accessibility: the sort switch is a named radio group; Escape closes a reply box or the mention suggestions.
import { CommentThread, type ThreadComment } from "march/ui"

const me = { id: "deniz", name: "Deniz", role: "Tasarımcı" }
const team = [{ id: "mert", name: "Mert" }, { id: "ece", name: "Ece" }, { id: "can", name: "Can" }]
const ago = (m: number) => new Date(Date.now() - m * 60_000)

export function DesignReview() {
  let $comments: ThreadComment[] = [
    { id: "d1", author: { id: "ece", name: "Ece", role: "PM" }, time: ago(300), body: "Karar: ana buton mor kalacak, @Mert ikonları günceller.", pinned: true, reactions: [{ emoji: "👍", count: 4 }] },
    { id: "d2", author: { id: "mert", name: "Mert" }, time: ago(200), body: "Kart köşeleri 12px mi 16px mi?", resolved: true },
    { id: "d3", parentId: "d2", author: { id: "can", name: "Can" }, time: ago(190), body: "16px, diğer ekranlarla aynı." },
    { id: "d4", author: { id: "can", name: "Can" }, time: ago(30), body: "Koyu temada başlık kontrastı biraz düşük.", reactions: [{ emoji: "👀", count: 2 }] },
  ]
  let $sort: "oldest" | "newest" | "top" = "top"
  let sent = 0
  // A server stand-in: resolves after a short wait, every third send fails (Retry shows on the comment).
  const send = (text: string, parentId: string | null) => new Promise((ok, fail) => {
    sent++
    setTimeout(() => (sent % 3 === 0 ? fail(new Error("offline")) : ok({ id: "s" + Date.now(), parentId, author: me, time: new Date(), body: text })), 700)
  })
  return <CommentThread bind:comments={$comments} bind:sort={$sort} me={me} mentions={team} onSend={send}
    onPin={() => {}} onResolve={() => {}} onDelete={() => {}} onReact={() => {}} maxDepth={2} collapseAfter={1} />
}
