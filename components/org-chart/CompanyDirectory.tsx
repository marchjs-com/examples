// CompanyDirectory: a real-life OrgChart. An HR directory: find a colleague, read their details, move someone to a
// new manager.
//
// What it shows and why:
// - depth={2}: big companies start folded two levels below the top, so the first screen is calm; the count badges
//   (or the arrow keys) open the rest, and search opens whatever it finds.
// - bind:selected: the chart writes the chosen person's id into $who; the details card beside it reads it. The chart
//   lights up that person's chain of managers, so "who is their skip-level?" is answered at a glance.
// - onMove: re-parenting. The chart never edits your data; it reports (id, managerId) and you build the new tree
//   (moveUnder below). Pointer: grab a photo and drop it on the new manager. Keyboard: Ctrl+X (⌘X) on a person, arrows
//   to the new manager, Enter. Every step is announced to screen readers, and the cards glide to their new places.
// Adapt it: load `data` from your API, call your API in onMove, then replace $org with the server's answer.
import { OrgChart, type OrgPerson } from "march/workspace"
import { Card, Badge, Button } from "march/ui"

const ORG: OrgPerson = { id: "ada", name: "Ada Yılmaz", title: "Genel Müdür", reports: [
  { id: "burak", name: "Burak Kaya", title: "Teknoloji Direktörü", color: "cat-2", reports: [
    { id: "can", name: "Can Demir", title: "Web ekip lideri", team: "Web", reports: [
      { id: "gul", name: "Gül Şen", title: "Ön yüz geliştirici", team: "Web" },
      { id: "hakan", name: "Hakan Öz", title: "Tasarımcı", team: "Web" },
    ] },
    { id: "deniz", name: "Deniz Ak", title: "Mobil ekip lideri", team: "Mobil", reports: [{ id: "irem", name: "İrem Ay", title: "iOS geliştirici", team: "Mobil" }] },
  ] },
  { id: "ece", name: "Ece Tan", title: "Finans Direktörü", color: "cat-4", reports: [{ id: "fatih", name: "Fatih Er", title: "Muhasebe uzmanı" }] },
  { id: "leyla", name: "Leyla Arslan", title: "İnsan Kaynakları", color: "cat-6" },
] }

// A copy of the tree with person `id` moved under manager `to` (the chart only reports the move; this applies it).
function moveUnder(tree: OrgPerson, id: string, to: string): OrgPerson {
  let moved: OrgPerson | undefined
  const take = (p: OrgPerson): OrgPerson => ({ ...p, reports: (p.reports ?? []).filter((r) => { if (r.id === id) { moved = r; return false } return true }).map(take) })
  const rest = take(tree)
  if (!moved) return tree
  const put = (p: OrgPerson): OrgPerson => (p.id === to ? { ...p, reports: [...(p.reports ?? []), moved as OrgPerson] } : { ...p, reports: (p.reports ?? []).map(put) })
  return put(rest)
}
// Find a person and their manager by id (for the details card).
function find(tree: OrgPerson, id: string, boss: OrgPerson | null = null): { p: OrgPerson; boss: OrgPerson | null } | null {
  if (tree.id === id) return { p: tree, boss }
  for (const r of tree.reports ?? []) { const f = find(r, id, tree); if (f) return f }
  return null
}

export function CompanyDirectory() {
  let $org = ORG
  let $who: string | null = null
  // The details of the chosen person, derived from $org and $who (it updates after a move too).
  const $info = $who ? find($org, $who) : null
  return <div sx={{ flex: ["row", "wrap"], gap: 3, p: 3 }}>
    <div sx={{ flex: "col" }} style={{ flex: "1 1 32rem", minWidth: "0" }}>
      <OrgChart data={() => $org} depth={2} bind:selected={$who} onMove={(id, to) => { $org = moveUnder($org, id, to) }} />
    </div>
    {/* The details card: a March Card, so it matches the theme. */}
    <Card style={{ flex: "0 1 16rem" }}>
      {() => ($info
        ? <div sx={{ flex: "col", gap: 2 }}>
          <strong>{$info.p.name}</strong>
          <span>{$info.p.title}</span>
          {$info.p.team ? <Badge>{$info.p.team}</Badge> : null}
          <span>{$info.boss ? `Yöneticisi: ${$info.boss.name}` : "En üstteki kişi"}</span>
          <span>{`Doğrudan bağlı: ${($info.p.reports ?? []).length}`}</span>
          <Button size="sm" on:click={() => { $who = null }}>Seçimi kaldır</Button>
        </div>
        : <p>Ayrıntıları görmek için bir kişiye tıklayın ya da arayın.</p>)}
    </Card>
  </div>
}
