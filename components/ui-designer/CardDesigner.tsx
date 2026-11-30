// CardDesigner: the creative-minimal UiDesigner example.
//
// What it shows: a tiny greeting-card designer. The card is a .tsx text held in a signal; the designer draws it with
// DesignPreview (no build step: the components below and the literal props written in the text), and every action
// you take (drop a sticker from the palette, drag one to another place, double click the heading to retype it, change
// a chip's tone in the inspector) rewrites that text. The code under the designer is the same text, so you can watch
// clean TSX appear as you design.
//
// When to use this pattern: any "compose from blocks" feature inside an app (a card maker, an email or page builder,
// a dashboard layout editor) where the result must stay readable code that a developer can open and edit by hand.
//
// Keyboard: the canvas is focusable; Delete removes the selection, Ctrl+D duplicates, Ctrl+Z / Ctrl+Shift+Z undo and
// redo, Escape selects the parent, arrows walk the siblings and Alt+arrows move the element among them. A palette
// card is a button: Enter adds it next to the selection.

import { Stack, Badge, Chip, Kbd, CodeView } from "march/ui"
import { UiDesigner, DesignPreview, createDesigner, type PaletteItem } from "march/designer"

// The starting card. It is plain TSX: the designer reads it with an exact-range scanner, so the comment inside the
// markup survives every edit you make on the canvas.
const START = `export default function Card() {
  return <Stack gap={3} class="card">
    {/* the heading: double click it on the canvas to retype */}
    <h2>İyi ki doğdun!</h2>
    <Stack direction="row" gap={2}>
      <Badge tone="primary">🎂 pasta</Badge>
      <Chip>🎈 balon</Chip>
    </Stack>
  </Stack>;
}
`

// The palette: what can be dropped. `code` is what a drop writes (a sticker with its text); `container: true` marks
// an element that accepts children, so a drop in its middle goes inside it. Leave `code` out and `<Name />` is written.
const STICKERS: PaletteItem[] = [
  { name: "Badge", title: "Rozet", category: "stickers", from: "march/ui", code: `<Badge tone="success">🎁 hediye</Badge>` },
  { name: "Chip", title: "Çip", category: "stickers", from: "march/ui", code: "<Chip>⭐ yıldız</Chip>" },
  { name: "Kbd", title: "Tuş", category: "stickers", from: "march/ui", code: "<Kbd>♥</Kbd>" },
  { name: "Stack", title: "Sıra", category: "layout", from: "march/ui", container: true, code: `<Stack direction="row" gap={2}>\n</Stack>` },
]

export function CardDesigner() {
  // The file: its text is a signal, and `set` writes it back. Give a `path` that ends in .tsx.
  let $source = START
  const designer = createDesigner({
    file: { path: "Card.tsx", text: () => $source, set: (t: string) => { $source = t } },
    palette: STICKERS,
  })
  // The canvas content: the card drawn in this page from the text. `components` lists what the text may use; an
  // element it does not know shows as a dashed box with its name, so a typo is visible instead of silent.
  const page = <DesignPreview designer={designer} components={{ Stack, Badge, Chip, Kbd }} />
  return <Stack gap={3}>
    {/* inspector={false}: this card only needs the palette, the layers and the canvas. categories gives the palette
        its headings (and their order); devices={false} hides the device picker of the canvas. */}
    <div style={{ height: "24rem" }}>
      <UiDesigner designer={designer} content={page as Element} inspector={false} devices={false}
        categories={{ stickers: "Çıkartmalar", layout: "Yerleşim" }} />
    </div>
    {/* The text the designer writes, live. */}
    <CodeView code={() => $source} lang="tsx" label="Card.tsx" />
  </Stack>
}
