import { Knob, Field, Card } from "march/ui"

// KnobLab: every Knob prop in one place, so you can see what each one changes and copy the line you need.
// Knob is a rotary control: drag it, turn it with the mouse wheel, nudge it with the arrow keys, double click to reset.
// Use it for values that feel like hardware (volume, EQ gain, pan, a hue) where a slider would feel too flat.
//
// Props shown below: the value (bind:value, or value + onChange, plus onCommit), the range (min, max, step, default),
// bipolar, sweep, size (sm / md / lg / px), color (and m:color), label, format, showValue, valueText, ticks, arc,
// pointer (line / dot / false / a node), drag (linear / circular), sensitivity, wheel, motion, roleDescription, the
// states (disabled, readonly, invalid), the hooks (id, name, aria-label, inside a Field) and a dark background.
// Cell: a small layout helper for this page only. It stacks a knob (the children) above a caption that names the props
// being demonstrated, so each knob in the lab explains itself.
const Cell = (props: { title: string; children?: unknown }) => <div sx={{ flex: ["col", "center"], gap: 1 }}>
  {props.children}
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
</div>

export function KnobLab() {
  // Reactive state: each knob below reads or writes one of these `$` variables. $vol is shared by two knobs, so turning
  // either one moves the other.
  let $vol = 50
  // Counters for the onCommit (a finished change) and onChange (every change) callbacks, shown in the state line.
  let $commits = 0
  let $changes = 0
  let $trim = 0
  let $hue = 200
  let $freq = 440
  return <div sx={{ flex: "col", gap: 4 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 5 }}>
      {/* 1. The main knob. bind:value keeps $vol and the knob in sync both ways. default={25} is where a double click
          (or Delete) resets it. onCommit runs once when a change is finished (drag released, key, wheel step, reset),
          not on every pixel of a drag. name lets a surrounding form read the value. format shapes the number printed
          under the knob. */}
      <Cell title="bind:value, default, onCommit, name">
        <span class="lab-main"><Knob bind:value={$vol} default={25} label="Ses" name="volume" onCommit={() => $commits++} format={(v: number) => `%${v}`} /></span>
      </Cell>
      {/* 2. One-way value + onChange instead of bind: you decide what happens with each new value. bipolar draws the arc
          from the middle of the range (min -6, max 6, so 0), which suits trims, balance and pan. step={0.5} makes keys
          move half a dB. format is the visible text; valueText is what a screen reader hears ("0.5 desibel"). */}
      <Cell title="value + onChange, bipolar, valueText">
        <span class="lab-trim"><Knob value={$trim} onChange={(v: number) => { $trim = v; $changes++ }} min={-6} max={6} step={0.5} bipolar label="Trim"
          format={(v: number) => `${v > 0 ? "+" : ""}${v} dB`} valueText={(v: number) => `${v} desibel`} /></span>
      </Cell>
      {/* 3. A full-circle hue dial. sweep={360} lets the cap turn all the way round, drag="circular" makes the cap
          follow the pointer around the knob instead of the up / right drag, ticks={12} draws twelve marks around it,
          pointer="dot" swaps the line for a dot, size="lg" is the 80 px cap, and color tints the arc. */}
      <Cell title="sweep 360, circular, ticks, pointer dot, size lg">
        <span class="lab-hue"><Knob bind:value={$hue} max={359} sweep={360} drag="circular" ticks={12} pointer="dot" size="lg" label="Ton" color="brand-pink" format={(v: number) => `${v}°`} /></span>
      </Cell>
      {/* 4. A custom-sized, quiet knob. size={72} is a size in px. sensitivity={600} makes a drag need 600 px to cover the
          whole range (default 200), which gives fine control over a 20 to 20000 range. wheel={false} stops the mouse wheel
          from turning it, motion={false} makes the cap jump instead of gliding, arc={false} hides the value arc. */}
      <Cell title="size px, sensitivity, wheel false, motion false, arc false">
        <Knob bind:value={$freq} min={20} max={20000} step={10} size={72} sensitivity={600} wheel={false} motion={false} arc={false} label="Frekans" format={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)} kHz` : `${v} Hz`)} />
      </Cell>
      {/* 5. Make the cap mark yours: pointer accepts any node (here a red bar positioned by hand). showValue={false}
          removes the number under the knob. roleDescription changes what a screen reader calls it, aria-label gives it a
          name without a visible label, and m:color tints it with the theme's danger color. */}
      <Cell title="pointer düğüm, showValue false, roleDescription, aria-label">
        <Knob value={7} max={10} size="sm" showValue={false} pointer={<span style={{ position: "absolute", insetBlockStart: "8%", insetInlineStart: "46%", width: "8%", height: "34%", borderRadius: "2px", background: "var(--m-danger)" }} />} roleDescription="döner düğme" aria-label="Kademe" m:color="danger" />
      </Cell>
      {/* 6. States. disabled: dimmed, leaves the tab order and cannot change. readonly: stays focusable and readable
          but cannot be changed. pointer={false} draws the cap without any mark. */}
      <Cell title="disabled · readonly · pointer false">
        <div sx={{ flex: "row", gap: 2 }}>
          <span class="lab-off"><Knob value={30} disabled size="sm" label="Kapalı" /></span>
          <Knob value={70} readonly size="sm" pointer={false} label="Salt" />
        </div>
      </Cell>
    </div>
    {/* Inside a Field the label comes from the Field and is tied to the knob through its id; invalid marks it as having
        an error (red styling and aria-invalid). */}
    <Field label="Field içinde (etiket Field'dan), invalid">
      <Knob value={90} invalid size="sm" id="lab-field-knob" />
    </Field>
    {/* m:theme="night" switches the theme for this subtree only: check your knob's colors on a dark background. ticks
        with no number turns the default tick marks on. */}
    <Card m:theme="night">
      <div sx={{ flex: "row", gap: 4 }}>
        <Knob bind:value={$vol} label="Koyu zeminde" ticks /><Knob bind:value={$trim} min={-6} max={6} bipolar label="Trim" m:color="brand-gold" />
      </div>
    </Card>
    {/* The state line the tests read: the shared volume, the finished changes, the trim and the change count. */}
    <span class="lab-state">Ses {$vol} · {$commits} bırakış · trim {$trim} · {$changes} değişim</span>
  </div>
}
