import { BroadcastStudio } from "march/capture"

// BroadcastStudioLab: every BroadcastStudio prop in one place, so you can see what each one changes and copy the line
// you need. BroadcastStudio is built from Tabs, Button, IconButton, Segmented, Toggle, TextInput, LevelMeter, Badge,
// StatusDot and Teleprompter.
//
// Props shown below: sources, scenes, demo, videoFx, transitions, duration, keyer, set, room, iceServers, script,
// lowerThird, logo, ticker, destinations, onGoLive, onRecording, replaySeconds, onReplay, onProgramChange, width,
// height, title, nameTags, panel, previewMonitor, keys, motion, labels and class.
export function BroadcastStudioLab() {
  let $program = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - scenes: our own scenes ("*" = every camera and guest). panel: which tabs. replaySeconds={0}: no replay buffer.
          - duration: transition length. labels: every text. */}
      <BroadcastStudio demo title="Lab" sources={[{ id: "a", name: "Cam A", kind: "camera", input: "demo" }, { id: "b", name: "Cam B", kind: "camera", input: "demo" }]}
        scenes={[{ id: "one", name: "Solo", layout: "solo", sources: ["a"] }, { id: "two", name: "Duo", layout: "side", sources: ["a", "b"] }, { id: "all", name: "All", layout: "grid", sources: ["*"] }]}
        duration={400} script={"Hello!\n\n[smile]\n\nBye!"} panel={["sources", "overlays", "prompter"]} replaySeconds={0}
        onRecording={() => {}} onReplay={() => {}} onProgramChange={(id) => { $program = id }} width={960} height={540} nameTags keys
        labels={{ region: "Lab studio", take: "Cut to it" }} class="lab-studio" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `program: ${$program}`}</span>
    <div class="lab-bare">
      {/* previewMonitor={false}: one monitor, a press on a scene takes it; panel={false}: no side panel; motion={false}. */}
      <BroadcastStudio demo previewMonitor={false} panel={false} nameTags={false} motion={false} />
    </div>
  </div>
}
