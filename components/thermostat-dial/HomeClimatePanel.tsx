// HomeClimatePanel: a realistic smart-home screen. Three rooms share one panel: pick a room, the dial shows that room's
// target and its temperature now, and every finished change is "sent" to the heating system with onCommit.
//
// What it shows:
// - One dial for many rooms: bind:value / bind:mode hold the chosen room's target and mode (copied in when you pick a
//   room), and onCommit writes the finished change back into that room's record. onCommit fires once per gesture (drag released, a key, − / +, a mode press), not on every pixel,
//   so it is the right place to call your heating system's API.
// - current: each room's own sensor reading; the status line under the dial says "Heating to 22,5°" in words.
// - thermostatAction(mode, target, current) gives the same word ("heating", "cooling", "holding", "off") for our own
//   room list, so the summary chips agree with the dial.
// - The dial is a slider for screen readers ("22,5°, Şimdi 20°"); the mode switch is a named radio group.
// When to use it: home automation dashboards, hotel room panels, office climate screens.
import { ThermostatDial, thermostatAction, type ThermostatMode } from "march/home"
import { Segmented, Badge, Card } from "march/ui"

interface Room { id: string; name: string; target: number; now: number; mode: ThermostatMode }

// Invented sensor data: each room has its own target, reading and mode.
const START: Room[] = [
  { id: "salon", name: "Salon", target: 22, now: 20.5, mode: "heat" },
  { id: "yatak", name: "Yatak odası", target: 19, now: 19.2, mode: "auto" },
  { id: "calisma", name: "Çalışma odası", target: 23, now: 26, mode: "cool" },
]

// The word for a room's action, for the chips (our own Turkish).
const ACTION: Record<string, string> = { heating: "Isıtıyor", cooling: "Soğutuyor", holding: "Sabit", off: "Kapalı" }
const TONE: Record<string, "warn" | "info" | "success" | "neutral"> = { heating: "warn", cooling: "info", holding: "success", off: "neutral" }

export function HomeClimatePanel() {
  let $rooms: Room[] = START
  let $roomId = "salon"
  let $log = "Henüz bir değişiklik gönderilmedi."
  // The dial's own two values; picking a room copies that room's values in.
  let $target = START[0]!.target
  let $mode: ThermostatMode = START[0]!.mode
  const pick = (id: string | null) => {
    const r = $rooms.find((x) => x.id === id)
    if (!r) return
    $roomId = r.id
    $target = r.target
    $mode = r.mode
  }
  const room = (): Room => $rooms.find((r) => r.id === $roomId) ?? START[0]!
  // onCommit: store the finished change on the room and pretend to send it to the boiler.
  const save = (s: { value: number; mode: ThermostatMode }) => {
    $rooms = $rooms.map((r) => (r.id === $roomId ? { ...r, target: s.value, mode: s.mode } : r))
    $log = `${room().name}: hedef ${s.value}°, kip ${s.mode} sisteme gönderildi.`
  }
  return <div style={{ maxWidth: "34rem" }}>
    <Card title="Ev iklimi">
      <div sx={{ flex: "col", gap: 3 }}>
        {/* The room picker: a Segmented radio group, one option per room. */}
        <Segmented aria-label="Oda" value={$roomId} onChange={pick} options={START.map((r) => ({ value: r.id, label: r.name }))} />
        {/* Summary chips: thermostatAction gives the same verdict the dial shows, for every room at once. */}
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          {() => $rooms.map((r) => {
            const a = thermostatAction(r.mode, r.target, r.now)
            return <Badge tone={TONE[a] ?? "neutral"}>{`${r.name}: ${ACTION[a]} · ${r.now}°`}</Badge>
          })}
        </div>
        {/* The dial: bind:value / bind:mode follow the picked room; current is that room's sensor (a function, so it
            follows the room too); onCommit writes the finished change back. labels.label names the slider per room. */}
        <div style={{ display: "grid", justifyItems: "center" }}>
          <ThermostatDial bind:value={$target} bind:mode={$mode} current={() => room().now} onCommit={save}
            labels={{ label: "Oda termostatı" }} />
        </div>
        <p sx={{ text: "sm", color: "muted" }} role="status">{() => $log}</p>
      </div>
    </Card>
  </div>
}
