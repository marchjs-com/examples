import { MixerStrip, studio, emptyProject, addTrack } from "march/studio"

// MixerStripLab: every MixerStrip prop in one place, so you can see what each one changes and copy the line you need.
// MixerStrip is one channel of a mixing console: name and colour, an LED meter, a dB fader with a unity mark, a pan
// knob, mute / solo / record-arm toggles, send knobs, insert slots and a peak-hold readout. Use it controlled (values
// and callbacks) or bound to a studio track, bus or the master (studio + track | bus | master).
//
// Props shown below: name, color, volume, pan, muted, solo, armed, sends, inserts, insertName, insertSlots, level,
// master, limiter, studio, track, width, show, floor, ceiling, labels, motion, motions, class and the events
// onVolumeChange, onVolumeCommit, onPanChange, onMuteChange, onSoloChange, onArmChange, onLimiterChange,
// onSendChange, onInsertClick, onInsertBypass, onPeakReset. (`engine` and `source` feed a live meter; see GuestMicChannel.)
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>
const db = (v: number) => (v > 0 ? `${Math.round(20 * Math.log10(v))} dB` : "-∞ dB")

export function MixerStripLab() {
  // 1. Controlled: our own state, written back by the callbacks.
  let $vol = 1
  let $muted = false
  let $armed = false
  let $sends = [{ bus: "verb", name: "Yankı", level: 0.3 }, { bus: "echo", name: "Eko", level: 0 }]
  let $inserts = [{ id: "eq" }, { id: "comp", bypass: true }]
  let $log = ""
  // 2. Bound: a studio project with one track and two buses (the bus list becomes the send knobs).
  let p = emptyProject({ name: "Lab" })
  p = { ...p, buses: [{ id: "a", name: "A" }, { id: "b", name: "B" }] }
  const s = studio(addTrack(p, { id: "gtr", kind: "audio", name: "Gitar", color: "cat-2" }))
  const gtr = () => s.project().tracks[0]!
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="name, color, volume, muted, armed, sends, inserts, insertName, level, events">
      <div class="lab-ctl"><MixerStrip name="Vokal" color="cat-5" volume={() => $vol} muted={() => $muted} armed={() => $armed} pan={-0.25}
        sends={() => $sends} inserts={() => $inserts} insertName={(r) => r.id.toUpperCase()} level={[0.5, 0.62]}
        onVolumeChange={(v) => { $vol = v }} onVolumeCommit={(v) => { $log = `fader ${db(v)}` }} onPanChange={(v) => { $log = `pan ${v}` }}
        onMuteChange={(on) => { $muted = on }} onArmChange={(on) => { $armed = on }} onSoloChange={(on) => { $log = `solo ${on}` }}
        onSendChange={(bus, l) => { $sends = $sends.map((x) => (x.bus === bus ? { ...x, level: l } : x)) }}
        onInsertClick={(i, ref) => { $log = `yuva ${i} ${ref ? ref.id : "boş"}` }}
        onInsertBypass={(i, bypass) => { $inserts = $inserts.map((x, k) => (k === i ? { ...x, bypass } : x)); $log = `atla ${i} ${bypass}` }}
        onPeakReset={() => { $log = "tepe sıfırlandı" }} /></div>
      <span class="lab-ctl-state">{() => `${db($vol)}${$muted ? " sessiz" : ""}${$armed ? " kayıt" : ""} · ${$log}`}</span>
    </Row>
    <Row title="studio + track (bound), studio + master, limiter, onLimiterChange">
      <div class="lab-bound" sx={{ flex: "row", gap: 3 }}>
        <MixerStrip studio={s} track="gtr" />
        <MixerStrip studio={s} master onLimiterChange={(on) => { $log = `limiter ${on}` }} />
      </div>
      <span class="lab-bound-state">{() => `${gtr().name}${gtr().solo ? " solo" : ""}${gtr().muted ? " sessiz" : ""} · limiter ${s.project().master.limiter ? "açık" : "kapalı"}`}</span>
    </Row>
    <Row title="width narrow, show, insertSlots, floor, ceiling, labels, motion false, motions, class">
      {/* show hides parts; insertSlots shows three slots even when empty; floor / ceiling set the fader's dB range;
          labels: own texts (muteShort is the letter on the button, mute its spoken name). */}
      <div class="lab-small"><MixerStrip name="Bas" color="#0ea5e9" width="narrow" show={{ pan: false, readout: false, arm: false }} insertSlots={3}
        floor={-40} ceiling={12} labels={{ muteShort: "K", mute: "Kapat", solo: "Tek başına", fader: "Bas düzeyi" }}
        motion={false} motions={{ press: false, solo: false }} class="my-strip" /></div>
    </Row>
  </div>
}
