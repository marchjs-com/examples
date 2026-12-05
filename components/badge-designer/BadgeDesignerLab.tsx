// BadgeDesignerLab: the full-featured BadgeDesigner example; it uses every prop at least once.
//
// Props shown here: people + setPeople (bind:people), event (bind:event), size (bind:size), layout (bind:layout),
// accent (bind:accent), accents, qr (bind:qr), code, controls, labels (people, peopleHint, event, size, card, lanyard,
// label, layout, horizontal, vertical, accent, qr, count, badge), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BadgeDesignerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { BadgeDesigner, parsePeople, BADGE_SIZES, type BadgePerson, type BadgeSize } from "march/events"
import { Button, Toggle } from "march/ui"

// parsePeople reads "Name; Role; Company" lines (commas and tabs work too): handy when the list is pasted.
const START: BadgePerson[] = parsePeople("Ayla Demir; Konuşmacı; Mavi Atölye\nCan Öztürk; Katılımcı; Nar Stüdyo\nSevgi Aydın; Gönüllü")

export function BadgeDesignerLab() {
  // Everything the panel changes, as signals (all bound both ways).
  let $people: BadgePerson[] = START
  let $event = "Laboratuvar Günü"
  let $size: BadgeSize = "card"
  let $layout: "horizontal" | "vertical" = "horizontal"
  let $accent = "brand-orange"
  let $qr = true
  // The Lab's own switches: show the design panel, and motion.
  let $controls = true
  let $still = false
  // BADGE_SIZES gives each size in millimetres; we show the current one.
  const $mm = BADGE_SIZES[$size]
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Toggle label="Tasarım paneli" bind:value={$controls} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" on:click={() => { $people = [...$people, { name: "Deniz Yalın", role: "Katılımcı", code: "Y-7" }] }}>Kişi ekle</Button>
      <Button size="sm" variant="ghost" on:click={() => { $people = START }}>Listeyi sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `boyut: ${$size} (${$mm[0]} × ${$mm[1]} mm) · düzen: ${$layout} · vurgu: ${$accent} · QR: ${$qr ? "açık" : "kapalı"} · etkinlik: ${$event}`}</p>
    {/* The props, group by group:
        - bind:people: the list; the panel's text box parses lines back into people (parsePeople).
        - bind:event / bind:size / bind:layout / bind:accent / bind:qr: every design choice is ours and can be set
          from outside too (the line above reads them).
        - accents: the band colours offered (theme tokens); the swatches are a radio group named by labels.accent.
        - code(person): the QR text; default the person's own `code`, else the name. Labels never get a QR.
        - controls: false shows only the sheets (here "Tasarım paneli" turns the panel off).
        - labels: every text of the panel; count(n) and badge(name) are functions.
        - motion: false / "none" stops the pop-in of new badges and the sheets' entrance; reduced motion does the same.
        - class: our class on the root (the tests find the Lab by it). */}
    <BadgeDesigner class="lab-badge" bind:people={$people} bind:event={$event} bind:size={$size} bind:layout={$layout}
      bind:accent={$accent} bind:qr={$qr} accents={["brand-orange", "brand-blue", "brand-green", "neutral"]}
      code={(p: BadgePerson) => `LAB:${p.code ?? p.name}`}
      controls={() => $controls} motion={() => ($still ? "none" : true)}
      labels={{
        people: "Kişiler", peopleHint: "Ad; Görev; Kurum", event: "Etkinlik adı", size: "Boyut", card: "Kart", lanyard: "Askılı",
        label: "Etiket", layout: "Yön", horizontal: "Yatay", vertical: "Dikey", accent: "Bant rengi", qr: "QR kod",
        count: (n: number) => `${n} kart`, badge: (name: string) => `Yaka kartı: ${name}`,
      }} />
  </div>
}
