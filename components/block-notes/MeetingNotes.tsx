// MeetingNotes: a real-life BlockNotes example: meeting minutes two people write at the same time.
//
// What it shows: two editors on one march/collab room inside this page (in an app each person has one editor and the
// room is a WebSocket or a BroadcastChannel). Add an action item on the left: it appears on the right; each editor
// shows the other person's name beside the block they are in. The action items are counted from the blocks.
// When to use this pattern: shared notes, agendas, retros, a team wiki page.
//
// How it works: the shared document is `{ blocks }`: every block is a record by id with an `order` key, and each field
// merges on its own, so two people editing different blocks never overwrite each other. Undo (Ctrl+Z) takes back only
// your own edits. memoryRoom({ latency }) connects the two replicas with a delay so you can see the sync; swap it for
// broadcastTransport("minutes") or socketTransport(ws) in a real app.
//
// Animation: blocks added by the other person rise in on your side too; all on the motion engine.
import { BlockNotes, type Block } from "march/office"
import { createCollab, memoryRoom } from "march/collab"
import { Badge } from "march/ui"

const AGENDA = `# Haftalık ekip toplantısı

## Gündem

1. Yeni sürüm tarihi
2. Destek talepleri

## Kararlar

- [ ] Sürüm notlarını Ayşe yazacak
`

export function MeetingNotes() {
  const room = memoryRoom({ latency: 140 })
  const ayse = createCollab({ base: { blocks: {} }, transport: room.join(), name: "Ayşe", color: "brand-blue" })
  const mert = createCollab({ base: { blocks: {} }, transport: room.join(), name: "Mert", color: "brand-orange" })
  // The left editor reports its blocks; we count the open action items (to-dos that are not ticked).
  let $blocks: Block[] = []
  const open = () => $blocks.filter((b) => b.type === "todo" && !b.checked).length
  return <div sx={{ flex: "col", gap: 3 }}>
    <Badge tone={() => (open() ? "warn" : "success")}>{() => `${open()} açık iş`}</Badge>
    <div sx={{ cols: 2, gap: 4 }}>
      {/* Ayşe's editor seeds the empty room with the agenda; onChange keeps our copy for the counter. */}
      <BlockNotes collab={ayse} markdown={AGENDA} onChange={(b) => $blocks = b} />
      {/* Mert's editor joins the same room and gets the page from Ayşe's replica. */}
      <BlockNotes collab={mert} />
    </div>
  </div>
}
