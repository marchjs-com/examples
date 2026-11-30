// The product landing page: the whole site, top to bottom, built only from March's website blocks (march/landing).
//
// This is the project's entry (march.project.json › "entry"). MarchIDE renders its default export, App, in the
// preview. Read it as the page outline: navigation, hero, logo strip, features, "how it works", numbers and prices
// live here; the lower half (testimonials, FAQ, call to action, footer) lives in more.tsx and loads lazily.
//
// When to change this file: to reorder sections, change headings and leads, or add/remove a block. The content of the
// blocks (features, steps, numbers, plans…) lives in src/data/, so changing a text usually means opening a data file,
// not this one. Styles for the few non-March pieces (the drawn product mock, the bento stat, wordmarks) are in
// src/styles.css.
import "./styles.css";
import { Button } from "march/ui";
import { SiteNav, Hero, LogoCloud, SiteSection, FeatureGrid, ScrollStory, StatsBand, Pricing, ScrollProgress, Counter } from "march/landing";
import { lazy } from "march/lazy";
import { arrowRight, sparkles } from "march/icons";
import { MockApp, Wordmark, LOGO_NAMES } from "./data/demo-kit.tsx";
import { FEATURES } from "./data/features.ts";
import { STORY } from "./data/story.tsx";
import { STATS } from "./data/stats.ts";
import { PLANS } from "./data/pricing.ts";

// The navigation links. Each href is an in-page anchor ("#p-features"): it points at the `id` of a SiteSection below
// (some of those sections are in more.tsx). SiteNav highlights the link of the section in view while you scroll.
// To add a menu item: add a section with a new id, then a { label, href: "#that-id" } here.
const LINKS = [
  { label: "Neler var", href: "#p-features" }, { label: "Nasıl çalışır", href: "#p-story" },
  { label: "Premium", href: "#p-pricing" }, { label: "Yorumlar", href: "#p-customers" }, { label: "SSS", href: "#p-faq" },
]

// The lower half of the page (customers, questions, call to action, footer) is its own module and loads only when it
// comes near the viewport, so a long page stays light on first load.
// - when: "visible" waits until the placeholder scrolls near; drop it to load as soon as the browser is idle.
// - placeholder: "block" with height "120rem" reserves roughly the final height, so the scrollbar does not jump and
//   the "#p-faq" / "#p-customers" links still have somewhere to scroll to before the part has arrived.
// To make the page one file, import ProductMore from "./more.tsx" normally and drop lazy().
const ProductMore = lazy(() => import("./more.tsx"), { when: "visible", placeholder: "block", height: "120rem" })

export default function App() {
  // The bento grid: the same six features as the data file, each given a tile size (`span`) by position, and two of
  // them a small visual (`media`): the first gets the drawn product screen, the fourth a live counter. Sizes and media
  // are presentation, so they are added here rather than in data/features.ts; another layout (variant="cards") would
  // simply ignore them.
  const bento = FEATURES.map((f, i) => ({ ...f, span: (["big", "normal", "normal", "wide", "normal", "normal"] as const)[i],
    media: i === 0 ? <MockApp class="sc-mock-sm" /> : i === 3 ? <div class="sc-bento-stat"><Counter value={1200} suffix="+" /><span>etkinlik her hafta</span></div> : undefined }))
  return <div class="sc-sample-page">
    {/* A thin bar at the top of the window that fills as you scroll the page: decorative reading feedback that
        needs no props. Remove the line to drop it. */}
    <ScrollProgress />
    {/* mode="floating": a rounded bar that floats over the hero and gets lower once you scroll (shrink={false}
        keeps its height; "solid" and "transparent" are the other modes). brand.mark is any March icon; actions is free content,
        here a quiet sign-in and the main sign-up button. On narrow screens the links fold into a menu button
        (menu={false} when you open your own menu). */}
    <SiteNav mode="floating" brand={{ name: "HADİ", mark: sparkles }} links={LINKS}
      actions={<><Button variant="ghost" size="sm">Giriş</Button><Button size="sm">Katıl</Button></>} />
    {/* variant="product": text on top, the product picture below it, tilted at first and flattening as you scroll.
        highlight marks the words of the title that get the brand gradient (they must appear in title).
        eyebrow + eyebrowHref make the small pill above the title a link. Each action is a Button: label, optional
        icon (iconEnd puts it after the text), variant. media is any node: here the markup-drawn MockApp, so the hero
        makes no image request. The tilt honours reduced motion (the picture just sits flat). */}
    <Hero variant="product" size="lg" eyebrow="Yeni: tanışma yemekleri" eyebrowHref="#p-features"
      title="Yakınındaki insanlarla bugün buluş" highlight="bugün buluş"
      lead="Sosyal ağ, sohbet ve etkinlikler tek uygulamada. Ne yapmak istediğini seç; gerisini HADİ halleder."
      actions={[{ label: "HADİ'ye katıl", iconEnd: arrowRight }, { label: "Etkinliklere göz at", variant: "secondary" }]}
      note="Ücretsiz · telefonda ve tarayıcıda" media={<MockApp /> as Node} />
    {/* SiteSection is the page rhythm: width, vertical space (space="sm" is a tighter band) and an optional muted
        tone. LogoCloud variant="marquee" runs the logos as an endless strip that fades at the edges, stops while off
        screen and honours reduced motion; each logo is { name, node } so the name stays readable to assistive tech. The "HADİ" mark is
        the product itself, so it is filtered out of the community logos. */}
    <SiteSection space="sm">
      <LogoCloud title="Bu topluluklar HADİ'de buluşuyor" variant="marquee" logos={LOGO_NAMES.filter((name) => name !== "HADİ").map((name) => ({ name, node: <Wordmark name={name} /> }))} />
    </SiteSection>
    {/* eyebrow / title / lead form the section heading (an h2 with a small label above and a paragraph under it).
        The id is what the "Neler var" link scrolls to. FeatureGrid variant="bento" lays the tiles out by their span;
        the tiles reveal as they scroll in and follow the pointer with a soft spotlight (spotlight={false} and
        reveal="none" turn those off). */}
    <SiteSection id="p-features" eyebrow="Neler var" title="Sosyal ağ ve etkinlik merkezi, bir arada" lead="Keşfet, katıl, tanış, paylaş: ayrı ayrı uygulamaya gerek yok.">
      <FeatureGrid variant="bento" items={bento} />
    </SiteSection>
    {/* ScrollStory: the text steps scroll past while the picture beside them stays pinned and changes with the step
        in view; each step's color tints the stage. On small screens it becomes a simple stacked list. */}
    <SiteSection id="p-story" tone="muted" eyebrow="Nasıl çalışır" title="Ekrandan masaya dört adım">
      <ScrollStory steps={STORY} />
    </SiteSection>
    {/* StatsBand: the numbers count up once when the band scrolls into view (reduced motion shows the final value). */}
    <SiteSection space="sm">
      <StatsBand items={STATS} />
    </SiteSection>
    {/* Pricing: a monthly / yearly switch appears because a plan has { monthly, yearly } prices; switching rolls the
        numbers. currency formats them (Intl), saving is the badge next to "yearly". */}
    <SiteSection id="p-pricing" eyebrow="Premium" title="HADİ ücretsiz; Premium isteğe bağlı" lead="Yıllık ödemede 4 ay bizden.">
      <Pricing plans={PLANS} currency="TRY" saving="4 ay bedava" />
    </SiteSection>
    <ProductMore />
  </div>
}
