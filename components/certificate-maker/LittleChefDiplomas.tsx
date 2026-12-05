// LittleChefDiplomas: the smallest fun CertificateMaker — diplomas for the kids who finished a weekend cooking class.
// Each name becomes its own landscape page with a turning seal, ready to print and hand out with the cookies.
//
// What it shows:
// - `names`: one certificate per name.
// - `title`, `lead` and `event`: the three lines around the name ("Minik Şef Diploması", "Bu diploma", the class).
// - look="modern" + accent="brand-orange": the page design and its accent colour (a theme token).
// - `date`: an ISO date, written in the page's language ("6 Aralık 2026").
// - controls={false}: only the pages (PrintPreview with its print button), no editing panel.
// - The seal turns in when the pages appear; motion={false} or reduced motion keeps it still.
// When to use it: classes, camps, competitions: any small batch of certificates with a fixed design.
import { CertificateMaker } from "march/events"

export function LittleChefDiplomas() {
  return <CertificateMaker names={["Ada", "Kerem", "Mira"]} title="Minik Şef Diploması 🧁" lead="Bu diploma"
    event="Hafta Sonu Kurabiye Atölyesi" text="Un, şeker ve sabırla 24 kurabiye pişirdi."
    look="modern" accent="brand-orange" date="2026-12-06" controls={false} />
}
