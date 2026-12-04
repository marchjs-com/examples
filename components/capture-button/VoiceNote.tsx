import { CaptureButton } from "march/capture"
import { onFrame } from "march/motion"

// VoiceNote: a "hold to record" button for a chat app. A short tap does nothing harmful (onCapture), holding records:
// the disc turns into a square and the ring fills toward the 30-second limit. The time runs on the motion clock.
// Real-life use: voice messages, video replies, walkie-talkie style apps.
export function VoiceNote() {
  let $rec = false
  let $secs = 0
  const stop = onFrame((_t: number, dt: number) => { if ($rec) $secs = Math.min(30, $secs + dt / 1000) })
  return <div sx={{ flex: "col", gap: 2, align: "center" }}>
    <div style={{ background: "#111", padding: "1.5rem", borderRadius: "1rem" }}>
      <CaptureButton mode="hold" size="lg" recording={() => $rec} progress={() => ($rec ? $secs / 30 : null)} label="Hold to talk"
        onCapture={() => {}} onRecordStart={() => { $secs = 0; $rec = true }} onRecordEnd={() => { $rec = false }} />
    </div>
    <span sx={{ text: "sm", color: "muted" }}>{() => ($rec ? `recording ${$secs.toFixed(1)} s` : `last note ${$secs.toFixed(1)} s`)}</span>
  </div>
}
