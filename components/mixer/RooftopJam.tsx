import { Mixer, studio, transport, emptyProject, addTrack, addClip } from "march/studio"
import { audioEngine, afxEffects } from "march/studio/audio"
import "march/afx/effects/reverb"
import { Button } from "march/ui"

// RooftopJam: a three-piece band rehearsing on a rooftop, and you are at the desk.
// A studio project (march/studio) holds one audio track per player, each with a loop from /media, and a "Gökyüzü"
// (sky) reverb bus every track sends a little into. Mixer draws one strip per track, the bus strip and the master;
// audioEngine (march/studio/audio) plays the project and feeds the LED meters. "Sıradaki solo" passes the solo from
// player to player, so you hear each one alone in turn.
// Use this pattern for any multitrack player where people should hear and balance several parts.
const BAND = [
  { id: "drums", name: "Davul", color: "cat-1", src: "/media/beat.wav" },
  { id: "keys", name: "Klavye", color: "cat-3", src: "/media/melody.wav" },
  { id: "synth", name: "Synth", color: "cat-6", src: "/media/track-c.wav" },
]

export function RooftopJam() {
  // The project is plain JSON: tracks (with colour, sends), clips (where each file plays), buses and the master.
  let p = emptyProject({ name: "Çatı provası", bpm: 120 })
  // A bus is a shared effect return: the reverb insert lives on it once, tracks send into it with a level.
  p = { ...p, buses: [{ id: "sky", name: "Gökyüzü", volume: 0.8, effects: [{ id: "reverb", params: { space: "hall" } }] }] }
  for (const m of BAND) {
    p = addTrack(p, { id: m.id, kind: "audio", name: m.name, color: m.color, volume: 0.8, sends: [{ bus: "sky", level: 0.25 }] })
    p = addClip(p, { track: m.id, start: 0, in: 0, out: 12, src: m.src })
  }
  // studio(): undo / redo and operations over the project. Mixer changes it only through s.do(...).
  const s = studio(p)
  // The engine keeps a Web Audio graph in step with the project. afxEffects builds the reverb insert from march/afx.
  const engine = audioEngine(s, { effects: afxEffects })
  // A looping 12 s transport on the audio clock; engine.play(t, tp) follows its play / pause and every loop jump.
  const tp = transport({ duration: 12, loop: true, clock: engine.clock })
  let started = false
  const toggle = () => {
    tp.toggle()
    if (!started) { started = true; void engine.play(tp.time(), tp) }
  }
  // Pass the solo on: s.group makes the two track changes one undo step.
  let turn = -1
  const nextSolo = () => {
    turn = (turn + 1) % (BAND.length + 1)
    s.group("solo", () => BAND.forEach((m, i) => s.do("updateTrack", m.id, { solo: i === turn })))
  }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button variant="primary" on:click={toggle}>{() => (tp.playing() ? "Durdur" : "Provayı başlat")}</Button>
      <Button on:click={nextSolo}>Sıradaki solo</Button>
    </div>
    {/* width="narrow" fits a small desk; inserts={false} hides the effect slots; show.arm off: nobody records here. */}
    <Mixer studio={s} engine={engine} width="narrow" inserts={false} show={{ arm: false }} />
  </div>
}
