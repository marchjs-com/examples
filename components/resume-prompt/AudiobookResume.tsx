import { ResumePrompt } from "march/video"

// AudiobookResume: the same prompt for an audiobook chapter (no video at all): our own texts, no picture, the watched
// bar turned off, and a fade instead of the rise.
// Use this pattern for any long media: podcasts, audiobooks, recorded lectures.
export function AudiobookResume() {
  let $open = true
  let $said = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", background: "linear-gradient(135deg, var(--m-brand-purple), var(--m-brand-blue))" }}>
      {/* labels.resume: a function of the formatted time; restart: the second button. progress={false}: no bar. */}
      <ResumePrompt open={() => $open} position={1834} duration={3600} title="3. bölüm: Deniz feneri" progress={false} motion="fade"
        labels={{ resume: (time) => `${time} anından dinlemeye devam et`, restart: "Bölümün başına dön" }}
        onResume={(s) => { $open = false; $said = `${s}. saniyeden devam` }} onRestart={() => { $open = false; $said = "Baştan" }} />
    </div>
    <span>{() => $said}</span>
  </div>
}
