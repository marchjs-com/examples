// The self-check of the page (NotForYou): who HADİ is not for, and who it is for.
//
// NOT_FOR_YOU: each line is a NotForYouItem:
// - text: the statement the visitor recognises ("you always meet the same five friends").
// - detail: the honest reason it is not for them.
// - instead: the positive side, revealed when the visitor strikes the line out ("not me").
// FOR_YOU: the other list, who it IS for (text + detail; no `instead`, these lines are not toggles).
// Write the lines as plain statements about the visitor; four to six read best. Sample content.
import type { NotForYouItem } from "march/landing";

export const NOT_FOR_YOU: NotForYouItem[] = [
  { text: "Hep aynı beş arkadaşla buluşuyorsun", detail: "Yeni biri gelmesin istiyorsan bir mesaj grubu sana yeter.", instead: "Yeni yüzlere açıksın: HADİ'de her hafta yeni insanlarla tanışırsın." },
  { text: "Tek bir sade sohbet istiyorsun", detail: "HADİ akış, sohbet, etkinlik, tanışma: hepsi bir arada. Sana fazla gelebilir.", instead: "Hepsi bir arada olsun istiyorsun: sohbet, akış, etkinlik ve tanışma tek uygulamada." },
  { text: "Yeni insanlarla tanışmak istemiyorsun", detail: "HADİ'nin kapısı hep yeni insanlara açık.", instead: "Tanışmak istiyorsun: tanışma yemekleri ve etkinlikler seni bekliyor." },
  { text: "Telefonu az açmak istiyorsun", detail: "Akış, hikâyeler, etkinlik bildirimleri: HADİ'de hep bir şey oluyor.", instead: "Hareketli bir hayat seviyorsun: HADİ'de her gün yeni bir şey var." },
]
export const FOR_YOU: NotForYouItem[] = [
  { text: "Yeni insanlarla tanışmak istiyorsun", detail: "Tanışma yemekleri, ilgi alanına göre gruplar." },
  { text: "Etkinlik bulmak da kurmak da istiyorsun", detail: "Planlı etkinlikler, takvim, gerekirse bilet." },
  { text: "Sohbet, akış ve etkinlik tek yerde olsun", detail: "Ayrı ayrı uygulama yerine tek bir HADİ." },
]
