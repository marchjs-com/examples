// WhoIsHere: the creative-but-minimal PresenceStack example.
//
// What it shows: the heads at the top of a shared board. Press "Biri katılsın" and a new person pops into the stack;
// "Biri ayrılsın" makes the last one shrink out; "Durum değiştir" moves someone between online, idle and away, and
// their ring cross-fades.
// When to use this pattern: any screen several people look at together (a document, a board, a call). PresenceStack
// draws the `peers` array; keep it in a signal and replace it when your presence channel says something changed.
//
// Animation: joins pop and slide in, leaves shrink out before they are removed, rings cross-fade; all on the motion
// engine, so the global speed, "Stop all" and reduced motion apply.
// Accessibility: a group named "5 people here"; each avatar is a button named "Ayşe, Online, editing"; arrow keys move.
import { PresenceStack, Button } from "march/ui"

const NAMES = ["Ayşe", "Mert", "Ece", "Can", "Deniz", "Zeynep", "Kaan", "Selin"]
const STATES = ["online", "idle", "away"] as const

export function WhoIsHere() {
  let $peers = NAMES.slice(0, 3).map((name, i) => ({ id: name, name, state: STATES[i % 3] as (typeof STATES)[number] }))
  const join = () => { const name = NAMES.find((n) => !$peers.some((p) => p.id === n)); if (name) $peers = [...$peers, { id: name, name, state: "online" }] }
  const leave = () => { $peers = $peers.slice(0, -1) }
  // Pick a random person and move them to the next state; the same object id keeps the same avatar.
  const shift = () => { const i = Math.floor(Math.random() * $peers.length); $peers = $peers.map((p, j) => (j === i ? { ...p, state: STATES[(STATES.indexOf(p.state) + 1) % 3]! } : p)) }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* max={5}: five avatars, then "+N". size="lg" for a big, friendly row. */}
    <PresenceStack peers={$peers} max={5} size="lg" />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={join}>Biri katılsın</Button>
      <Button size="sm" variant="secondary" on:click={leave}>Biri ayrılsın</Button>
      <Button size="sm" variant="ghost" on:click={shift}>Durum değiştir</Button>
    </div>
  </div>
}
