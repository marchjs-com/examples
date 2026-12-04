import { Tuner, type NoteInfo } from "march/studio"
import { Card, Badge } from "march/ui"

// GuitarSetup: the tuning step of a guitar lesson app.
// The student tunes each open string with the microphone; every string that has been in tune once gets a check, and
// the lesson can start when all six are done. The band plays at A4 = 442 Hz, so the reference is set to it.
// Use this pattern when tuning is a step in a flow: listen with onInTune and keep your own list of what is done.
const STRINGS = [40, 45, 50, 55, 59, 64]
const NAMES = ["Mi2", "La2", "Re3", "Sol3", "Si3", "Mi4"]

export function GuitarSetup() {
  // Which strings (MIDI notes) have been in tune at least once.
  let $tuned: number[] = []
  return <Card sx={{ p: 4 }} style={{ maxWidth: "30rem" }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <span sx={{ text: "bold" }}>1. adım: gitarını akort et</span>
      {/* source is left out: Tuner listens to the microphone and asks for permission when Start is pressed (a denied
          microphone is shown and announced). instrument="guitar" picks the nearest of the six open strings.
          a4={442}: the band's reference. tolerance={3}: a little stricter than the default ±5 cents.
          onInTune(note) gets the note that became in tune: note.midi is the string. */}
      <Tuner instrument="guitar" a4={442} tolerance={3} names="solfege" parts={{ instruments: false }}
        onInTune={(n: NoteInfo) => { if (!$tuned.includes(n.midi)) $tuned = [...$tuned, n.midi] }} />
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        {STRINGS.map((m, i) => <Badge tone={() => ($tuned.includes(m) ? "success" : "neutral")}>{() => `${NAMES[i]} ${$tuned.includes(m) ? "✓" : "…"}`}</Badge>)}
      </div>
      <span sx={{ text: "sm", color: "muted" }}>{() => ($tuned.length === 6 ? "Hepsi tamam: derse başlayabilirsin." : `${$tuned.length} / 6 tel akortlu`)}</span>
    </div>
  </Card>
}
