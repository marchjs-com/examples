import { VideoEditor, emptyProject, addTrack, addClip, type TextPreset } from "march/studio"

// BirthdayCardVideo: a tiny editor for a birthday video card, made for anyone.
// The project starts as a card: three bright gradient backgrounds (march/studio's "gradient" generator) and a title.
// The editor opens on the Text panel with three presets of our own (big wish, name tag, small note): press one and it
// lands at the playhead, then type your words, pick a colour and move it. Everything a beginner does not need is
// off: no effects, no versions, no project file menu.
// Use this pattern for a focused, friendly editor: a ready project, your own text presets, fewer parts.
const PRESETS: TextPreset[] = [
  { id: "wish", label: "Büyük dilek", text: "İyi ki doğdun!", duration: 3, style: (p) => ({ size: Math.round(p.height * 0.12), weight: 900, color: "#fff7ae", shadow: true }) },
  { id: "name", label: "İsim etiketi", text: "Ece", duration: 3, style: { size: 80, weight: 800, anchor: "bottom", background: "#ff4d8d", color: "#ffffff" } },
  { id: "note", label: "Küçük not", text: "Nice mutlu yıllara", duration: 3, style: { size: 48, anchor: "top", color: "#ffffff" } },
]

export function BirthdayCardVideo() {
  let p = emptyProject({ name: "Doğum günü kartı", fps: 30, width: 1080, height: 1080 })
  p = addTrack(p, { id: "tx", kind: "text" })
  p = addTrack(p, { id: "bg", kind: "video" })
  p = addTrack(p, { id: "a", kind: "audio" })
  const skies = [["#ff9a8b", "#ff6a88"], ["#a18cd1", "#fbc2eb"], ["#f6d365", "#fda085"]]
  skies.forEach((colors, i) => { p = addClip(p, { track: "bg", start: i * 3, in: 0, out: 3, source: { kind: "gradient", colors, type: "radial" }, name: `Arka plan ${i + 1}` }) })
  p = addClip(p, { track: "tx", start: 0, in: 0, out: 3, text: "İyi ki doğdun!", style: { size: 130, weight: 900, color: "#ffffff", shadow: true } })
  // project: the editor makes its own studio from it. panel="text": the Text panel opens first.
  // effects / versions / file off: a simpler top bar and side panel. labels.export: the button says what it does.
  return <div sx={{ p: 3 }}>
    <VideoEditor project={p} textPresets={PRESETS} panel="text" effects={false} versions={false} file={false}
      labels={{ export: "Kartı kaydet" }} />
  </div>
}
