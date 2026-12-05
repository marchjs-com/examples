// CvBuilderLab: the full-featured CvBuilder example; it uses every prop at least once.
//
// Props shown here: value + setValue (bind:value), template + setTemplate (bind:template), accent + setAccent
// (bind:accent), accents, view + setView (bind:view), paper, labels (every text), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CvBuilderLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { CvBuilder, emptyCv, type CvData, type CvTemplate } from "march/life"
import { Segmented, Toggle, Button } from "march/ui"

const SAMPLE: CvData = {
  name: "Kerem Aydın",
  title: "Ürün tasarımcısı",
  email: "kerem@ornek.test",
  phone: "+90 555 000 00 00",
  location: "Eskişehir",
  website: "kerem.ornek.test",
  summary: "Karmaşık işleri sade ekranlara çeviren tasarımcı.",
  experience: [{ id: "j1", role: "Tasarımcı", org: "Porsuk Stüdyo", start: "2022", text: "Mobil uygulamanın tasarım sistemini kurdu." }],
  education: [{ id: "s1", role: "Endüstriyel tasarım", org: "Anadolu Teknik", start: "2016", end: "2020" }],
  skills: ["Prototip", "Kullanıcı araştırması"],
  languages: ["Türkçe", "Almanca"],
}

type View = "both" | "edit" | "preview"
type Paper = "a4" | "letter"

export function CvBuilderLab() {
  // Everything the panel changes, as signals.
  let $cv: CvData = SAMPLE
  let $template: CvTemplate = "classic"
  let $accent = "brand-blue"
  let $view: View = "both"
  let $paper: Paper = "a4"
  let $still = false
  return <div class="lab-cv" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Görünüm" bind:value={$view}
        options={[{ value: "both", label: "İkisi" }, { value: "edit", label: "Yalnız editör" }, { value: "preview", label: "Yalnız kâğıt" }]} />
      <Segmented size="sm" aria-label="Kâğıt" bind:value={$paper} options={[{ value: "a4", label: "A4" }, { value: "letter", label: "Letter" }]} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $cv = emptyCv() }}>Boş özgeçmiş</Button>
      <Button size="sm" variant="ghost" on:click={() => { $cv = SAMPLE }}>Örneği yükle</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `şablon: ${$template} · renk: ${$accent} · görünüm: ${$view} · iş: ${$cv.experience.length} · ad: ${$cv.name || "—"}`}</p>
    {/* The props, group by group:
        - bind:value: the CV (emptyCv() gives an empty one to start from). Every edit writes a new object back.
        - bind:template: "classic", "modern" (a coloured side column) or "compact"; the editor's own switch writes it.
        - bind:accent + accents: the accent colour and the swatches to choose from (theme tokens).
        - bind:view: "both" (side by side; one at a time on a narrow screen), "edit" or "preview".
        - paper: the PrintPreview's paper ("a4", "a5", "letter", "legal").
        - labels: every text; remove(what) names each entry's remove button for screen readers.
        - motion: false / "none": new entries do not slide in, templates do not cross-fade (reduced motion does the
          same).
        - class: our class on the root. */}
    <CvBuilder class="lab-cv-builder" bind:value={$cv} bind:template={$template} bind:accent={$accent} bind:view={$view}
      accents={["brand-blue", "brand-green", "brand-pink", "neutral"]} paper={() => $paper} motion={() => ($still ? "none" : true)}
      labels={{
        you: "Hakkınızda", name: "Ad soyad", title: "Unvan", email: "E-posta", phone: "Telefon", location: "Konum", website: "Web sitesi",
        summary: "Özet", experience: "Deneyim", education: "Eğitim", skills: "Yetenekler", languages: "Diller",
        role: "Pozisyon", org: "Kurum", school: "Okul", degree: "Bölüm", start: "Başlangıç", end: "Bitiş", details: "Ayrıntılar",
        addJob: "İş ekle", addSchool: "Okul ekle", remove: (what: string) => `${what} kaldır`, present: "Devam ediyor",
        template: "Şablon", classic: "Klasik", modern: "Modern", compact: "Sıkı", accent: "Vurgu rengi",
        edit: "Düzenle", preview: "Önizleme", contact: "İletişim",
      }} />
  </div>
}
