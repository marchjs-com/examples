import { MixerStrip, studio, transport, emptyProject, addTrack, addClip } from "march/studio"
import { audioEngine, afxEffects } from "march/studio/audio"
import "march/afx/effects/reverb"
import { Button } from "march/ui"

// GuestMicChannel: the guest's channel in a podcast recording app, next to the master output.
// The strip is bound to a studio track (studio + track): it reads the track's fader, pan, mute, solo, record-arm and
// sends from the project and writes every change through studio operations, so a fader drag is one undo step. The
// engine (march/studio/audio) feeds its meter and lets you hear a drag while it moves. The master strip (studio +
// master) has the limiter toggle instead of solo and record-arm.
// Use this pattern when a screen shows one or two channels of a larger project (a recorder, a call booth, an editor's
// inspector) and must stay in step with the rest of the app.
export function GuestMicChannel() {
  let p = emptyProject({ name: "Kayıt" })
  p = { ...p, buses: [{ id: "room", name: "Oda", effects: [{ id: "reverb", params: { space: "room" } }] }], master: { limiter: true } }
  p = addTrack(p, { id: "guest", kind: "audio", name: "Konuk", color: "cat-4", volume: 0.8, sends: [{ bus: "room", level: 0.2 }] })
  p = addClip(p, { track: "guest", start: 0, in: 0, out: 4.3, src: "/media/voice.wav" })
  const s = studio(p)
  const engine = audioEngine(s, { effects: afxEffects })
  const tp = transport({ duration: 4.5, loop: true, clock: engine.clock })
  let started = false
  const toggle = () => { tp.toggle(); if (!started) { started = true; void engine.play(tp.time(), tp) } }
  const guest = () => s.project().tracks[0]!
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button variant="primary" on:click={toggle}>{() => (tp.playing() ? "Durdur" : "Konuğu dinle")}</Button>
      <Button variant="ghost" on:click={() => void s.undo()}>Geri al</Button>
      {/* The project is the truth: this line reads it, not the strip. */}
      <span sx={{ text: "sm", color: "muted" }}>{() => (guest().armed ? "Kayda hazır" : "Kayıt kapalı") + (guest().muted ? " · sessiz" : "")}</span>
    </div>
    <div sx={{ flex: "row", gap: 3 }}>
      {/* labels: our own short letters and spoken names for the toggles. inserts hidden: effects live in another panel. */}
      <MixerStrip studio={s} track="guest" engine={engine} show={{ inserts: false }}
        labels={{ armShort: "K", arm: "Kayda hazırla", muteShort: "S", mute: "Sustur" }} />
      <MixerStrip studio={s} master engine={engine} show={{ inserts: false }} labels={{ master: "Yayın çıkışı" }} />
    </div>
  </div>
}
