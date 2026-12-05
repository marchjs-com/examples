// BookClubInvite: the smallest useful InviteMembers — invite friends to a book club with two roles and a note.
//
// What it shows:
// - `onSend` is the only required prop: it receives `{ emails, role, message }`. Returning nothing means "all sent";
//   the component then lists each address as sent and empties the field.
// - The address field is a TagInput: type or paste several addresses at once (commas, spaces and new lines split
//   them). A typo stays as a red token and Send explains what to fix.
// - `roles` are `{ value, label, hint }`: the picker shows the labels, and the chosen role's hint appears under it,
//   so people know what they are giving away.
// - No seats, no pending list, no link: the parts you do not pass are simply not drawn.
// When to use it: any small "bring your friends" screen where a list of addresses and one role are enough.
import { InviteMembers } from "march/account"

export function BookClubInvite() {
  // What the last Send carried, shown under the card.
  let $sent = ""
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "32rem", borderRadius: "14px", background: "var(--m-surface-2)" }}>
    <p sx={{ text: "lg" }}>📚 Pazar Kitap Kulübü</p>
    <InviteMembers
      roles={[
        { value: "reader", label: "Okur", hint: "Seçilen kitabı okur, buluşmalara katılır." },
        { value: "host", label: "Ev sahibi", hint: "Buluşma yerini ve ayın kitabını seçer." },
      ]}
      defaultRole="reader"
      labels={{ send: "Davet et", placeholder: "arkadas@ornek.com", messagePlaceholder: "Bu ay: Kürk Mantolu Madonna" }}
      onSend={(r: { emails: string[]; role: string; message: string }) => { $sent = `${r.emails.join(", ")} → ${r.role}${r.message ? ` · “${r.message}”` : ""}` }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => $sent || "Birkaç adresi virgülle ya da boşlukla yazın."}</p>
  </div>
}
