// SoupNightRecipe: a real recipe page — a lentil soup cooked step by step. A progress line above the card follows the
// current step, the timed steps get their own timer, a finished timer posts a notice, and the cook can keep the
// screen on while their hands are busy.
//
// What it shows:
// - units="metric" with bind:units: the amounts written in cups and spoons are shown in millilitres and grams; the
//   units switch on the card (Yazıldığı gibi / Metrik / İngiliz) writes the choice back to our signal.
// - bind:step + onStep: the current step is ours too; the progress text and the "Sonraki adım" button use it. The
//   card lights the current step (aria-current="step") and glides it into view.
// - Steps with `minutes` get a timer button; onTimerEnd(index) tells us which step's timer ran out.
// - bind:awake: the "keep the screen on" button (WakeLockToggle). The browser may refuse (battery saver); the button
//   then says why, and our signal stays false.
// - bind:checked: the ticked ingredients (their indexes); we count them in the header.
// When to use it: a recipe blog, a meal-kit app, a cooking class page.
import { RecipeCard, type Recipe } from "march/life"
import { Button, Badge } from "march/ui"

const SOUP: Recipe = {
  title: "Mercimek çorbası",
  description: "Kırmızı mercimekle, tereyağlı nane soslu klasik.",
  servings: 4,
  minutes: 40,
  tags: ["Çorba", "Vejetaryen"],
  ingredients: [
    { amount: 1, unit: "cup", name: "kırmızı mercimek", note: "yıkanmış" },
    { amount: 1, unit: "adet", name: "kuru soğan" },
    { amount: 1, unit: "adet", name: "havuç" },
    { amount: 6, unit: "cup", name: "sıcak su" },
    { amount: 2, unit: "tbsp", name: "tereyağı" },
    { amount: 1, unit: "tsp", name: "kuru nane" },
  ],
  steps: [
    { text: "Soğanı ve havucu doğrayıp tereyağında kavurun.", minutes: 5 },
    { text: "Mercimeği ve sıcak suyu ekleyip kısık ateşte pişirin.", minutes: 25 },
    { text: "Blenderdan geçirip tuzunu ayarlayın." },
    { text: "Naneyi tereyağında kızdırıp çorbanın üzerine gezdirin.", minutes: 1 },
  ],
}

export function SoupNightRecipe() {
  let $units: "written" | "metric" | "imperial" = "metric"
  let $step = 0
  let $checked: number[] = []
  let $awake = false
  let $notice = ""
  const last = SOUP.steps.length - 1
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "36rem" }}>
    {/* Our header: where the cook is, how many ingredients are ready, and whether the screen is kept on. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Badge tone="info">{() => `Adım ${$step + 1} / ${last + 1}`}</Badge>
      <Badge>{() => `${$checked.length} / ${SOUP.ingredients.length} malzeme hazır`}</Badge>
      {() => ($awake ? <Badge tone="success">Ekran açık</Badge> : null)}
      <Button size="sm" variant="secondary" disabled={() => $step >= last} on:click={() => { $step = Math.min(last, $step + 1) }}>Sonraki adım</Button>
    </div>
    {/* A finished timer: role="status" so a screen reader hears it without moving the focus. */}
    {() => ($notice ? <p role="status" sx={{ color: "success" }}>{$notice}</p> : null)}
    <RecipeCard recipe={SOUP} bind:units={$units} bind:step={$step} bind:checked={$checked} bind:awake={$awake}
      onStep={(i: number) => { $notice = i === last ? "Son adım: afiyet olsun!" : "" }}
      onTimerEnd={(i: number) => { $notice = `⏰ ${i + 1}. adımın süresi doldu.` }}
      labels={{
        servings: (n: number) => `${n} kişilik`, fewer: "Porsiyonu azalt", more: "Porsiyonu artır", units: "Birimler",
        asWritten: "Yazıldığı gibi", metric: "Metrik", imperial: "İngiliz", ingredients: "Malzemeler", steps: "Yapılışı",
        step: (n: number) => `Adım ${n}`, startTimer: (m: number) => `${m} dk başlat`, stopTimer: "Durdur", timerDone: "Süre doldu",
        awake: "Pişirirken ekran açık kalsın", minutes: (n: number) => `${n} dk`,
      }} />
  </div>
}
