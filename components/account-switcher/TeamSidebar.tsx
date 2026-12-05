// TeamSidebar: a real SaaS sidebar. Two signed-in accounts (personal and work), each with its workspaces, plans and
// unread counts. Switching talks to a (pretend) server, which may fail; adding an account, creating a workspace and
// signing out are hooks too.
//
// What it shows:
// - Every action is a hook prop that may return a promise. While it runs, its row shows a spinner (and
//   aria-busy); when it rejects, the message appears at the top of the panel and you stay where you were. The
//   component never talks to a server itself: it only shows what your promise does.
// - `onSwitch(to, account, workspace)` gets the target `{ account, workspace }` and both objects; after it
//   resolves, the value changes (bind:value) and the panel closes, focus back on the trigger.
// - Workspaces carry `plan` (a Badge; `planTone` colours it) and `unread` (a count Badge, spoken "3 unread").
// - With 7 or more rows a search field appears (here the work account brings enough); `search` changes that.
// - Keyboard: ↓ on the trigger opens; ↑ ↓ Home End move, letters jump by name (type-ahead), Enter switches, Escape closes.
// How to adapt: replace `api` with your own calls; keep the hooks returning their promises so the UI can follow them.
import { AccountSwitcher } from "march/account"
import { Badge } from "march/ui"

const ACCOUNTS = [
  { id: "elif", name: "Elif Yıldız", email: "elif@lale.studio", workspaces: [
    { id: "lale", name: "Lale Stüdyo", plan: "Pro", planTone: "success", unread: 4 },
    { id: "kitap", name: "Kitap Kulübü", plan: "Ücretsiz" },
  ] },
  { id: "elif-is", name: "Elif Yıldız", email: "elif.yildiz@anadolu-lojistik.com", workspaces: [
    { id: "anadolu", name: "Anadolu Lojistik", plan: "Kurumsal", planTone: "info", unread: 12 },
    { id: "depo", name: "Depo Operasyon", plan: "Kurumsal", planTone: "info" },
    { id: "ik", name: "İnsan Kaynakları", plan: "Kurumsal", planTone: "info", unread: 1 },
    { id: "satis", name: "Satış", plan: "Kurumsal", planTone: "info" },
  ] },
]

// A pretend server: every call takes a moment; switching into "Satış" fails the first time.
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
let refused = false
const api = {
  async switchTo(to: { account: string; workspace?: string | null }) {
    await wait(700)
    if (to.workspace === "satis" && !refused) { refused = true; throw new Error("Bu alana erişim izniniz yenileniyor. Yeniden deneyin.") }
  },
  async signOut() { await wait(500) },
}

export function TeamSidebar() {
  let $where: { account: string; workspace?: string | null } = { account: "elif-is", workspace: "anadolu" }
  // What happened last, for the page (a real app would navigate instead).
  let $log = "—"
  const here = () => ACCOUNTS.find((a) => a.id === $where.account)?.workspaces.find((w) => w.id === $where.workspace)
  return <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
    <nav aria-label="Kenar çubuğu" sx={{ flex: "col", gap: 2, p: 2 }} style={{ width: "16rem", borderRadius: "12px", background: "var(--m-surface-2)" }}>
      {/* The switcher sits at the top of the sidebar, full width of it. */}
      <AccountSwitcher accounts={ACCOUNTS} bind:value={$where}
        onSwitch={(to: { account: string; workspace?: string | null }) => api.switchTo(to)}
        onChange={(to: { account: string; workspace?: string | null }) => { $log = `${to.workspace} açıldı` }}
        onAddAccount={async () => { await wait(400); $log = "Giriş penceresi açılırdı" }}
        onCreateWorkspace={async (a: { email?: string }) => { await wait(400); $log = `${a.email} için yeni alan` }}
        onSignOut={async (a: { email?: string }) => { await api.signOut(); $log = `Çıkış: ${a.email}` }}
        onSignOutAll={async () => { await api.signOut(); $log = "Tüm hesaplardan çıkıldı" }} />
    </nav>
    <div sx={{ flex: "col", gap: 1 }}>
      <p sx={{ text: "lg" }}>{() => here()?.name ?? "—"} <Badge>{() => here()?.plan ?? ""}</Badge></p>
      <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    </div>
  </div>
}
