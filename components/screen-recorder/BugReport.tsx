import { ScreenRecorder } from "march/capture"

// BugReport: a bug report form that asks for a short screen recording. Only the screen (no camera), at most one
// minute, no countdown; Save attaches the take to the report.
// Real-life use: support tickets, QA reports, async code reviews.
export function BugReport() {
  let $attached = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    <ScreenRecorder screen="demo" what="screen" choices={["screen"]} mic={false} countdown={0} maxDuration={60}
      fileName="bug-report" onSave={(file, meta) => { $attached = `${(meta.duration / 1000).toFixed(1)} s, ${Math.round(file.size / 1024)} KB` }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => ($attached ? `Attached to the report: ${$attached}` : "No recording attached")}</span>
  </div>
}
