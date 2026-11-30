// The lower half of the product page: testimonials, questions, the closing call to action and the footer.
//
// main.tsx loads this module with lazy(…, { when: "visible" }) only when the visitor scrolls near it, so its blocks
// and data are not part of the first load. It is a normal component: its default export is what lazy() renders.
// Change it to edit the closing sections; the quotes, questions and footer links themselves are in src/data/.
import { Button } from "march/ui";
import { SiteSection, Testimonials, Faq, CtaBand, SiteFooter } from "march/landing";
import { arrowRight, sparkles, globe, message, mail } from "march/icons";
import { QUOTES } from "./data/testimonials.ts";
import { FAQ } from "./data/faq.ts";
import { FOOTER_COLUMNS } from "./data/footer.ts";

export default function ProductMore() {
  return <>
    {/* Testimonials variant="wall": a masonry wall of quote cards (name, role, star rating). The id matches the
        "Yorumlar" link in the navigation of main.tsx. */}
    <SiteSection id="p-customers" tone="muted" eyebrow="Yorumlar" title="HADİ'de buluşanlar ne diyor?">
      <Testimonials variant="wall" items={QUOTES} />
    </SiteSection>
    {/* Faq layout="split": the heading and the contact button on one side, the questions on the other. Each question
        is a disclosure button (Enter / Space toggles it, the answer animates its height). `contact` is free content:
        put a Button with an href or an onClick that opens your support chat. */}
    <SiteSection id="p-faq">
      <Faq layout="split" items={FAQ} title="Sık sorulanlar" lead="Aradığını bulamadın mı? Bize yaz, yanıtlayalım." contact={<Button variant="secondary">Bize yaz</Button>} />
    </SiteSection>
    {/* CtaBand variant="gradient": the closing band in the brand gradient. actions use the same shape as Hero's. */}
    <CtaBand variant="gradient" title="Bu hafta sonu bir plan yap" lead="Yakınındaki etkinliklere katıl ya da kendi buluşmanı kur." actions={[{ label: "HADİ'ye katıl", iconEnd: arrowRight }, { label: "Etkinliklere göz at" }]} note="Ücretsiz · Premium isteğe bağlı" />
    {/* SiteFooter: brand, a short about line, link columns, social icons, a newsletter field, legal links and a big
        wordmark at the very bottom. newsletter.onSubmit receives the e-mail and may return a promise: the field
        shows a spinner until it settles, then a thank-you. Here it waits 0.7 s instead of calling a server; replace
        it with your own request (e.g. (email) => fetch("/subscribe", …)). Every "#" href is a placeholder. */}
    <SiteFooter brand={{ name: "HADİ", mark: sparkles }} about="Sosyal ağ, sohbet ve etkinlikler tek yerde. hadisosyal.com" columns={FOOTER_COLUMNS}
      social={[{ label: "Web", href: "#", icon: globe }, { label: "Topluluk", href: "#", icon: message }, { label: "E-posta", href: "#", icon: mail }]}
      newsletter={{ title: "Bülten", lead: "Ayda bir: yeni etkinlikler ve yenilikler.", onSubmit: () => new Promise((r) => setTimeout(r, 700)) }}
      legal={[{ label: "Gizlilik", href: "#" }, { label: "Koşullar", href: "#" }]} wordmark="HADİ" />
  </>
}
