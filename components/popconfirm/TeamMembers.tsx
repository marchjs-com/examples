// TeamMembers: a real team settings list. Removing a member asks first, right next to the button, and waits for the
// server: the panel stays open and busy until it answers, then closes, or shows the error and stays.
//
// What it shows:
// - tone="danger": the Confirm button is red and says "Delete" unless you rename it, the ⚠ icon shows, and the focus
//   goes to Cancel first, so Enter never removes someone by accident.
// - description adds the line under the question (what happens next).
// - onConfirm returns a promise: Confirm shows a spinner, Cancel is disabled and an outside press is ignored until
//   it settles. A rejection shows labels.error before the error's message, in a role="alert" line.
// - onCancel receives why it closed: "cancel" (the button), "escape" or "outside".
// When to use it: row actions in lists and tables (remove, revoke, archive) where people should stay where they are.
import { Popconfirm } from "march/confirm"
import { IconButton, Avatar, ListRow, Badge } from "march/ui"

type Member = { id: string; name: string; role: string }

const MEMBERS: Member[] = [
  { id: "u1", name: "Ayşe Yılmaz", role: "Yönetici" },
  { id: "u2", name: "Can Öztürk", role: "Editör" },
  { id: "u3", name: "Selin Aksoy", role: "İzleyici" },
]

// A pretend server: removing Can fails once (his account is the billing owner), everything else works.
let tries = 0
const removeMember = (m: Member) => new Promise<void>((ok, no) => setTimeout(() => (m.id === "u2" && tries++ === 0 ? no(new Error("Fatura sahibi önce devredilmeli")) : ok()), 800))

export function TeamMembers() {
  let $members: Member[] = MEMBERS
  let $note = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "32rem" }}>
    {() => $members.map((m) => (
      // ListRow gives the row its layout: avatar, name, role, and our Popconfirm in the actions slot.
      <ListRow lead={<Avatar name={m.name} size="sm" />} title={m.name} sub={m.role}
        actions={<Popconfirm tone="danger" placement="bottom-end" title={`${m.name} ekipten çıkarılsın mı?`}
          description="Erişimi hemen kapanır; paylaştığı dosyalar ekipte kalır."
          labels={{ confirm: "Çıkar", cancel: "Vazgeç", error: "Çıkarılamadı" }}
          onCancel={(why: string) => { $note = `Vazgeçildi (${why})` }}
          onConfirm={async () => { await removeMember(m); $members = $members.filter((x) => x.id !== m.id); $note = `${m.name} çıkarıldı` }}>
          <IconButton icon="lucide:user-minus" size="sm" label={`${m.name} adlı üyeyi çıkar`} />
        </Popconfirm>} />
    ))}
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <Badge>{() => `${$members.length} üye`}</Badge>
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $note}</span>
    </div>
  </div>
}
