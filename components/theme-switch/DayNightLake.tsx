// DayNightLake: the smallest fun ThemeSwitch — a little lake scene that turns from day to night with the switch. The
// switch keeps its own value here, so the page's theme is left alone: only the drawing changes.
//
// What it shows:
// - value + onChange: a light / dark of our own. With onChange given, ThemeSwitch never touches the page's theme;
//   we decide what "dark" means (here: the scene's colours).
// - The switch itself is drawn as a day sky that becomes a starry night, its thumb a sun that becomes a moon.
// - shape="drip": the new look arrives like dripping paint (a View Transition); without View Transitions, under
//   reduced motion or with motion paused it simply changes at once.
// - Accessibility: it is a Toggle (role="switch") named by labels.label.
// When to use it: a preview of something in both looks, a single card or drawing with its own day / night.
import { ThemeSwitch } from "march/animation"

export function DayNightLake() {
  let $mode: "light" | "dark" = "light"
  // The scene's colours follow our value; the SVG reads them through functions, so it redraws live.
  const night = () => $mode === "dark"
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
    <svg viewBox="0 0 320 160" role="img" aria-label={() => (night() ? "Gece göl manzarası" : "Gündüz göl manzarası")}
      style={{ width: "100%", maxWidth: "26rem", height: "auto", borderRadius: "12px", display: "block" }}>
      <rect width="320" height="160" fill={() => (night() ? "#14193a" : "#9fd8ff")} style={{ transition: "fill .6s" }} />
      {/* Sun by day, moon and stars by night. */}
      <circle cx="250" cy="40" r="18" fill={() => (night() ? "#f1f0d8" : "#ffd23f")} />
      {() => (night() ? [[40, 30], [90, 50], [150, 22], [200, 60], [290, 80]].map(([x, y]) => <circle cx={x} cy={y} r="1.6" fill="#fff" />) : null)}
      <path d="M0 110 L70 60 L130 110 L190 70 L260 110 L320 90 L320 160 L0 160Z" fill={() => (night() ? "#26305e" : "#4f9a5b")} />
      <rect y="118" width="320" height="42" fill={() => (night() ? "#1c2a55" : "#3d8fd6")} />
      <rect x="236" y="126" width="28" height="3" rx="1.5" fill={() => (night() ? "#f1f0d8" : "#ffd23f")} opacity=".6" />
    </svg>
    <ThemeSwitch value={() => $mode} onChange={(m: "light" | "dark") => { $mode = m }} shape="drip"
      labels={{ label: "Gece" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => (night() ? "Gece: yıldızlar çıktı" : "Gündüz: göl ışıl ışıl")}</p>
  </div>
}
