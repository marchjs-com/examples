// UiDesignerLab: the full-featured UiDesigner example; it uses every prop at least once.
//
// Props and pieces shown here:
// - createDesigner({ file, palette, props, storageKey }): the shared model (the file's JSX tree, selection, undo).
// - UiDesigner: designer, content, categories, devices, side, inspector, motion, labels, class.
// - The parts on their own, sharing the same designer (how an IDE places them in its panels):
//   DesignPalette (categories, tabs, search, renderCard, motion, labels), DesignLayers (all, draggable, renderRow,
//   labels), DesignInspector (htmlProps, search, onApi, labels), DesignCanvas (content, file, devices, toolbar,
//   actions, outlines, interact, motion, labels) and DesignPreview (components, root, file, expressions).
// - The model's own actions from code: select, insert, setAttr, setText, undo / redo, history.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// UiDesignerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.

import { Stack, Button, Badge, Card, Toggle, Toolbar, CodeView } from "march/ui"
import {
  UiDesigner, DesignPalette, DesignLayers, DesignInspector, DesignCanvas, DesignPreview,
  createDesigner, propsFromTable, type PaletteItem, type JsxNode,
} from "march/designer"

// The file being designed. `{greeting}` is an expression the preview does not run (it shows as a chip, or as the
// node `expressions` returns below); the comment stays through every edit.
const SOURCE = `const greeting = "Merhaba";

export default function Panel() {
  return <Stack gap={3} class="lab-panel">
    {/* header */}
    <h3>Ayarlar</h3>
    <p>{greeting}, değişiklikler kendiliğinden kaydedilir.</p>
    <Card>
      <Toggle label="Bildirimler" />
      <Button variant="secondary">Kaydet</Button>
    </Card>
  </Stack>;
}

function Footer() {
  return <Badge tone="neutral">v1</Badge>;
}
`

// Palette items: `title` is the Turkish name (the March name shows under it), `category` groups them, `code` is what
// a drop writes, `container` lets drops land inside, `section` puts it under the Sections tab, `href` links the
// inspector's API button, `keywords` and `summary` feed the search.
const PALETTE: PaletteItem[] = [
  { name: "Stack", title: "Yığın", category: "layout", from: "march/ui", container: true, code: `<Stack gap={2}>\n</Stack>`, summary: "Items one under the other or side by side" },
  { name: "Card", title: "Kart", category: "layout", from: "march/ui", container: true, code: "<Card>\n</Card>" },
  { name: "Button", title: "Düğme", category: "actions", from: "march/ui", code: "<Button>Düğme</Button>", keywords: "button tıkla", href: "/api/ui/Button" },
  { name: "Badge", title: "Rozet", category: "data", from: "march/ui", code: "<Badge>Yeni</Badge>" },
  { name: "Toggle", title: "Anahtar", category: "forms", from: "march/ui", code: `<Toggle label="Açık" />` },
  { name: "info-card", title: "Bilgi kartı", category: "blocks", from: "march/ui", section: true, code: `<Card>\n  <h4>Başlık</h4>\n  <p>Kısa açıklama.</p>\n</Card>` },
]
// Props tables (the docs' Props table shape): [names, type, default, description].
const PROPS: Record<string, string[][]> = {
  Button: [["`variant`", "`primary` `secondary` `ghost` `danger`", "`primary`", "the look"], ["`size`", "`sm` `md` `lg`", "`md`", ""], ["`disabled`", "boolean", "`false`", ""], ["`onClick`", "`(e) => void`", "—", "after a press"]],
  Badge: [["`tone`", "`neutral` `primary` `success` `warning` `danger`", "`neutral`", ""]],
  Toggle: [["`label`", "string", "—", "its name"], ["`disabled`", "boolean", "`false`", ""]],
  Stack: [["`gap`", "number", "`3`", "token step 0–8"], ["`direction`", "`column` `row`", "`column`", ""], ["`wrap`", "boolean", "`false`", ""]],
}

