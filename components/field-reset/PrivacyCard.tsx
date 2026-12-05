// PrivacyCard: a real settings card — who can see your profile photo, your last seen time and your phone number. Each
// row has its own reset button, and a reset can be taken back from a toast.
//
// What it shows:
// - One FieldReset per field, each next to its control. `options` is the same list the Select uses, so the tip says
//   the default's label ("Kişilerim"), not its value ("contacts").
// - `undo` shows a toast after a reset with an Undo button; Undo writes the old value back through bind:value. Use it
//   where a reset throws away something the person chose on purpose.
// - `onReset(value, previous)` tells you what happened, e.g. to log it or to save at once.
// - A Toggle's value is a boolean: FieldReset compares with structural equality (core/equal.ts), so it works for
//   booleans, numbers, strings, arrays and plain objects alike.
// - Each control is named by its visible text through `labelledby` (the span's id), so screen readers read the row.
// When to use it: settings screens where some fields have a recommended default (privacy, notifications).
import { Select, Toggle } from "march/ui"
import { FieldReset } from "march/settings"

const AUDIENCE = [{ value: "everyone", label: "Herkes" }, { value: "contacts", label: "Kişilerim" }, { value: "nobody", label: "Kimse" }]

export function PrivacyCard() {
  // The card's values; the defaults (the recommended ones) are "contacts", "contacts" and off.
  let $profile = "everyone"
  let $lastSeen = "nobody"
  let $phone = true
  // What the last reset did, shown under the card.
  let $log = ""
  const logged = (what: string) => (_value: unknown, previous: unknown) => { $log = `${what} sıfırlandı (önceki: ${String(previous)})` }
  // A row: the visible label (its id names the control), the control, then the reset button.
  const row = { display: "grid", gridTemplateColumns: "minmax(0, 1fr) 11rem auto", alignItems: "center", gap: "8px" }
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "32rem", borderRadius: "12px", border: "1px solid var(--m-border)" }}>
    <strong>Gizlilik</strong>
    <div style={row}>
      <span id="pc-profile">Profil fotoğrafımı görebilecekler</span>
      <Select labelledby="pc-profile" options={AUDIENCE} bind:value={$profile} />
      {/* options: the tip names the default by its label. undo: a toast offers to take the reset back. */}
      <FieldReset bind:value={$profile} defaultValue="contacts" label="Profil fotoğrafı" options={AUDIENCE} undo onReset={logged("Profil fotoğrafı")} />
    </div>
    <div style={row}>
      <span id="pc-seen">Son görülmemi görebilecekler</span>
      <Select labelledby="pc-seen" options={AUDIENCE} bind:value={$lastSeen} />
      <FieldReset bind:value={$lastSeen} defaultValue="contacts" label="Son görülme" options={AUDIENCE} undo onReset={logged("Son görülme")} />
    </div>
    <div style={row}>
      <span id="pc-phone">Telefon numaram görünsün</span>
      <Toggle labelledby="pc-phone" bind:value={$phone} />
      {/* labels.on / off: how true / false read in the tip. */}
      <FieldReset bind:value={$phone} defaultValue={false} label="Telefon numarası" undo labels={{ on: "Açık", off: "Kapalı" }} onReset={logged("Telefon numarası")} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => $log || "Önerilen ayardan farklı olanların yanında ↺ görünür."}</p>
  </div>
}
