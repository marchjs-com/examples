// CertificateMakerLab: the full-featured CertificateMaker example; it uses every prop at least once.
//
// Props shown here: names + setNames (bind:names), title (bind:title), lead, event (bind:event), date, text, signers,
// look (bind:look), accent (bind:accent), accents, verify, paper, controls, labels (names, namesHint, title, event,
// style, classic, modern, minimal, accent, count, verify, page), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CertificateMakerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { CertificateMaker, type CertificateStyle } from "march/events"
import { type PaperSize } from "march/files"
import { Button, Segmented, Toggle } from "march/ui"

export function CertificateMakerLab() {
  // Everything the panel changes, as signals (all bound both ways).
  let $names = ["Ahmet Yurt", "Berna Işık"]
  let $title = "Katılım Sertifikası"
  let $event = "March Laboratuvarı"
  let $look: CertificateStyle = "classic"
  let $accent = "brand-gold"
  // The Lab's own choices: the paper, the controls, the signers and motion.
  let $paper: PaperSize = "a4"
  let $controls = true
  let $signers = true
  let $still = false
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Kâğıt" bind:value={$paper}
        options={[{ value: "a4", label: "A4" }, { value: "a5", label: "A5" }, { value: "letter", label: "Letter" }]} />
      <Toggle label="Panel" bind:value={$controls} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" on:click={() => { $names = [...$names, "Cem Tunç"] }}>Ad ekle</Button>
      <Button size="sm" variant="ghost" on:click={() => { $signers = !$signers }}>{() => ($signers ? "İmzacıları gizle" : "İmzacıları göster")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `görünüm: ${$look} · vurgu: ${$accent} · başlık: ${$title} · etkinlik: ${$event}`}</p>
    {/* The props, group by group:
        - bind:names: one landscape page per name; the panel's text box writes the list back.
        - bind:title / bind:event: the two text fields of the panel; lead is the line before the name.
        - date: ISO or a Date (fixed here so every run prints the same date); text: a sentence under the event.
        - signers: up to three { name, title } signature lines (here switched on and off).
        - bind:look: "classic" | "modern" | "minimal"; bind:accent with our own accents (theme tokens).
        - verify(name): a QR code per page that leads to a verification address.
        - paper: "a4" (default), "a5", "letter" or "legal"; always landscape.
        - controls: false shows only the pages. labels: every text; count, verify and page are functions.
        - motion: false / "none": the seal does not turn in and a new look does not fade in; reduced motion does the same.
        - class: our class on the root (the tests find the Lab by it). */}
    <CertificateMaker class="lab-cert" bind:names={$names} bind:title={$title} bind:event={$event} bind:look={$look}
      bind:accent={$accent} accents={["brand-gold", "brand-blue", "brand-green"]}
      lead="Bu belge ile" date="2026-12-05" text="8 saatlik uygulamalı çalışma · Ankara"
      signers={() => ($signers ? [{ name: "Leyla Kaya", title: "Eğitmen" }, { name: "Murat Ateş", title: "Koordinatör" }] : [])}
      verify={(name: string) => `https://example.com/dogrula?ad=${encodeURIComponent(name)}`}
      paper={() => $paper} controls={() => $controls} motion={() => ($still ? "none" : true)}
      labels={{
        names: "Adlar", namesHint: "Her satıra bir ad", title: "Başlık", event: "Etkinlik", style: "Görünüm",
        classic: "Klasik", modern: "Çağdaş", minimal: "Sade", accent: "Vurgu rengi",
        count: (n: number) => `${n} sertifika`, verify: (name: string) => `${name} sertifikasını doğrula`,
        page: (name: string) => `Sertifika: ${name}`,
      }} />
  </div>
}
