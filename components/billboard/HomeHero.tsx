import { Billboard, type BillboardTitle } from "march/video"

// HomeHero: the big hero at the top of a streaming home page. The cover drifts slowly (Ken Burns); once the hero is in
// view the muted trailer starts, the synopsis fades away while it plays, and at its end the cover cross-fades back
// with a replay button. Play and More info are the two calls to action.
// Use this pattern for the featured title of a browse page.
export function HomeHero() {
  // A BillboardTitle is a VideoTitle (id, title, image, logo?, rating, synopsis…) plus trailer.
  const title: BillboardTitle = { id: "dalga", title: "Dalga Boyu", image: "/media/hadi-waves.jpg", trailer: "/media/hadi-waves.webm", rating: "7+",
    synopsis: "Okyanusun sesini kaydeden iki kardeş, dalgaların ritminde kayıp bir şarkıyı arıyor." }
  let $said = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* height: the hero's height; onPlay / onInfo: the two buttons (onInfo also gets the element, to grow a detail from) */}
    <Billboard title={title} height="24rem" onPlay={(t) => { $said = `Oynat: ${t.title}` }} onInfo={(t) => { $said = `Bilgi: ${t.title}` }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => $said}</span>
  </div>
}
