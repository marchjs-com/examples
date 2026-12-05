// SleepyFriends: the smallest fun WorldClock — "can I call my friends right now?". Each friend lives in another city;
// the flip cards show their time, a sun or a moon says whether it is day or night there, and the night cards dim.
//
// What it shows:
// - `zones` takes plain time zones ("Asia/Tokyo") or { zone, label } objects; the label replaces the city's name, so
//   here every card is named after a friend.
// - variant="flip": flip cards (FlipClock) instead of the default analog dials.
// - The difference line ("+6 h", "−8 h · Dün") is counted from your own zone; `labels` gives its words in Turkish.
// - The clocks tick only while they are on screen; with reduced motion the cards switch without flipping.
// When to use it: any small "where is everyone" widget: friends, family abroad, a gaming group.
import { WorldClock, type WorldZone } from "march/time"

// Typed as WorldZone[] so the { zone, label } objects keep their shape.
const FRIENDS: WorldZone[] = [
  { zone: "Europe/Berlin", label: "🎸 Deniz · Berlin" },
  { zone: "Asia/Tokyo", label: "🍣 Aiko · Tokyo" },
  { zone: "America/Los_Angeles", label: "🏄 Sam · Los Angeles" },
]

export function SleepyFriends() {
  return <div sx={{ flex: "col", gap: 2 }}>
    <p sx={{ text: "sm", color: "muted" }}>Ay simgesi olan arkadaşın şu an büyük ihtimalle uyuyor; sabahı bekle.</p>
    {/* labels: our own words for the difference line and the sun / moon titles; `label` names the list for screen
        readers. seconds={false}: hours and minutes are enough for "is it too late to call?". */}
    <WorldClock variant="flip" zones={FRIENDS} seconds={false}
      labels={{ same: "Aynı saat", tomorrow: "Yarın", yesterday: "Dün", day: "Gündüz", night: "Gece", label: "Arkadaşlarımın saati" }} />
  </div>
}
