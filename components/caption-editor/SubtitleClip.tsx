import { CaptionEditor } from "march/player"
import { Button } from "march/ui"
import { writeCaptions, type CueTrack } from "march/captions"

// SubtitleClip: subtitling a video clip. The existing video.tr.vtt opens in the editor, cues are dragged on the
// timeline or fixed in the list, and the result can be previewed as SRT or WebVTT. Use this pattern when you need a
// full subtitle workflow and want the result as data in your own state too.
export function SubtitleClip() {
  // Reactive state: the editor fills $track after it loads the file and on every edit; $saved is the status text.
  let $track: CueTrack | null = null
  let $saved = ""
  // Converts the current track to the chosen format with writeCaptions and reports its size. Nothing is downloaded
  // here; the editor's own export menu does that.
  const exportAs = async (fmt: "srt" | "vtt") => {
    if (!$track) return
    const text = await writeCaptions($track, fmt)
    $saved = `${fmt.toUpperCase()} hazır · ${text.split("\n").length} satır`
  }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* src loads the caption file; media loads the video so the timeline plays it and shows its waveform. bind:track
        mirrors the edited cues into $track. formats lists the export formats the editor offers. validate warns about
        cues above 17 characters per second or lines longer than 42 characters. filename is the download name and
        zoom={80} sets the timeline scale. */}
    <CaptionEditor src="/media/video.tr.vtt" media="/media/video.webm" bind:track={$track} formats={["srt", "vtt", "ass", "ttml"]}
      validate={{ maxCps: 17, maxLineLength: 42 }} filename="klip-tr" zoom={80} />
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* Two preview buttons: SRT is the primary one, WebVTT the ghost one. The text after them is the result. */}
      <Button size="sm" on:click={() => exportAs("srt")}>SRT önizle</Button>
      <Button size="sm" variant="ghost" on:click={() => exportAs("vtt")}>WebVTT önizle</Button>
      <span>{$saved}</span>
    </div>
  </div>
}
