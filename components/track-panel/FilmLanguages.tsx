import { VideoPlayer, type VideoHandle } from "march/player"
import { TrackPanel } from "march/video"

// FilmLanguages: the audio and subtitles panel in a VideoPlayer's side panel. Picking a subtitle shows it at once;
// the caption style (size, colour, background) is the viewer's caption look of march/captions, so the player's
// captions follow it immediately and it is remembered for every player on the site.
// Use this pattern for a player with several languages.
export function FilmLanguages() {
  const tracks = [{ lang: "tr", label: "Türkçe", src: "/media/video.tr.vtt", default: true }, { lang: "en", label: "English", src: "/media/video.en.vtt" }]
  // panel: VideoPlayer's side slot; as a function it gets the handle: setTextTrack / textTrack drive the captions.
  // inverse: light text for the dark panel. sections.audio={false}: this clip has one audio track.
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted tracks={tracks} panel={(p: VideoHandle) =>
    <TrackPanel inverse sections={{ audio: false }} subtitles={tracks.map((t) => ({ id: t.lang, label: t.label, lang: t.lang }))}
      subtitleValue={() => p.textTrack()} onSubtitle={(id) => p.setTextTrack(id)} />} />
}
