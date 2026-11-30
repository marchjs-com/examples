// A redesign launch page. Every claim is shown, not told: one before / after comparison for the whole screen, one
// for each detail (feed, profile, reading), then the numbers that changed and a call to action.
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App. The small
// "old" and "new" screens compared in the details section are in src/screens.tsx; the whole-screen comparison uses
// the drawn product mock from src/data/demo-kit.tsx twice (the old one greyed out by a CSS filter, .sc-ba-old).
// Change this file for headings, captions, the order of the comparisons and the numbers.
import "./styles.css";
import { Button } from "march/ui";
import { SiteNav, Hero, SiteSection, BeforeAfter, StatsBand, CtaBand, SiteFooter } from "march/landing";
import { arrowRight, sparkles, globe, message, mail } from "march/icons";
import { MockApp } from "./data/demo-kit.tsx";
import { FOOTER_COLUMNS } from "./data/footer.ts";
import { FeedOld, FeedNew, ProfileOld, ProfileNew, ReadOld, ReadNew } from "./screens.tsx";

// In-page links to the three sections below (their `id`s).
const LINKS = [{ label: "Karşılaştır", href: "#r-compare" }, { label: "Ayrıntılar", href: "#r-details" }, { label: "Rakamlar", href: "#r-numbers" }]

export default function App() {
  return <div class="sc-sample-page">
    <SiteNav mode="floating" brand={{ name: "HADİ", mark: sparkles }} links={LINKS} actions={<Button size="sm">Yeni HADİ'yi aç</Button>} />
    {/* variant="centered": title and lead in the middle, no picture: the comparison right below is the picture. */}
    <Hero variant="centered" size="lg" eyebrow="Yeniden tasarım" title="HADİ'nin yeni yüzü" highlight="yeni yüzü"
      lead="Anlatmak yerine gösteriyoruz: ayırıcıyı sürükle, eskisiyle yenisini kendin karşılaştır."
      actions={[{ label: "Karşılaştır", href: "#r-compare", iconEnd: arrowRight }]} />
    {/* BeforeAfter stacks `after` on `before` and a divider reveals one or the other.
        - Drag anywhere (a press makes the divider jump there) or focus the handle and use ← → (Shift moves ten
          times as far, Home / End go to the ends). It is mirrored in right-to-left pages.
        - ratio reserves the box (16 / 10 here), so nothing jumps while it renders.
        - beforeLabel / afterLabel are the corner tags; label is the accessible name of the slider.
        - When it first scrolls into view the divider sways once to show it can move (hint); not with reduced motion. */}
    <SiteSection id="r-compare" space="sm">
      <BeforeAfter class="sc-rd-hero" ratio="16 / 10" beforeLabel="HADİ 1.0" afterLabel="HADİ 2.0" label="HADİ 1.0 ve 2.0 ana ekranı"
        before={<MockApp class="sc-ba-old" />} after={<MockApp />} />
      <p class="sc-rd-tip m-muted">İpucu: herhangi bir yere bas, ayırıcı oraya atlar. Klavyede ← → ile de kayar.</p>
    </SiteSection>
    {/* Three smaller comparisons, each with a different way to move the divider; a figure + figcaption pairs each
        one with its explanation. */}
    <SiteSection id="r-details" tone="muted" eyebrow="Ayrıntılar" title="Her ekran, tek tek" lead="Üç değişiklik, üç ayrı karşılaştırma.">
      <div class="sc-rd-grid">
        {/* orientation="vertical": the divider is horizontal and moves up and down (↑ ↓ on the keyboard). */}
        <figure class="sc-rd-fig">
          <BeforeAfter ratio="4 / 3" orientation="vertical" beforeLabel="Önce" afterLabel="Sonra" label="Akış: önce ve sonra" before={<FeedOld />} after={<FeedNew />} />
          <figcaption><b>Akış</b> Sık bir liste yerine kartlar: kim, ne, ne zaman ilk bakışta. Bu karşılaştırma dikey: ayırıcıyı aşağı yukarı çek.</figcaption>
        </figure>
        <figure class="sc-rd-fig">
          <BeforeAfter ratio="4 / 3" beforeLabel="Önce" afterLabel="Sonra" label="Profil: önce ve sonra" before={<ProfileOld />} after={<ProfileNew />} />
          <figcaption><b>Profil</b> Tek satıra sıkışan bilgiler artık rakam olarak öne çıkıyor.</figcaption>
        </figure>
        {/* follow: the divider tracks the pointer without a press; hint={false} skips the first sway, since moving
            the pointer over it already shows what it does. The keyboard handle still works. */}
        <figure class="sc-rd-fig">
          <BeforeAfter ratio="4 / 3" follow hint={false} beforeLabel="Önce" afterLabel="Sonra" label="Okuma: önce ve sonra" before={<ReadOld />} after={<ReadNew />} />
          <figcaption><b>Okuma</b> Daha büyük yazı, daha geniş satır aralığı. Bunda basmana gerek yok, imleci gezdir.</figcaption>
        </figure>
      </div>
    </SiteSection>
    {/* The numbers that changed; they count up once when the band scrolls into view. Sample figures. */}
    <SiteSection id="r-numbers" space="sm">
      <StatsBand items={[
        { value: 38, suffix: "%", label: "daha hızlı ilk açılış" },
        { value: 2.4, decimals: 1, suffix: " kat", label: "daha çok etkinliğe katılım" },
        { value: 100, label: "erişilebilirlik puanı", note: "otomatik denetim" },
      ]} />
    </SiteSection>
    <CtaBand variant="gradient" title="Yeni HADİ bugün herkeste" lead="Güncellemen gerekmiyor, uygulamayı açman yeterli." actions={[{ label: "HADİ'yi aç", iconEnd: arrowRight }]} />
    {/* Every "#" href in the footer is a placeholder for your own pages. */}
    <SiteFooter brand={{ name: "HADİ", mark: sparkles }} about="Yakınındaki insanlarla buluşmanın en kolay yolu. hadisosyal.com" columns={FOOTER_COLUMNS}
      social={[{ label: "Web", href: "#", icon: globe }, { label: "Topluluk", href: "#", icon: message }, { label: "E-posta", href: "#", icon: mail }]}
      legal={[{ label: "Gizlilik", href: "#" }, { label: "Koşullar", href: "#" }]} />
  </div>
}
