// ContactPage: a real-life ConsentEmbed. A company's contact page with an office map from a map provider and an
// application form, both behind a privacy-friendly click.
//
// What it shows and why: a map or a form from another site sets cookies and learns about the visitor as soon as it
// loads. Under KVKK / GDPR that needs consent, so ConsentEmbed loads nothing from the provider until the visitor
// clicks, says who hosts it and links its privacy page. consent="remember" adds an "Always allow" box that stores the
// choice in March's consent manager (dated, withdrawable); once allowed, the map loads by itself next time.
//
// The CSP fallback: the map address below is a third-party https host. This page's Content Security Policy does not
// list it in frame-src (March adds no hosts to your CSP), so the browser refuses the frame. ConsentEmbed notices the
// refusal and turns the card into a message with an "open on the provider's site" link instead of an empty box. In
// your own app, add the provider's host to frame-src and the map shows in place.
import { Card } from "march/ui"
import { ConsentEmbed } from "march/text"

export function ContactPage() {
  // How the form was opened last ("frame" or "link"), shown under the form.
  let $form = ""
  return <div sx={{ flex: "col", gap: 3, p: 3 }} style={{ maxWidth: "40rem" }}>
    <Card title="İletişim" subtitle="Caferağa Mah. Moda Cad. No: 12, Kadıköy / İstanbul">
      {/* - src: the provider's embed address (https). provider: its name on the card's badge.
          - consent="remember": the "Always allow" box; category: the consent category the choice is stored under
            (the default "thirdParty"; a configured "thirdParty.<id>" would track one provider separately).
          - privacyHref: the provider's privacy page, linked in the notice.
          - allow: the frame's permission list; here only fullscreen. */}
      <ConsentEmbed src="https://maps.example.com/embed?q=Kad%C4%B1k%C3%B6y" title="Ofisimizin haritası"
        provider="Örnek Harita" description="Moda Caddesi, Kadıköy" consent="remember" category="thirdParty"
        privacyHref="https://maps.example.com/privacy" allow="fullscreen" />
    </Card>
    <Card title="Başvuru formu" subtitle="Staj programı için">
      {/* A form of our own site: a relative address is framed as a same-origin page.
          - height={420}: a fixed height instead of an aspect ratio (forms and posts are tall).
          - sandbox: what the framed page may do; "" would be the strictest. Scripts and forms are enough here.
          - onActivate: runs with "frame" (loaded here) or "link" (opened on the site); the line below shows it. */}
      <ConsentEmbed src="../embed/poll.html" title="Staj başvuru formu" provider="Kariyer sayfamız" height={420}
        sandbox="allow-scripts allow-forms" onActivate={(how) => $form = how} />
      <p sx={{ text: "sm", color: "muted", p: 2 }}>{() => ($form ? `Form açıldı (${$form === "frame" ? "burada" : "sitede"})` : "Form henüz yüklenmedi")}</p>
    </Card>
  </div>
}
