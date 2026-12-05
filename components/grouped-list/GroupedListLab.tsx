// GroupedListLab: the full-featured GroupedList example; it uses every prop at least once.
//
// Props shown here: items, groupBy, groups, groupOrder, groupTitle, itemKey, title, sub, lead, trail, row, onOpen,
// selection, value (bind:value), collapsible, collapsed + onCollapsedChange, counts, index, sortable + onDrop, empty,
// height, size, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// GroupedListLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button, Badge } from "march/ui"
import { GroupedList } from "march/workspace"
import { applyDrop } from "march/behaviors/sortable"

type Task = { id: string; title: string; who: string; status: string; points: number }
const STATUSES = [{ id: "todo", title: "Yapılacak" }, { id: "doing", title: "Sürüyor" }, { id: "done", title: "Bitti" }]

export function GroupedListLab() {
  // The data: tasks with a status. The board view below groups them by status (given groups, drag between them);
  // the people view groups the same tasks by who owns them (groupBy).
  let $tasks: Task[] = [
    { id: "t1", title: "Giriş sayfası", who: "Ayşe", status: "todo", points: 3 },
    { id: "t2", title: "Ödeme formu", who: "Burak", status: "doing", points: 5 },
    { id: "t3", title: "Bildirimler", who: "Ayşe", status: "doing", points: 2 },
    { id: "t4", title: "Fatura PDF", who: "Can", status: "done", points: 1 },
  ]
  let $board = true
  let $picked: string[] = []
  let $folded: string[] = []
  let $opened = ""
  let $moved = ""
  let $empty = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $board = !$board}>{() => ($board ? "Kişilere göre" : "Duruma göre")}</Button>
      <Button size="sm" on:click={() => $empty = !$empty}>{() => ($empty ? "Görevleri geri getir" : "Listeyi boşalt")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Seçili: ${$picked.length} · katlı: ${$folded.join(",") || "yok"} · açılan: ${$opened || "-"} · taşıma: ${$moved || "-"}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - groups (board view): given groups { id, title, items }, kept in this order. Or items + groupBy (people view),
          sorted by groupOrder ("asc", "desc", "none" or a compare function). groupTitle: own header content.
        - itemKey: the stable key (written as data-key; selection and drops use it).
        - title / sub / lead / trail: the ListRow's slots; `row` replaces the whole row (people view uses it).
        - onOpen: a row was activated; selection + bind:value: rows are toggles and the keys are bound.
        - collapsible + collapsed / onCollapsedChange: headers fold their group; we keep the folded ids ourselves.
        - counts: the Badge beside each header; index: the A–Z rail (only meaningful for letter groups, so off here).
        - sortable + onDrop: drag rows (by the grip, or Space + arrows); applyDrop moves the task in our lists.
        - empty: what shows with no items; height: the list scrolls inside it; size: row size.
        - labels: the list's name, the empty title, how a count is spoken; motion: rows slide in when a group opens. */}
    {() => <GroupedList class="lab-gl"
      groups={$board && !$empty ? STATUSES.map((s) => ({ id: s.id, title: s.title, items: $tasks.filter((t) => t.status === s.id) })) : undefined}
      items={$board ? undefined : $empty ? [] : $tasks} groupBy={(t: Task) => t.who} groupOrder="asc"
      groupTitle={$board ? undefined : (id) => `👤 ${id}`}
      itemKey={(t: Task) => t.id}
      title={(t: Task) => t.title} sub={(t: Task) => t.who} lead={(t: Task) => (t.status === "done" ? "✅" : "📝")}
      trail={(t: Task) => <Badge tone="info">{`${t.points} puan`}</Badge>}
      row={$board ? undefined : (t: Task, c) => <span sx={{ p: 2 }}>{() => `${c.selected() ? "☑" : "☐"} ${t.title}`}</span>}
      onOpen={(t: Task) => { $opened = t.title }}
      selection="multiple" bind:value={$picked}
      collapsible collapsed={$folded} onCollapsedChange={(ids) => { $folded = ids }} counts index={false}
      sortable={$board} onDrop={(d) => {
        const lists = Object.fromEntries(STATUSES.map((s) => [s.id, $tasks.filter((t) => t.status === s.id)]))
        const next = applyDrop(lists, d, (t) => t.id)
        $tasks = STATUSES.flatMap((s) => (next[s.id] ?? []).map((t) => ({ ...t, status: s.id })))
        $moved = `${d.key}: ${d.from} → ${d.to}`
      }}
      empty={<p sx={{ p: 4 }}>Görev yok. Yeni bir görev ekleyin.</p>}
      height="22rem" size="sm"
      labels={{ list: "Görev listesi", empty: "Görev yok", count: (n) => `${n} görev` }}
      motion />}
  </div>
}
