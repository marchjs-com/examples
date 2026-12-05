// ProductConfiguratorLab: the full-featured ProductConfigurator example; it uses every prop at least once.
//
// Props shown here: product, value + setValue (bind:value), step + setStep (bind:step), preview, spin, onDone,
// onChange, labels (base, total, done, summary, preview, included, turn, spin), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ProductConfiguratorLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ProductConfigurator, defaultConfig, type ConfigProduct, type ConfigValue, type ConfigLine } from "march/configure"
import { Button, Segmented, Toggle } from "march/ui"

const LAMP: ConfigProduct = {
  name: "Masa lambası",
  basePrice: 1200,
  currency: "TRY",
  steps: [
    { id: "shade", title: "Abajur", options: [
      { id: "cone", label: "Koni" },
      { id: "dome", label: "Kubbe", price: 150 },
    ] },
    { id: "color", title: "Renk", kind: "color", options: [
      { id: "gold", label: "Altın", color: "brand-gold" },
      { id: "blue", label: "Mavi", color: "brand-blue", price: 80 },
    ] },
    { id: "extras", title: "Ekler", kind: "extras", options: [
      { id: "dimmer", label: "Kısıcı", price: 200 },
      { id: "usb", label: "USB girişi", price: 120 },
    ] },
  ],
}

export function ProductConfiguratorLab() {
  // The choices and the current step, bound both ways.
  let $value: ConfigValue = defaultConfig(LAMP)
  let $step = 0
  // The Lab's own switches and what the hooks report.
  let $mine = false
  let $spin = false
  let $still = false
  let $total = 0
  let $done = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Adım" bind:value={$step}
        options={[{ value: 0, label: "1. adım" }, { value: 1, label: "2. adım" }, { value: 2, label: "3. adım" }]} />
      <Segmented size="sm" aria-label="Önizleme" bind:value={$mine}
        options={[{ value: false, label: "Sahne" }, { value: true, label: "Kendi önizlemem" }]} />
      <Toggle label="Dönsün" bind:value={$spin} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $value = defaultConfig(LAMP); $step = 0 }}>Sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `abajur: ${$value["shade"]} · renk: ${$value["color"]} · ekler: ${(($value["extras"] as string[] | undefined) ?? []).join("+") || "yok"} · toplam: ${$total} · son: ${$done}`}</p>
    {/* The props, group by group:
        - product: the name, base price, currency, image and the steps ({ id, title, kind, options }).
        - bind:value: { stepId: optionId } (extras: a list); bind:step: the Stepper's current step (0-based).
        - preview(value, color): your own view on the stage (a canvas or WebGL scene in a real shop); color is the
          chosen colour option's colour, or null. Without it the stage draws a tinted shape and the option images.
        - spin: the stage turns slowly until it is dragged (off here so the Lab sits still; "Dönsün" turns it on).
        - onChange(value, total) on every change; onDone(value, lines, total) on the last step's button.
        - labels: every text (turn names the stage slider for screen readers; preview and spin are accepted too).
        - motion: false / "none": no spin, no panel morph, the total jumps; reduced motion does the same.
        - class: our class on the root (the tests find the Lab by it).
        preview is read when the stage is drawn, so the block below redraws the configurator when "Kendi önizlemem"
        changes; the choices and the step survive because they are bound to our signals. */}
    {() => {
      const mine = $mine
      return <ProductConfigurator class="lab-config" product={LAMP} bind:value={$value} bind:step={$step}
        preview={mine ? (v: ConfigValue, color: string | null) => <div class="lab-config-mine" sx={{ p: 3, radius: 3 }}
          style={{ border: "4px solid " + (color ? "var(--m-" + color + ")" : "currentColor") }}>{`Kendi önizlemem: ${String(v["shade"])}`}</div> : undefined}
        spin={() => $spin} motion={() => ($still ? "none" : true)}
        onPrice={(_v: ConfigValue, total: number) => { $total = total }}
        onDone={(_v: ConfigValue, lines: ConfigLine[], total: number) => { $done = `${lines.length} satır, ${total}` }}
        labels={{ base: "Temel fiyat", total: "Toplam", done: "Siparişi tamamla", summary: "Yapılandırman",
          included: "Dahil", turn: "Önizlemeyi döndür" }} />
    }}
  </div>
}
