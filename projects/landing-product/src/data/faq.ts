// The frequently asked questions (Faq, in more.tsx).
//
// A FaqItem is a question (q) and its answer (a; text or a node). keywords is optional extra text that the Faq's
// search box matches against (add `search` to the Faq in more.tsx to show it): put the words people might type that
// do not appear in the question itself ("fiyat" for a question about Premium).
import type { FaqItem } from "march/landing";

export const FAQ: FaqItem[] = [
  { q: "HADİ ücretsiz mi?", a: "Evet. Etkinlik keşfetmek, katılmak, sohbet ve akış ücretsiz. HADİ Premium isteğe bağlı ek özellikler sunar.", keywords: "fiyat premium para" },
  { q: "Telefonda mı, tarayıcıda mı?", a: "İkisinde de. Uygulamayı indirebilir ya da tarayıcıdan hiçbir şey kurmadan kullanabilirsin.", keywords: "uygulama indir web" },
  { q: "Kendi etkinliğimi nasıl kurarım?", a: "Ne, nerede, ne zaman ve kaç kişi: birkaç adımda yayında. İstersen bilet de satabilirsin." },
  { q: "Tanışma yemekleri nedir?", a: "Ortak ilgi alanı olan birkaç kişinin aynı masada buluştuğu yemekler. Yerini ayırırsın, gerisini HADİ ayarlar.", keywords: "yemek tanışma masa" },
  { q: "Etkinlik iptal olursa ne olur?", a: "Katılanlara hemen bildirim gider; biletli etkinliklerde iade düzenleyicinin koşullarına göre yapılır.", keywords: "iade iptal bilet" },
  { q: "Güvende miyim?", a: "Profilleri doğrulama, şikâyet ve engelleme her ekranda bir dokunuş uzağında.", keywords: "güvenlik engelle şikayet" },
]
