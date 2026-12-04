import { TrackPanel } from "march/video"

// AccessibleAudio: the panel on its own, with an audio description track ("AD", said in full), a director's
// commentary, subtitles for the deaf and hard of hearing ("SDH") and forced subtitles. The status line shows the picks.
// Use this pattern when your app switches tracks itself (a native player, a TV app).
export function AccessibleAudio() {
  let $picked = "Türkçe · altyazı kapalı"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* audio: kind "description" (AD) / "commentary", original marks the original language.
        subtitles: sdh and forced tags. remember: the key the language picks are kept under (false: not kept). */}
    <TrackPanel remember={false} audio={[
      { id: "tr", label: "Türkçe", lang: "tr", original: true }, { id: "tr-ad", label: "Türkçe", lang: "tr", kind: "description" },
      { id: "tr-c", label: "Yönetmen yorumu", lang: "tr", kind: "commentary" },
    ]} subtitles={[{ id: "tr-sdh", label: "Türkçe", lang: "tr", sdh: true }, { id: "en-f", label: "English", lang: "en", forced: true }]}
      onAudio={(_id, t) => { $picked = `${t.label}${t.kind === "description" ? " (betimleme)" : ""}` }}
      onSubtitle={(_id, t) => { $picked = t ? `altyazı: ${t.label}` : "altyazı kapalı" }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => $picked}</span>
  </div>
}
