import { CodecSupport } from "march/library"

// CanItPlay: the creative-simple CodecSupport example, one question in one column: which videos can this device play?
// What it shows: CodecSupport boiled down to a single answer. It probes the device (the browser's real media APIs),
// lists only the video codecs, shows only the "play" column (a green dot means yes, a lightning mark means a hardware
// chip does it), and a ribbon names the video codec this device plays most comfortably.
// Props shown here: filter, picker, columns, best, copy, refresh, labels ({ play, bestVideo }).
// How to use it as a reference: copy it as a compatibility check for a video page; change `columns` or `best` to
// ask a different question (for example ["record"] and best="record" for "what can this device record?").
export function CanItPlay() {
  // filter="video": only the video codecs are listed. picker={false}: no video / audio switch (it would be useless
  // with one kind). columns={["play"]}: a single column, the "can it play it" answer. best="play": the ribbon picks the
  // best codec for playing (not for encoding, the default). copy={false} / refresh={false}: no copy-report and no
  // probe-again buttons. labels: your own words for the column title and for the ribbon's video line.
  return <CodecSupport filter="video" picker={false} columns={["play"]} best="play" copy={false} refresh={false}
    labels={{ play: "Oynatır mı?", bestVideo: "En rahat oynattığı" }} />
}
