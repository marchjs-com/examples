import { Mixer, studio, transport, emptyProject, addTrack, addClip, type EffectRef } from "march/studio"
import { audioEngine, afxEffects } from "march/studio/audio"
import "march/afx/effects/compressor"
import "march/afx/effects/reverb"
import "march/afx/effects/delay"
import { Button } from "march/ui"

// PodcastMixdown: the final mix of a podcast episode before it is published.
// Three tracks (host, guest, a quiet music bed), a "Oda" (room) reverb bus and a master with its limiter on. Pressing an
// insert slot opens a small effect picker for that channel: choose an effect to add it, or remove the one you pressed.
// Every change is a studio operation, so "Geri al" / "Yinele" walk through the mix history.
// Use this pattern in a recording or podcast app where a producer balances voices and music and adds effects per channel.
const FX = [{ id: "compressor", name: "Kompresör" }, { id: "reverb", name: "Yankı" }, { id: "delay", name: "Eko" }]

export function PodcastMixdown() {
  let p = emptyProject({ name: "Bölüm 12", bpm: 100 })
  p = { ...p, buses: [{ id: "room", name: "Oda", volume: 0.6, effects: [{ id: "reverb", params: { space: "room" } }] }], master: { limiter: true } }
  p = addTrack(p, { id: "host", kind: "audio", name: "Sunucu", color: "cat-2", effects: [{ id: "compressor", params: { threshold: -22, ratio: 3 } }] })
  p = addTrack(p, { id: "guest", kind: "audio", name: "Konuk", color: "cat-4", pan: 0.15, sends: [{ bus: "room", level: 0.15 }] })
  p = addTrack(p, { id: "music", kind: "audio", name: "Müzik", color: "cat-7", volume: 0.25 })
  p = addClip(p, { track: "host", start: 0, in: 0, out: 7, src: "/media/podcast-1.wav" })
  p = addClip(p, { track: "guest", start: 3, in: 0, out: 4.3, src: "/media/voice.wav" })
  p = addClip(p, { track: "music", start: 0, in: 0, out: 9, src: "/media/track-a.wav" })
  const s = studio(p)
  const engine = audioEngine(s, { effects: afxEffects })
  const tp = transport({ duration: 9, loop: true, clock: engine.clock })
  let started = false
  const toggle = () => { tp.toggle(); if (!started) { started = true; void engine.play(tp.time(), tp) } }

  // The slot that was pressed: target is a track id, a bus id or "master"; ref is null for the empty "+" slot.
  let $pick: { target: string; index: number; ref: EffectRef | null } | null = null
  // Write a channel's insert list through the studio: tracks with updateTrack, buses and the master with patch.
  const setFx = (target: string, list: EffectRef[]) => {
    const cur = s.project()
    if (target === "master") s.do("patch", { master: { ...cur.master, effects: list } })
    else if (cur.buses.some((b) => b.id === target)) s.do("patch", { buses: cur.buses.map((b) => (b.id === target ? { ...b, effects: list } : b)) })
    else s.do("updateTrack", target, { effects: list })
  }
  const own = (target: string): EffectRef[] => {
    const cur = s.project()
    return (target === "master" ? cur.master.effects : (cur.tracks.find((t) => t.id === target) ?? cur.buses.find((b) => b.id === target))?.effects) ?? []
  }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button variant="primary" on:click={toggle}>{() => (tp.playing() ? "Durdur" : "Dinle")}</Button>
      <Button variant="ghost" on:click={() => void s.undo()}>Geri al</Button>
      <Button variant="ghost" on:click={() => void s.redo()}>Yinele</Button>
    </div>
    {/* insertName turns an effect id into the slot's text; onInsertClick tells which channel and slot was pressed. */}
    <Mixer studio={s} engine={engine} show={{ arm: false }} insertName={(ref) => FX.find((f) => f.id === ref.id)?.name ?? ref.id}
      onInsertClick={(target, index, ref) => { $pick = { target, index, ref } }} />
    {() => $pick && <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {$pick.ref
        ? <Button on:click={() => { setFx($pick!.target, own($pick!.target).filter((_, i) => i !== $pick!.index)); $pick = null }}>Efekti kaldır</Button>
        : FX.map((f) => <Button size="sm" on:click={() => { setFx($pick!.target, [...own($pick!.target), { id: f.id }]); $pick = null }}>{f.name} ekle</Button>)}
      <Button variant="ghost" size="sm" on:click={() => { $pick = null }}>Vazgeç</Button>
    </div>}
  </div>
}
