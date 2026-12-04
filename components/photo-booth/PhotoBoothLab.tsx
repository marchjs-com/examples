import { PhotoBooth, type PhotoBoothApi } from "march/capture"

// PhotoBoothLab: every PhotoBooth prop in one place, so you can see what each one changes and copy the line you need.
// PhotoBooth is built from CaptureButton, CountdownOverlay, Button and ChoicePicker.
//
// Props shown below: source, shots, countdown, interval, layout, frame, title, date, filters, filter, onFilterChange,
// filterChooser, prompts, mirror, ring, flash, develop, fly, paper, strip, counter, captureButton, retakeButton,
// downloadButton, shareButton, fileName, kiosk, resetAfter, onShot, onDone, onShare, onReset, onEdit, api, motion,
// labels and class.
export function PhotoBoothLab() {
  let api: PhotoBoothApi | null = null
  let $log = "idle"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - api: start() / reset() from your own buttons. countdown={0} + interval={0}: shots right away (for the test).
          - develop={false}, fly={false}: no developing or flight. labels: every text. */}
      <PhotoBooth source="demo" shots={2} countdown={0} interval={0} layout="grid" frame="night" title="Lab" date={false}
        filter="mono" onFilterChange={() => {}} prompts={false} mirror={false} ring={false} flash={false} develop={false} fly={false}
        paper={false} fileName="lab.jpg" onShot={() => { $log = "shot" }} onDone={() => { $log = "done" }} onReset={() => { $log = "reset" }}
        onEdit={() => {}} api={(a) => { api = a }} motion={false} labels={{ region: "Lab booth" }} class="lab-booth" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    <div class="lab-bare">
      {/* parts off: no filter row, strip, counter or buttons; the booth is started from code (api.start()). */}
      <PhotoBooth source="demo" filterChooser={false} strip={false} counter={false} captureButton={false} retakeButton={false}
        downloadButton={false} shareButton={false} />
    </div>
  </div>
}
