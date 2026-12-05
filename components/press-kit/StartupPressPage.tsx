// StartupPressPage: a real company's press page built with PressKit. A journalist writing about the launch finds the
// logos for light and dark pages, the colour codes, the typefaces, a short and a long boilerplate, key facts, photos
// with credits, the press contact and one "download everything" button.
//
// What it shows:
// - `logos`: each logo on the background it is made for (background: "light" | "dark" | "brand") with one download
//   button per file format. The images are relative paths on your own site; until the files exist, Picture shows its
//   own fallback in their place (March only accepts relative, https:, mailto: and tel: addresses for them).
// - `about` as { short, long }: a Short / Long switch (Segmented) appears above the text, and the copy button copies
//   whichever version is shown.
// - `photos`: each with its alt text (screen readers read it), a credit and an optional download.
// - `contact`: the press person with an Avatar (initials when there is no photo), e-mail and phone as real links.
// - `download`: the whole kit as one file; the top button links to it with the download attribute.
// When to use it: a company's press page, a product launch, an event's media page.
import { PressKit, type PressLogo, type PressPhoto } from "march/company"

// Logos: the background says where each one belongs; files are the formats a journalist may download.
const LOGOS: PressLogo[] = [
  { name: "Yatay logo", src: "/basin/kumbara-yatay.svg", background: "light",
    files: [{ label: "SVG", href: "/basin/kumbara-yatay.svg" }, { label: "PNG", href: "/basin/kumbara-yatay.png" }] },
  { name: "Koyu zemin", src: "/basin/kumbara-koyu.svg", background: "dark",
    files: [{ label: "SVG", href: "/basin/kumbara-koyu.svg" }] },
  { name: "Renkli", src: "/basin/kumbara-renkli.png", background: "brand",
    files: [{ label: "PNG", href: "/basin/kumbara-renkli.png" }] },
]

// Photos: alt text is required (it is what a screen reader says); credit and href are optional.
const PHOTOS: PressPhoto[] = [
  { src: "/basin/ekip.jpg", alt: "Ekip ofiste bir planlama toplantısında", credit: "Fotoğraf: Selin Aras", href: "/basin/ekip.jpg" },
  { src: "/basin/uygulama.png", alt: "Uygulamanın telefon ekranında görünümü", credit: "Ekran görüntüsü", href: "/basin/uygulama.png" },
]

export function StartupPressPage() {
  return <div style={{ maxWidth: "56rem" }}>
    {/* fonts: names only; each is drawn in itself when the page has it (the theme font otherwise).
        colors: plain CSS colours here; a code that is not a hex (a print colour reference) is copied as written. */}
    <PressKit name="Kumbara" download="/basin/kumbara-basin-kiti.zip" logos={LOGOS} photos={PHOTOS}
      colors={[
        { name: "Gece mavisi", color: "#1B2A4A", codes: ["#1B2A4A"] },
        { name: "Mercan", color: "#FF7A45", codes: ["#FF7A45", "Baskı: mercan 7416"] },
        { name: "Bal", color: "#FFC857", codes: ["#FFC857"] },
      ]}
      fonts={["Inter", "Georgia"]}
      about={{
        short: "Kumbara, harçlığını biriktiren gençler için hedef kumbaraları hazırlayan bir uygulamadır.",
        long: "Kumbara, 2025'te İzmir'de üç arkadaş tarafından kuruldu. Uygulama gençlerin harçlıklarını hedeflere ayırmasını, ilerlemeyi aileleriyle paylaşmasını ve küçük birikim alışkanlıkları edinmesini sağlar. Bugün 40'tan fazla okulda kullanılıyor.",
      }}
      facts={[
        { label: "Kuruluş", value: "2025, İzmir" },
        { label: "Ekip", value: "18 kişi" },
        { label: "Okul", value: "40+" },
      ]}
      contact={{ name: "Ece Demir", role: "İletişim sorumlusu", email: "basin@example.com", phone: "+90 232 555 01 01" }}
      labels={{ title: (name: string) => `${name} basın kiti`, all: "Tümünü indir", short: "Kısa", long: "Uzun", contact: "Basın iletişimi" }} />
  </div>
}
