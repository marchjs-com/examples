import { Card, Badge } from "march/ui"
import { CodecSupport } from "march/library"

// CodecSupportLab: every CodecSupport prop in one place, the full-featured reference example.
// Props shown here: report (a ready report), env (a fake device that "check again" and the ribbon ask), filter,
// picker, columns, codecs, best, prefer, copy, refresh, codecStrings, hardwareMark, motion (your own entrance),
// onReport, labels and class.
// Use it to look up a prop, and as the fixture CodecSupportLab.test.tsx checks. Because the report and the device are
// made up here, the answers are the same on every machine, which is what makes the tests possible.

// The answers a cell can hold. NO: not supported. YES: supported in software. HW: supported, and a hardware chip does it.
const NO = { ok: false }
const YES = { ok: true }
const HW = { ok: true, hardware: true }
// Builds one row of a report: the id and family, the kind (video or audio), the codec string, a label and the four
// answers (can it play, decode, encode, record). The other fields (container, mime, recordMimes) are not needed here.
const row = (id: string, kind: "video" | "audio", codec: string, label: string, play: object, decode: object, encode: object, record: object) =>
  ({ id, family: id, kind, codec, container: "webm" as const, mime: "", recordMimes: [], label, play, decode, encode, record })
// A ready-made report with four codecs, so nothing is probed on the real device: H.264 is done in hardware for
// playing, decoding and encoding, VP9 and AV1 are software, AV1 cannot encode, Opus does everything. `apis` says
// which browser APIs the report was made with and `at` is its timestamp.
const REPORT = {
  all: [
    row("h264-high", "video", "avc1.640028", "H.264 High 4.0", HW, HW, HW, NO),
    row("vp9", "video", "vp09.00.10.08", "VP9 Profile 0 8-bit", YES, HW, YES, YES),
    row("av1", "video", "av01.0.04M.08", "AV1 Main 3.0 8-bit", YES, YES, NO, NO),
    row("opus", "audio", "opus", "Opus", YES, YES, YES, YES),
  ],
  video: [], audio: [], apis: { webcodecs: true, mediaRecorder: true, mediaCapabilities: false, canPlayType: true }, at: 1,
}
// The demo device that the ribbon and the "check again" button ask: hardware H.264, software VP9, Opus.
// `env` stands in for the browser's media APIs: the encoders answer isConfigSupported, MediaRecorder answers
// isTypeSupported and canPlayType answers for playing. When you give `env`, "check again" and the ribbon ask this
// fake device instead of the real browser, so the screen is predictable in tests.
const DEVICE = {
  VideoEncoder: { isConfigSupported: async (c: { codec: string; hardwareAcceleration?: string }) => ({ supported: c.codec.startsWith("avc1") || (c.codec.startsWith("vp09") && c.hardwareAcceleration !== "prefer-hardware") }) },
  AudioEncoder: { isConfigSupported: async (c: { codec: string }) => ({ supported: c.codec === "opus" }) },
  MediaRecorder: { isTypeSupported: (m: string) => m.startsWith("video/webm;codecs=vp") || m === "audio/webm;codecs=opus" },
  canPlayType: () => "probably",
}

export function CodecSupportLab() {
  // $count: how many codecs the last report held (onReport). $popped: how many cells ran the entrance (motion).
  let $count = 0
  let $popped = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <span class="lab-count">Rapordaki kodek: {$count} · beliren hücre: {$popped}</span>
    {/* The full matrix, prop by prop:
        - report: the ready report above (no probing). env: the fake device used by "check again" and the ribbon.
        - filter="all": video and audio rows are listed. picker: the switch between all, video and audio.
        - columns: which answers to show and in which order. codecs: which rows to show, by id, in this order.
        - best="encode": the ribbon recommends the best codec to ENCODE with. prefer={["h264"]}: the ribbon tries
          this family first. copy: the copy-report button. refresh: the probe-again button. codecStrings: the codec
          string (such as avc1.640028) under each name.
        - hardwareMark: your own node for the hardware mark (a small badge instead of the lightning mark).
        - motion: a function called for each cell as it enters; replacing the default pop-in with it turns the Lab's
          counter. onReport: called with each new report (its rows are counted).
        - labels: your own text for the title, the four column heads, the yes / no answers, the hardware word, the
          ribbon's words, the buttons and the picker's options. */}
    <CodecSupport class="lab-matrix" report={REPORT as never} env={DEVICE} filter="all" picker
      columns={["play", "decode", "encode", "record"]} codecs={["h264-high", "vp9", "av1", "opus"]}
      best="encode" prefer={["h264"]} copy refresh codecStrings
      hardwareMark={<Badge tone="info" size="xs">HW</Badge>}
      motion={() => { $popped = $popped + 1 }}
      onReport={(r) => { $count = r.all.length }}
      labels={{ title: "Kodek tablosu", play: "Oynat", decode: "Çöz", encode: "Kodla", record: "Kaydet", yes: "Var", no: "Yok", hardware: "donanımla", best: "Önerilen", bestVideo: "Video için", bestAudio: "Ses için", copy: "Kopyala", refresh: "Tekrar bak", all: "Hepsi", video: "Görüntü", audio: "Ses" }} />
    {/* A second matrix on a dark theme, reduced to audio only: filter="audio", and the picker, ribbon, both buttons, the
        codec strings and all motion are turned off. */}
    <Card m:theme="night">
      <CodecSupport report={REPORT as never} env={DEVICE} filter="audio" picker={false} best={false} copy={false} refresh={false} codecStrings={false} motion={false} />
    </Card>
  </div>
}
