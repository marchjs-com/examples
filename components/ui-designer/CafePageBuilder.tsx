// CafePageBuilder: the real-life UiDesigner example.
//
// What it shows: a café owner builds the café's one-page site without writing code. The page is a .tsx file made of
// March's website blocks (march/landing: Hero, SiteSection, FeatureGrid, CtaBand) and a few UI components; the owner
// drops whole sections from the "Bölümler" tab, fixes texts in place, picks variants in the inspector, previews it at
// phone width, and the result is saved in this browser and can be copied as clean TSX for a developer to take over.
//
// When to use this pattern: a page or email builder inside a product (a CMS, a shop's storefront editor, a landing page
// tool) whose output must stay real code. Everything a person does is a text edit of the file, so you can store the
// text, diff it, review it in git and keep editing it by hand later: the designer reads hand-written code as well.
//
// Pieces: createDesigner (the model: file, palette, props), UiDesigner (palette + layers | canvas | inspector),
// DesignPreview (draws the file here without a build), propsFromTable (the inspector's rows from a props table).

import { Stack, Button, Badge, CodeView, Toolbar, toast } from "march/ui"
import { Hero, SiteSection, FeatureGrid, CtaBand } from "march/landing"
import { UiDesigner, DesignPreview, createDesigner, propsFromTable, type PaletteItem } from "march/designer"

// Where the page is kept between visits. A real product would save the text to its server instead.
const KEY = "cafe-builder.page"
const FIRST = `export default function CafePage() {
  return <Stack gap={5}>
    <Hero title="Köşedeki Fincan" lead="Her sabah taze kavrulmuş kahve ve ev yapımı kurabiye." actions={[{ label: "Menüye bak" }]} />
    <SiteSection eyebrow="Neden biz" title="Küçük ama özenli">
      <FeatureGrid items={[{ title: "Taze çekirdek", body: "Haftada iki kez kavruluyor." }, { title: "Sessiz köşe", body: "Çalışmak için priz ve hızlı internet." }]} />
    </SiteSection>
  </Stack>;
}
`

// The palette. Sections (`section: true`) are whole blocks with content to start from: they appear under the
// "Bölümler" tab. A section's code may use several components; the designer adds an import for each tag it finds
// (from the item's `from` module), so the file always compiles.
const PALETTE: PaletteItem[] = [
  { name: "Hero", title: "Karşılama", category: "sections", from: "march/landing", section: true, code: `<Hero title="Yeni lezzet" lead="Bu hafta menüde." />` },
  { name: "FeatureGrid", title: "Özellikler", category: "sections", from: "march/landing", section: true, code: `<SiteSection title="Menüden seçmeler">\n  <FeatureGrid items={[{ title: "Filtre kahve" }, { title: "Limonata" }, { title: "Cheesecake" }]} />\n</SiteSection>` },
  { name: "CtaBand", title: "Harekete geçir", category: "sections", from: "march/landing", section: true, code: `<CtaBand title="Masanı ayırt" actions={[{ label: "Ara" }]} />` },
  { name: "SiteSection", title: "Bölüm", category: "layout", from: "march/landing", container: true, code: `<SiteSection title="Başlık">\n</SiteSection>` },
  { name: "Stack", title: "Yığın", category: "layout", from: "march/ui", container: true, code: `<Stack gap={3}>\n</Stack>` },
  { name: "Button", title: "Düğme", category: "basics", from: "march/ui", code: "<Button>Sipariş ver</Button>" },
  { name: "Badge", title: "Rozet", category: "basics", from: "march/ui", code: "<Badge tone=\"success\">Açık</Badge>" },
]

// The inspector's rows come from props tables: [names, type, default, description], the same shape as the "Props"
// table of every component's docs. A type like "`sm` `md` `lg`" becomes a choice, "boolean" a switch, "string" a text
// field; anything else (nodes, functions, objects) is edited as code. MarchIDE feeds this from March's own docs.
const PROPS: Record<string, string[][]> = {
  Hero: [["`title`", "string", "—", "the heading"], ["`lead`", "string", "—", "the sentence under it"], ["`variant`", "`centered` `split` `mesh` `aurora`", "`centered`", "the layout"], ["`size`", "`md` `lg` `screen`", "`md`", ""]],
  SiteSection: [["`title`", "string", "—", ""], ["`eyebrow`", "string", "—", "the small label above"], ["`tone`", "`plain` `muted` `inverse` `brand`", "`plain`", "background"], ["`space`", "`none` `sm` `md` `lg`", "`md`", "vertical space"]],
  CtaBand: [["`title`", "string", "—", ""], ["`lead`", "string", "—", ""]],
  Button: [["`variant`", "`primary` `secondary` `ghost`", "`primary`", ""], ["`size`", "`sm` `md` `lg`", "`md`", ""]],
  Badge: [["`tone`", "`neutral` `primary` `success` `warning` `danger`", "`neutral`", ""]],
  Stack: [["`gap`", "number", "`3`", "token step 0–8"], ["`direction`", "`column` `row`", "`column`", ""]],
}

const load = (): string => { try { return localStorage.getItem(KEY) ?? FIRST } catch { return FIRST } }

export function CafePageBuilder() {
  let $page = load()
  const designer = createDesigner({
    file: { path: "CafePage.tsx", text: () => $page, set: (t: string) => { $page = t; try { localStorage.setItem(KEY, t) } catch { /* private mode: kept for this visit only */ } } },
    palette: PALETTE,
    props: (name: string) => propsFromTable(PROPS[name] ?? []),
  })
  // The page drawn from the file, with the blocks it may use. Unknown tags show as a dashed box with their name.
  const page = <DesignPreview designer={designer} components={{ Stack, Button, Badge, Hero, SiteSection, FeatureGrid, CtaBand }} />
  let $showCode = false
  return <Stack gap={3}>
    {/* The builder's own bar: undo lives on the canvas bar; here are the page-level actions. */}
    <Toolbar label="Sayfa">
      <Button size="sm" variant="secondary" on:click={() => { $showCode = !$showCode }}>{() => ($showCode ? "Kodu gizle" : "Kodu göster")}</Button>
      <Button size="sm" variant="ghost" on:click={() => { void navigator.clipboard?.writeText($page).then(() => toast("TSX kopyalandı")) }}>{"TSX'i kopyala"}</Button>
      <Button size="sm" variant="ghost" on:click={() => { designer.commit(FIRST, "Baştan başla", null) }}>Baştan başla</Button>
    </Toolbar>
    {/* The designer: categories orders and names the palette's groups. The default devices (desktop, tablet,
        phone) let the owner check the phone layout; Ctrl+wheel zooms a device frame. */}
    <div style={{ height: "34rem" }}>
      <UiDesigner designer={designer} content={page as Element} categories={{ sections: "Bölümler", layout: "Yerleşim", basics: "Temel" }} />
    </div>
    {() => ($showCode ? <CodeView code={() => $page} lang="tsx" label="CafePage.tsx" /> : null)}
  </Stack>
}
