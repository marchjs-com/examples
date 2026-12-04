// TaskComment: a real-life MentionInput. A comment on a work task where "@" mentions teammates and "#" links tickets.
//
// What it shows and why: the two triggers load their suggestions differently. "@" asks a (pretend) server with
// `search` while you type; "#" filters a short list that is already in memory (`items`). When you send, the value
// tells you exactly who was mentioned (to notify them) and gives a storable text (`mentionMarkup`) in which every
// token carries its id, so the text can be rendered again later even if a person is renamed.
import { Field, Button } from "march/ui"
import { MentionInput, mentionMarkup, type MentionValue } from "march/entry"
import { send } from "march/icons"

// Teammates (id, label and a hint text) and tickets. The ticket label is the number; its `hint` is the title.
const people = ["Ayşe Yılmaz", "Ali Kaya", "Bora Can", "Deniz Ak", "Elif Şahin", "Zeynep Aydın"].map((label, i) => ({ id: `u${i + 1}`, label, hint: `@${label.split(" ")[0]!.toLocaleLowerCase("tr")}` }))
const tickets = [{ id: 482, label: "482", hint: "Ödeme sayfası yavaş" }, { id: 517, label: "517", hint: "Karanlık tema kontrastı" }, { id: 533, label: "533", hint: "Bildirim sesi" }]
// A fake server call: answers after 250 ms like a slow network would. The list shows a "searching" line meanwhile.
const findPeople = (q: string) => new Promise<typeof people>((r) => setTimeout(() => r(people.filter((p) => p.label.toLocaleLowerCase("tr").includes(q.toLocaleLowerCase("tr")))), 250))

export function TaskComment() {
  // The comment being written ({ text, mentions }) and the stored text of the last sent comment.
  let $comment: MentionValue = { text: "", mentions: [] }
  let $sent = ""
  // Who gets a notification: the distinct labels of the "@" tokens (a person mentioned twice is notified once).
  const notify = () => [...new Set($comment.mentions.filter((m) => m.trigger === "@").map((m) => m.label))]
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The Field adds the label and a help line. Inside, MentionInput takes bind:value (two-way), a placeholder and
        the two triggers: "@" with an asynchronous `search`, and "#" with static `items` and an orange token color. */}
    <Field label="Yorum" help="@ kişi · # iş kaydı">
      <MentionInput bind:value={$comment} placeholder="Yorum yaz…" triggers={[
        { char: "@", search: findPeople },
        { char: "#", items: tickets, color: "brand-orange" },
      ]} />
    </Field>
    {/* The summary line and the send button. The button is disabled while the text is empty; sending stores the markup
        text and clears the comment. */}
    <div sx={{ flex: ["row", "between"], gap: 2 }}>
      <span sx={{ text: "sm", color: "muted" }}>{notify().length ? `Bildirim: ${notify().join(", ")}` : "Kimse anılmadı"}</span>
      <Button icon={send} disabled={!$comment.text.trim()} on:click={() => { $sent = mentionMarkup($comment); $comment = { text: "", mentions: [] } }}>Gönder</Button>
    </div>
    {/* What would be saved to the database: tokens as @[label](id). */}
    <span sx={{ text: ["xs", "mono"], color: "muted" }}>{$sent ? `Saklandı: ${$sent}` : ""}</span>
  </div>
}
