// TripPacking: ProfileCompletion is not only for profiles — here it is a packing meter for a weekend trip. Each item
// has a weight (how much it matters), the bar fills as you pack, and the most important missing item is highlighted.
//
// What it shows:
// - `steps` are plain data: `{ id, label, hint?, weight?, done?, action? }`. The percent is the packed weight over
//   the whole, so the passport (weight 5) counts more than the sunglasses (weight 1).
// - `onAction(step)` is the button of each open step. Here it simply marks the step done in our own list: the
//   component never changes `done` itself, the app does (so a real app can wait for the server first).
// - `variant="bar"` draws a Progress bar instead of the ring; `onComplete` runs once when everything is packed,
//   and the list folds away under a short celebration (Reset brings it back).
// When to use it: any checklist where some items matter more than others (setup steps, a move, a launch).
import { ProfileCompletion } from "march/account"
import { Button } from "march/ui"

type Step = { id: string; label: string; hint?: string; weight?: number; done?: boolean; action?: string }

const ITEMS: Step[] = [
  { id: "passport", label: "Pasaport", hint: "Kimlik de olur", weight: 5, action: "Koydum" },
  { id: "charger", label: "Şarj aleti", weight: 2, action: "Koydum" },
  { id: "jacket", label: "İnce mont", hint: "Akşamları serin", weight: 2, action: "Koydum" },
  { id: "glasses", label: "Güneş gözlüğü", weight: 1, done: true, action: "Koydum" },
]

export function TripPacking() {
  let $items: Step[] = ITEMS
  let $note = ""
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "28rem", borderRadius: "14px", background: "var(--m-surface-2)" }}>
    <ProfileCompletion variant="bar" steps={() => $items}
      labels={{ title: "Bavul hazır mı?", complete: "Bavul hazır", action: "Koydum" }}
      onAction={(s: Step) => { $items = $items.map((x) => (x.id === s.id ? { ...x, done: true } : x)) }}
      onComplete={() => { $note = "İyi yolculuklar! 🧳" }} />
    <div sx={{ flex: "row", gap: 2 }}>
      <Button size="sm" variant="ghost" on:click={() => { $items = ITEMS; $note = "" }}>Baştan</Button>
      <p sx={{ text: "sm", color: "muted" }}>{() => $note}</p>
    </div>
  </div>
}
