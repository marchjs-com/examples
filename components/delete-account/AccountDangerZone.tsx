// AccountDangerZone: the bottom of a real account settings page. The server keeps the deletion date: the panel reads
// it live (`scheduled`), so a page reload, another tab or a support agent's change shows the same state.
//
// What it shows:
// - `confirmWith={user.email}`: people type their own e-mail address, which proves they mean this account.
// - The confirm dialog (on by default) asks once more after the button; it is an alertdialog whose Cancel has the
//   focus, so Enter never deletes by accident. It is loaded the first time it is needed.
// - onDelete can resolve the date the server picked (a Date, ms, ISO text or `{ deleteAt }`); here the pretend server
//   answers with its own date, 30 days later, and we also keep it in `$deleteAt`.
// - `scheduled={() => $deleteAt}` makes the app the source of truth: while it has a date, the grace state shows.
// - `onExport` adds "Download your data first" (next to the heading and in the grace state): send people to your
//   export page before they go.
// - `keeps` explains what the law makes you keep (invoices, tax records) and for how long.
import { DeleteAccount } from "march/account"
import { Card, Badge } from "march/ui"

const user = { name: "Deniz Yıldız", email: "deniz@ornek.com" }
const DAY = 864e5

export function AccountDangerZone() {
  // The deletion date as the server stores it (null: not scheduled).
  let $deleteAt: number | null = null
  let $note = ""
  return <Card sx={{ p: 4, gap: 3 }} style={{ maxWidth: "44rem", display: "grid" }}>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <strong>{user.name}</strong>
      <span sx={{ color: "muted", text: "sm" }}>{user.email}</span>
      {() => ($deleteAt ? <Badge tone="warn">Silinmek üzere</Badge> : <Badge tone="success">Etkin</Badge>)}
    </div>
    <DeleteAccount confirmWith={user.email} scheduled={() => $deleteAt}
      deletes={["Profilin ve kullanıcı adın", "Projelerin, dosyaların ve yorumların", "Ekip üyeliklerin (sahibi olduğun ekipler başka bir üyeye geçer)", "Kayıtlı kartın ve Pro aboneliğin"]}
      keeps="Vergi mevzuatı gereği faturaların 10 yıl hesabından ayrı saklanır ve sonra silinir. Ödeme kayıtlarına yalnız muhasebe ekibi erişebilir."
      reasons={["Artık ihtiyacım yok", "Çok pahalı", "Eksik bir özellik var", "Başka bir araca geçtim", "Gizlilik kaygıları", "Diğer"]}
      // The pretend server picks the date and returns it; the panel shows it at once.
      onDelete={async (r) => {
        await new Promise((done) => setTimeout(done, 700))
        $deleteAt = Date.now() + 30 * DAY
        $note = `Neden: ${r.reason ?? "belirtilmedi"}`
        return $deleteAt
      }}
      onCancelDeletion={async () => { await new Promise((done) => setTimeout(done, 500)); $deleteAt = null; $note = "Silme iptal edildi" }}
      onExport={() => { $note = "Veri indirme sayfasına gidilecekti" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => $note}</p>
  </Card>
}
