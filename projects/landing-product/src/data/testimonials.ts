// What people say about HADİ: the quotes of the testimonial wall (Testimonials, in more.tsx). Sample content.
//
// A Testimonial is a quote, a name, a role (shown under the name) and an optional 1–5 rating (drawn as stars and
// read out as "5 of 5"). An avatar field (an image URL) can be added per quote.
// The wall balances any number of quotes into columns, so add or remove freely.
import type { Testimonial } from "march/landing";

export const QUOTES: Testimonial[] = [
  { quote: "Yeni şehirde ilk arkadaşlarımı bir tanışma yemeğinde buldum.", name: "Deniz Arı", role: "İzmir", rating: 5 },
  { quote: "Koşu grubumuzu HADİ'de kurduk; her salı yeni biri katılıyor.", name: "Mert Kaya", role: "Etkinlik düzenleyici, İstanbul", rating: 5 },
  { quote: "Atölyemin biletlerini ayrı bir siteye gerek kalmadan sattım.", name: "Leyla Demir", role: "Seramik atölyesi, Ankara", rating: 5 },
  { quote: "Sohbet, akış, etkinlik: telefonumda artık tek uygulama var.", name: "Can Yıldız", role: "Eskişehir", rating: 4 },
  { quote: "Hafta sonu ne yapsak derdi bitti; yakındakilere bakıp çıkıyoruz.", name: "Ece Tan", role: "Bursa", rating: 5 },
  { quote: "Etkinlik öncesi görüntülü tanıştık, buluşmada kimse yabancı değildi.", name: "Arda Su", role: "Antalya", rating: 5 },
  { quote: "Premium'daki filtrelerle tam ilgimi çeken etkinlikleri buluyorum.", name: "Selin Ak", role: "HADİ Premium, İstanbul", rating: 5 },
  { quote: "Kitap kulübümüzün anılarını hikâyelerde paylaşıyoruz.", name: "Bora Er", role: "Kitap kulübü, Trabzon", rating: 5 },
]
