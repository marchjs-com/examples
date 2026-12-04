// CommentLab: the full-featured Comment example; it uses every prop at least once.
//
// Props shown here: author, time, body, edited, reactions, onReact, picker, onReply, menu, actions, badges, avatar,
// mentions, onMention, pending, failed, onRetry, highlight, size, labels, motion, enter, react, appear and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CommentLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: the first comment plays its own enter (appear + enter="slide"), pops new reactions with "pop" and can be
// highlighted; the second turns motion off. All on the motion engine.
import { Comment, Button, Badge } from "march/ui"

export function CommentLab() {
  let $reactions = [{ emoji: "🔥", count: 2, mine: false }]
  let $log = ""
  let $failed = true
  let $flash = false
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The first comment, everything on:
        - author with id, verified and role; time; body with mentions picked out (only "Mert" counts, see `mentions`).
        - onMention turns mentions into link buttons. edited shows "düzenlendi".
        - reactions + onReact + picker (the emoji the "+" offers). onReply: the Reply button. menu: the "⋯" items.
        - actions: an extra button after Reply. badges: marks after the time.
        - highlight: washes once when it turns true. size="md". labels: own texts. class: on the root.
        - appear + enter: animate the first draw; react: how a new chip pops. */}
    <Comment class="lab-comment" author={{ id: "ayse", name: "Ayşe", verified: true, role: "Yazar" }} time={new Date(Date.now() - 90_000)}
      body="Harika bir fikir @Mert, hafta sonu deneyelim!" edited mentions={["Mert"]} onMention={(n: string) => $log = `@${n}`}
      reactions={$reactions} picker={["🔥", "👏", "😂"]}
      onReact={(e: string, on: boolean) => { $reactions = [...$reactions.filter((r) => r.emoji !== e), { emoji: e, count: ($reactions.find((r) => r.emoji === e)?.count ?? 0) + (on ? 1 : -1), mine: on }] }}
      onReply={() => $log = "reply"} menu={[{ label: "Sabitle", onSelect: () => $log = "pin" }]}
      actions={<Button size="sm" variant="ghost" on:click={() => $log = "share"}>Paylaş</Button>} badges={<Badge size="xs" tone="success">Çözüldü</Badge>}
      highlight={$flash} size="md" labels={{ edited: "düzenlendi", reply: "Yanıtla" }} appear enter="slide" react="pop" />
    {/* The second comment: compact, no avatar, a failed send with Retry, a pending look is off, motion off. */}
    <Comment class="lab-failed" author={{ name: "Sen" }} body="Bu mesaj gitmedi." avatar={false} size="compact"
      failed={$failed} pending={false} onRetry={() => { $failed = false; $log = "retry" }} labels={{ failed: "Gönderilemedi.", retry: "Tekrar" }} motion={false} />
    <Button size="sm" variant="ghost" class="lab-flash" on:click={() => $flash = !$flash}>Vurgula</Button>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{$log}</span>
  </div>
}
