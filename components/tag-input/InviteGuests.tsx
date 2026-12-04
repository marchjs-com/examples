// InviteGuests: a real-life TagInput. Inviting people to a meeting by e-mail address.
//
// What it shows and why: type an address or paste a whole list (commas, spaces, semicolons and new lines split it into
// tags). Each text goes through `transform` (trim and lowercase) and then `validate`; an address that is not valid stays
// in the field and the reason is shown, so nothing wrong enters the list. At most 8 people can be invited.
import { Field, Button, Card } from "march/ui"
import { TagInput } from "march/entry"
import { send } from "march/icons"

// A simple e-mail check: something, "@", something, ".", something, without spaces.
const MAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export function InviteGuests() {
  // The invited addresses (starting with two) and the text shown after sending.
  let $guests = ["ayse@ornek.com", "mehmet@ornek.com"]
  let $sent = ""
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The field, prop by prop:
          - bind:value: two-way link to the list of addresses.
          - delimiters: which characters finish a tag; a pasted list is split with them.
          - max / counter: at most 8 tags, and a "2 / 8" counter.
          - colorOf: a function from a tag to a color token; here every tag is "info" blue.
          - transform: runs first; trims the text and lowercases it, so "Ayse@Ornek.com " becomes "ayse@ornek.com".
          - validate: true accepts; a returned text refuses the tag and is shown as the error message.
          - placeholder: the hint in the empty field. */}
      <Field label="Davetliler" help="Bir adres listesi yapıştırabilirsin">
        <TagInput bind:value={$guests} delimiters={[",", " ", ";", "\n"]} max={8} counter colorOf={() => "info"}
          transform={(t: string) => t.trim().toLowerCase()} validate={(t: string) => MAIL.test(t) || `${t} bir e-posta adresi değil`}
          placeholder="ad@ornek.com" />
      </Field>
      {/* The summary and the send button. The button is disabled while the list is empty. */}
      <div sx={{ flex: ["row", "between"], gap: 2 }}>
        <span sx={{ text: "sm", color: "muted" }}>{$sent || `${$guests.length} kişi davet edilecek`}</span>
        <Button icon={send} disabled={!$guests.length} on:click={() => { $sent = `${$guests.length} davet gönderildi` }}>Davet gönder</Button>
      </div>
    </div>
  </Card>
}
