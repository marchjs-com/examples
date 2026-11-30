// The "Yetenekler" (skills) list and the "Deneyim" (career) entries of more.tsx. Sample content: the employers are
// made up.
//
// SKILLS are FeatureItems (icon, title, body) shown by FeatureGrid variant="list"; any March icon works.
// CAREER entries are RoadmapItems: time, title, body and a status ("done", "now" or "next"). The status decides how
// the entry's dot is drawn on the line; "now" marks the current job. Newest first reads best for a career.
import { palette, code, zap, globe, layers, users } from "march/icons";

export const SKILLS = [
  { icon: palette, title: "Ürün ve arayüz tasarımı", body: "Kullanıcı araştırması, akışlar, tasarım sistemleri." },
  { icon: code, title: "Ön yüz geliştirme", body: "Erişilebilir, hızlı ve temalı arayüzler." },
  { icon: zap, title: "Hareket tasarımı", body: "Anlam taşıyan, akıcı mikro etkileşimler." },
  { icon: globe, title: "Çok dilli siteler", body: "RTL dahil, her dilde aynı özen." },
  { icon: layers, title: "Tasarım sistemleri", body: "Token, bileşen ve belge: tek kaynak." },
  { icon: users, title: "Atölye ve mentorluk", body: "Ekiplere tasarım ve ön yüz eğitimi." },
]
// `as const` keeps each status a literal ("now"), which is what Roadmap's status type expects.
export const CAREER = [
  { time: "2024 – bugün", title: "Bağımsız tasarımcı ve geliştirici", body: "Girişimler için ürün siteleri ve tasarım sistemleri.", status: "now" as const },
  { time: "2021 – 2024", title: "Kıdemli ürün tasarımcısı, Northwind", body: "Tasarım sistemini kurdu, 40 ekibe yaydı.", status: "done" as const },
  { time: "2018 – 2021", title: "Ön yüz geliştirici, Lumen", body: "Gerçek zamanlı analitik panosu.", status: "done" as const },
  { time: "2016 – 2018", title: "Stajyer tasarımcı, Orbit", body: "Etkinlik kimlikleri ve web siteleri.", status: "done" as const },
]
