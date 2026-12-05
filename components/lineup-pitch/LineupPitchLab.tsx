// LineupPitchLab: the full-featured LineupPitch example; it uses every prop at least once.
//
// Props shown here: players + setPlayers (through bind:players), formation + setFormation (through bind:formation),
// formations, color, selected + setSelected (through bind:selected), editable, onPlayer, labels (label, formation,
// captain, player, goalkeeper, defender, midfielder, forward, swap), motion and class. formationSpots() is used for
// our own line count.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// LineupPitchLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { LineupPitch, formationSpots, type LineupPlayer } from "march/sports"
import { Segmented, Toggle, Button } from "march/ui"

// The eleven: the goalkeeper first, then defence to attack, each line from the start side.
const ELEVEN: LineupPlayer[] = [
  { number: 1, name: "Barış" }, { number: 2, name: "Onur" }, { number: 4, name: "Serkan", captain: true }, { number: 5, name: "Emre" },
  { number: 3, name: "Alper" }, { number: 6, name: "Volkan" }, { number: 8, name: "Taner" }, { number: 10, name: "Cem" },
  { number: 7, name: "Kaan" }, { number: 9, name: "Kerem" }, { number: 11, name: "Ozan" },
]

export function LineupPitchLab() {
  // Everything the panel changes, as signals.
  let $players: LineupPlayer[] = ELEVEN
  let $formation = "4-3-3"
  let $selected: number | null = null
  let $color = "brand-blue"
  let $editable = true
  let $still = false
  let $last = "—"
  // formationSpots: the places a formation gives (x, y in 0–100 and the line); handy for your own drawings.
  const lines = (): number => new Set(formationSpots($formation).map((s) => s.line)).size
  return <div class="lab-lineup-root" sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "30rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Forma rengi" bind:value={$color}
        options={[{ value: "brand-blue", label: "Mavi" }, { value: "brand-orange", label: "Turuncu" }, { value: "brand-green", label: "Yeşil" }]} />
      <Toggle label="Takas" bind:value={$editable} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $formation = "3-5-2" }}>Üçlü savunmaya geç</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `diziliş: ${$formation} (${lines()} hat) · seçili: ${$selected ?? "yok"} · son basılan: ${$last}`}</p>
    <p sx={{ text: "sm", color: "muted" }}>{() => `sıra: ${$players.map((p) => p.number).join(",")}`}</p>
    {/* The props, group by group:
        - bind:players: the lineup; with editable, pressing two players swaps them and writes the list back here.
        - bind:formation + formations: the picker above the pitch offers our list and writes the choice back.
        - color: the shirts' theme colour token. bind:selected: the pressed player's number (or null).
        - onPlayer: every press, with the player (here: our "son basılan" line).
        - labels: every text; player(p, role) is each shirt's accessible name; swap names the swap state.
        - motion: false / "none" makes players jump to new places instead of gliding; reduced motion does the same.
        - class: our class on the root (the tests find the pitch by it).
        Keyboard: one shirt is in the Tab order, the arrow keys move between shirts, Enter / Space presses. */}
    <LineupPitch class="lab-lineup" bind:players={$players} bind:formation={$formation}
      formations={["4-4-2", "4-3-3", "4-2-3-1", "3-5-2"]} color={() => $color} bind:selected={$selected}
      editable={() => $editable} onPlayer={(p: LineupPlayer) => { $last = p.name }}
      motion={() => ($still ? "none" : true)}
      labels={{
        label: "Laboratuvar kadrosu", formation: "Diziliş", captain: "Kaptan",
        goalkeeper: "Kaleci", defender: "Defans", midfielder: "Orta saha", forward: "Forvet",
        player: (p: LineupPlayer, role: string) => `${p.number} ${p.name}, ${role}${p.captain ? ", Kaptan" : ""}`,
        swap: (name: string) => `${name} ile yer değiştir`,
      }} />
    <Button size="sm" variant="ghost" on:click={() => { $players = ELEVEN; $formation = "4-3-3"; $selected = null; $last = "—" }}>Kadroyu sıfırla</Button>
  </div>
}
