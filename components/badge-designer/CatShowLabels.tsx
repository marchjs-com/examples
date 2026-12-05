// CatShowLabels: the smallest fun BadgeDesigner — name labels for the cats of a neighbourhood cat show. Every cat gets
// a sticker with its name, its coat and its street, ready to print on a sheet of labels and stick on the carriers.
//
// What it shows:
// - `people` is just a list of { name, role, org }; here the "people" are cats (role = coat, org = district).
// - size="label": the 70 × 37 mm sticker size; labels have no room for a QR code, so none is drawn.
// - accent="brand-pink": the band colour, a theme token (follows the light / dark theme).
// - controls={false}: only the printable sheets, no design panel: the design is fixed in code.
// - The sheets come from PrintPreview, so the print button and "Save as PDF" work as they are.
// When to use it: any quick run of name stickers where you already know the design: jars, plant pots, lunch boxes.
import { BadgeDesigner } from "march/events"

const CATS = [
  { name: "Pamuk", role: "Beyaz Van", org: "Kadıköy" },
  { name: "Duman", role: "Gri tekir", org: "Cihangir" },
  { name: "Zeytin", role: "Siyah", org: "Moda" },
  { name: "Tarçın", role: "Sarman", org: "Kuzguncuk" },
]

export function CatShowLabels() {
  // labels.badge names each sticker for screen readers in the preview ("Etiket: Pamuk"); the printed sheet carries
  // the text itself. New stickers pop in; motion={false} would make them appear at once.
  return <BadgeDesigner event="Mahalle Kedi Şenliği 🐾" people={CATS} size="label" accent="brand-pink" controls={false}
    labels={{ badge: (name: string) => `Etiket: ${name}` }} />
}
