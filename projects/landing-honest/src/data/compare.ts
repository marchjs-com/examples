// The comparison table (HonestCompare): HADİ next to an ordinary small event group.
//
// COMPARE_COLUMNS: one entry per column; the column with id "us" is the product, the others are what it is compared
// with (add a third column by adding { id, name } and a value for that id in every row).
// COMPARE_ROWS: each row has a label and `values`, one per column id:
// - true / false: yes / no; "partial": partly; any other string: shown as text (the "Kurulum" row).
// - note: why. Rows where another column is ahead of "us" keep their note visible, so write a fair reason there.
// Keep the rows where the product is behind: they are the point of the page. Sample content.
import type { CompareColumn, CompareRow } from "march/landing";

export const COMPARE_COLUMNS: CompareColumn[] = [
  { id: "us", name: "HADİ" }, { id: "group", name: "Küçük etkinlik grubu" },
]
export const COMPARE_ROWS: CompareRow[] = [
  { label: "Yeni etkinlik keşfet", values: { us: true, group: false } },
  { label: "Yeni insanlarla tanış", values: { us: true, group: "partial" } },
  { label: "Planlı etkinlikler ve takvim", values: { us: true, group: "partial" } },
  { label: "Bilet satışı", values: { us: true, group: false } },
  { label: "Sohbet, akış, görüntülü görüşme", values: { us: true, group: "partial" } },
  { label: "Arkadaş listesi", values: { us: true, group: false } },
  { label: "Herkes birbirini tanır", values: { us: "partial", group: true }, note: "Küçük bir grupta herkes tanıdık. HADİ'de de kendi grubunu kurabilirsin, ama kapı yeni insanlara hep açık." },
  { label: "Sade: tek sohbet, başka bir şey yok", values: { us: false, group: true }, note: "HADİ çok şey yapar; yalnız beş arkadaşla buluşmak istiyorsan bir mesaj grubu daha sade." },
  { label: "Kurulum", values: { us: "Uygulama ya da tarayıcı", group: "Bir mesaj grubu" } },
]
