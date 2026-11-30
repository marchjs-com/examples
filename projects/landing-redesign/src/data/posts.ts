// The sample content of the compared screens (screens.tsx): three feed posts and one reading paragraph.
//
// POSTS feed both the old list and the new cards, so the comparison shows the same content in two designs; change a
// post here and both sides change. `who` also gives the avatar letter of the new cards. Keep the texts short: the
// screens are small and cut long lines with an ellipsis.
export const POSTS = [
  { who: "Elif", what: "Kadıköy'de akşam koşusu, 5 km, herkes gelebilir", when: "19:00" },
  { who: "Mert", what: "Pazar kahvaltısı için 3 kişi aranıyor", when: "Pazar" },
  { who: "Zeynep", what: "Masa oyunu gecesi: yeni başlayanlara anlatırız", when: "Cuma" },
]

/** The paragraph of the reading comparison (the old side shows it twice in small type, the new side once). */
export const TEXT = "Yakınındaki insanlarla bugün buluş. HADİ ilgi alanlarına uyan etkinlikleri gösterir, sen yalnız Katıl'a basarsın; gerisini topluluk halleder."
