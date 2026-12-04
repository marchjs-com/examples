// CampfireChat: the creative-but-minimal CommentThread example.
//
// What it shows: a tiny discussion around a campfire photo. Write a comment, reply to one, react: everything shows at
// once. A friend "answers" a few seconds after you post, and their comment slides in and flashes.
// When to use this pattern: a comment section where you own the list. CommentThread takes a flat list (replies name
// their parentId) and writes changes back through bind:comments.
//
// The hooks: onSend(text, parentId) is where you would call your server. Returning nothing keeps the optimistic
// comment as it is; returning the saved comment (with the server's id) replaces it.
//
// Animation: new comments slide in and flash, counts roll; all on the motion engine (reduced motion: instant).
// Accessibility: a section with a heading "Yorumlar · 3", a feed of articles, a named composer (Ctrl+Enter sends).
import { CommentThread, type ThreadComment } from "march/ui"

const me = { id: "me", name: "Sen" }

export function CampfireChat() {
  let $comments: ThreadComment[] = [
    { id: "c1", author: { id: "ali", name: "Ali" }, time: new Date(Date.now() - 20 * 60_000), body: "Bu ateşin başında kim gitar çalacak? 🎸" },
    { id: "c2", parentId: "c1", author: { id: "zey", name: "Zeynep" }, time: new Date(Date.now() - 12 * 60_000), body: "Ben getiririm!", reactions: [{ emoji: "🔥", count: 2 }] },
  ]
  // After you post, a friend answers your comment (a stand-in for a live channel).
  const send = (text: string, parentId: string | null) => {
    setTimeout(() => {
      const mine = [...$comments].reverse().find((c) => c.author.id === "me")
      $comments = [...$comments, { id: "a" + Date.now(), parentId: mine?.id ?? parentId, author: { id: "ali", name: "Ali" }, time: new Date(), body: "Harika fikir 😄" }]
    }, 2500)
  }
  return <div sx={{ p: 3 }}>
    {/* bind:comments: the thread writes sends and reactions back into $comments. me: who writes new comments.
        sorts={false}: no sort switch for such a short thread. */}
    <CommentThread bind:comments={$comments} me={me} onSend={send} sorts={false} />
  </div>
}
