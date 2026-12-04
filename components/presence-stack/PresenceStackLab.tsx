// PresenceStackLab: the full-featured PresenceStack example; it uses every prop at least once.
//
// Props shown here: peers, presence (in a comment: a PresenceManager), max, size, layout, sort, palette, colorOf, ring,
// dot, typing, tag, more, row, following, onFollow, onPeerClick, onOpenChange, announce, labels, motion, enter, leave,
// change, appear and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PresenceStackLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: the first stack uses its own presets (enter "rise", leave "fade", change "pop"); the second turns
// motion off and skips the first-draw animation (appear={false}).
import { PresenceStack, Button } from "march/ui"

const PEOPLE = [
  { id: "a", name: "Ayşe", state: "online" as const, activity: "editing" },
  { id: "b", name: "Mert", state: "idle" as const, typing: true },
  { id: "c", name: "Ece", state: "away" as const },
  { id: "d", name: "Can", state: "online" as const, activity: "viewing" },
]

export function PresenceStackLab() {
  let $peers = PEOPLE
  let $log = ""
  let $follow: string | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The first stack (a PresenceManager would go in `presence={presence()}` instead of `peers`):
        - max=2 → "+2". size="md". layout="stack". sort: present people first.
        - palette / colorOf: colours (colorOf wins for Ayşe). ring, dot, typing, tag: the parts, all on.
        - more: our own "+N" text. row: our own row in the "+N" list.
        - following / onFollow / onPeerClick / onOpenChange: events, logged below. announce: joins and leaves are read.
        - labels: own texts. enter / leave / change: animation presets. class: on the root. */}
    <PresenceStack class="lab-stack" peers={$peers} max={2} size="md" layout="stack" sort palette={["cat-1", "cat-3"]}
      colorOf={(p: { id: string }) => (p.id === "a" ? "brand-pink" : undefined)} ring dot typing tag
      more={(n: number) => <span class="lab-more">+{n}</span>} row={(p: { name: string }) => <div class="lab-row">{p.name}</div>}
      following={$follow} onFollow={(p: { id: string } | null) => { $follow = p?.id ?? null; $log = `follow:${$follow}` }}
      onPeerClick={(p: { id: string }) => $log = `click:${p.id}`} onOpenChange={(o: boolean) => $log = `open:${o}`} announce
      labels={{ online: "Burada", group: (n: number) => `${n} kişi burada` }} enter="rise" leave="fade" change="pop" />
    {/* The second stack: a row with names, no ring / dot / typing / tag parts, no "+N", motion off, no first-draw animation. */}
    <PresenceStack class="lab-row-layout" peers={$peers} layout="row" size="sm" ring={false} dot={false} typing={false} tag={false} more={false}
      motion={false} appear={false} />
    <Button size="sm" variant="ghost" class="lab-leave" on:click={() => $peers = $peers.slice(1)}>İlk kişi ayrılsın</Button>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{$log}</span>
  </div>
}
