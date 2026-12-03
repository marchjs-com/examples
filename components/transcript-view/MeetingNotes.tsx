import { TranscriptView, PlayButton, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { parseCaptions } from "march/captions"
import { Card, Badge } from "march/ui"

// What a speech-to-text service returns, in Whisper's JSON shape: language plus segments, each with start / end seconds,
// a speaker id (SPEAKER_00…) and text. parseCaptions turns it into a track. The word "karar" ("decision") appears in
// two segments, which the search below finds.
const WHISPER = JSON.stringify({ language: "tr", segments: [
  { start: 0, end: 4, speaker: "SPEAKER_00", text: "Günaydın, sprint planlamasına başlayalım." },
  { start: 4.5, end: 9, speaker: "SPEAKER_01", text: "Önce geçen haftanın hatalarına bakalım, ödeme sayfası yavaştı." },
  { start: 9.5, end: 14, speaker: "SPEAKER_02", text: "Ölçtüm, görseller sıkıştırılmamış. Bunu bu hafta düzeltebilirim." },
  { start: 15, end: 19, speaker: "SPEAKER_00", text: "Tamam, karar: görsel sıkıştırma bu sprintte." },
  { start: 19.5, end: 24, speaker: "SPEAKER_01", text: "Bir de karanlık tema isteği var, müşteriler çok soruyor." },
  { start: 24.5, end: 29, speaker: "SPEAKER_00", text: "Onu gelecek sprinte alalım. İkinci karar bu." },
] })
// Maps the speaker ids to a display name and an avatar picture; TranscriptView uses them in each paragraph's header.
const PEOPLE = {
  SPEAKER_00: { name: "Zeynep", avatar: "/media/cover-1.jpg" },
  SPEAKER_01: { name: "Can", avatar: "/media/cover-2.jpg" },
  SPEAKER_02: { name: "Elif", avatar: "/media/cover-3.jpg" },
}

// MeetingNotes: a meeting recording as a transcript. Paragraphs are grouped by speaker with names and avatars, the
// search is pre-filled with "karar" ("decision") so the decisions are marked, the tools copy or download the text (SRT
// or TXT), and a click on a word moves the recording there. Use this pattern for recorded meetings, interviews and
// calls where people read and search the text more than they listen. The component is async because parsing is.
export async function MeetingNotes() {
  // Parse the service's JSON into a caption track; format says it is Whisper output (it could be detected too).
  const track = await parseCaptions(WHISPER, { format: "whisper" })
  // A player with no media element (null) and a fake 30 s length; in your app use mediaPlayer(audio) for the recording.
  const player = mediaPlayer(null, { duration: 30 })
  return <Card title="Sprint planlaması · 25 Kasım" subtitle={<Badge tone="info">3 kişi</Badge>}>
    {/* Transport: a small play button and a seekbar on the same player as the transcript. */}
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <PlayButton player={player} size="sm" />
      <Seekbar player={player} />
    </div>
    {/* player: the transcript follows its time and seeks it when a word or timestamp is clicked. speakers maps ids to
        names and avatars. query is the search text (here fixed; use bind:query to let the user change it).
        tools picks the toolbar buttons (copy, SRT, plain text), and filename is the base name of the downloaded file. */}
    <TranscriptView player={player} track={track} speakers={PEOPLE} query="karar" filename="sprint-planlamasi" tools={["copy", "srt", "txt"]} />
  </Card>
}
