// PancakeParty: the smallest fun RecipeCard — a pancake recipe written for 2 that grows with your guest list. Press
// + until everyone is fed; every amount rescales and is written the way a kitchen writes it (1½ su bardağı, ¾ çay
// kaşığı), and a line under the card counts the pancakes.
//
// What it shows:
// - recipe: a plain object (title, servings the amounts are written for, minutes, tags, ingredients, steps).
//   `unit` is a unit id ("cup", "tbsp", "tsp", "g", "ml") or your own word ("adet"); a known id can be converted.
// - bind:servings: the − / + scaler writes the number of servings back to our signal, so our own line can use it.
// - wakeLock={false} and unitSwitch={false}: a lighter card without the keep-awake button and the units switch.
// - labels: the words around the numbers in Turkish (servings, fewer / more, the section titles, minutes).
// - Amounts roll when the servings change; with reduced motion (or motion={false}) they just change.
// When to use it: a party planner, a "how much do I need?" widget, any recipe page with a scaler.
import { RecipeCard, type Recipe } from "march/life"

const PANCAKES: Recipe = {
  title: "Puf puf pankek",
  description: "Pazar sabahının yıldızı. İki kişilik yazıldı; misafir geldikçe büyüt.",
  servings: 2,
  minutes: 25,
  tags: ["Kahvaltı", "Tatlı"],
  ingredients: [
    { amount: 1, unit: "cup", name: "un" },
    { amount: 0.75, unit: "cup", name: "süt" },
    { amount: 1, unit: "adet", name: "yumurta" },
    { amount: 1, unit: "tbsp", name: "şeker" },
    { amount: 0.5, unit: "tsp", name: "kabartma tozu" },
  ],
  steps: [
    { text: "Kuru malzemeleri bir kapta karıştırın." },
    { text: "Süt ve yumurtayı ekleyip pürüzsüz olana dek çırpın." },
    { text: "Kızgın tavada her yüzünü altın rengi olana dek pişirin." },
  ],
}

export function PancakeParty() {
  let $guests = 2
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "30rem" }}>
    {/* The card. The scaler is a named group: "Daha az kişi" / "Daha çok kişi" buttons and a live count that a
        screen reader announces politely after each press. */}
    <RecipeCard recipe={PANCAKES} bind:servings={$guests} wakeLock={false} unitSwitch={false}
      labels={{ servings: (n: number) => `${n} kişi`, fewer: "Daha az kişi", more: "Daha çok kişi", ingredients: "Malzemeler", steps: "Yapılışı", minutes: (n: number) => `${n} dk`, step: (n: number) => `Adım ${n}` }} />
    {/* Our own line, from the bound signal: about three pancakes a person. */}
    <p sx={{ text: "lg" }}>{() => `🥞 Yaklaşık ${$guests * 3} pankek çıkar — ${$guests} kişiye yeter!`}</p>
  </div>
}
