import { Mixer, studio, emptyProject, addTrack, type Project, type EffectRef } from "march/studio"
import { audioEngine, afxEffects } from "march/studio/audio"
import "march/afx/effects/compressor"
import { Button } from "march/ui"

// MixerLab: every Mixer prop in one place, so you can see what each one changes and copy the line you need.
// Mixer is the mixing console of a studio (march/studio): one MixerStrip per sound track in track order and colour, a
// strip per bus and a wider master strip that stays in view while the strips scroll sideways. It never keeps its own
// values: every fader, knob and toggle writes the project through s.do(...), and a drag is one undo step.
//
// Props shown below: studio, engine, width, sends, inserts, buses, master, show, filter, insertName, onInsertClick,
// labels, motion, motions and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// A project of three audio tracks (no clips: the console works on an empty timeline too), one bus and a text track
// (a text track has no sound, so it gets no strip unless filter says so).
function project(): Project {
  let p = emptyProject({ name: "Lab" })
  p = { ...p, buses: [{ id: "fx", name: "Efekt" }] }
  p = addTrack(p, { id: "drums", kind: "audio", name: "Davul", color: "cat-1" })
  p = addTrack(p, { id: "bass", kind: "audio", name: "Bas", color: "cat-3", volume: 0.5 })
  p = addTrack(p, { id: "vox", kind: "audio", name: "Vokal", color: "cat-5", sends: [{ bus: "fx", level: 0.4 }] })
  return addTrack(p, { id: "titles", kind: "text", name: "Yazılar" })
}

export function MixerLab() {
  // 1. A full console with an engine: the meters are live once the engine plays (it is silent until then). For
  //    playback give the tracks clips (addClip with a src) and follow a transport (see RooftopJam):
  //    const tp = transport({ duration: 12, loop: true, clock: engine.clock }); tp.play(); engine.play(0, tp)
  const s = studio(project())
  const engine = audioEngine(s, { effects: afxEffects })
  let $slot = ""
  // A readout of the project, to see that the console wrote it.
  const state = () => s.project().tracks.filter((t) => t.kind === "audio")
    .map((t) => `${t.name}${t.muted ? " sessiz" : ""}${t.solo ? " solo" : ""} ${(t.effects ?? []).map((e) => e.id).join("+")}`.trim()).join(" · ")
  const addComp = (target: string, i: number, ref: EffectRef | null) => {
    $slot = `${target} ${i} ${ref ? ref.id : "boş"}`
    if (!ref && target !== "master" && target !== "fx") s.do("updateTrack", target, { effects: [...(s.project().tracks.find((t) => t.id === target)?.effects ?? []), { id: "compressor" }] })
  }
  // 2. A second studio for the compact consoles.
  const s2 = studio(project())
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="studio, engine, insertName, onInsertClick, labels">
      {/* labels: every text of the console and of its strips (mixer, tracks, buses, mute, solo, master…). */}
      <div class="lab-full"><Mixer studio={s} engine={engine} insertName={(ref) => (ref.id === "compressor" ? "Kompresör" : ref.id)} onInsertClick={addComp}
        labels={{ mixer: "Lab karıştırıcı", tracks: "Kanallar", buses: "Dönüşler", master: "Çıkış" }} /></div>
      <span class="lab-state">{state}</span>
      <span class="lab-slot">{() => $slot}</span>
      <Button size="sm" class="lab-undo" on:click={() => void s.undo()}>Geri al</Button>
    </Row>
    <Row title="width narrow, sends false, inserts false, buses false, show, motion false, class">
      {/* show turns strip parts off: { arm: false, readout: false } hides record-arm and the peak readout. */}
      <div class="lab-narrow"><Mixer studio={s2} width="narrow" sends={false} inserts={false} buses={false} show={{ arm: false, readout: false }} motion={false} class="my-desk" /></div>
    </Row>
    <Row title="filter, master false, motions">
      {/* filter picks the tracks that get a strip (default: audio and video). motions replaces or switches off the
          press spring and the solo pulse; master={false} drops the master strip. */}
      <div class="lab-filter"><Mixer studio={s2} filter={(t) => t.id === "vox"} master={false} motions={{ press: false, solo: false }} /></div>
    </Row>
  </div>
}
