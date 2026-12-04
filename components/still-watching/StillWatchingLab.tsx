import { StillWatching } from "march/video"

// StillWatchingLab: every StillWatching prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: player, open, title, image, onContinue, onExit, labels, motion and class.
const Box = (props: { children?: unknown }) => <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", overflow: "hidden" }}>{props.children}</div>

export function StillWatchingLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <span class="lab-own"><Box><StillWatching open title="Lab" image="/media/cover-1.jpg" onContinue={() => { $log = "devam" }} onExit={() => { $log = "çık" }}
      labels={{ question: (t) => `${t} hâlâ açık mı?`, continue: "Evet", exit: "Hayır" }} /></Box></span>
    {/* no title (the general question), no image, motion off, own class */}
    <span class="lab-plain"><Box><StillWatching open motion={false} class="my-still" /></Box></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
  </div>
}
