// CatCv: the smallest fun CvBuilder — the CV of a very serious cat, shown only as paper. Pick a template and an accent
// colour above the sheet and see the same CV change its look.
//
// What it shows:
// - value: the CV as plain data (name, title, contact, summary, experience and education entries, skills, languages).
//   Without bind:value it is read-only data for the preview.
// - view="preview": only the paper, no editor (the "both" default puts the editor next to it).
// - template ("classic" / "modern" / "compact") and accent (a theme token): passed as functions of our signals, so the
//   sheet changes live; it cross-fades on a change unless reduced motion (or motion={false}) is on.
// - The sheet sits in a PrintPreview: its Print button prints it, or saves it as a PDF from the browser's dialog.
// When to use it: a fun "about me" page, a pet profile, a character sheet for a story.
import { CvBuilder, type CvData, type CvTemplate } from "march/life"
import { Segmented } from "march/ui"

const MIRMIR: CvData = {
  name: "Mırmır",
  title: "Kıdemli Koltuk Denetçisi",
  location: "Kadıköy, İstanbul",
  email: "mirmir@ornek.test",
  summary: "Sekiz yıllık uyku deneyimi. Güneşli noktaları saniyeler içinde bulur; klavyeleri ısıtmakta uzmandır.",
  experience: [
    { id: "e1", role: "Baş tadımcı", org: "Mutfak tezgâhı", start: "2021", text: "Her yemeği sahibinden önce denetledi." },
    { id: "e2", role: "Gece bekçisi", org: "Koridor", start: "2019", end: "2021", text: "Saat 03:00'te tüm odaları koşarak kontrol etti." },
  ],
  education: [{ id: "s1", role: "Avlanma diploması", org: "Bahçe akademisi", start: "2018", end: "2019" }],
  skills: ["Kutuya sığmak", "Masadan eşya düşürmek", "Mırlama"],
  languages: ["Miyavca (ana dil)", "İnsanca (anlıyor, cevap vermiyor)"],
}

export function CatCv() {
  let $template: CvTemplate = "modern"
  let $accent = "brand-orange"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* Our own look controls: Segmented groups are reachable with Tab and switched with the arrow keys. */}
      <Segmented size="sm" aria-label="Şablon" bind:value={$template}
        options={[{ value: "classic", label: "Klasik" }, { value: "modern", label: "Modern" }, { value: "compact", label: "Sıkı" }]} />
      <Segmented size="sm" aria-label="Renk" bind:value={$accent}
        options={[{ value: "brand-orange", label: "Turuncu" }, { value: "brand-purple", label: "Mor" }, { value: "brand-green", label: "Yeşil" }]} />
    </div>
    <CvBuilder value={MIRMIR} view="preview" template={() => $template} accent={() => $accent}
      labels={{ summary: "Hakkında", experience: "Deneyim", education: "Eğitim", skills: "Yetenekler", languages: "Diller", present: "Hâlâ", contact: "İletişim" }} />
  </div>
}
