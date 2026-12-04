import { FocusReticle } from "march/capture"

// FocusReticleLab: every FocusReticle prop in one place, so you can see what each one changes and copy the line you
// need. FocusReticle has no other component inside.
//
// Props shown below: at, locked, hideAfter, exposure, onExposure, lockLabel, exposureLabel, exposureIcon, size, color,
// motion and class.
export function FocusReticleLab() {
  let $ev = 1
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ position: "relative", height: "12rem", background: "#223" }}>
      {/* hideAfter={0}: never fades. exposureLabel: the slider's name. size / color: the square. */}
      <FocusReticle at={{ x: 0.3, y: 0.5 }} locked lockLabel="LAB LOCK" hideAfter={0} exposure={() => $ev} onExposure={(v) => { $ev = v }}
        exposureLabel="Lab exposure" size={90} color="success" class="lab-focus" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `exposure ${$ev}`}</span>
    <div class="lab-bare" style={{ position: "relative", height: "8rem" }}>
      {/* at={null}: hidden; exposureIcon={false}: no sun; motion={false}: no landing, no fade. */}
      <FocusReticle at={null} exposureIcon={false} motion={false} />
    </div>
  </div>
}
