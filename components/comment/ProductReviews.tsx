// ProductReviews: the real-life Comment example.
//
// What it shows: reviews under a product. Each review is a Comment with the author's role ("Satıcı" for the shop's
// answer), @mentions, an "edited" mark, reactions, a Reply button and a "⋯" menu with Report. "Yeni yorum" posts a
// review that is "sending" for a moment, then lands and flashes once.
// When to use this pattern: reviews, Q&A under a product, notes on a task: a list of comments without nesting. For
// nested replies, sorting and a composer use CommentThread instead.
//
// The send states: `pending` dims a comment and says "Gönderiliyor…" (the request is on its way); `highlight` washes it
// once in the accent colour when it lands.
//
// Animation: the highlight, new reaction chips and the rolling counts run on the motion engine.
// Accessibility: each review is an <article> named by its author; Reply and the menu are real buttons.
import { Comment, Button } from "march/ui"

type Review = { id: string; author: { id: string; name: string; role?: string }; text: string; edited?: boolean; pending?: boolean; fresh?: boolean; reactions: { emoji: string; count: number; mine?: boolean }[] }

export function ProductReviews() {
  let $list: Review[] = [
    { id: "r1", author: { id: "ece", name: "Ece" }, text: "Kumaşı çok yumuşak, beden tam oldu. @Mağaza kargo hızlıydı 👏", reactions: [{ emoji: "👍", count: 12 }] },
    { id: "r2", author: { id: "shop", name: "Mağaza", role: "Satıcı" }, text: "Teşekkürler @Ece! Yeni renkler haftaya geliyor.", edited: true, reactions: [{ emoji: "❤️", count: 3 }] },
  ]
  let $replyTo = ""
  // Toggle a reaction on one review (the same update as in GuestNote, applied to the right row).
  const react = (id: string, emoji: string, on: boolean) => {
    $list = $list.map((r) => r.id !== id ? r : { ...r, reactions: r.reactions.map((x) => (x.emoji === emoji ? { ...x, count: x.count + (on ? 1 : -1), mine: on } : x)) })
  }
  // Post a review: it shows at once as pending, and after a short "network" wait it lands with a highlight.
  const post = () => {
    const id = "r" + Date.now()
    $list = [...$list, { id, author: { id: "me", name: "Sen" }, text: "Rengi fotoğraftaki gibi, tavsiye ederim.", pending: true, reactions: [] }]
    setTimeout(() => { $list = $list.map((r) => (r.id === id ? { ...r, pending: false, fresh: true } : r)) }, 900)
  }
  return <div sx={{ flex: "col", gap: 1 }}>
    {$list.map((r) => <Comment author={r.author} time={new Date(Date.now() - 3_600_000)} body={r.text} edited={r.edited}
      mentions={["Ece", "Mağaza"]} reactions={r.reactions} onReact={(e: string, on: boolean) => react(r.id, e, on)}
      onReply={() => $replyTo = r.author.name} menu={[{ label: "Bildir", onSelect: () => $replyTo = "" }]}
      pending={r.pending} highlight={r.fresh} />)}
    {$replyTo ? <span sx={{ text: "sm", color: "muted" }}>{$replyTo} kişisine yanıt yazılıyor…</span> : null}
    <Button size="sm" variant="secondary" on:click={post}>Yeni yorum</Button>
  </div>
}
