// GuestList: a real-life FieldRepeater — the guests of a restaurant booking: a name, an e-mail and a menu each, at
// least one guest, at most six.
//
// What it shows:
// - min={1}: the last guest cannot be removed (its Remove button switches off, and a hint says why).
// - max={6}: Add and Duplicate switch off at six guests, with "En çok 6 tane ekleyebilirsiniz".
// - Rows are reordered by dragging the grip (march/behaviors/sortable) or with the Move up / Move down buttons; each row
//   keeps its own fields (and the focus) while it moves.
// - The children function also gets the row's index (`i()`), used here for the "1." in front of each guest.
// - onAdd / onRemove tell us what happened; the summary under the list is built from the value.
// When to use it: bookings, invoices, contact lists — any form where people add as many items as they need.
import { FieldRepeater } from "march/entry"
import { Card, Field, TextInput, Select } from "march/ui"

type Guest = { name: string; email: string; menu: string }
const MENUS = [{ value: "standart", label: "Standart" }, { value: "vegan", label: "Vegan" }, { value: "çocuk", label: "Çocuk" }]

export function GuestList() {
  let $guests: Guest[] = [{ name: "Ayşe Yılmaz", email: "ayse@ornek.com", menu: "vegan" }]
  let $note = ""
  return <Card title="Rezervasyon">
    <div sx={{ flex: "col", gap: 3 }}>
      <FieldRepeater bind:value={$guests} template={() => ({ name: "", email: "", menu: "standart" })} min={1} max={6}
        onAdd={(g: Guest, i: number) => { $note = `${i + 1}. misafir eklendi` }} onRemove={(g: Guest) => { $note = `${g.name || "Bir misafir"} çıkarıldı` }}
        labels={{ add: "Misafir ekle", row: (n: number) => `Misafir ${n}`, list: "Misafirler" }}>
        {(row: () => Guest, set: (part: Partial<Guest>) => void, i: () => number) => [
          <strong style={{ flex: "0 0 auto" }}>{() => `${i() + 1}.`}</strong>,
          <TextInput value={row().name} onChange={(name: string) => set({ name })} placeholder="Ad soyad" aria-label="Ad soyad" />,
          <TextInput value={row().email} onChange={(email: string) => set({ email })} placeholder="E-posta" aria-label="E-posta" type="email" />,
          <Select value={row().menu} onChange={(menu: string) => set({ menu })} options={MENUS} aria-label="Menü" />,
        ]}
      </FieldRepeater>
      <Field label="Özet">
        <p sx={{ text: "sm", color: "muted" }}>{() => `${$guests.length} misafir · ${$guests.filter((g) => g.menu === "vegan").length} vegan menü${$note ? ` · ${$note}` : ""}`}</p>
      </Field>
    </div>
  </Card>
}
