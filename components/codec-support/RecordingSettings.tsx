import { Card, Segmented } from "march/ui"
import { CodecSupport } from "march/library"
import { pickCodec } from "march/media-tools/codecs"

// RecordingSettings: the real-life CodecSupport example, the recording settings of a live-stream studio.
// What it shows: the person chooses "small file" or "plays everywhere"; the best format this device can record is
// worked out at once (with pickCodec) and written as one line, and the whole support matrix sits underneath, with the
// ribbon making the same recommendation.
// Props / APIs shown here: pickCodec({ kind, use, prefer, bitrate }) (the function behind the ribbon), and CodecSupport
// with best, prefer and columns. The line and the ribbon use the same inputs, so they agree.
// How to use it as a reference: copy `choose` to pick a recorder format; show <CodecSupport /> next to it when people
// want to see why that format was chosen.
export function RecordingSettings() {
  // $goal: "size" (the smallest file) or "compat" (opens everywhere). $format: the line that names the chosen format.
  let $goal = "size"
  let $format = "denetleniyor…"
  // Asks pickCodec for the best video format this device can RECORD. use: "record" (not play or encode). prefer:
  // ["h264"] puts the most widely supported family first when the goal is compatibility; without it the codec that
  // makes the smallest file wins. bitrate: the bits per second the recorder will use (4 Mbit/s), so the answer is a
  // codec that can really handle it. The result has a label and a MIME type, or is empty when nothing can record.
  const choose = async (goal: string) => {
    const pick = await pickCodec({ kind: "video", use: "record", prefer: goal === "compat" ? ["h264"] : undefined, bitrate: 4_000_000 })
    $format = pick ? `${pick.label} · ${pick.mime}` : "Bu tarayıcı kayıt yapamıyor"
  }
  // Work out the first answer when the card appears.
  void choose($goal)
  return <Card title="Kayıt ayarları">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The goal switch. Choosing one sets `$goal` and asks pickCodec again. */}
      <Segmented value={$goal} onChange={(v: unknown) => { $goal = String(v); void choose($goal) }}
        options={[{ value: "size", label: "Küçük dosya" }, { value: "compat", label: "Her yerde açılsın" }]} />
      <span sx={{ weight: "semibold" }}>Kayıt biçimi: {$format}</span>
      {/* The matrix. best="record": the ribbon recommends a recording codec. prefer: the same preference as above, so
          the ribbon and the line agree. columns: only the "record" and "encode" columns are shown (what a studio needs). */}
      <CodecSupport best="record" prefer={$goal === "compat" ? ["h264"] : undefined} columns={["record", "encode"]} />
    </div>
  </Card>
}
