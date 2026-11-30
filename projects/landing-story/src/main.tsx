// A landing page that is a story. Instead of a feature list, the visitor plays a Saturday on HADİ and finds the
// features by choosing (sample content). Built from BranchingStory (march/landing).
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App. The story
// itself, ten passages with five endings, is in src/data/saturday.tsx. Change this file for the hero, the frame
// around the story and the closing call to action.
import "./styles.css";
import { Button } from "march/ui";
import { SiteNav, Hero, SiteSection, BranchingStory, CtaBand, SiteFooter } from "march/landing";
import { arrowRight, sparkles, globe, message, mail } from "march/icons";
import { SATURDAY } from "./data/saturday.tsx";
import { FOOTER_COLUMNS } from "./data/footer.ts";

export default function App() {
  return <div class="sc-sample-page">
    <SiteNav mode="transparent" brand={{ name: "HADİ", mark: sparkles }} links={[{ label: "Hikâye", href: "#s-story" }]} actions={<Button size="sm">Katıl</Button>} />
    {/* variant="mesh": a centred hero over a soft mesh gradient. The note tells keyboard users about the 1, 2, 3 keys. */}
    <Hero variant="mesh" size="lg" eyebrow="Kendi hikâyeni seç" title="HADİ'de bir cumartesi" highlight="bir cumartesi"
      lead="Özellik listesi yok. Bir hafta sonunu sen yaşa; her seçim seni HADİ'nin başka bir yüzüne götürür. Beş farklı son var."
      actions={[{ label: "Başla", href: "#s-story", iconEnd: arrowRight }]} note="İpucu: seçimleri 1, 2, 3 tuşlarıyla da yapabilirsin" />
    {/* BranchingStory: a choose-your-own-path story.
        - start: the id of the first passage in `passages` (a record of id → passage).
        - Each pick lights the chosen button, fades the others and turns the page: the new passage swings in from the
          reading direction (from the other side when going back), mirrored in right-to-left pages. The page turn
          runs on March's motion engine, so it follows reduced motion and the global motion settings; transition=
          "slide" | "fade" | "none" (or your own keyframes) changes it.
        - The path so far collects as a trail at the top; any step of it rewinds the story there. The endings found
          so far are counted.
        - Keyboard: keys 1–9 pick a choice, and focus moves to the new passage's heading so screen readers read it.
        - minHeight keeps the stage from jumping between short and long passages.
        - action: shown at an ending, next to "start again" (here the button that turns the story into a sign-up).
        - label: the accessible name of the story region. */}
    <SiteSection id="s-story" space="sm">
      <div class="sc-story-wrap">
        <BranchingStory start="intro" passages={SATURDAY} minHeight="26rem" label="HADİ'de bir cumartesi"
          action={<Button iconEnd={arrowRight}>Bu cumartesiyi gerçek yap</Button>} />
      </div>
    </SiteSection>
    <CtaBand variant="mesh" title="Hikâyenin devamı sende" lead="Yakınındaki etkinliklere katıl, buluşmanı kur, yeni insanlarla tanış." actions={[{ label: "HADİ'ye katıl", iconEnd: arrowRight }]} note="Ücretsiz · Premium isteğe bağlı" />
    {/* Every "#" href in the footer is a placeholder for your own pages. */}
    <SiteFooter brand={{ name: "HADİ", mark: sparkles }} about="Sosyal ağ, sohbet ve etkinlikler tek yerde. hadisosyal.com" columns={FOOTER_COLUMNS}
      social={[{ label: "Web", href: "#", icon: globe }, { label: "Topluluk", href: "#", icon: message }, { label: "E-posta", href: "#", icon: mail }]}
      legal={[{ label: "Gizlilik", href: "#" }, { label: "Koşullar", href: "#" }]} />
  </div>
}
