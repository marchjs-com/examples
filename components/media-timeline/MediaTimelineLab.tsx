import { MediaTimeline, studio, transport, emptyProject, addTrack, addClip, addMarker, type Clip, type Track, type TimelineTool } from "march/studio"
import { Badge, Button } from "march/ui"
import { appUrl } from "march/base"

// MediaTimelineLab: every MediaTimeline prop in one place, so you can see what each one changes and copy the line you need.
// MediaTimeline draws a march/studio project (tracks, clips, markers) and edits it only through studio.do(...): every
// drag, trim, cut or key press is one undo step and one operation you can send to other editors (onEdit).
//
// Props shown below: studio, transport, zoom / bind:zoom, minZoom, maxZoom, tool / bind:tool, snap, snapThreshold,
// follow, trackHeight, fadeCurve, ruler, headers, markers, toolbar, playhead, renderClip, renderLane, thumbnails,
// clipBadges, trackHeader, toolbarStart, toolbarEnd, keymap, motion, motions, labels, onSelect, onEdit, onSeek,
// onZoom, onToolChange, onClipDoubleClick, onReady and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// A project with a video, a text, an audio and a "notes" track (a kind the timeline does not know: renderLane draws it).
const make = () => {
  let p = emptyProject({ name: "Lab", fps: 30, bpm: 120 })
  p = addTrack(p, { id: "v", kind: "video", name: "Video" })
  p = addTrack(p, { id: "t", kind: "text", name: "Yazı" })
  p = addTrack(p, { id: "a", kind: "audio", name: "Ses", height: 48 })
  p = addTrack(p, { id: "n", kind: "notes", name: "Notlar" })
  p = addClip(p, { id: "c1", track: "v", start: 0, in: 0, out: 4, sourceDuration: 12, src: appUrl("media/video.webm"), name: "Açılış" })
  p = addClip(p, { id: "c2", track: "v", start: 4, in: 4, out: 8, sourceDuration: 12, src: appUrl("media/video.webm"), name: "Hızlı", speed: 2 })
  p = addClip(p, { id: "c3", track: "t", start: 1, in: 0, out: 2, text: "Merhaba" })
  p = addClip(p, { id: "c4", track: "a", start: 0, in: 0, out: 6, sourceDuration: 21, src: appUrl("media/melody.wav"), name: "Melodi", ext: { peaks: Array.from({ length: 120 }, (_, i) => 0.3 + 0.6 * Math.abs(Math.sin(i / 5))) } })
  return addMarker(p, { id: "m1", time: 2, label: "Giriş" })
}

export function MediaTimelineLab() {
  const s = studio(make())
  const tp = transport({ duration: () => s.duration() })
  let $zoom = 80
  let $tool: TimelineTool = "select"
  let $log = "henüz yok"
  let $ready = false
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="studio, transport, bind:zoom, bind:tool, min/maxZoom, snap, snapThreshold, follow, trackHeight, fadeCurve, events">
      {/* transport: the playhead follows it (Space, J / K / L drive it). bind:zoom and bind:tool write back when the
          toolbar, Ctrl + wheel or the V B N Y U H keys change them. trackHeight may be a function: it switches live.
          fadeCurve: the curve of fades dragged on audio clips. Every event reports into $log.
          thumbnails: filmstrip Pictures of a video clip; clipBadges: small marks on a clip (here its speed).
          renderLane: a lane of your own for a track kind (null: the default clips); trackHeader: extra header controls.
          toolbarStart / toolbarEnd: toolbar slots (a node, or a function given the api).
          keymap: own shortcuts (false turns one off); motions: each animation replaced or off; labels: own texts. */}
      <span class="lab-main"><MediaTimeline studio={s} transport={tp} bind:zoom={$zoom} bind:tool={$tool} minZoom={20} maxZoom={800}
        snap snapThreshold={10} follow trackHeight={() => 56} fadeCurve="s-curve" class="my-timeline"
        onReady={() => { $ready = true }} onEdit={(op) => { $log = `düzenleme: ${op.op}` }} onSelect={(ids) => { $log = `seçim: ${ids.length}` }}
        onSeek={(t) => { $log = `atlama: ${t.toFixed(2)} sn` }} onZoom={(z) => { $log = `yakınlık: ${Math.round(z)}` }}
        onToolChange={(x) => { $log = `araç: ${x}` }} onClipDoubleClick={(c: Clip) => { $log = `aç: ${c.name ?? c.text}` }}
        thumbnails={() => [appUrl("media/cover-1.jpg"), appUrl("media/cover-2.jpg")]}
        clipBadges={(c: Clip) => (c.speed && c.speed !== 1 ? <Badge size="xs" tone="info">{`${c.speed}×`}</Badge> : null)}
        renderLane={(tk: Track) => (tk.kind === "notes" ? <div class="my-lane" sx={{ p: 2, text: "xs" }}>Notlar şeridi: kendi çiziminiz</div> : null)}
        trackHeader={(tk: Track) => (tk.kind === "text" ? <Badge size="xs">Aa</Badge> : null)}
        toolbarStart={<Button size="sm" class="my-play" on:click={() => tp.toggle()}>Oynat</Button>}
        toolbarEnd={(api) => <Button size="sm" class="my-fit" on:click={() => api.setZoom(40)}>40 px/sn</Button>}
        keymap={{ split: "mod+k", toolHand: false }} motions={{ add: false, split: false }}
        labels={{ timeline: "Lab zaman çizelgesi", blade: "Makas" }} /></span>
      <span class="lab-main-state">{() => `${$ready ? "hazır" : "bekliyor"} · araç ${$tool} · ${$zoom} px/sn · ${$log}`}</span>
    </Row>
    <Row title="ruler, headers, markers, toolbar, playhead off; renderClip; motion false">
      {/* Every part can be switched off: only the lanes stay. renderClip draws a clip's inside (null: the default). */}
      <span class="lab-bare"><MediaTimeline studio={studio(make())} ruler={false} headers={false} markers={false} toolbar={false} playhead={false}
        zoom={40} trackHeight={36} motion={false}
        renderClip={(c: Clip) => <span class="my-clip" sx={{ p: 1, text: "xs" }}>{c.name ?? c.text ?? ""}</span>} /></span>
    </Row>
  </div>
}
