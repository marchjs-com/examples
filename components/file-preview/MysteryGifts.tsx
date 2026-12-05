// MysteryGifts: the smallest fun FilePreview — four wrapped gifts, each one a different kind of file. Unwrap one and
// FilePreview draws it the right way: a poem as text, a recipe as a JSON tree, a score table from CSV, a drawing as a
// picture. The same component, four views, no code per kind.
//
// What it shows:
// - `file` takes a real File (`new File([text], name, { type })`), a Blob or a plain { name, text / bytes / url }.
// - The kind comes from the name and the type: .md is text, .json a tree (two levels open), .csv a table, .svg an
//   image (here through a blob: address, so no picture file is needed).
// - header={false} hides the name / size / Download bar: a gift needs no download button.
// - `file` may be a function: the preview follows our signal and draws the next gift.
// When to use it: show what a file holds without leaving the page (attachments, uploads, a picked file).
import { FilePreview, type PreviewSource } from "march/files"
import { Button } from "march/ui"

// A small drawing as a blob: address (March does not load SVG data: URLs into an image; a blob: address is allowed).
const STAR = URL.createObjectURL(new Blob([
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="20" fill="#1e1b4b"/>` +
  `<path d="M60 18 72 48 104 50 79 70 88 102 60 84 32 102 41 70 16 50 48 48z" fill="#facc15"/></svg>`], { type: "image/svg+xml" }))

const GIFTS: { emoji: string; label: string; file: PreviewSource }[] = [
  { emoji: "🎁", label: "Şiir", file: new File(["# Kış\n\nKar yağdı sessizce,\npencereye bir yıldız kondu.\n"], "kis-siiri.md", { type: "text/markdown" }) },
  { emoji: "🎀", label: "Tarif", file: new File([JSON.stringify({ ad: "Sıcak çikolata", kişi: 2, malzemeler: ["süt", "kakao", "tarçın"], süre: { hazırlık: 2, pişirme: 5 } })], "tarif.json", { type: "application/json" }) },
  { emoji: "🧧", label: "Skorlar", file: new File(["oyuncu,puan\nEce,120\nMert,95\nDeniz,140\n"], "skorlar.csv", { type: "text/csv" }) },
  { emoji: "🎉", label: "Çizim", file: { name: "yildiz.svg", type: "image/svg+xml", url: STAR } },
]

export function MysteryGifts() {
  // Which gift is open (-1: none yet). FilePreview shows its "No file" state for null.
  let $open = -1
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {GIFTS.map((g, i) => <Button variant="ghost" pressed={() => $open === i} on:click={() => { $open = i }}>{`${g.emoji} ${g.label}`}</Button>)}
    </div>
    <FilePreview header={false} file={() => ($open >= 0 ? GIFTS[$open]!.file : null)} labels={{ empty: "Bir hediye seç ve aç" }} />
  </div>
}
