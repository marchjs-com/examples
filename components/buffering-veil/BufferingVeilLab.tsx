import { BufferingVeil } from "march/video"

// BufferingVeilLab: every BufferingVeil prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: player / active, delay, variant, dim, label, motion and class.
const Box = (props: { class: string; children?: unknown }) => <div class={props.class} style={{ position: "relative", height: "9rem", borderRadius: ".75rem", overflow: "hidden", background: "center / cover url(/media/dusk.jpg)" }}>{props.children}</div>

export function BufferingVeilLab() {
  return <div sx={{ display: "grid", cols: 3, gap: 2 }}>
    {/* the three drawings; delay={0} so they show at once */}
    <Box class="lab-liquid"><BufferingVeil active delay={0} variant="liquid" label="Sıvı" /></Box>
    <Box class="lab-ring"><BufferingVeil active delay={0} variant="ring" dim={false} /></Box>
    {/* motion={false}: a still drawing (reduced motion does this too) */}
    <Box class="lab-pulse"><BufferingVeil active delay={0} variant="pulse" motion={false} class="my-veil" /></Box>
    {/* active false: nothing */}
    <Box class="lab-off"><BufferingVeil active={false} delay={0} /></Box>
  </div>
}
