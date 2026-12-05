// LivingRoomLights: a real smart-home screen — every light of the living room in a row of Dimmers, a scene bar that
// sets them all at once, and a line with the last finished change (the moment you would send it to the lamps).
//
// What it shows:
// - One Dimmer per lamp, each reading and writing its own entry of a list signal; a small local component (Lamp)
//   draws one, so the row is just a map over the list.
// - onCommit: fires once a change is finished (drag released, key pressed, on / off). Send to the real lamp here, not
//   on every pixel of a drag: that keeps the network quiet and the lamp from flickering.
// - size="lg" for the main light, "md" for the others; min keeps a lamp from going darker than it can really show.
// - The scene buttons write the same list the Dimmers read, so the pills glide to the new levels; the visitor's
//   reduced-motion setting (or motion={false}) makes them jump instead.
// When to use it: a room page in a smart-home app, a small stage light board, an office lighting panel.
import { Dimmer } from "march/home"
import { Card, Button } from "march/ui"

interface LampState { id: string; name: string; on: boolean; value: number; warmth: number; big?: boolean }

const START: LampState[] = [
  { id: "ceiling", name: "Tavan", on: true, value: 80, warmth: 40, big: true },
  { id: "reading", name: "Okuma lambası", on: true, value: 45, warmth: 10 },
  { id: "shelf", name: "Raf şeridi", on: false, value: 30, warmth: 70 },
]

// The scenes: a level per lamp (0 = off). Writing the whole list at once keeps the three Dimmers in step.
const SCENES: { name: string; levels: Record<string, number> }[] = [
  { name: "Film", levels: { ceiling: 0, reading: 15, shelf: 35 } },
  { name: "Okuma", levels: { ceiling: 40, reading: 90, shelf: 0 } },
  { name: "Temizlik", levels: { ceiling: 100, reading: 100, shelf: 100 } },
]

export function LivingRoomLights() {
  let $lamps: LampState[] = START
  let $log = "henüz yok"
  // Replace one lamp in the list (a signal wants a new array, not a mutation).
  const update = (id: string, patch: Partial<LampState>) => { $lamps = $lamps.map((l) => (l.id === id ? { ...l, ...patch } : l)) }
  // One lamp. value / on / warmth read the list and the set… callbacks write it back: this is what bind:value does
  // for a plain signal, written out by hand for one item of a list. Write the reads as plain expressions: the
  // compiler turns a prop that reads a signal into a live getter by itself.
  const Lamp = (p: { id: string }) => {
    const lamp = (): LampState => $lamps.find((l) => l.id === p.id) ?? START[0]!
    return <Dimmer label={lamp().name} room="Salon" size={lamp().big ? "lg" : "md"} min={5}
      value={lamp().value} setValue={(v: number) => update(p.id, { value: v })}
      on={lamp().on} setOn={(v: boolean) => update(p.id, { on: v })}
      warmth={lamp().warmth} setWarmth={(v: number) => update(p.id, { warmth: v })}
      onCommit={(s: { on: boolean; value: number; warmth: number }) => { $log = `${lamp().name}: ${s.on ? `%${s.value}` : "kapalı"}` }} />
  }
  return <div style={{ maxWidth: "40rem" }}>
    <Card title="Salon ışıkları">
      <div sx={{ flex: "col", gap: 3 }}>
        {/* Scenes: one press sets every lamp; a level of 0 turns the lamp off but keeps its last level for later. */}
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          {SCENES.map((sc) => <Button size="sm" variant="secondary" on:click={() => {
            $lamps = $lamps.map((l) => { const v = sc.levels[l.id] ?? 0; return v ? { ...l, on: true, value: v } : { ...l, on: false } })
            $log = `${sc.name} sahnesi`
          }}>{sc.name}</Button>)}
        </div>
        {/* The lamps, side by side; each Dimmer is a slider a keyboard user reaches with Tab. */}
        <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "end" }}>
          {START.map((l) => <Lamp id={l.id} />)}
        </div>
        {/* The last finished change, as a polite live region. */}
        <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Son değişiklik: ${$log}`}</p>
      </div>
    </Card>
  </div>
}
