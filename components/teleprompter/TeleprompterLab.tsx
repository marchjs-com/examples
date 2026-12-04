import { Teleprompter } from "march/capture"

// TeleprompterLab: every Teleprompter prop in one place, so you can see what each one changes and copy the line you
// need. Teleprompter is built from IconButton and Slider.
//
// Props shown below: text, speed, onSpeedChange, size, mirror, playing, onPlayingChange, onEnd, cue, marker,
// controls, keys, motion, labels and class.
export function TeleprompterLab() {
  let $speed = 1.5
  let $playing = false
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ height: "16rem" }}>
      {/* - speed + onSpeedChange, playing + onPlayingChange: both controlled from outside. labels: every text. */}
      <Teleprompter text={"One.\n\n[note]\n\nTwo."} speed={() => $speed} onSpeedChange={(s) => { $speed = s }}
        playing={() => $playing} onPlayingChange={(p) => { $playing = p }} size={2} mirror={false} cue={0.4} onEnd={() => { $playing = false }}
        keys labels={{ region: "Lab prompter", play: "Roll" }} class="lab-prompter" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `speed ${$speed} · ${$playing ? "playing" : "paused"}`}</span>
    <div class="lab-bare" style={{ height: "10rem" }}>
      {/* controls={false}, marker={false}: only the text; motion={false}: no glide on the lit paragraph. */}
      <Teleprompter text="Just the text." controls={false} marker={false} motion={false} />
    </div>
  </div>
}
