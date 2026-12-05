// BikeOrderPage: a real shop's "configure your bike" page. The customer picks the frame, the colour and the extras;
// our page keeps the configuration (bind:value), shows its own delivery note beside it, and the last step's button
// hands the whole order (choices, price lines, total) to our cart.
//
// What it shows:
// - bind:value: the choices are ours, so the page can save them, put them in the address or restore them later.
// - `onChange(value, total)`: runs on every change; here it writes the delivery estimate (extras take a day longer).
// - `onDone(value, lines, total)`: the last step's button ("Sepete ekle"); we keep a short confirmation line. This is
//   where you would add the order to your cart or ask for a quote.
// - `priceConfig(product, value)`: the same lines and total the summary shows, for your own use (a receipt, an e-mail).
// - Each option may carry an `image`; the pictures of the chosen options stack on the stage (none here, so the stage
//   draws its own tinted shape).
// When to use it: bikes, furniture, laptops, cars, made-to-measure clothing: anything sold in configurable parts.
import { ProductConfigurator, priceConfig, type ConfigProduct, type ConfigValue, type ConfigLine } from "march/configure"
import { Card } from "march/ui"

const BIKE: ConfigProduct = {
  name: "Şehir bisikleti",
  basePrice: 9800,
  currency: "TRY",
  steps: [
    { id: "frame", title: "Kadro", options: [
      { id: "s", label: "S", hint: "155–165 cm boy" },
      { id: "m", label: "M", hint: "165–178 cm boy" },
      { id: "l", label: "L", hint: "178–190 cm boy", price: 300 },
    ] },
    { id: "color", title: "Renk", kind: "color", options: [
      { id: "orange", label: "Turuncu", color: "brand-orange" },
      { id: "blue", label: "Gece mavisi", color: "brand-blue" },
      { id: "green", label: "Çam yeşili", color: "brand-green", price: 250 },
    ] },
    { id: "extras", title: "Ekler", kind: "extras", options: [
      { id: "basket", label: "Ön sepet", price: 450 },
      { id: "lights", label: "Şarjlı farlar", price: 620 },
      { id: "rack", label: "Arka bagaj", price: 380 },
    ] },
  ],
}

export function BikeOrderPage() {
  let $config: ConfigValue = { frame: "m", color: "blue", extras: [] }
  let $delivery = "3 iş günü"
  let $done = ""
  // A plain-text receipt from the same price lines the summary draws.
  const receipt = (lines: ConfigLine[], total: number) => `${lines.map((l) => l.label).join(", ")} · ${total} ₺`
  return <div sx={{ flex: "col", gap: 3 }}>
    <ProductConfigurator product={BIKE} bind:value={$config}
      onPrice={(v: ConfigValue) => { $delivery = (v["extras"] as string[] | undefined)?.length ? "4 iş günü" : "3 iş günü" }}
      onDone={(_v: ConfigValue, lines: ConfigLine[], total: number) => { $done = `Sepete eklendi: ${receipt(lines, total)}` }}
      labels={{ done: "Sepete ekle", summary: "Bisikletin", base: "Temel fiyat", included: "Dahil", turn: "Bisikleti döndür" }} />
    {/* Our own side panel reads the same bound value through priceConfig. */}
    <Card title="Teslimat">
      <div sx={{ flex: "col", gap: 1 }}>
        <p>{() => `Tahmini teslimat: ${$delivery}`}</p>
        <p sx={{ text: "sm", color: "muted" }}>{() => `Seçilen parça sayısı: ${priceConfig(BIKE, $config).lines.length}`}</p>
        {() => ($done ? <p role="status" sx={{ text: "sm", color: "success" }}>{$done}</p> : null)}
      </div>
    </Card>
  </div>
}
