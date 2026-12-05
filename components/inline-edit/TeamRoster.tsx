// TeamRoster: a real-life InlineEdit — a team list where each member's name and role are edited in the table row, and
// every change is saved to a (fake) server.
//
// What it shows:
// - `onSave(value)` returns a promise: while it runs the editor is read-only and shows a spinner; when it rejects, the
//   error's message appears under the editor and the editor stays open with the draft, so nothing typed is lost.
// - `validate` refuses a bad draft before any request is made (here: a name needs two letters).
// - `display` draws the value its own way: the role is shown as a Badge, the editor still edits the plain text.
// When to use it: admin tables and lists where a few fields change now and then and a full form would be too heavy.
import { InlineEdit } from "march/entry"
import { Avatar, Badge, Card } from "march/ui"

type Member = { id: number; name: string; role: string }

// A pretend server: answers after 600 ms and refuses the word "admin" as a role, to show the error state.
const api = {
  save: (id: number, field: string, value: string) => new Promise<void>((ok, fail) => setTimeout(() =>
    (field === "role" && value.trim().toLowerCase() === "admin" ? fail(new Error("Bu rolü yalnız sahip verebilir")) : ok()), 600)),
}

export function TeamRoster() {
  let $members: Member[] = [
    { id: 1, name: "Elif Demir", role: "Tasarım" },
    { id: 2, name: "Can Öztürk", role: "Geliştirme" },
    { id: 3, name: "Zeynep Arslan", role: "Ürün" },
  ]
  // Write one field of one member back into the list (a new array, so the signal notifies).
  const patch = (id: number, field: keyof Member, value: string) => { $members = $members.map((m) => (m.id === id ? { ...m, [field]: value } : m)) }
  return <Card title="Ekip">
    <div sx={{ flex: "col", gap: 1 }}>
      {() => $members.map((m) => <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <Avatar name={m.name} size="sm" />
        {/* The name: saved to the server; a name shorter than 2 letters never reaches it. The value is written into our
            list only after onSave resolved (InlineEdit calls onChange then). */}
        <InlineEdit value={m.name} onChange={(v: string) => patch(m.id, "name", v)} label="Ad"
          validate={(v: string) => (v.trim().length < 2 ? "Ad en az 2 harf olmalı" : null)}
          onSave={(v: string) => api.save(m.id, "name", v)} />
        {/* The role: shown as a Badge through `display`. Type "admin" to see a rejected save: the message shows under
            the editor and Escape gives the old role back. */}
        <InlineEdit value={m.role} onChange={(v: string) => patch(m.id, "role", v)} label="Rol"
          display={(v: string) => <Badge tone="info">{v}</Badge>}
          onSave={(v: string) => api.save(m.id, "role", v)} />
      </div>)}
    </div>
  </Card>
}
