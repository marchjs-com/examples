// CommentThreadLab: the full-featured CommentThread example; it uses every prop at least once.
//
// Props shown here: comments, setComments (through bind:comments), me, onSend, onReact, onPin, onResolve, onDelete,
// sort, setSort (bind:sort), sorts, maxDepth, collapseAfter, mentions, composer, header, empty, renderComment,
// highlightNew, announce, labels, commentLabels, motion, enter, leave and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CommentThreadLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: new comments use enter="rise", deleted ones leave="fade"; motion can be switched off with the button.
import { CommentThread, Button, type ThreadComment } from "march/ui"

const me = { id: "me", name: "Sen" }

export function CommentThreadLab() {
  let $comments: ThreadComment[] = [
    { id: "l1", author: { id: "a", name: "Ayşe" }, time: new Date(Date.now() - 3_600_000), body: "İlk yorum", reactions: [{ emoji: "👍", count: 1 }] },
    { id: "l2", parentId: "l1", author: { id: "b", name: "Mert" }, time: new Date(Date.now() - 1_800_000), body: "Yanıt 1" },
    { id: "l3", parentId: "l1", author: me, time: new Date(Date.now() - 900_000), body: "Yanıt 2 (benim)" },
  ]
  let $sort: "oldest" | "newest" | "top" = "oldest"
  let $log: string[] = []
  let $motion = true
  const log = (s: string) => $log = [...$log, s]
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* Data: bind:comments and bind:sort; sorts: which orders the switch offers.
        Hooks: onSend (returns the saved comment), onReact, onPin, onResolve, onDelete; each logs here.
        Structure: maxDepth 2 levels, collapseAfter 1 reply before "View N more replies".
        mentions: people after "@". composer="top": the box above the list. header: our own title with the count.
        empty: shown when there are no comments. renderComment: not used for these rows (null keeps the default).
        highlightNew / announce: flash and announce others' new comments. labels / commentLabels: own texts. */}
    <CommentThread class="lab-thread" bind:comments={$comments} bind:sort={$sort} sorts={["oldest", "newest"]} me={me}
      onSend={(text: string, parentId: string | null) => { log(`send:${parentId ?? "top"}`); return { id: "n" + $log.length, parentId, author: me, time: new Date(), body: text } }}
      onReact={(c: { id: string }, e: string, on: boolean) => log(`react:${c.id}:${on}`)} onPin={(c: { id: string }) => log(`pin:${c.id}`)}
      onResolve={(c: { id: string }) => log(`resolve:${c.id}`)} onDelete={(c: { id: string }) => log(`delete:${c.id}`)}
      maxDepth={2} collapseAfter={1} mentions={[{ name: "Ayşe" }, { name: "Mert" }]} composer="top"
      header={(n: number) => <strong class="lab-head">Tartışma ({n})</strong>} empty={<span class="lab-empty">Henüz kimse yazmadı</span>}
      renderComment={undefined} highlightNew announce labels={{ send: "Yolla", placeholder: "Bir şey yaz…" }}
      commentLabels={{ reply: "Cevapla" }} motion={$motion} enter="rise" leave="fade" />
    <Button size="sm" variant="ghost" on:click={() => $motion = !$motion}>Hareket: {$motion ? "açık" : "kapalı"}</Button>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{$log.join(" ")}</span>
  </div>
}
