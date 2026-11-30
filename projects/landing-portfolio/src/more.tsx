// The lower half of the portfolio home page: about, skills, career and the contact form.
//
// main.tsx loads it with lazy(…, { when: "visible" }) when the visitor scrolls near it. The "sent" state of the form
// comes from main.tsx through props (sent / onSent), so the thank-you note stays after visiting a project page.
// Change this file to edit the about text, the section headings or the form; the skills and the career entries are in
// src/data/about.ts.
import { signal } from "march";
import { Button } from "march/ui";
import { TextInput, Textarea } from "march/forms";
import { SiteSection, FeatureGrid, Roadmap, StatsBand } from "march/landing";
import { SKILLS, CAREER } from "./data/about.ts";

/**
 * A light contact form: three labelled fields and a button. The full form engine (march/forms' schema forms) is not
 * needed for three fields, so the values are plain signals.
 * - Each field sits inside a <label>, so clicking the caption focuses the field and screen readers read the caption.
 * - TextInput / Textarea take a signal as value: typing writes into it (two-way).
 * - required / type="email" / autocomplete give the browser's own hints and autofill.
 * - send() checks the values itself (name, a plausible e-mail, at least 10 characters) and does nothing when one is
 *   missing; then it shows the button's spinner (loading={busy}) and, after 0.7 s, reports success. Replace the
 *   setTimeout with your request (e.g. fetch("/contact", { method: "POST", body: … }).then(props.onSent)).
 */
function ContactForm(props: { onSent: () => void }) {
  const name = signal(""), email = signal(""), message = signal(""), busy = signal(false)
  const send = (e: Event) => { e.preventDefault(); if (!name() || !/^[^@\s]+@[^@\s]+\.\w{2,}$/.test(email()) || message().length < 10) return; busy.set(true); setTimeout(props.onSent, 700) }
  return <form class="sc-contact" onSubmit={send}>
    <label class="sc-contact-field"><span>Adın</span><TextInput value={name} required autocomplete="name" /></label>
    <label class="sc-contact-field"><span>E-posta</span><TextInput value={email} type="email" required autocomplete="email" /></label>
    <label class="sc-contact-field"><span>Mesajın</span><Textarea value={message} required rows={4} /></label>
    <Button type="submit" loading={busy}>Gönder</Button>
  </form>
}

export default function PortfolioMore(props: { sent: () => boolean; onSent: () => void }) {
  return <>
    {/* About: a paragraph next to three numbers. StatsBand variant="plain" drops the dividers between the numbers so
        they sit quietly inside the text column; the numbers still count up when they come into view. align="start" left-aligns the heading. */}
    <SiteSection id="w-about" eyebrow="Hakkımda" title="On yıldır ekranlar için tasarlıyorum" align="start">
      <div class="sc-about"><p>İyi bir arayüzün sessiz olduğuna inanıyorum: kullanıcı ne yapacağını bilir, hareket yalnız anlam taşır. Her projede araştırmadan başlıyor, sistemle bitiriyorum.</p>
        <StatsBand variant="plain" items={[{ value: 64, label: "proje" }, { value: 10, label: "yıl", suffix: "+" }, { value: 4.9, decimals: 1, label: "ortalama puan" }]} /></div>
    </SiteSection>
    {/* Skills: FeatureGrid variant="list" is a compact icon + title + text list (no cards). */}
    <SiteSection tone="muted" eyebrow="Yetenekler" title="Neler yapıyorum">
      <FeatureGrid variant="list" items={SKILLS} />
    </SiteSection>
    {/* Career: Roadmap draws a vertical line with one dot per entry; the line fills as you scroll and lights the dots
        it passes. badges={false} hides the "done / now" badges, because the dates already say it. width="narrow" keeps
        the column readable. */}
    <SiteSection id="w-career" eyebrow="Deneyim" title="Yolculuk" width="narrow">
      <Roadmap items={CAREER} badges={false} />
    </SiteSection>
    {/* Contact: the form, or the thank-you note once sent. role="status" makes screen readers announce the note. */}
    <SiteSection id="w-contact" tone="muted" eyebrow="İletişim" title="Bir projen mi var?" lead="Birkaç cümleyle anlat, iki gün içinde döneyim." width="narrow">
      {() => (props.sent() ? <p class="sc-sent" role="status">Teşekkürler! En kısa sürede yazacağım.</p>
        : <ContactForm onSent={props.onSent} />)}
    </SiteSection>
  </>
}
