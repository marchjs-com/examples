import { MixerStrip } from "march/studio"
import { onCleanup } from "march"

// OnAirMic: the microphone channel of a late-night radio show, with an "ON AIR" sign above it.
// MixerStrip is used controlled here: no studio, no engine, just values and callbacks. The fader writes $vol, the mute
// toggle writes $muted, and the meter is fed by `level` (a pretend voice that wobbles a few times a second, scaled by
// the fader). When the mic is muted the sign goes dark and the meter drops.
// Use this pattern when a strip drives your own state (a call app, a game's audio settings) instead of a studio project.
export function OnAirMic() {
  // Linear gain: 1 is 0 dB (unity), 0.5 is about -6 dB.
  let $vol = 0.7
  let $muted = false
  // A fake voice level, 0..1, refreshed eight times a second; a real app passes `source` (a microphone) instead.
  let $voice = 0
  const timer = setInterval(() => { $voice = 0.35 + Math.random() * 0.5 }, 125)
  onCleanup(() => clearInterval(timer))
  const dB = () => ($vol > 0 ? `${Math.round(20 * Math.log10($vol))} dB` : "-∞ dB")
  return <div sx={{ flex: ["row", "center"], gap: 4, p: 4 }}>
    <div sx={{ flex: "col", gap: 2 }}>
      {/* The sign: lit red while on air, dark while muted. */}
      <span style={() => ({ padding: "6px 14px", borderRadius: "8px", fontWeight: "800", letterSpacing: "0.1em",
        background: $muted ? "transparent" : "#e11d48", color: $muted ? "var(--m-muted)" : "#fff", border: "2px solid #e11d48" })}>
        {() => ($muted ? "OFF AIR" : "ON AIR")}
      </span>
      <span sx={{ text: "sm", color: "muted" }}>{() => `Mikrofon ${dB()}`}</span>
    </div>
    {/* name and color: the channel's title and stripe (a theme token or any CSS colour).
        volume / onVolumeChange and muted / onMuteChange: the controlled pairs.
        level: the meter without an engine, here two channels [left, right].
        show: this mic has no pan, sends, inserts, solo or record-arm. */}
    <MixerStrip name="Mikrofon 1" color="#e11d48" volume={() => $vol} onVolumeChange={(v) => { $vol = v }}
      muted={() => $muted} onMuteChange={(on) => { $muted = on }}
      level={() => ($muted ? [0, 0] : [$voice * $vol, $voice * $vol * 0.9])}
      show={{ pan: false, sends: false, inserts: false, solo: false, arm: false }} />
  </div>
}
