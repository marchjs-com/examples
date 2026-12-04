// PrivacyNotice: a real-life GlossaryTerm. A sign-up form's privacy notice whose legal terms explain themselves.
//
// What it shows and why: legal and technical words scare people off. A glossary written once for the whole app
// (setGlossary) lets every page mark a term with just `<GlossaryTerm>KVKK</GlossaryTerm>`; the definition, the
// heading and the link to the full glossary page all come from one place. Keys match without case, and `aliases`
// match other spellings ("açık rızanızı" still finds "açık rıza" through an alias, or with `term`).
// Accessibility: the words are focusable terms (or real links when they have an href) and the tip is a tooltip linked
// with aria-describedby, so a screen reader reads the meaning right after the word.
import { Button, Card } from "march/ui"
import { GlossaryTerm, setGlossary } from "march/text"

// The app's glossary, set once (usually at start-up). setGlossary replaces the whole glossary; addGlossary adds to it.
// An entry is a definition string, or { definition, title, aliases, href }.
setGlossary({
  KVKK: { title: "KVKK", definition: "6698 sayılı Kişisel Verilerin Korunması Kanunu.", href: "#sozluk-kvkk" },
  "açık rıza": { title: "Açık rıza", definition: "Belirli bir konuda, bilgilendirilerek ve özgür iradeyle verilen onay.", aliases: ["açık rızanızı", "açık rızanız"] },
  "veri sorumlusu": "Kişisel verilerin neden ve nasıl işleneceğine karar veren kişi ya da kurum.",
})

export function PrivacyNotice() {
  return <Card title="Hesap oluştur" subtitle="Son adım">
    <div sx={{ flex: "col", gap: 3, p: 3 }}>
      <p sx={{ text: "sm" }}>
        {"Verileriniz "}
        {/* The entry has an href, so the word becomes a real link to the glossary page (and is focusable as a link). */}
        <GlossaryTerm>KVKK</GlossaryTerm>
        {" kapsamında işlenir. "}
        {/* The text differs from the key: `term` names the entry to look up. variant="underline": a solid underline. */}
        <GlossaryTerm term="veri sorumlusu" variant="underline">Veri sorumlusu</GlossaryTerm>
        {" Örnek Yazılım A.Ş.'dir. Pazarlama iletileri için "}
        {/* Found through an alias of "açık rıza". */}
        <GlossaryTerm>açık rızanızı</GlossaryTerm>
        {" istediğiniz zaman geri alabilirsiniz."}
      </p>
      {/* A word that is in no glossary and has no definition stays plain text: no tip, no dotted line. */}
      <p sx={{ text: "sm", color: "muted" }}>Ayrıntılar için <GlossaryTerm>aydınlatma metni</GlossaryTerm> sayfasına bakın.</p>
      <Button variant="primary">Kabul et ve devam et</Button>
    </div>
  </Card>
}
