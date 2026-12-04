// InboxLab: the full-featured Inbox example; it uses every prop at least once.
//
// Props shown here: threads, labels, views, view, onViewChange, query, onSearch, filter, open, onOpen, readOnOpen,
// onArchive, onDelete, onRead, onStar, onPin, onLabel, onSnooze, onReply, loadThread, loadMore, hasMore, actions,
// threadActions, selectable, swipe, drag, labelsAs, layout, stackBelow, sidebarFrom, details, detailsFrom, detailsOpen,
// suggestions, avatar, chips, star, trail, search, empty, timeFormat, thread, composer, presence (in a comment), keys,
// texts, icons, motion, animations, label and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// InboxLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: `animations` sets several by name (leave "fade", flash with own timing, the bulk bar off).
import { Inbox, type InboxThread } from "march/ui"

const ago = (m: number) => new Date(Date.now() - m * 60_000)

export function InboxLab() {
  let $threads: InboxThread[] = [
    { id: "a", from: "Ayşe", subject: "Plan", snippet: "Cumartesi?", time: ago(5), unread: true, labels: ["fam"], messages: [{ id: "a1", text: "Cumartesi?", time: ago(5), senderName: "Ayşe" }] },
    { id: "b", from: "Mert", subject: "Fotoğraflar", snippet: "Yükledim", time: ago(90), starred: true, attachments: 2 },
  ]
  let $view = "all"
  let $query = ""
  let $open: string | null = null
  let $log = ""
  const log = (s: string) => $log = s
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ height: "420px" }}>
      {/* Data and state: threads, labels, views, view / onViewChange, query / onSearch, filter, open / onOpen, readOnOpen.
          Hooks: every action logs its name. loadThread for threads without messages; loadMore + hasMore at the end.
          Behaviour: actions (bulk bar), threadActions (thread header), selectable, swipe, drag, keys.
          Layout: labelsAs, layout, stackBelow, sidebarFrom, details / detailsFrom / detailsOpen.
          Parts: suggestions, avatar, chips, star, trail, search, empty, timeFormat, thread, composer.
          (A PresenceManager would go in `presence` to show who is typing where.)
          Texts, icons, motion, animations, label (accessible name), class. */}
      <Inbox class="lab-inbox" threads={$threads} labels={[{ id: "fam", name: "Aile", color: "brand-green" }]} views={["all", "unread"]}
        view={$view} onViewChange={(v: string) => { $view = v; log(`view:${v}`) }} query={$query} onSearch={(q: string) => { $query = q; log(`search:${q}`) }}
        filter={(th: { subject?: string }, q: string) => (th.subject ?? "").toLowerCase().includes(q.toLowerCase())}
        open={$open} onOpen={(th: { id: string } | null) => { $open = th?.id ?? null; log(`open:${$open}`) }} readOnOpen
        onArchive={() => log("archive")} onDelete={() => log("delete")} onRead={(ids: string[], r: boolean) => log(`read:${ids}:${r}`)} onStar={() => log("star")}
        onPin={() => log("pin")} onLabel={() => log("label")} onSnooze={() => log("snooze")} onReply={() => log("reply")}
        loadThread={() => []} loadMore={() => log("more")} hasMore={false}
        actions={["archive", "read", "delete"]} threadActions={["archive", "star"]} selectable swipe={{ start: "archive", end: "read" }} drag
        labelsAs="chips" layout="split" stackBelow={500} sidebarFrom={1400} details={(th: { id: string }) => <span>Ayrıntı {th.id}</span>} detailsFrom={2000} detailsOpen={false}
        suggestions={() => ["Tamam 👍", "Sonra yazarım"]} avatar={undefined} chips star trail={(th: { attachments?: number }) => (th.attachments ? <span>📎</span> : null)}
        search empty={(v: string) => <span class="lab-empty">Boş: {v}</span>} timeFormat={(d: Date) => d.toLocaleTimeString("tr", { hour: "2-digit", minute: "2-digit" })}
        thread={{}} composer={{}} keys={{ archive: "e", delete: false }}
        texts={{ search: "Ara…", empty: () => "Hiç konuşma yok" }} icons={{}} motion animations={{ leave: "fade", flash: { duration: 900 }, bulk: false }}
        label="Gelen kutusu" />
    </div>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{$log}</span>
  </div>
}
