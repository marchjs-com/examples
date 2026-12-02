// BrandColors: the creative-minimal SourceEditor example.
//
// What it shows: a small brand sheet written as CSS custom properties. Every colour the CSS defines becomes a swatch
// beside the editor, live, while you type. The editor itself already draws a colour square next to each colour in the
// text (the engine's colour swatches) and offers the page's March tokens after `var(--`.
// When to use this pattern: whenever the owner reads the text and shows something from it. SourceEditor does not run
// or evaluate anything: `value` is plain text for you to interpret.
// Loading: the code engine is a chunk of its own; it loads when the editor first comes into view and a Skeleton keeps
// its place until then, so the page never jumps.
import { SourceEditor, Card } from "march/ui"

// The starting sheet: three brand colours as custom properties.
const START = `:root {
  --brand: #ff7a00;
  --brand-ink: #1f2328;
  --brand-sky: hsl(205 90% 55%);
}
`

export function BrandColors() {
  // $css is bound to the editor (bind:value writes every edit back); $colors is derived from it: each
  // "--name: value;" line becomes a { name, value } pair.
  let $css = START
  const $colors = [...$css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => ({ name: m[1]!, value: m[2]!.trim() }))
  return <Card>
    <div sx={{ flex: ["row", "wrap"], gap: 4 }}>
      {/* language="css" picks the CSS grammar; height is any CSS length. options passes engine options through:
          the minimap and the status bar add nothing for six lines, so they are turned off here. */}
      <div sx={{ flex: "grow" }}>
        <SourceEditor bind:value={$css} language="css" height="10rem" label="Marka renkleri"
          options={{ minimap: false, statusBar: false }} />
      </div>
      {/* The swatches: role="img" with an aria-label gives each a text alternative; the background is the value as
          written, so an invalid colour simply shows nothing. */}
      <div sx={{ flex: "col", gap: 2 }}>
        {$colors.map((c) => <div sx={{ flex: ["row", "center"], gap: 2 }}>
          <div role="img" aria-label={c.name} style={{ width: "2rem", height: "2rem", "border-radius": "50%", background: c.value }} />
          <span sx={{ text: ["sm", "mono"] }}>{c.name}</span>
        </div>)}
      </div>
    </div>
  </Card>
}
