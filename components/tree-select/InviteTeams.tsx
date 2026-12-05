// InviteTeams: a real scheduling form — invite people to a meeting by person or by whole team.
//
// What it shows:
// - `multiple`: rows get checkboxes. Checking a team checks every person in it; a team where only some are checked
//   shows a dash (mixed). The value is the checked people's ids (the leaves), never the team ids, so the invite list
//   is always the actual people.
// - The field shows the topmost fully checked nodes as chips: "Web" instead of its three people. Removing the "Web"
//   chip unchecks all three. After `maxChips` the rest is summed up as "+N".
// - Disabled people (on leave) are skipped when their team is checked.
// - The panel stays open while you check; its footer counts the people and "Tamam" closes it.
// When to use it: choosing many items from a hierarchy (people in teams, cities in regions, files in folders) where
// choosing a whole group at once matters.
import { TreeSelect } from "march/entry"
import { Field, Button } from "march/ui"

const TEAMS = [
  { id: "eng", label: "Mühendislik", children: [
    { id: "web", label: "Web", children: [{ id: "ayse", label: "Ayşe Kaya" }, { id: "mert", label: "Mert Demir" }, { id: "zeynep", label: "Zeynep Ak" }] },
    { id: "mobile", label: "Mobil", children: [{ id: "can", label: "Can Yıldız" }, { id: "elif", label: "Elif Şahin (izinde)", disabled: true }] },
  ] },
  { id: "design", label: "Tasarım", children: [{ id: "deniz", label: "Deniz Arslan" }, { id: "ozan", label: "Ozan Çelik" }] },
  { id: "sales", label: "Satış", children: [{ id: "selin", label: "Selin Koç" }, { id: "emre", label: "Emre Aydın" }] },
]

export function InviteTeams() {
  let $people: string[] = ["ayse", "mert", "zeynep", "deniz"]
  let $sent = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "28rem" }}>
    {/* Inside a Field the label names the control; help explains the gesture. */}
    <Field label="Davetliler" help="Bir takımı işaretlemek herkesini davet eder">
      <TreeSelect nodes={TEAMS} multiple bind:value={$people} maxChips={2}
        labels={{ placeholder: "Kişi ya da takım", search: "Ada göre süz", selected: (n: number) => `${n} kişi`, done: "Tamam" }} />
    </Field>
    <Button variant="primary" disabled={$people.length === 0} on:click={() => { $sent = `${$people.length} kişiye davet gönderildi` }}>Davet gönder</Button>
    <p sx={{ text: "sm", color: "muted" }}>{() => $sent || `Seçili: ${$people.join(", ") || "kimse"}`}</p>
  </div>
}
