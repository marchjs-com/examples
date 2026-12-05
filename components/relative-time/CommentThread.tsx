// CommentThread: a real comment list. New comments say "şimdi" and age by themselves; comments older than a week show
// their date instead; hovering (or focusing, with the Tooltip) a time shows the full date and hour.
//
// What it shows:
// - absoluteAfter: past this distance (7 days here) a date is clearer than "3 hafta önce".
// - absoluteFormat: how that date is written (Intl options or your own function).
// - tip="tooltip": the full date in a March Tooltip, which keyboard users see on focus too (the default is a title).
// - Many RelativeTimes cost one timer: the shared clock wakes once for all of them.
// When to use it: comments, messages, audit logs, notifications.
import { Card, Avatar, Button, Textarea } from "march/ui"
import { RelativeTime } from "march/time"

const MIN = 60 * 1000, DAY = 24 * 60 * MIN
type Comment = { who: string; text: string; at: number }

export function CommentThread() {
  const opened = Date.now()
  let $comments: Comment[] = [
    { who: "Deniz", text: "Fotoğraflar harika olmuş!", at: opened - 12 * DAY },
    { who: "Ece", text: "Bir sonraki buluşma ne zaman?", at: opened - 2 * DAY },
    { who: "Mert", text: "Cumartesi sabah, Kordon'da 🙂", at: opened - 40 * MIN },
  ]
  let $draft = ""
  const send = () => {
    if (!$draft.trim()) return
    $comments = [...$comments, { who: "Sen", text: $draft.trim(), at: Date.now() }]
    $draft = ""
  }
  return <Card sx={{ p: 3, gap: 3 }} style={{ maxWidth: "30rem" }}>
    {() => $comments.map((c) => <div sx={{ flex: "row", gap: 2 }}>
      <Avatar name={c.who} size="sm" />
      <div sx={{ flex: "col", gap: 1 }}>
        <span><strong>{c.who}</strong> · <span sx={{ text: "sm", color: "muted" }}>
          <RelativeTime date={c.at} absoluteAfter={7 * DAY} absoluteFormat={{ day: "numeric", month: "long" }} tip="tooltip" />
        </span></span>
        <span>{c.text}</span>
      </div>
    </div>)}
    <Textarea bind:value={$draft} placeholder="Yorum yazın…" aria-label="Yorum" />
    <Button variant="primary" on:click={send}>Gönder</Button>
  </Card>
}
