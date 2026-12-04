import { Camera } from "march/capture"
import { Button } from "march/ui"
import { cameraFilters } from "march/capture/filters"

// CameraLab: every Camera prop in one place, so you can see what each one changes and copy the line you need.
// Camera is built from CaptureButton, ModeDial, ZoomControl, FocusReticle, ViewfinderGrid, LevelIndicator,
// CountdownOverlay, IconButton, Button and Chip.
//
// Props shown below: source, modes, mode, onModeChange, aspect, facing, audio, onPhoto, onVideo, onEdit,
// onOpenGallery, onCode, segment, detectCode, scanner, filters, filter, onFilterChange, timer, maxZoom, maxDuration,
// photoType, mirror, controls, grid, level, flash, mirrorButton, flip, zoom, filtersBar, gallery, modeDial, demo,
// startScreen, actions, haptics, keys, animations, motion, labels and class.
export function CameraLab() {
  let $mode = "photo"
  let $look = "warm"
  let $log = ""
  // filters: the built-in looks (CSS filters, free on the GPU) plus one of our own.
  const looks = [...cameraFilters(), { id: "night", label: "Night", css: "hue-rotate(200deg) saturate(1.4) brightness(.9)", swatch: "#3046a8" }]
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ height: "28rem" }}>
      {/* - mode + onModeChange: controlled mode. filter + onFilterChange: the starting look and its changes.
          - grid="thirds": the grid is on from the start. timer={10}: the self-timer counts ten seconds.
          - maxDuration: a video stops by itself after 15 s (the shutter ring fills up to it).
          - animations: each animation on, off or replaced; here the flying thumbnail is off. */}
      <Camera source="demo" modes={["photo", "video", "burst", "timer", "qr"]} mode={() => $mode as "photo"} onModeChange={(m) => { $mode = m }}
        aspect="3:4" facing="user" audio={false} filters={looks} filter={$look} onFilterChange={(id) => { $look = id }}
        timer={10} maxZoom={4} maxDuration={15000} photoType="image/webp" mirror grid="thirds" level flash mirrorButton flip zoom filtersBar
        haptics={false} keys animations={{ fly: false }}
        onPhoto={(b) => { $log = `photo ${Math.round(b.size / 1024)} KB` }} onVideo={(b) => { $log = `video ${Math.round(b.size / 1024)} KB` }}
        onEdit={() => { $log = "edit" }} onOpenGallery={() => { $log = "gallery" }} onCode={(t) => { $log = `code ${t}` }}
        detectCode={async () => null} segment={async () => null} scanner={() => null}
        labels={{ camera: "Lab camera", shutter: "Snap" }} class="lab-camera" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `mode: ${$mode} · look: ${$look} ${$log}`}</span>
    <div class="lab-bare" style={{ height: "16rem" }}>
      {/* controls={false}: the bare viewfinder; gallery={false}, modeDial={false}, demo={false}: parts off;
          startScreen: our own start screen (it gets the start function); actions: more buttons in the top bar;
          motion={false}: no animation at all. */}
      <Camera controls={false} gallery={false} modeDial={false} demo={false} actions={null} motion={false}
        startScreen={(start) => <Button class="lab-start" on:click={start}>Start</Button>} />
    </div>
  </div>
}
