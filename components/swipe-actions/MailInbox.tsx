// MailInbox: a real-life SwipeActions. An inbox where each mail has actions on both sides: mark read or pin from the
// start, delete or archive from the end.
//
// What it shows and why: `group` makes the rows act like one list (only one stays open), `keepOpen` lets an action such
// as "pin" run without closing the row, and the `menu` button (shown on focus and on mouse hover) offers the same
// actions to keyboard and screen-reader users, who cannot swipe. The list has proper list semantics (role="list" and
// "listitem") so a screen reader announces it as a list of mails.
import { ListRow, Badge, Avatar } from "march/ui"
import { SwipeActions } from "march/touch"
import { check, mail, pin, trash, inbox } from "march/icons"

// The demo mails.
const MAILS = [
  { id: 1, from: "Elif Yılmaz", subject: "Cumartesi koşusu için rota", time: "09:12" },
  { id: 2, from: "Kitap kulübü", subject: "Bu ayın kitabı oylamada", time: "Dün" },
  { id: 3, from: "Mert Kaya", subject: "Fotoğrafları yükledim", time: "Pzt" },
  { id: 4, from: "Bisiklet grubu", subject: "Pazar sabahı buluşma noktası", time: "Paz" },
]

export function MailInbox() {
  // The mails with their own read / pinned state, and a status line that says what happened last.
  let $mails = MAILS.map((m) => ({ ...m, read: false, pinned: false }))
  let $said = "Bir satırı kaydırın."
  // Change flags of one mail by id.
  const set = (id: number, patch: { read?: boolean; pinned?: boolean }) => { $mails = $mails.map((m) => (m.id === id ? { ...m, ...patch } : m)) }
  // Remove a mail and report why (deleted or archived).
  const drop = (id: number, what: string) => { $mails = $mails.filter((m) => m.id !== id); $said = what }
  return <div sx={{ flex: "col", gap: 2 }}>
    <div role="list" aria-label="Gelen kutusu">
      {/* One SwipeActions per mail:
          - group="inbox": opening one row closes the others.
          - leading: "Okundu / Okunmadı" toggles read; "Sabitle / Bırak" toggles pinned and has `keepOpen`, so the row
            stays open and the person can press another action.
          - trailing: "Sil" is destructive (the outermost, so a full swipe deletes); "Arşivle" archives.
          - labels.menu: the accessible name of the keyboard menu button, naming the sender so each row is distinct. */}
      {() => $mails.map((m) => <div role="listitem">
        <SwipeActions group="inbox"
          leading={[
            { label: m.read ? "Okunmadı" : "Okundu", icon: m.read ? mail : check, color: "brand-blue", onSelect: () => set(m.id, { read: !m.read }) },
            { label: m.pinned ? "Bırak" : "Sabitle", icon: pin, color: "brand-orange", keepOpen: true, onSelect: () => set(m.id, { pinned: !m.pinned }) },
          ]}
          trailing={[
            { label: "Sil", icon: trash, destructive: true, onSelect: () => drop(m.id, `Silindi: ${m.from}`) },
            { label: "Arşivle", icon: inbox, color: "brand-green", onSelect: () => drop(m.id, `Arşivlendi: ${m.from}`) },
          ]}
          labels={{ menu: `${m.from}: eylemler` }}>
          <ListRow lead={<Avatar name={m.from} size="sm" />} title={m.from} sub={m.subject}
            trail={<span sx={{ flex: ["row", "center"], gap: 1 }}>{m.pinned ? <Badge tone="warn">sabit</Badge> : null}{m.read ? null : <Badge tone="info">yeni</Badge>}<span sx={{ text: "xs", color: "muted" }}>{m.time}</span></span>} />
        </SwipeActions>
      </div>)}
    </div>
    {/* A live status line (role="status"): screen readers hear what the last action did. */}
    <span role="status" sx={{ text: "sm", color: "muted" }}>{$said}</span>
  </div>
}
