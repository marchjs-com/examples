// JobApplicationCv: a real CV page in a job-application flow. The candidate writes on the left and sees the paper on
// the right; a progress line counts what is still missing, and "Başvuruya ekle" takes the finished CV.
//
// What it shows:
// - bind:value: the whole CV comes back into our signal on every keystroke; we read it to check what is missing and
//   to hand it to the application (in your app: save a draft, send it to your server).
// - bind:template and bind:accent: the look chosen in the editor comes back too, so it can be saved with the CV.
// - accents: our own short list of accent colours (theme tokens) instead of the default six.
// - paper="a4": the preview's paper ("letter" for North America). Print / "Save as PDF" come from the PrintPreview.
// - labels: the editor's words in Turkish (fields, buttons, the remove button's accessible name, the templates).
// - On a narrow screen the component shows one side at a time with its own Düzenle / Önizleme switch.
// When to use it: a careers page, a school's internship form, a freelancer profile.
import { CvBuilder, emptyCv, type CvData, type CvTemplate } from "march/life"
import { Button, Badge } from "march/ui"

const START: CvData = {
  ...emptyCv(),
  name: "Elif Demir",
  title: "Ön yüz geliştirici",
  email: "elif.demir@ornek.test",
  location: "İzmir",
  experience: [{ id: "x1", role: "Ön yüz geliştirici", org: "Kordon Yazılım", start: "2023", text: "Rezervasyon ekranlarını baştan yazdı; sayfa açılışını yarıya indirdi." }],
  skills: ["TypeScript", "Erişilebilirlik", "Tasarım sistemleri"],
  languages: ["Türkçe", "İngilizce"],
}

// What a reviewer expects to see; each missing item is listed under the editor.
const missing = (cv: CvData): string[] => [
  !cv.summary && "kısa özet",
  !cv.phone && "telefon",
  cv.education.length === 0 && "eğitim",
].filter((x): x is string => !!x)

export function JobApplicationCv() {
  let $cv: CvData = START
  let $template: CvTemplate = "classic"
  let $accent = "brand-blue"
  let $sent = false
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      {() => (missing($cv).length ? <Badge tone="warn">{`Eksik: ${missing($cv).join(", ")}`}</Badge> : <Badge tone="success">Özgeçmiş tamam</Badge>)}
      <Button size="sm" disabled={() => missing($cv).length > 0} on:click={() => { $sent = true }}>Başvuruya ekle</Button>
      {() => ($sent ? <span role="status">{`Eklendi: ${$cv.name}, ${$template} şablon`}</span> : null)}
    </div>
    <CvBuilder bind:value={$cv} bind:template={$template} bind:accent={$accent} paper="a4"
      accents={["brand-blue", "brand-green", "neutral"]}
      labels={{
        you: "Siz", name: "Ad soyad", title: "Unvan", email: "E-posta", phone: "Telefon", location: "Şehir", website: "Web sitesi",
        summary: "Özet", experience: "Deneyim", education: "Eğitim", skills: "Yetenekler", languages: "Diller",
        role: "Pozisyon", org: "Şirket", school: "Okul", degree: "Bölüm", start: "Başlangıç", end: "Bitiş", details: "Ayrıntılar",
        addJob: "İş ekle", addSchool: "Okul ekle", remove: (what: string) => `${what} kaldır`, present: "Devam ediyor",
        template: "Şablon", classic: "Klasik", modern: "Modern", compact: "Sıkı", accent: "Vurgu rengi",
        edit: "Düzenle", preview: "Önizleme", contact: "İletişim",
      }} />
  </div>
}
