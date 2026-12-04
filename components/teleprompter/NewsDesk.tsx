import { Teleprompter } from "march/capture"

// NewsDesk: the evening news on a beam-splitter prompter in front of the camera. The text is mirrored for the glass,
// a little slower, bigger, with the reading line a bit higher; the bar under it is the operator's.
// onEnd tells the desk when the last line reached the reading line.
// Real-life use: video lessons, product launches, a CEO's message.
export function NewsDesk() {
  let $state = "standing by"
  const script = "Good evening.\n\n[camera two]\n\nOur top story tonight: the city opens its new library.\n\n[roll the clip]\n\nAnd that was the news."
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ height: "20rem" }}>
      <Teleprompter text={script} mirror speed={0.8} size={3} cue={0.25}
        onPlayingChange={(on) => { $state = on ? "on air" : "paused" }} onEnd={() => { $state = "end of script" }} />
    </div>
    <span sx={{ text: "sm", color: "muted" }}>{() => $state}</span>
  </div>
}
