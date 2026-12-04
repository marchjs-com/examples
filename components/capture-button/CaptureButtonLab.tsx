import { CaptureButton } from "march/capture"

// CaptureButtonLab: every CaptureButton prop in one place, so you can see what each one changes and copy the line you
// need. CaptureButton is a native button (no other component inside).
//
// Props shown below: mode, recording, progress, onCapture, onRecordStart, onRecordEnd, holdMs, burstInterval,
// disabled, size, label, color, motion and class.
export function CaptureButtonLab() {
  let $rec = false
  let $count = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ background: "#111", padding: "1rem", borderRadius: "1rem" }}>
      {/* - mode="video" + recording: controlled; progress: the arc (0–1). color: the record colour token. */}
      <CaptureButton mode="video" recording={() => $rec} progress={0.4} onRecordStart={() => { $rec = true }} onRecordEnd={() => { $rec = false }}
        holdMs={250} size="sm" label="Lab record" color="brand-blue" class="lab-shutter" />
      {/* mode="burst": photos while held, every burstInterval ms. */}
      <CaptureButton mode="burst" burstInterval={200} onCapture={() => { $count++ }} label="Burst" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `recording: ${$rec} · burst: ${$count}`}</span>
    <div class="lab-bare">
      {/* disabled: cannot be pressed; motion={false}: no squash, no morph. */}
      <CaptureButton disabled motion={false} onCapture={() => {}} />
    </div>
  </div>
}
