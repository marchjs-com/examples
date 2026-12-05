// FamilyTablet: the smallest useful AccountSwitcher — one shared tablet, one profile per family member, shown as a
// narrow rail of avatars. Tap the avatar, pick who is using the tablet now.
//
// What it shows:
// - `accounts` is plain data: `{ id, name, email?, avatar?, workspaces? }`. An account without workspaces is itself
//   the row you switch to, so a family list needs nothing more than names.
// - `compact` draws only the Avatar on the trigger (no name, no workspace): made for a rail or a phone header. The
//   accessible name still says who it is ("Switch account. Deniz").
// - `bind:value={$who}` keeps "where you are" in one signal of ours: `{ account, workspace }`.
// - With no `onSwitch` hook the switch happens at once; the trigger's avatar pops in (motion, default "pop").
// When to use it: a kiosk, a shared device, a game with several save profiles: switching people, not companies.
import { AccountSwitcher } from "march/account"

const FAMILY = [
  { id: "anne", name: "Ayşe Kaya" },
  { id: "baba", name: "Murat Kaya" },
  { id: "deniz", name: "Deniz Kaya" },
  { id: "ela", name: "Ela Kaya" },
]

export function FamilyTablet() {
  // Who is using the tablet. The switcher writes it; the greeting below reads it.
  let $who: { account: string; workspace?: string | null } = { account: "deniz" }
  const name = () => FAMILY.find((p) => p.id === $who.account)?.name.split(" ")[0] ?? ""
  return <div sx={{ flex: "row", gap: 3 }} style={{ minHeight: "12rem" }}>
    {/* The rail: compact keeps the trigger as small as one avatar. placement="right-start" opens the panel beside
        the rail instead of under it (it flips when there is no room, and mirrors in right-to-left pages). */}
    <div sx={{ flex: "col", gap: 2, p: 2 }} style={{ borderRadius: "14px", background: "var(--m-surface-2)" }}>
      <AccountSwitcher compact placement="right-start" accounts={FAMILY} bind:value={$who} />
    </div>
    <div sx={{ flex: "col", gap: 1 }}>
      <p sx={{ text: "lg" }}>{() => `Merhaba ${name()}!`}</p>
      <p sx={{ text: "sm", color: "muted" }}>Avatara dokunup tableti kimin kullandığını seçin. Klavyeyle: odaklanıp ↓, sonra harf yazın.</p>
    </div>
  </div>
}
