import { ScreenRecorder } from "march/capture"

// ScreenRecorderLab: every ScreenRecorder prop in one place, so you can see what each one changes and copy the line
// you need. ScreenRecorder is built from Segmented, Toggle, Button, IconButton, CountdownOverlay, Media and LevelMeter.
//
// Props shown below: screen, camera, what, choices, mic, systemAudio, corner, shape, bubbleSize, countdown,
// maxDuration, width, height, onStart, onStop, onSave, onEdit, download, fileName, options, meter, demo, keys, motion,
// labels and class.
export function ScreenRecorderLab() {
  let $log = "setup"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - corner / shape / bubbleSize: the camera bubble. width / height: the size of the recorded video.
          - countdown={0}: no 3-2-1. labels: every text (here the region and the Start button). */}
      <ScreenRecorder screen="demo" camera="demo" what="screen-camera" choices={["screen", "screen-camera"]} mic={false} systemAudio={false}
        corner="top-start" shape="rounded" bubbleSize={0.25} countdown={0} maxDuration={30} width={960} height={540}
        onStart={() => { $log = "recording" }} onStop={() => { $log = "stopped" }} onSave={() => { $log = "saved" }} onEdit={() => { $log = "edit" }}
        fileName="lab" keys motion={false} labels={{ region: "Lab recorder", start: "Go" }} class="lab-recorder" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    <div class="lab-bare">
      {/* options={false}: no setup choices; meter={false}, demo={false}, download={false}: parts off. */}
      <ScreenRecorder screen="demo" options={false} meter={false} demo={false} download={false} />
    </div>
  </div>
}
