// PizzaBuilder: the smallest fun ProductConfigurator — build your own pizza in three steps: the size, the crust and
// the toppings. The stage turns slowly and takes the crust's colour, the summary lists every choice and the total
// glides to its new price.
//
// What it shows:
// - `product`: a name, a base price, a currency and the steps. A step's `kind` decides how it is drawn:
//   "choice" (default) = cards with prices, "color" = named colour swatches, "extras" = on / off switches.
// - An option without a `price` is "Included"; with one it shows "+₺40".
// - Nothing is bound: the configurator keeps the choices itself (each step's first option to start with).
// - The stage spins until it is dragged (or turned with ← / →); reduced motion stops the spin by itself.
// When to use it: any small "make your own" order: pizza, bowls, sandwiches, gift boxes.
import { ProductConfigurator, type ConfigProduct } from "march/configure"

const PIZZA: ConfigProduct = {
  name: "Kendi pizzanı yap 🍕",
  basePrice: 180,
  currency: "TRY",
  steps: [
    { id: "size", title: "Boy", options: [
      { id: "s", label: "Küçük", hint: "23 cm" },
      { id: "m", label: "Orta", hint: "30 cm", price: 60 },
      { id: "l", label: "Büyük", hint: "36 cm", price: 110 },
    ] },
    // kind "color": the chosen colour also tints the turning stage.
    { id: "crust", title: "Hamur", kind: "color", options: [
      { id: "classic", label: "Klasik", color: "brand-gold" },
      { id: "whole", label: "Tam buğday", color: "#8B5A2B", price: 20 },
      { id: "spinach", label: "Ispanaklı", color: "brand-green", price: 25 },
    ] },
    // kind "extras": any number of switches, each adds its price.
    { id: "top", title: "Malzemeler", kind: "extras", options: [
      { id: "olive", label: "Zeytin", price: 25 },
      { id: "mushroom", label: "Mantar", price: 30 },
      { id: "corn", label: "Mısır", price: 20 },
      { id: "cheese", label: "Ekstra peynir", price: 40 },
    ] },
  ],
}

export function PizzaBuilder() {
  // labels.done renames the last step's button; without onDone it simply does nothing, which is fine for a toy.
  return <ProductConfigurator product={PIZZA} labels={{ done: "Fırına ver!", total: "Toplam" }} />
}
