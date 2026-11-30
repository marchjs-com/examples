// The story "HADİ'de bir cumartesi" (A Saturday on HADİ): ten passages, five endings. Sample content.
//
// SATURDAY is a record of passage id → StoryPassage (march/landing). main.tsx starts it at "intro".
// A passage has:
// - title, and body (any nodes; here one paragraph).
// - color: a theme colour token; the passage and its scene are painted in it.
// - media: a picture beside the text; here a decorative Scene (below).
// - choices: [{ label, note?, to }]: the buttons; `to` is the id of the passage they lead to, `note` a small line under
//   the label. Keys 1–9 pick them in order, so keep the most natural choice first.
// - ending: a passage without choices is an end; `ending` is its name, counted in "endings found".
// To write your own story: start from "intro", give every choice a `to` that exists in the record, and make sure every
// path reaches a passage with an `ending`. This file is .tsx because bodies and media are JSX.
import type { StoryPassage } from "march/landing";

/**
 * A decorative scene for a passage: three soft shapes and a big label ("09:12", "5 km") in the passage colour.
 * kind picks a shape variant (.sc-bs-<kind> in styles.css; sun, map, wave, dice, pin, table, hearts). aria-hidden:
 * the passage text carries the meaning.
 */
const Scene = (props: { kind: string; label: string }) => <div class={`sc-bs-scene sc-bs-${props.kind}`} aria-hidden="true"><i /><i /><i /><span>{props.label}</span></div>

export const SATURDAY: Record<string, StoryPassage> = {
  intro: { title: "Cumartesi sabahı", color: "brand-orange", media: <Scene kind="sun" label="09:12" />,
    body: <p>Hafta sonu boş. HADİ'yi açtın; yakınında bir sürü şey oluyor. Ne yapmak istersin?</p>,
    choices: [
      { label: "Yakınımdaki etkinliklere bakayım", note: "Kadıköy · bugün 14 etkinlik", to: "explore" },
      { label: "Kendi buluşmamı kurayım", note: "birkaç adımda", to: "host" },
      { label: "Akşam için tanışma yemeğine yer ayırtayım", note: "6 kişilik masalar", to: "dinner" },
    ] },
  explore: { title: "Yakınında bugün", color: "brand-blue", media: <Scene kind="map" label="3 km" />,
    body: <p>Üç etkinlik gözüne çarpıyor: sahilde koşu, kafede masa oyunu gecesi ve gün batımında fotoğraf yürüyüşü.</p>,
    choices: [
      { label: "Sahil koşusu", note: "10:00 · 5 km · 12 kişi", to: "run" },
      { label: "Masa oyunu gecesi", note: "15:00 · yeni başlayanlar hoş geldi", to: "games" },
    ] },
  run: { title: "Sahilde", color: "brand-green", media: <Scene kind="wave" label="5 km" />,
    body: <p>Isınırken yanındaki "İlk kez mi geliyorsun?" diye soruyor. Koşu bitince grup kahve içmeye gidiyor.</p>,
    choices: [
      { label: "Ben de geliyorum", to: "friends" },
      { label: "Fotoğrafları paylaşıp eve döneyim", to: "story" },
    ] },
  games: { title: "Masa oyunu gecesi", color: "brand-purple", media: <Scene kind="dice" label="4–6" />,
    body: <p>Masada dört kişisiniz; kuralları en iyi bilen sensin. Oyun bitince biri haftaya tekrar buluşmayı öneriyor.</p>,
    choices: [
      { label: "Etkinliği ben kurayım", to: "regular" },
      { label: "Arkadaş olarak ekleyelim", to: "friends" },
    ] },
  host: { title: "Kendi buluşman", color: "brand-orange", media: <Scene kind="pin" label="+1" />,
    body: <p>Ne kuruyorsun? Yer ve saat belli; kontenjanı sen belirliyorsun.</p>,
    choices: [
      { label: "Kitap kulübü, 8 kişi", note: "ücretsiz", to: "regular" },
      { label: "Seramik atölyesi, biletli", note: "bilet HADİ'den", to: "tickets" },
    ] },
  dinner: { title: "Akşam 20:00", color: "brand-blue", media: <Scene kind="table" label="6" />,
    body: <p>Altı kişilik masada herkesin ortak ilgisi seyahat. Tatlıya gelmeden bir sonraki rota konuşuluyor.</p>,
    choices: [
      { label: "Rota grubuna katıl", to: "friends" },
      { label: "Görüntülü tanışmayı sürdür", note: "uzaktaki bir arkadaş da katılıyor", to: "story" },
    ] },
  // The five endings: no choices, an `ending` name each.
  friends: { title: "Yeni arkadaşlar", ending: "Sosyal kelebek", color: "brand-green", media: <Scene kind="hearts" label="+4" />,
    body: <p>Gün bitmeden arkadaş listen dört kişi büyüdü. Hafta içi sohbet hiç durmadı.</p> },
  story: { title: "Anılar akışta", ending: "Hikâye anlatıcısı", color: "brand-purple", media: <Scene kind="hearts" label="48" />,
    body: <p>Paylaştığın hikâye kırk sekiz beğeni aldı; iki kişi bir dahaki etkinliği soruyor.</p> },
  regular: { title: "Her hafta", ending: "Topluluk lideri", color: "brand-orange", media: <Scene kind="pin" label="her salı" />,
    body: <p>Etkinliğini tekrarlayan yaptın. Üçüncü haftada yeni gelenler eskileri geçti.</p> },
  tickets: { title: "Biletler tükendi", ending: "Girişimci", color: "brand-blue", media: <Scene kind="table" label="12/12" />,
    body: <p>Atölyenin on iki bileti bir günde bitti; bekleme listesine yedi kişi yazıldı.</p> },
}
