import { TrimMonitor, signedFrames, type TrimMonitorSide } from "march/components/video/trim-monitor"
import { Chip } from "march/ui"

// TrimMonitorLab: every TrimMonitor prop in one place, so you can see what each one changes and copy the line you
// need. TrimMonitor is the trim-mode view of a pro editor: the outgoing (A) and incoming (B) frames side by side, the
// timecode and the signed offset under each, −5 / −1 / +1 / +5 buttons per side and a roll row; the edge in use is
// outlined and the outline glides between the pictures. It only reports trims (onTrim); the editor applies them.
//
// Props shown below: renderSide, aTime, bTime, fps, offset, side / bind:side, steps, width, height, timecode, offsets,
// buttons, captions, modeChip (true, false or your own node), readonly, motion, labels, class and the events onTrim and
// onSideChange. signedFrames(n) writes an offset like the monitor does (+3, −2). disabled turns it all off.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// renderSide: paints each side's frame (a colour per side and the time); a real editor draws the clip's frame.
const paint = (side: "a" | "b", t: number, canvas: HTMLCanvasElement) => {
  const g = canvas.getContext?.("2d")
  if (!g) return
  g.fillStyle = side === "a" ? "#7c3aed" : "#0ea5e9"; g.fillRect(0, 0, canvas.width || 320, canvas.height || 180)
  g.fillStyle = "#fff"; g.font = "700 22px system-ui"; g.fillText(`${side.toUpperCase()} ${t.toFixed(2)}`, 14, 34)
}

export function TrimMonitorLab() {
  let $side: TrimMonitorSide = "a"
  let $offset = 0
  let $last = "yok"
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="renderSide, aTime, bTime, fps, offset, bind:side, steps, width, height, labels, onTrim, onSideChange, class">
      {/* offset: the trimmed frames we count (controlled). steps: our button sizes. width / height: the picture's aspect.
          labels: every text, step(frames, side) names each button. */}
      <span class="lab-main"><TrimMonitor renderSide={paint} aTime={4} bTime={10} fps={24} offset={$offset} bind:side={$side} steps={[-10, -1, 1, 10]}
        width={1280} height={720} class="my-trim" labels={{ trim: "Lab kırpma", a: "Çıkan", b: "Giren", offset: "Fark", step: (n, s) => `${s} ${signedFrames(n)}` }}
        onTrim={({ side, frames }) => { $offset += frames; $last = `${side} ${signedFrames(frames)}` }} onSideChange={(s) => { $last = `kenar ${s}` }} /></span>
      <span class="lab-main-state">{() => `kenar ${$side} · fark ${signedFrames($offset)} · son ${$last}`}</span>
    </Row>
    <Row title="buttons: roll only, timecode / offsets / captions false, modeChip: own node, motion false">
      {/* buttons: the rows to keep (here only the roll row). modeChip: your own node instead of the Ripple / Roll chip. */}
      <span class="lab-parts"><TrimMonitor renderSide={paint} buttons={["roll"]} timecode={false} offsets={false} captions={false}
        modeChip={<Chip size="sm">Kendi çipim</Chip>} motion={false} /></span>
    </Row>
    <Row title="buttons false, modeChip false, readonly">
      {/* readonly: the edge can still be picked, trims are not sent. */}
      <span class="lab-bare"><TrimMonitor renderSide={paint} buttons={false} modeChip={false} readonly /></span>
    </Row>
  </div>
}
