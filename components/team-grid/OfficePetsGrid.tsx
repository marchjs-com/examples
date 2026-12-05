// OfficePetsGrid: the smallest fun TeamGrid: the office's pets get their own "meet the team" page. Each card has a
// role ("Moral müdürü"), a team (the species) and a city; pressing a card opens it with the bio and the skills.
//
// What it shows:
// - `members`: only id and name are required; role, team, city, bio and skills fill the card when given.
//   No photo here: the card draws the initials on a colour by itself (Avatar's fallback), so no image is needed.
// - The team chips appear by themselves when there are two or more teams, each with its count.
// - Pressing a card opens it in place (it spans the row); Escape or a second press closes it.
// - `labels`: Turkish texts for the chips, the counter (count(n)) and the empty message.
// - Motion: the cards glide when the filter changes and the details fade in; motion="none" or reduced motion turns
//   it off.
// When to use it: an about page, a club's members, a classroom's "who is who".
import { TeamGrid, type TeamMember } from "march/company"

const PETS: TeamMember[] = [
  { id: "p1", name: "Pamuk", role: "Moral müdürü", team: "Kediler", city: "Kadıköy", bio: "Toplantıların ortasında klavyenin üstüne yatar; herkes mola verir.", skills: ["Mırlama", "Klavye ısıtma"] },
  { id: "p2", name: "Karabaş", role: "Güvenlik şefi", team: "Köpekler", city: "Üsküdar", bio: "Kargocuyu herkesten önce duyar.", skills: ["Havlama", "Kapı bekleme"] },
  { id: "p3", name: "Limon", role: "Sabah sunucusu", team: "Kuşlar", city: "Beşiktaş", bio: "09:00'da şarkıya başlar; alarm gerekmez.", skills: ["Islık", "Dakiklik"] },
  { id: "p4", name: "Tarçın", role: "Ziyaretçi karşılama", team: "Kediler", city: "Moda", bio: "Her yeni gelenin çantasını kontrol eder.", skills: ["Koklama", "Çanta denetimi"] },
  { id: "p5", name: "Fıstık", role: "Kurabiye kontrolü", team: "Köpekler", city: "Kadıköy", bio: "Mutfakta düşen her şeyden sorumlu.", skills: ["Hızlı koşu", "Masum bakış"] },
]

export function OfficePetsGrid() {
  return <div sx={{ flex: "col", gap: 2 }}>
    <h3>Ofisin asıl ekibi 🐾</h3>
    {/* labels.open(name): each card's accessible name (the face is a button with aria-expanded). */}
    <TeamGrid members={PETS}
      labels={{ all: "Hepsi", teams: "Türler", count: (n: number) => `${n} dost`, none: "Kimse yok.", open: (name: string) => `${name} kartını aç` }} />
  </div>
}
