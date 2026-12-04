import { StoryCamera } from "march/capture"

// StoryCameraLab: every StoryCamera prop in one place, so you can see what each one changes and copy the line you need.
// StoryCamera is built from CaptureButton, CountdownOverlay, ZoomControl, ModeDial, FocusReticle, IconButton,
// Button, Chip, Drawer, ListRow, Picture and OverlayScope.
//
// Props shown below: source, facing, audio, maxDuration, segments, filters, filter, tracks, mode, modes, timer,
// maxZoom, flipButton, flashButton, zoomControl, filterName, filterDots, hint, timeReadout, intro,
// filterNameAnimation, motion, fullBleed, onSave, onEdit, onClose, labels and class.
export function StoryCameraLab() {
  let $log = "ready"
  const looks = [{ id: "none", label: "Plain", css: "" }, { id: "gold", label: "Gold", css: "sepia(.4) saturate(1.3)" }]
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - segments={false}: releasing ends the video. timer={10}: the hands-free timer. filters + filter: our looks.
          - filterNameAnimation="none": the look's name changes without a pop. labels: every text. */}
      <StoryCamera source="demo" facing="user" audio={false} maxDuration={20} segments={false} filters={looks} filter="gold"
        mode="photo" modes={["hold", "photo"]} timer={10} maxZoom={3} filterNameAnimation="none" fullBleed={false}
        onSave={() => { $log = "saved" }} onEdit={() => { $log = "edit" }} onClose={() => { $log = "closed" }}
        labels={{ region: "Lab story" }} class="lab-story" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    <div class="lab-bare">
      {/* parts off: no flip, flash, zoom, look name, dots, hint or time; intro={false}: no start text; motion={false}. */}
      <StoryCamera source="demo" fullBleed={false} flipButton={false} flashButton={false} zoomControl={false} filterName={false}
        filterDots={false} hint={false} timeReadout={false} intro={false} motion={false} />
    </div>
  </div>
}
