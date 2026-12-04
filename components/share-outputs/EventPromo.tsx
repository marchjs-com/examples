import { Card, Badge, toast } from "march/ui"
import { ShareOutputs } from "march/library"
import { defineShareTemplate, type ShareOutput } from "march/media-lib/share"

// EventPromo: the real-life ShareOutputs example, the announcement of an event ("Jazz night").
// What it shows: design the poster once, then make every size it is shared in with one button: a story, square and
// portrait posts, a wide cover, a size of your own (the ticket site's banner) and a size for messaging apps. When the
// files are ready, a badge shows how many there are and their total size, and a toast tells the person.
// Props / APIs shown here: source (a canvas), templates (built-in ids mixed with your own template), selected (the
// sizes that start ticked), safeArea (hatched edges where an app's own buttons sit), shareText (for the system share
// sheet), onDone (receives the rendered outputs), and defineShareTemplate (a size of your own).
// How to use it as a reference: copy the TICKET line to add a size the built-in list lacks, and the `done` function
// to react to the finished files (here it only counts them; you could upload or store them instead).

// A size of your own: an id, a label, which group it appears in (here: the covers) and the size in pixels.
// An optional maxBytes limit would make the renderer shrink the file to fit; this one has none.
const TICKET = defineShareTemplate({ id: "ticket-banner", label: "Bilet sayfası afişi", group: "cover", width: 1200, height: 400 })

// The poster is painted on a canvas: a blue-to-orange sky, a sun and the event text. ShareOutputs accepts a canvas
// (a blob, an image or a video would do as well) and crops it for every size.
function poster() {
  const cv = document.createElement("canvas")
  cv.width = 1600; cv.height = 1000
  const g = cv.getContext("2d")!
  const sky = g.createLinearGradient(0, 0, 1600, 1000)
  sky.addColorStop(0, "#123a6b"); sky.addColorStop(1, "#f2801f")
  g.fillStyle = sky
  g.fillRect(0, 0, 1600, 1000)
  g.fillStyle = "#ffd27a"
  g.beginPath(); g.arc(1080, 380, 150, 0, Math.PI * 2); g.fill()
  g.fillStyle = "#fff"
  g.font = "800 120px system-ui, sans-serif"
  g.fillText("CAZ GECESİ", 90, 220)
  g.font = "600 44px system-ui, sans-serif"
  g.fillText("Cumartesi · 21.00 · Rıhtım", 96, 300)
  return cv
}

export function EventPromo() {
  // The summary shown in the badge, empty until the files are made.
  let $ready = ""
  // onDone: called with the list of rendered outputs ({ blob, ... } each). Add the blob sizes, show "n files · x MB"
  // and raise a toast.
  const done = (outs: ShareOutput[]) => {
    const mb = outs.reduce((n, o) => n + o.blob.size, 0) / 1024 / 1024
    $ready = `${outs.length} dosya · ${mb.toFixed(1)} MB`
    toast("Duyuru dosyaları hazır")
  }
  return <Card title="Caz gecesi duyurusu" actions={$ready ? <Badge tone="success">{$ready}</Badge> : null}>
    {/* source: the poster canvas. templates: the sizes on offer, the order is the order of the tiles; plain strings
        are built-in template ids and TICKET is the size defined above. selected: the ids that start ticked.
        safeArea: shows the hatched safe-area edges on the story tile from the start. shareText: the title and text
        the system share sheet receives. onDone: runs after the "create" button has made the files. */}
    <ShareOutputs source={poster()} templates={["story", "post-square", "post-portrait", "cover-wide", TICKET, "messaging"]}
      selected={["story", "post-portrait", "ticket-banner"]} safeArea shareText={{ title: "Caz Gecesi", text: "Cumartesi 21.00, Rıhtım" }} onDone={done} />
  </Card>
}
