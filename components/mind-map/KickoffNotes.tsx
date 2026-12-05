// KickoffNotes: a real-life MindMap. A project kick-off meeting captured as a map, with a read-only switch for sharing
// and an outline of the same tree beside it.
//
// What it shows and why:
// - One source of truth: $plan is the tree. The map edits it (bind:value) and the outline under it is plain text built
//   from the same tree, so what you would paste into an e-mail matches the map exactly.
// - readonly: for the shared view nobody should edit by accident; folding, the arrows and zoom keep working.
// - sides="right": a meeting agenda reads top to bottom, so every branch grows to the inline end (mirrored in RTL).
// - onSelect: the map reports the focused topic; we show it as "Şu an" so a presenter can follow along.
// - A topic's `collapsed: true` starts that branch folded; its badge says how many topics it hides.
// Adapt it: save $plan to your API in an effect, or load it from there into a signal before rendering.
import { MindMap, type MindNode } from "march/workspace"
import { Toggle, CodeView } from "march/ui"

const KICKOFF: MindNode = { id: "kick", text: "Mobil uygulama açılış toplantısı", children: [
  { id: "goal", text: "Hedefler", children: [{ id: "g1", text: "Mart sonunda beta" }, { id: "g2", text: "Mağaza puanı 4,5+" }] },
  { id: "team", text: "Ekip", children: [{ id: "t1", text: "2 iOS, 2 Android" }, { id: "t2", text: "1 tasarımcı" }] },
  { id: "risk", text: "Riskler", collapsed: true, children: [{ id: "r1", text: "Ödeme entegrasyonu" }, { id: "r2", text: "Bildirim izinleri" }] },
  { id: "next", text: "Sonraki adımlar", children: [{ id: "n1", text: "Tasarım sprinti" }, { id: "n2", text: "API sözleşmesi" }] },
] }

// The tree as an indented outline (two spaces per level, a dash before each topic).
function outline(n: MindNode, depth = 0): string {
  return [`${"  ".repeat(depth)}- ${n.text}`, ...(n.children ?? []).map((c) => outline(c, depth + 1))].join("\n")
}

export function KickoffNotes() {
  let $plan = KICKOFF
  let $locked = false
  let $now = ""
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      {/* Toggle, not a raw checkbox: it is March's switch with its label and keyboard built in. */}
      <Toggle bind:value={$locked} label="Paylaşım görünümü (salt okunur)" />
      <span sx={{ text: "sm", color: "muted" }}>{() => ($now ? `Şu an: ${$now}` : "")}</span>
    </div>
    <MindMap bind:value={$plan} readonly={() => $locked} sides="right" onSelect={(n) => { $now = n.text }} />
    {/* The outline: CodeView shows preformatted text with a copy button (no raw <pre>). */}
    <CodeView code={() => outline($plan)} lang="markdown" />
  </div>
}
