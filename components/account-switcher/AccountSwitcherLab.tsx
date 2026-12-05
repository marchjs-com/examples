// AccountSwitcherLab: the full-featured AccountSwitcher example; it uses every prop at least once.
//
// Props shown here: accounts, value + setValue (through bind:value), onChange, onSwitch, onAddAccount,
// onCreateWorkspace, onSignOut, onSignOutAll, compact, search, placement, labels, renderTrigger, renderWorkspace,
// chevronIcon, addIcon, signOutIcon, motion, class and panelClass.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// AccountSwitcherLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { AccountSwitcher } from "march/account"
import { animate } from "march/motion"

type Where = { account: string; workspace?: string | null }
type Person = { id: string; name: string }
type Space = { name: string; plan?: string }

const ACCOUNTS = [
  { id: "kerem", name: "Kerem Demir", email: "kerem@ornek.com", workspaces: [
    { id: "atolye", name: "Atölye", plan: "Pro", planTone: "success", unread: 2 },
    { id: "okul", name: "Okul Projesi", plan: "Ücretsiz", icon: "🎒" },
  ] },
  { id: "zeynep", name: "Zeynep Arslan", email: "zeynep@ornek.com" },
]

// Our own trigger content (renderTrigger): an emoji, the name and the workspace on one line.
const ownTrigger = (a: Person | null, w: Space | null) => <span sx={{ flex: "row", gap: 1 }}>👤 {a?.name} · {w?.name ?? "kişisel"}</span>

export function AccountSwitcherLab() {
  // The Lab's own state: where we are, the last hook that ran, and switches that change the props live.
  let $where: Where = { account: "kerem", workspace: "atolye" }
  let $log = "—"
  let $compact = false
  let $fail = false
  let $own = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $compact = !$compact}>{() => ($compact ? "Geniş" : "Dar ray")}</Button>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Geçiş çalışsın" : "Geçiş hata versin")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır görünüm" : "Kendi tetikleyicim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Yer: ${$where.account} / ${$where.workspace ?? "—"} · son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class / panelClass: our classes on the trigger and on the floating panel (the tests find them).
        - accounts: the data. A workspace may have `icon` (an emoji or an icon name) instead of its initials.
        - bind:value: `value` + `setValue` in one; onChange also hears every change.
        - onSwitch: the switch itself. Returning a promise shows the busy row; throwing keeps us in place and shows
          the message in the panel (try "Geçiş hata versin").
        - onAddAccount / onCreateWorkspace / onSignOut / onSignOutAll: the other hooks; each button only appears
          when its hook is given.
        - compact: the trigger shows only the avatar. search: `true` always shows the field (default: from 7 rows).
        - placement: where the panel opens. labels: every text the component writes (here a few, in our words).
        - renderTrigger / renderWorkspace: draw parts yourself. chevronIcon / addIcon / signOutIcon: own icons
          (`false` hides one).
        - motion: how the trigger shows a finished switch: "pop", "fade", "slide", "none" / false, or a function
          that animates the avatar itself. Here our own drops it in with march/motion's animate, which honours
          reduced motion. */}
    <AccountSwitcher class="lab-switch" panelClass="lab-panel" accounts={ACCOUNTS} bind:value={$where}
      onChange={(to: Where) => { $log = `değişti: ${to.account}` }}
      onSwitch={async (to: Where) => { if ($fail) throw new Error("Sunucu yanıt vermedi"); $log = `geçiş: ${to.workspace ?? to.account}` }}
      onAddAccount={() => { $log = "hesap ekle" }}
      onCreateWorkspace={(a: Person) => { $log = `yeni alan: ${a.id}` }}
      onSignOut={(a: Person) => { $log = `çıkış: ${a.id}` }}
      onSignOutAll={() => { $log = "hepsinden çıkış" }}
      compact={() => $compact} search placement="bottom-start"
      labels={{ panel: "Hesaplarım", search: "Hesap ya da alan ara", addAccount: "Başka hesap bağla", signOutAll: "Hepsinden çık",
        unread: (n: number) => `${n} yeni bildirim`, trigger: (a: string, w: string | null) => `Hesap seçici: ${a}${w ? `, ${w}` : ""}` }}
      renderTrigger={$own ? ownTrigger : undefined}
      renderWorkspace={(w: Space) => <span>{w.name}</span>}
      chevronIcon="lucide:chevron-down" addIcon="lucide:circle-plus" signOutIcon="lucide:log-out"
      motion={(el: HTMLElement) => animate(el, { opacity: [0, 1], transform: ["translateY(-6px)", "none"] }, { duration: 220 })} />
  </div>
}
