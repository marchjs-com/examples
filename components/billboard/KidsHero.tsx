import { Billboard } from "march/video"

// KidsHero: a calm hero for a kids profile: no autoplaying trailer, a shorter synopsis, no age bar, a gentle rise
// instead of the full cinematic motion, and our own button texts.
// Use this pattern where motion and sound should wait for a press.
export function KidsHero() {
  // autoplay={false}: the trailer waits; lines: synopsis lines; rating={false}: no age bar; labels: own texts.
  return <Billboard height="20rem" autoplay={false} lines={2} rating={false} motion="rise" labels={{ play: "Hadi izleyelim", info: "Neler var?" }}
    title={{ id: "geo", title: "Yeşil Geometri", image: "/media/cover-3.jpg", trailer: "/media/video.webm", synopsis: "Şekillerden oluşan bir ormanda kaybolan üçgen, eve dönmek için sayıları öğrenir." }} />
}
