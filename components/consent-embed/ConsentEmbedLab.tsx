// ConsentEmbedLab: the full-featured ConsentEmbed example; it uses every prop at least once, and embedSrc.
//
// Props shown here: src, title, provider, description, aspect, height, poster, consent, category, notice, privacyHref,
// allow, sandbox, labels, swap, motion, onActivate, onLoad and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ConsentEmbedLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { ConsentEmbed, embedSrc } from "march/text"
import { animate } from "march/motion"

// The two addresses the Lab switches between: a page of this app's own origin (always allowed to be framed) and a
// plain http address of another site, which ConsentEmbed refuses (only https or this site's pages are framed).
const OWN = new URL("../embed/poll.html", location.href).href
const BAD = "http://insecure.example.com/embed"
const MODES = ["ask", "always"] as const

export function ConsentEmbedLab() {
  // One signal per control: which address, the consent mode, a fixed height instead of the aspect ratio, motion,
  // and the outputs of onActivate and onLoad.
  let $bad = false
  let $mode = 0
  let $tall = false
  let $motion = true
  let $how = "—"
  let $loaded = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $bad = !$bad}>{() => ($bad ? "Kendi sayfaya dön" : "Güvensiz adres dene")}</Button>
      <Button size="sm" on:click={() => $mode = ($mode + 1) % MODES.length}>{() => `Onay: ${MODES[$mode]}`}</Button>
      <Button size="sm" on:click={() => $tall = !$tall}>{() => ($tall ? "Oranlı kutu" : "Sabit yükseklik")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output: embedSrc() says whether an address may be framed (the full address, or null), then the
        results of onActivate and onLoad. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `embedSrc: ${embedSrc($bad ? BAD : OWN) ? "çerçevelenebilir" : "geçersiz"} · etkinleşme: ${$how} · yüklendi: ${$loaded ? "evet" : "hayır"}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests). src: an accessor; a new address starts over.
        - title / provider / description: the card's heading (also the frame's title and the region's name), who hosts
          it, and one line under the heading.
        - aspect / height: the box's shape (16/9 by default), or a fixed height in px instead.
        - poster: your own picture or node behind the card, never the provider's.
        - consent: "ask" (a click each time), "remember" (adds an "Always allow" box stored in the consent manager) or
          "always" (your own banner already asked: it loads at once). category: where the choice is stored.
        - notice / privacyHref: the explanation under the heading, with a link to the provider's privacy page.
        - allow / sandbox: the frame's permission list and sandbox ("" would be the strictest).
        - labels: every text: load, privacy, remember, open, blocked, loading and invalid (notice is set above).
        - swap: your own card-to-frame animation (it gets both elements and returns a playback: the card is removed
          when it finishes); false would swap with no animation.
        - motion: false (or reduced motion) swaps without the crossfade.
        - onActivate: "frame" when loaded here, "link" when opened on the site. onLoad: gets the frame once loaded. */}
    <ConsentEmbed class="lab-ce" src={() => ($bad ? BAD : OWN)} title="Örnek sayfa" provider="Bu site"
      description="Aynı kökenden bir sayfa" aspect={16 / 9} height={() => ($tall ? 360 : undefined)}
      poster={<div style={{ height: "100%", display: "grid", placeItems: "center", fontSize: "3rem" }}>🧩</div>}
      consent={() => MODES[$mode]} category="thirdParty"
      notice="Bu sayfayı yüklemek yalnızca bu siteye istek gönderir." privacyHref="#gizlilik"
      allow="fullscreen" sandbox="allow-scripts allow-same-origin"
      labels={{ load: "Sayfayı yükle", privacy: "Gizlilik ilkesi", remember: (p) => `${p} için hep izin ver`, open: (p) => `${p} içinde aç`, blocked: "Bu sayfa burada gösterilemiyor.", loading: "Sayfa yükleniyor…", invalid: "Bu adres gömülemez: yalnız https ya da bu sitenin sayfaları." }}
      swap={(card, frame) => { animate(card, { opacity: [1, 0] }, { duration: 200 }); return animate(frame, { opacity: [0, 1] }, { duration: 300 }) }}
      motion={() => $motion} onActivate={(how) => $how = how} onLoad={() => $loaded = true} />
  </div>
}
