// SeriesReview: a real-life Spoiler. A review of a TV series on a forum, with the plot twist blurred inline and a
// still from the finale hidden as a block.
//
// What it shows and why: reviewers want to talk about the ending without ruining it for others. An inline blurred
// Spoiler hides one sentence inside the paragraph; a `block` Spoiler with variant="noise" hides a whole block (here a
// picture) and shows a hint in its middle. onRevealedChange counts how many readers could not resist, the kind of
// signal a forum might show next to the post.
// Accessibility: while hidden, the content is aria-hidden and inert (links inside cannot be reached); once shown it is
// ordinary text. With reduced motion the content appears without the short unblur.
import { Card, Badge } from "march/ui"
import { Spoiler } from "march/text"

export function SeriesReview() {
  // How many spoilers this reader has opened.
  let $opened = 0
  return <Card title="Gece Treni — 2. sezon incelemesi" subtitle="Yazan: dizisever_42 · 5 dk okuma">
    <div sx={{ flex: "col", gap: 3, p: 3 }}>
      <p>
        {"Sezon yavaş başlıyor ama son iki bölüm her şeye değiyor. Finalde "}
        {/* The default variant "blur": the words are blurred in place; a click, Enter or Space reveals them. */}
        <Spoiler onRevealedChange={(v) => { if (v) $opened++ }}>makinistin aslında kayıp kardeş olduğu ortaya çıkıyor</Spoiler>
        {" ve bu, ilk bölümdeki her sahneyi yeniden düşündürüyor."}
      </p>
      {/* block: a whole block with a hint in the middle; variant="noise" covers it with a grainy texture.
          labels.hint: the hint's text. The "picture" here is a drawn placeholder; a real post would use Picture. */}
      <Spoiler block variant="noise" labels={{ hint: "Final sahnesinden kare: görmek için dokun" }} onRevealedChange={(v) => { if (v) $opened++ }}>
        <div style={{ height: "160px", display: "grid", placeItems: "center", fontSize: "3rem", background: "linear-gradient(135deg, #1e293b, #7c3aed)", borderRadius: "12px" }}>🚂🌙</div>
      </Spoiler>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <Badge tone="info">Puan: 9/10</Badge>
        <Badge>{() => `Açılan sürpriz: ${$opened}`}</Badge>
      </div>
    </div>
  </Card>
}
