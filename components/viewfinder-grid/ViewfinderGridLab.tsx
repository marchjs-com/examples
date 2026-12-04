import { ViewfinderGrid } from "march/capture"

// ViewfinderGridLab: every ViewfinderGrid prop in one place, so you can see what each one changes and copy the line
// you need. ViewfinderGrid has no other component inside.
//
// Props shown below: kind, opacity, color, motion and class.
export function ViewfinderGridLab() {
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ position: "relative", height: "10rem", background: "#223" }}>
      <ViewfinderGrid kind="diagonal" opacity={0.8} color="success" motion={false} class="lab-grid" />
    </div>
  </div>
}
