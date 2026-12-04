import { TrackPanel } from "march/video"

// TrackPanelLab: every TrackPanel prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: audio, subtitles, audioValue, subtitleValue, onAudio, onSubtitle, captionStyle, onStyle,
// captionKey, remember, target, preview, sections, colors, inverse, labels, motion and class.
const AUDIO = [{ id: "tr", label: "Türkçe", lang: "tr" }, { id: "en", label: "English", lang: "en" }]
const SUBS = [{ id: "tr", label: "Türkçe", lang: "tr" }, { id: "en", label: "English", lang: "en" }]

export function TrackPanelLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* - captionKey: the caption look's own key (not the site-wide "m-captions"), so this lab does not change your
          other players; captionStyle: a look to start with; onStyle: every change.
        - colors: the swatch row. labels: every text. remember={false}: language picks are not kept. */}
    <span class="lab-main"><TrackPanel audio={AUDIO} subtitles={SUBS} audioValue="en" subtitleValue={null} remember={false} captionKey="lab-track-panel"
      captionStyle={{ size: 1.25 }} colors={[{ value: "#ffffff", label: "Beyaz" }, { value: "#ffe14d", label: "Sarı" }]}
      onAudio={(id) => { $log = `ses ${id}` }} onSubtitle={(id) => { $log = `altyazı ${id ?? "kapalı"}` }} onStyle={(p) => { $log = `boyut ${p.size}` }}
      labels={{ audio: "Dil", subtitles: "Yazı", off: "Yok", style: "Yazı görünümü", sample: "Örnek satır" }} /></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    {/* sections: show only the subtitles; preview off; inverse; motion off */}
    <div style={{ background: "var(--m-scrim)", padding: ".75rem", borderRadius: ".75rem" }}>
      <span class="lab-bare"><TrackPanel subtitles={SUBS} sections={{ audio: false, style: false }} preview={false} inverse remember={false} motion={false} class="my-tracks" /></span>
    </div>
  </div>
}
