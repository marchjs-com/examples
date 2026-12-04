import { TextInput, Field, Card, Badge } from "march/ui"
import { SafeEmbed } from "march/library"
import { parseEmbed } from "march/media-lib/embed"

// SharedLink: the real-life SafeEmbed example, the link preview of a chat message.
// What it shows: a person pastes a video link; the preview recognises it (short links, a start time, a short video,
// a playlist...), tells you what kind of video it is and where it starts, and shows it as a privacy-friendly SafeEmbed
// card. A link that is not a video does not open a card: the preview says it would be sent as a plain link.
// Props / APIs shown here: parseEmbed(url) (from march/media-lib/embed; returns null for a non-video, otherwise the
// kind, the id and the start second), SafeEmbed with url, title and consent="remember".
// consent="remember": the card shows a box "always allow this site"; once checked at Play, the choice is saved in the
// consent manager and the notice stops appearing for that site. Use it where people open many videos in a row.
// How to use it as a reference: copy the parseEmbed check when you must decide whether a pasted link deserves a card.

export function SharedLink() {
  // The pasted link. It starts with a short link that carries a start time (1 minute 30 seconds).
  let $link = "https://youtu.be/aqz-KE-bpKQ?t=1m30s"
  // The parsed link as an accessor: it is read inside the function child below, so it re-runs on every keystroke.
  const info = () => parseEmbed($link)
  return <Card title="Mesaj önizlemesi" subtitle="Bir video bağlantısı yapıştır">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The link field. Field adds the visible label and links it to the input; bind:value writes to `$link`. */}
      <Field label="Bağlantı"><TextInput class="shared-input" bind:value={$link} placeholder="https://…" /></Field>
      {/* The preview. The function child re-runs whenever the link changes. No parse result means the link is not a
          video, so a warning badge replaces the card. Otherwise the badges name the kind (short video, playlist or
          video) and the start time (m:ss), and the SafeEmbed draws the card. The embed reads the same link, so it
          starts at that time by itself. */}
      {() => {
        const i = info()
        if (!i) return <Badge class="shared-none" tone="warn">Bu bağlantı bir video değil; düz bağlantı olarak gönderilir</Badge>
        return <div sx={{ flex: "col", gap: 2 }}>
          <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
            <Badge class="shared-kind" tone="info">{i.kind === "short" ? "kısa video" : i.kind === "playlist" ? "oynatma listesi" : "video"}</Badge>
            {i.start ? <Badge class="shared-start">{`${Math.floor(i.start / 60)}:${String(i.start % 60).padStart(2, "0")}'dan başlar`}</Badge> : null}
          </div>
          <SafeEmbed url={$link} title="Paylaşılan video" consent="remember" />
        </div>
      }}
    </div>
  </Card>
}
