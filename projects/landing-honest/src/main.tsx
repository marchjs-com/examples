// An "anti-landing" page: it opens with who the product is NOT for (the visitor marks what applies and gets an honest
// verdict), then compares it with the alternative, including the rows where the product is behind.
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App. The lines of
// the self-check are in src/data/not-for-you.ts, the comparison table in src/data/compare.ts. Change this file for
// the headings, the order of the sections and the closing call to action.
import "./styles.css";
import { Button } from "march/ui";
import { SiteNav, Hero, SiteSection, NotForYou, HonestCompare, CtaBand, SiteFooter } from "march/landing";
import { arrowRight, sparkles, globe, message, mail } from "march/icons";
import { NOT_FOR_YOU, FOR_YOU } from "./data/not-for-you.ts";
import { COMPARE_COLUMNS, COMPARE_ROWS } from "./data/compare.ts";
import { FOOTER_COLUMNS } from "./data/footer.ts";

// In-page links to the two sections below (their `id`s).
const LINKS = [{ label: "Kimin için değil", href: "#h-check" }, { label: "Karşılaştırma", href: "#h-compare" }]

export default function App() {
  return <div class="sc-sample-page">
    {/* mode="solid": an ordinary opaque bar, fitting the plain tone of the page. The one action is deliberately a
        secondary button ("try it anyway"): the page does not push. */}
    <SiteNav mode="solid" brand={{ name: "HADİ", mark: sparkles }} links={LINKS} actions={<Button size="sm" variant="secondary">Yine de dene</Button>} />
    <Hero variant="centered" size="lg" eyebrow="Dürüst tanıtım" title="HADİ herkes için değil" highlight="herkes için değil"
      lead="HADİ sosyal ağ, sohbet, etkinlik ve tanışma; hepsi bir arada. Bu herkese göre değil. Sana uymayanların üstünü çiz, sonucu sen gör."
      actions={[{ label: "Kendini kontrol et", href: "#h-check", iconEnd: arrowRight }, { label: "Karşılaştırmaya geç", href: "#h-compare", variant: "secondary" }]} />
    {/* NotForYou with `check`: every "not for you" line is a toggle card, red at first ("that's me"). A tap (or
        Enter / Space) strikes it out, turns it green and reveals the line's positive side (`instead`), with
        markedHint under the label. A verdict line under the list sums it up honestly ("2 of 4 still apply") and is
        announced politely to screen readers. forYou lists who the product IS for, next to it.
        Without `check` the lists are read-only. */}
    <SiteSection id="h-check" eyebrow="Önce sen" title="Sana uymayanları ele" lead="Sen olmayan her satıra dokun, üstü çizilsin. Hepsini çizdiysen HADİ tam sana göre.">
      <NotForYou check markedHint="Sen bir HADİ'lisin" items={NOT_FOR_YOU} forYou={FOR_YOU} />
    </SiteSection>
    {/* HonestCompare: a real table (caption, column and row headers) that keeps the rows where the product is
        behind. Each value is true (yes), false (no), "partial" or a short text. A row where another column scores
        higher than "us" is marked "behind" and keeps its `note` visible (why). A summary counts ahead / even / behind
        rows and a toggle shows only the rows where the product loses (filter={false} hides it). Marks carry text for
        screen readers; wide tables scroll sideways with the first column fixed. */}
    <SiteSection id="h-compare" tone="muted" eyebrow="Karşılaştırma" title="Sıradan bir etkinlik grubuyla yan yana" lead="Küçük bir grubun daha iyi olduğu yerleri de gösteriyoruz; yanında nedeni yazıyor.">
      <HonestCompare columns={COMPARE_COLUMNS} rows={COMPARE_ROWS} caption="HADİ ve küçük bir etkinlik grubu" />
    </SiteSection>
    {/* variant="plain": a quiet closing band without the gradient, in the page's honest tone. */}
    <CtaBand variant="plain" title="Hâlâ buradaysan HADİ büyük ihtimalle sana göre" lead="Bir dene, sana uyup uymadığını kendin gör." actions={[{ label: "HADİ'yi aç", iconEnd: arrowRight }]} />
    {/* Every "#" href in the footer is a placeholder for your own pages. */}
    <SiteFooter brand={{ name: "HADİ", mark: sparkles }} about="Yakınındaki insanlarla buluşmanın en kolay yolu. hadisosyal.com" columns={FOOTER_COLUMNS}
      social={[{ label: "Web", href: "#", icon: globe }, { label: "Topluluk", href: "#", icon: message }, { label: "E-posta", href: "#", icon: mail }]}
      legal={[{ label: "Gizlilik", href: "#" }, { label: "Koşullar", href: "#" }]} />
  </div>
}
