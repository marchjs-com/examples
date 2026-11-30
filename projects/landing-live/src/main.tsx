// A "living wall" page. Instead of saying the place is busy, it proves it: counters that grow while you watch and a
// wall of activity that keeps arriving (sample data).
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App. The activity
// lines come from src/data/activity.ts, a small generator that stands in for your server. Change this file for the
// headings, the counters (their start values and rates) and the layout of the sections.
import "./styles.css";
import { Button } from "march/ui";
import { SiteNav, Hero, SiteSection, LiveFeed, LiveCounter, CtaBand, SiteFooter } from "march/landing";
import { arrowRight, sparkles, globe, message, mail } from "march/icons";
import { activitySource } from "./data/activity.ts";
import { FOOTER_COLUMNS } from "./data/footer.ts";

// In-page links to the two sections below (their `id`s).
const LINKS = [{ label: "Şu an", href: "#l-now" }, { label: "Az önce", href: "#l-wall" }]

export default function App() {
  return <div class="sc-sample-page">
    <SiteNav mode="floating" brand={{ name: "HADİ", mark: sparkles }} links={LINKS} actions={<Button size="sm">Katıl</Button>} />
    {/* variant="aurora": a centred hero over drifting colour blobs (march/fx Aurora). */}
    <Hero variant="aurora" size="lg" eyebrow="Şu an canlı" title="HADİ hiç uyumaz" highlight="hiç uyumaz"
      lead="Anlatmak yerine gösteriyoruz: bu sayfadaki her şey sen bakarken değişiyor."
      actions={[{ label: "Ne oluyor, bak", href: "#l-wall", iconEnd: arrowRight }]} />
    {/* LiveCounter: a number that grows while it is on screen. `from` is the start value and `rate` the average
        increase per minute; it adds small random steps on the motion clock and stops off screen. In a real site pass
        `value` (a signal fed by your server) instead of from / rate. Screen readers read the label and the value;
        the rolling digits and the rising "+N" bubbles are hidden from them. */}
    <SiteSection id="l-now" space="sm">
      <div class="sc-live-counters">
        <LiveCounter from={18420} rate={42} label="kişi bu hafta bir etkinliğe katıldı" />
        <LiveCounter from={1264} rate={9} label="etkinlik şu an devam ediyor" />
        <LiveCounter from={3187} rate={18} label="yeni arkadaşlık bugün" />
      </div>
    </SiteSection>
    {/* LiveFeed variant="wall": a grid of cards; a new one pops into the first cell every `every` ms (1.4 s) and the
        oldest leaves, keeping `max` cards. `next` is called for each new card while the feed is on screen; each feed
        gets its own activitySource(), so each keeps its own place in the sequence.
        The feed pauses while the pointer or keyboard focus is inside it and has a pause button (moving content must
        be stoppable). New items are not announced to screen readers by default; add live="polite" if they should be.
        label names the feed region. */}
    <SiteSection id="l-wall" tone="muted" eyebrow="Az önce" title="HADİ'de şimdi neler oluyor" lead="Üstüne gelince durur; istersen düğmeyle tamamen durdur.">
      <LiveFeed variant="wall" max={8} every={1400} next={activitySource()} label="HADİ'de az önce" />
    </SiteSection>
    {/* A list feed next to a counter. enter="drop" / leave="fall" choose how lines arrive and leave (they run on the
        motion engine; "none" turns either off, and with reduced motion lines change without moving). */}
    <SiteSection eyebrow="Senin şehrinde" title="Yakınındakiler" lead="Kendi şehrindeki akışı görmek için HADİ'ye katıl.">
      <div class="sc-live-split">
        <LiveFeed max={4} every={2200} enter="drop" leave="fall" next={activitySource()} label="Yakınındaki etkinlikler" />
        <div class="sc-live-aside">
          <LiveCounter from={214} rate={6} label="kişi şu an yakınında bir şeyler planlıyor" />
          <p class="m-muted">Rakamlar ve akış bu örnekte temsilidir; gerçek sitede sunucudan gelir.</p>
        </div>
      </div>
    </SiteSection>
    <CtaBand variant="gradient" title="Sen de bu akışta ol" lead="Yakınındaki etkinliklere katıl ya da kendi buluşmanı kur." actions={[{ label: "HADİ'ye katıl", iconEnd: arrowRight }]} note="Ücretsiz · Premium isteğe bağlı" />
    {/* Every "#" href in the footer is a placeholder for your own pages. */}
    <SiteFooter brand={{ name: "HADİ", mark: sparkles }} about="Sosyal ağ, sohbet ve etkinlikler tek yerde. hadisosyal.com" columns={FOOTER_COLUMNS}
      social={[{ label: "Web", href: "#", icon: globe }, { label: "Topluluk", href: "#", icon: message }, { label: "E-posta", href: "#", icon: mail }]}
      legal={[{ label: "Gizlilik", href: "#" }, { label: "Koşullar", href: "#" }]} />
  </div>
}
