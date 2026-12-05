// InboxTriage: a real inbox screen. Each message has a checkbox; as soon as one is ticked a bar appears above the list
// with "Select all 8", Archive, Mark as read and Delete. This is the classic bulk-edit pattern of mail, tickets and
// admin tables.
//
// What it shows:
// - BulkActionBar does not own the selection: we keep the ticked ids in one signal and give the bar its length
//   (`count`) and the list length (`total`). "Select all N" shows while not all are ticked (because onSelectAll is
//   given) and hides by itself once everything is selected.
// - `actions` are OverflowToolbar items: { id, label, icon, onSelect, danger, priority }. When the bar is narrow, the
//   lowest priority ones move into a "More" menu instead of wrapping. Give the most used action the highest priority.
// - placement="inline" draws the bar as a strip in the flow (above a list or a table); "floating" (default) pins it
//   to the bottom of the scroll area.
// - Screen readers hear "3 selected" once per change (a polite live region inside the bar).
import { BulkActionBar } from "march/workspace"
import { Checkbox, ListRow, Badge } from "march/ui"

type Mail = { id: string; from: string; subject: string; unread: boolean }

const MAILS: Mail[] = [
  { id: "m1", from: "Kargo", subject: "Paketiniz yola çıktı", unread: true },
  { id: "m2", from: "Banka", subject: "Ekstreniz hazır", unread: true },
  { id: "m3", from: "Ayşe", subject: "Cumartesi kahvaltı?", unread: false },
  { id: "m4", from: "Kütüphane", subject: "İade tarihi yaklaşıyor", unread: true },
  { id: "m5", from: "Ekip", subject: "Sprint notları", unread: false },
  { id: "m6", from: "Belediye", subject: "Su kesintisi duyurusu", unread: false },
  { id: "m7", from: "Mert", subject: "Fotoğraflar ekte", unread: true },
  { id: "m8", from: "Bülten", subject: "Bu haftanın tarifleri", unread: false },
]

export function InboxTriage() {
  // The messages and the ticked ids. Actions below change $mails and empty the selection.
  let $mails: Mail[] = MAILS
  let $sel: string[] = []
  const has = (id: string) => $sel.includes(id)
  const toggle = (id: string, on: boolean) => { $sel = on ? [...$sel, id] : $sel.filter((k) => k !== id) }
  // One helper per action: apply to the selected messages, then clear the selection (the bar slides away).
  const remove = () => { $mails = $mails.filter((m) => !has(m.id)); $sel = [] }
  const markRead = () => { $mails = $mails.map((m) => (has(m.id) ? { ...m, unread: false } : m)); $sel = [] }
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "36rem" }}>
    <BulkActionBar placement="inline" count={() => $sel.length} total={() => $mails.length}
      onSelectAll={() => { $sel = $mails.map((m) => m.id) }} onClear={() => { $sel = [] }}
      actions={[
        // priority decides who stays visible when space runs out: Archive (3) stays longest, Delete (2) next.
        { id: "archive", label: "Arşivle", icon: "lucide:archive", showLabel: true, priority: 3, onSelect: remove },
        { id: "read", label: "Okundu yap", icon: "lucide:mail-open", priority: 1, onSelect: markRead },
        { id: "delete", label: "Sil", icon: "lucide:trash-2", danger: true, priority: 2, onSelect: remove },
      ]} />
    {/* The list: ListRow draws each message; the Checkbox in its lead slot is the real control (keyboard, screen
        readers). Its aria-label names it, because the row text is not its label. */}
    <div role="list" aria-label="Gelen kutusu">
      {() => $mails.map((m) => <ListRow role="listitem" title={m.from} sub={m.subject} selected={() => has(m.id)}
        lead={<Checkbox aria-label={`${m.from} seç`} value={() => has(m.id)} onChange={(on: boolean) => toggle(m.id, on)} />}
        trail={m.unread ? <Badge tone="info">yeni</Badge> : null} />)}
    </div>
  </div>
}
