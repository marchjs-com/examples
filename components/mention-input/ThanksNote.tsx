// ThanksNote: a creative, simple MentionInput. A thank-you note in which everyone you mention with "@" appears as an
// avatar above the card.
//
// What it shows and why: the value's `mentions` list is ordinary data you can render. Here it feeds a row of Avatars
// and a counter, so the note feels alive while you type. The card uses the dark theme (`m:theme="night"`) and the
// token color is a theme token (`brand-gold`) that reads well on it.
import { Avatar, Card } from "march/ui"
import { MentionInput, type MentionValue } from "march/entry"

// The people who can be mentioned: static items, each with an id and a label.
const team = ["Ayşe Yılmaz", "Ali Kaya", "Bora Can", "Deniz Ak", "Elif Şahin"].map((label, i) => ({ id: i + 1, label }))

export function ThanksNote() {
  // The note: the text so far and the (still empty) list of tokens.
  let $note: MentionValue = { text: "Bu hafta için çok teşekkürler ", mentions: [] }
  return <Card m:theme="night">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* One small Avatar per mention token, in the order they were added. */}
      <div sx={{ flex: "row", gap: 1 }}>{$note.mentions.map((m) => <Avatar name={m.label} size="sm" />)}</div>
      {/* The field: aria-label names it for screen readers, bind:value links the note, rows sets two lines, and the
          single trigger "@" lists `team` (static items) with golden tokens. */}
      <MentionInput aria-label="Teşekkür notu" bind:value={$note} rows={2} triggers={[{ char: "@", items: team, color: "brand-gold" }]} placeholder="@ ile birini an" />
      {/* A headline that counts the mentioned people. */}
      <span sx={{ text: ["xl", "bold"], color: "brand-gold" }}>{$note.mentions.length ? `${$note.mentions.length} kişiye teşekkür` : "Kime teşekkür edelim?"}</span>
    </div>
  </Card>
}
