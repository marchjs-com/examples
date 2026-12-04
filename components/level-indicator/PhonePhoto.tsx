import { LevelIndicator } from "march/capture"

// PhonePhoto: a straight horizon on a phone. source="device" reads the motion sensors itself (iOS asks on the start
// button's press); the dot shows the forward tilt too.
// Real-life use: real estate photos, product shots, a straight shelf picture.
export function PhonePhoto() {
  return <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", background: "#223" }}>
    <LevelIndicator source="device" pitch tolerance={2} startLabel="Use the phone's sensors" />
  </div>
}
