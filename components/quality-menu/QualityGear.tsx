import { VideoPlayer, type VideoHandle } from "march/player"
import { QualityMenu, type QualitySource } from "march/video"

// QualityGear: the quality gear in the player's bar. The sources are listed by height with HD / 4K tags, and "Auto"
// picks the highest one that fits about 80 % of the network's downlink (the lowest on Save-Data or 2g). A choice keeps
// the time and the play state.
// Use this pattern when you encode a video in several sizes.
export function QualityGear() {
  // The same file three times stands in for three encodings; in an app each src is its own file (or HLS rendition).
  // bitrate (Mbps) lets Auto compare a source with the network.
  const sources: QualitySource[] = [
    { src: "/media/video.webm#1080", height: 1080, bitrate: 6 },
    { src: "/media/video.webm#720", height: 720, bitrate: 3 },
    { src: "/media/video.webm#480", height: 480, bitrate: 1.2 },
  ]
  // controlsEnd: a slot at the start of the bar's right group; as a function it gets the player handle.
  return <VideoPlayer src="/media/video.webm" title="Bir gün" muted controlsEnd={(p: VideoHandle) => <QualityMenu sources={sources} player={p} />} />
}
