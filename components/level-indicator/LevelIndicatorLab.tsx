import { LevelIndicator } from "march/capture"

// LevelIndicatorLab: every LevelIndicator prop in one place, so you can see what each one changes and copy the line
// you need. LevelIndicator uses Button for its device start button.
//
// Props shown below: roll, pitch, tolerance, source, startLabel, label, color, motion and class.
export function LevelIndicatorLab() {
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ position: "relative", height: "10rem", background: "#223" }}>
      {/* label: our own spoken text; pitch: the dot; color: the level colour. */}
      <LevelIndicator roll={12} pitch={-5} tolerance={1} label={(r, level) => (level ? "Straight" : `Tilted ${Math.round(r)}`)} color="success" class="lab-level" />
    </div>
    <div class="lab-bare" style={{ position: "relative", height: "8rem", background: "#223" }}>
      {/* roll within the tolerance: level. motion={false}: no smoothing, no glow. */}
      <LevelIndicator roll={0.5} motion={false} />
    </div>
  </div>
}
