// LostBird: the smallest fun DeviceCompass — a little bird has lost its flock, which flew south for the winter. Turn
// the compass (drag around the dial, or focus it and use the arrow keys) until the guide line says it is on course;
// then the bird takes off.
//
// What it shows:
// - source="demo": a drawn stand-in, so it works on a laptop. Until you touch it, it drifts slowly (still under
//   reduced motion); arrows turn it 2° (Shift 10°), Page Up / Down 45°, Home faces north.
// - bearing: a direction to face (180 = south). The dial marks it and a polite status line says "Turn 40° right",
//   then "On course".
// - tolerance: how many degrees count as on course; onHeading(heading) gives you the live heading for your own logic.
// - labels.turn / labels.onCourse: the guide line in our own words.
// When to use it: a game, a tutorial, or any compass UI you want to try without a phone.
import { DeviceCompass, turnTo } from "march/device"

export function LostBird() {
  // The heading reported by onHeading; turnTo gives the shortest turn to the south (−180 … 180).
  let $heading = 0
  const flying = () => Math.abs(turnTo($heading, 180)) <= 8
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
    {/* The bird: an emoji that hops when it is on course. Its words change too, so colour/motion is not the only sign. */}
    <span role="img" aria-label="Kuş" style={() => ({ fontSize: "3rem", transition: "transform .4s", transform: flying() ? "translateY(-12px) scale(1.2)" : "none" })}>🐦</span>
    <p sx={{ text: "sm" }}>{() => (flying() ? "Sürüyü gördüm! Güneye uçuyorum!" : "Sürüm güneye gitti… hangi yöne uçayım?")}</p>
    <DeviceCompass source="demo" bearing={180} tolerance={8} size={200} color="brand-orange"
      onHeading={(h: number) => { $heading = h }}
      labels={{
        onCourse: "Tam güney, uç!",
        turn: (deg: number, side: "left" | "right") => `${deg}° ${side === "right" ? "sağa" : "sola"} dön`,
      }} />
  </div>
}
