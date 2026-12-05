// PressKitLab: the full-featured PressKit example; it uses every prop at least once.
//
// Props shown here: name, logos, colors, fonts, about (one text or { short, long }), facts, photos, contact, download,
// labels (title, logos, colors, fonts, about, short, long, copy, facts, photos, contact, all, copyColor), motion and
// class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PressKitLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { PressKit, type PressColor } from "march/company"
import { Segmented, Toggle, TextInput } from "march/ui"

// The pictures are relative paths on your own site (/basin/…). Until the files exist, Picture shows its own fallback
// in their place; March only accepts relative, https:, mailto: and tel: addresses here.

const COLORS: PressColor[] = [
  { name: "Orman", color: "#2E8B57", codes: ["#2E8B57"] },
  // a theme token: the swatch follows the theme; without codes the token itself is the copied text
  { name: "Tema turuncusu", color: "brand-orange" },
]
const SHORT = "Pusula, yürüyüş rotalarını topluluğun notlarıyla paylaşan bir harita uygulamasıdır."
const LONG = "Pusula, 2024'te Bursa'da doğa yürüyüşü seven bir grup tarafından kuruldu. Uygulama rotaları zorluk, su kaynakları ve manzara notlarıyla birlikte paylaşır; çevrimdışı çalışır ve gönüllü rehberlerin önerilerini öne çıkarır."

export function PressKitLab() {
  // Everything the panel changes, as signals.
  let $name = "Pusula"
  let $aboutKind = "both"
  let $withDownload = true
  let $withPhotos = true
  let $still = false
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <TextInput aria-label="Ad" bind:value={$name} />
      <Segmented size="sm" aria-label="Tanıtım metni" bind:value={$aboutKind}
        options={[{ value: "both", label: "Kısa + uzun" }, { value: "one", label: "Tek metin" }]} />
      <Toggle label="İndirme bağlantısı" bind:value={$withDownload} />
      <Toggle label="Fotoğraflar" bind:value={$withPhotos} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    {/* The props, group by group:
        - name: the company or product; a function keeps it live (the text box above renames the kit).
        - logos: { name, src, background: "light" | "dark" | "brand", files: { label, href }[] }; the name is the
          logo's alt text.
        - colors: { name, color, codes }; color is a theme token or any CSS colour, each code is a copy button.
        - fonts: typeface names, each drawn in itself.
        - about: one string (no switch) or { short, long } (a Short / Long Segmented above the text).
        - facts: { label, value } pairs (KeyValue). photos: { src, alt, href, credit }.
        - contact: { name, role, email, phone, photo }; email and phone become mailto: / tel: buttons.
        - download: the whole kit; without it the top button is not drawn.
        - labels: every text; title and copyColor are functions (copyColor names each copy button for screen readers).
        - motion: false / "none" stops the rise-in of the sections; reduced motion does the same.
        - class: our class on the root (the tests find the Lab by it). */}
    <PressKit class="lab-press" name={() => $name}
      logos={[
        { name: "Açık logo", src: "/basin/pusula-acik.svg", background: "light", files: [{ label: "SVG", href: "/basin/pusula.svg" }] },
        { name: "Koyu logo", src: "/basin/pusula-koyu.svg", background: "dark", files: [{ label: "PNG", href: "/basin/pusula-koyu.png" }] },
        { name: "Renkli logo", src: "/basin/pusula-renkli.svg", background: "brand" },
      ]}
      colors={COLORS} fonts={["Inter", "Georgia"]}
      about={() => ($aboutKind === "both" ? { short: SHORT, long: LONG } : SHORT)}
      facts={[{ label: "Kuruluş", value: "2024, Bursa" }, { label: "Rota", value: 1250 }]}
      photos={() => ($withPhotos ? [{ src: "/basin/rota.jpg", alt: "Uludağ eteklerinde bir yürüyüş rotası", credit: "Fotoğraf: Kaan Yurt", href: "/basin/rota.jpg" }] : undefined)}
      contact={{ name: "Derya Kılınç", role: "Basın", email: "basin@example.com", phone: "+90 224 555 02 02" }}
      download={() => ($withDownload ? "/basin/pusula-kit.zip" : undefined)}
      motion={() => ($still ? "none" : true)}
      labels={{
        title: (name: string) => `${name} basın kiti`, logos: "Logolar", colors: "Renkler", fonts: "Yazı tipleri",
        about: "Hakkımızda", short: "Kısa", long: "Uzun", copy: "Metni kopyala", facts: "Bilgiler", photos: "Fotoğraflar",
        contact: "Basın iletişimi", all: "Tümünü indir", copyColor: (name: string, code: string) => `${name} kodunu kopyala: ${code}`,
      }} />
  </div>
}
