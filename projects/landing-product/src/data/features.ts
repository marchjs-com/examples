// The six features of the "Neler var" section (FeatureGrid).
//
// Each item is a FeatureItem from march/landing: an icon (any March icon), a title and a short body. Edit the texts
// here; the order matters for the bento layout, because main.tsx gives tile sizes and pictures by position (first =
// big tile with the product screen, fourth = wide tile with a counter). Keep six items or adjust that list in main.tsx.
// Optional fields you can add per item: href (the whole tile becomes a link) and tone (the icon colour).
import type { FeatureItem } from "march/landing";
import { mapPin, users, message, video, ticket, heart } from "march/icons";

export const FEATURES: FeatureItem[] = [
  { icon: mapPin, title: "Yakınındaki etkinlikler", body: "Bugün, bu hafta sonu ya da gelecek ay: ilgi alanına göre, haritada ve takvimde." },
  { icon: users, title: "Tanışma yemekleri", body: "Birkaç kişilik masalar; ortak ilgi alanı olanlarla aynı sofrada." },
  { icon: message, title: "Sohbet ve gruplar", body: "Birebir, grup ve etkinlik sohbetleri; buluşmadan önce de sonra da." },
  { icon: ticket, title: "Bilet sat", body: "Etkinliğini kur, kontenjanı belirle, bileti HADİ'den sat." },
  { icon: video, title: "Görüntülü görüşme", body: "Uzaktaki arkadaşınla ya da etkinlik öncesi tanışmak için." },
  { icon: heart, title: "Akış ve hikâyeler", body: "Etkinlik anılarını paylaş, beğen, keşfet." },
]
