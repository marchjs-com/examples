import { ResumePrompt } from "march/video"

// ResumePromptLab: every ResumePrompt prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: position, duration, open, onResume, onRestart, image, title, progress, labels, motion and class.
const Box = (props: { children?: unknown }) => <div style={{ position: "relative", height: "15rem", borderRadius: "1rem", background: "var(--m-scrim)" }}>{props.children}</div>

export function ResumePromptLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <span class="lab-full"><Box><ResumePrompt open position={75} duration={300} title="Lab videosu" image="/media/cover-2.jpg"
      labels={{ resume: (t) => `Devam: ${t}`, restart: "Sıfırdan", watched: (t, total) => `${t} / ${total} izlendi` }}
      onResume={(s) => { $log = `devam ${s}` }} onRestart={() => { $log = "baştan" }} /></Box></span>
    {/* no title (the panel is named by aria-label), no bar, no motion */}
    <span class="lab-plain"><Box><ResumePrompt open position={10} duration={60} progress={false} motion={false} class="my-resume" /></Box></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
  </div>
}