export function UiDesignerLab() {
  let $code = SOURCE
  let $api = ""
  let $outlines = false
  let $interact = false
  // storageKey: where the palette's favorites are kept (localStorage); give each designer of your app its own.
  const d = createDesigner({
    file: { path: "Panel.tsx", text: () => $code, set: (t: string) => { $code = t } },
    palette: PALETTE,
    // props may return a promise (load the tables on demand); here they are at hand
    props: (name: string) => propsFromTable(PROPS[name] ?? []),
    storageKey: "lab.designer.favorites",
  })
  // The page drawn in this document: components by name; root picks the tree of the Panel function (the default
  // export would be picked anyway); file is the name in the source marks (DesignCanvas below gets the same);
  // expressions draws `{greeting}` as our own node instead of the default chip.
  const page = <DesignPreview designer={d} components={{ Stack, Button, Badge, Card, Toggle }} root="Panel" file="Panel.tsx"
    expressions={(code: string) => <Badge tone="warning">{`{${code}}`}</Badge>} class="lab-preview" />
  // A second page for the separate canvas below (one element can only be in one place).
  const page2 = <DesignPreview designer={d} components={{ Stack, Button, Badge, Card, Toggle }} file="Panel.tsx" expressions={false} />

  // The model's actions from code: select an element, then change it like the inspector would.
  const firstButton = (): JsxNode | undefined => d.doc().all.find((x) => x.name === "Button")
  return <Stack gap={4} class="lab-designer">
    <Toolbar label="Laboratuvar">
      <Button size="sm" on:click={() => { const b = firstButton(); if (b) { d.select(b); d.setAttr(b, "variant", "primary") } }}>Düğmeyi birincil yap</Button>
      <Button size="sm" variant="secondary" on:click={() => { const b = firstButton(); if (b) d.setText(b, "Uygula") }}>Düğme metni: Uygula</Button>
      <Button size="sm" variant="secondary" on:click={() => { const root = d.doc().roots.find((r) => d.doc().owners.get(r) === "Panel"); if (root) d.insert(root, "inside", "<Badge tone=\"success\">Eklendi</Badge>") }}>Rozet ekle</Button>
      <Button size="sm" variant="ghost" disabled={() => !d.canUndo()} on:click={() => d.undo()}>Geri al</Button>
      <Button size="sm" variant="ghost" disabled={() => !d.canRedo()} on:click={() => d.redo()}>Yinele</Button>
      <Toggle label="Çerçeveler" bind:value={$outlines} />
      <Toggle label="Sayfayı kullan" bind:value={$interact} />
    </Toolbar>

    {/* The whole designer. devices: our own widths (id, label, width in px or "fill", height for the frame).
        side / inspector: both panels on; motion: outlines glide; labels: the side tab texts; class: on the root. */}
    <div style={{ height: "30rem" }}>
      <UiDesigner designer={d} content={page as Element} categories={{ layout: "Yerleşim", actions: "Eylemler", forms: "Formlar", data: "Veri", blocks: "Bloklar" }}
        devices={[{ id: "wide", label: "Geniş", width: "fill" }, { id: "phone", label: "Telefon", width: 375, height: 700 }]}
        side inspector motion labels={{ components: "Parçalar", layers: "Ağaç" }} class="lab-uid" />
    </div>

    {/* The parts on their own, around one more canvas, all on the same designer: selecting in one selects in all. */}
    <div style={{ display: "grid", gridTemplateColumns: "14rem minmax(0, 1fr) 16rem", gap: "0.75rem", height: "26rem" }}>
      <Stack gap={2}>
        {/* tabs={false}: no Components / Sections / Favorites switch; search={false}: no search box; renderCard: our
            own card content (the card stays a draggable button); motion={false}: the dragged card does not tilt. */}
        <DesignPalette designer={d} categories={{ layout: "Yerleşim", actions: "Eylemler" }} tabs={false} search={false} motion={false}
          renderCard={(it: PaletteItem) => <span>{it.title} · <b>{it.name}</b></span>}
          labels={{ region: "Parça listesi", empty: "Parça yok", hint: "Sayfaya sürükle" }} />
        {/* all={false}: only the default export's tree; draggable={false}: rows do not move; renderRow: our own row. */}
        <DesignLayers designer={d} all={false} draggable={false} renderRow={(x: JsxNode) => <span>{x.name || "<>"} · {x.line}. satır</span>}
          labels={{ region: "Öğe ağacı", empty: "Boş" }} />
      </Stack>
      {/* toolbar={false}: no bar; actions={false}: no quick actions over the selection; outlines: every element's faint
          frame; interact: the page gets the pointer (the designer lets go); devices={false}: no device picker. */}
      <DesignCanvas designer={d} content={page2 as Element} file="Panel.tsx" toolbar={false} actions={false} devices={false}
        outlines={() => $outlines} interact={() => $interact} motion={false}
        labels={{ region: "İkinci tuval", empty: "Henüz yok", inside: "buraya" }} />
      {/* htmlProps: what a lowercase element offers (here id and class); search={false}: no search over the props;
          onApi: our own handler for the API button (instead of opening the item's href). */}
      <DesignInspector designer={d} search={false} onApi={(name: string) => { $api = name }}
        htmlProps={[{ name: "class", kind: "string" }, { name: "id", kind: "string" }]}
        labels={{ region: "Özellikler", empty: "Bir öğe seç", text: "Yazı", props: "Ayarlar", events: "Olaylar", code: "Kod", look: "Görünüm", several: (n: number) => `${n} öğe seçili` }} />
    </div>
    {() => ($api ? <p class="lab-api">API: {$api}</p> : null)}
    <p class="lab-history">{() => `Adımlar: ${d.history().join(" → ") || "yok"}`}</p>
    <CodeView code={() => $code} lang="tsx" label="Panel.tsx" />
  </Stack>
}
