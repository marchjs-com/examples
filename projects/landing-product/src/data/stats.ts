// The four numbers of the stats band (StatsBand).
//
// Each StatItem is a value that counts up when the band scrolls into view, plus a label. Formatting options:
// - format: Intl.NumberFormat options; { notation: "compact" } turns 250000 into "250 B" in Turkish.
// - suffix / prefix: text glued to the number ("+", " kat", "%").
// - decimals: how many decimals the count shows (4.8 needs 1, otherwise it would count to 5).
// - note: a small line under the label.
import type { StatItem } from "march/landing";

export const STATS: StatItem[] = [
  { value: 250000, label: "kişi HADİ'de", format: { notation: "compact" }, suffix: "+" },
  { value: 1200, label: "etkinlik her hafta" },
  { value: 4.8, decimals: 1, label: "uygulama puanı", note: "5 üzerinden" },
  { value: 81, label: "ilde etkinlik" },
]
