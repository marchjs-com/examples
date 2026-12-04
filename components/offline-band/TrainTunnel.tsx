import { OfflineBand } from "march/app"
import { Button } from "march/ui"

// A train going through a tunnel: the smallest useful OfflineBand.
// The band normally follows the browser's real connection by itself (it asks March's ViewportManager), so in an app
// you would just write <OfflineBand />. Here we drive it with the `online` prop instead, so you can try it without
// unplugging anything: press the button and the "train" enters the tunnel.
//
// What you see:
// - offline: a slim dark band slides in from the top of the box and stays while the connection is gone.
// - back online: the band turns green with a check for a short moment ("Back online"), then slides away.
// Screen readers hear both changes once, through a polite live region; the band never steals the focus.

export function TrainTunnel() {
  // `online` takes a value or a function. A function (here reading the signal) keeps the band live: every change of
  // $online is seen at once, no extra wiring.
  let $online = true
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* position="inline": the band sits where it is written (inside this example) instead of the page's top edge.
        texts: our own words for both states; anything left out keeps its translated default. */}
    <OfflineBand online={() => $online} position="inline"
      texts={{ offline: "Tüneldesin: bağlantı yok", back: "Tünelden çıktın, bağlantı geri geldi" }} />
    <p sx={{ m: 0 }}>{() => ($online ? "🚆 İzmir → Ankara, açık havada" : "🚇 Tünelin içindesin")}</p>
    {/* A plain March Button flips the signal; the band animates on its own when `online` changes. */}
    <Button variant="primary" on:click={() => { $online = !$online }}>{() => ($online ? "Tünele gir" : "Tünelden çık")}</Button>
  </div>
}
