// SupportDesk: the real-life Inbox example.
//
// What it shows: a support queue. Tickets carry labels (Fatura, Teknik, Acil) shown as chips and as views with counts
// in the sidebar; select several with the checkboxes and archive, label or snooze them from the bulk bar; drag a ticket
// onto a label; open one to read the conversation (fetched with loadThread after a short wait) and answer with a quick
// reply. A customer is typing in one ticket. Archiving fails once, so you can see the rows come back.
// When to use this pattern: help desks, moderation queues, shared mailboxes: many conversations, triage actions.
//
// Optimistic actions: every action changes the rows at once and calls your hook with the ids; a hook that returns a
// rejected promise brings the rows back and the status line says so.
//
// Animation: archived rows fade aside and the rest glide up, the bulk bar slides in, panes slide; motion engine.
// Accessibility: keyboard first: j / k move, x selects, e archives, r replies, / searches.
import { Inbox, type InboxThread, type ChatMessage } from "march/ui"

const ago = (m: number) => new Date(Date.now() - m * 60_000)
const labels = [{ id: "billing", name: "Fatura", color: "brand-blue" as const }, { id: "tech", name: "Teknik", color: "brand-purple" as const }, { id: "urgent", name: "Acil", color: "brand-orange" as const }]

export function SupportDesk() {
  let $threads: InboxThread[] = [
    { id: "T-1042", from: "Elif Şahin", subject: "Faturam iki kez kesildi", snippet: "Kart ekstremde iki ödeme görüyorum", time: ago(4), unread: true, labels: ["billing", "urgent"], attachments: 1, suggestions: ["İade başlattık", "Ekstreyi paylaşır mısınız?"] },
    { id: "T-1041", from: "Burak", subject: "Uygulama açılmıyor", snippet: "Güncellemeden sonra beyaz ekran", time: ago(25), unread: true, labels: ["tech"], typing: ["Burak"] },
    { id: "T-1039", from: ["Selin", "Okan"], subject: "Takım hesabı", snippet: "İki kişiyi daha ekleyebilir miyiz?", time: ago(120), labels: ["billing"], count: 4 },
    { id: "T-1033", from: "Deniz", subject: "Şifre sıfırlama", snippet: "Teşekkürler, çözüldü!", time: ago(60 * 30), pinned: true },
  ]
  let archiveFails = true
  // Fetch a ticket's messages (a server stand-in with a short wait so the loading skeleton shows).
  const loadThread = (th: { id: string; from: unknown; snippet?: string }) => new Promise<ChatMessage[]>((ok) => setTimeout(() => ok([
    { id: th.id + "-1", text: th.snippet ?? "", time: ago(30), senderName: typeof th.from === "string" ? th.from : "Müşteri" },
  ]), 600))
  // The first archive fails (rows come back), later ones remove the rows for good.
  const archive = (ids: string[]) => {
    if (archiveFails) { archiveFails = false; return Promise.reject(new Error("offline")) }
    $threads = $threads.filter((x) => !ids.includes(x.id))
  }
  const relabel = (ids: string[], label: string, on: boolean) => {
    $threads = $threads.map((x) => (!ids.includes(x.id) ? x : { ...x, labels: on ? [...(x.labels ?? []), label] : (x.labels ?? []).filter((l) => l !== label) }))
  }
  return <div style={{ height: "520px" }}>
    {/* labels + labelsAs="auto": a sidebar when wide, chips when narrow. details: a third pane with the customer. */}
    <Inbox threads={$threads} labels={labels} loadThread={loadThread} onArchive={archive} onLabel={relabel}
      onReply={(th: unknown, text: string) => new Promise((ok) => setTimeout(ok, 400))}
      details={(th: { id: string }) => <div sx={{ flex: "col", gap: 1 }}><strong>{th.id}</strong><span sx={{ text: "sm", color: "muted" }}>Premium müşteri · 3 yıl</span></div>} />
  </div>
}
