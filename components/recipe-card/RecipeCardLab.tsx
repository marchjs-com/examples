// RecipeCardLab: the full-featured RecipeCard example; it uses every prop at least once.
//
// Props shown here: recipe, servings + setServings (bind:servings), units + setUnits (bind:units), checked + setChecked
// (bind:checked), step + setStep (bind:step), onStep, awake + setAwake (bind:awake), wakeLock, unitSwitch, onTimerEnd,
// now, labels (every text), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// RecipeCardLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { RecipeCard, type Recipe } from "march/life"
import { Toggle, Button } from "march/ui"

// A fixed clock for the step timers: 5 December 2026, 18:00 UTC. With `now` pinned the timers stand still at their
// full time, which keeps the Lab's test independent of the real clock; in a real app leave `now` out (Date.now).
const AT = Date.UTC(2026, 11, 5, 18, 0, 0)

const BOREK: Recipe = {
  title: "Tepsi böreği",
  description: "Hazır yufkayla, peynirli ve maydanozlu.",
  servings: 4,
  minutes: 60,
  tags: ["Fırın", "Çay saati"],
  ingredients: [
    { amount: 3, unit: "adet", name: "yufka" },
    { amount: 1, unit: "cup", name: "süt" },
    { amount: 0.5, unit: "cup", name: "sıvı yağ" },
    { amount: 2, unit: "adet", name: "yumurta" },
    { amount: 200, unit: "g", name: "beyaz peynir", note: "ezilmiş", group: "İç" },
    { amount: 1, unit: "tbsp", name: "çörek otu" },
  ],
  steps: [
    { text: "Süt, yağ ve yumurtayı çırpıp sosu hazırlayın." },
    { text: "Yufkaları sosla ıslatıp peyniri aralara serpiştirin.", minutes: 8 },
    { text: "Fırında üzeri kızarana kadar pişirin.", minutes: 35 },
  ],
}

type Units = "written" | "metric" | "imperial"

export function RecipeCardLab() {
  // Everything the panel changes, as signals.
  let $servings = 4
  let $units: Units = "written"
  let $checked: number[] = []
  let $step = 0
  let $awake = false
  let $wakeLock = true
  let $unitSwitch = true
  let $still = false
  let $events = "—"
  return <div class="lab-recipe" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Toggle label="Ekran düğmesi" bind:value={$wakeLock} />
      <Toggle label="Birim anahtarı" bind:value={$unitSwitch} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      {/* These buttons write the bound signals; the card follows. */}
      <Button size="sm" variant="ghost" on:click={() => { $checked = BOREK.ingredients.map((_, i) => i) }}>Hepsini işaretle</Button>
      <Button size="sm" variant="ghost" on:click={() => { $servings = 4; $units = "written"; $checked = []; $step = 0 }}>Sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `porsiyon: ${$servings} · birim: ${$units} · işaretli: ${$checked.length} · adım: ${$step + 1} · ekran: ${$awake ? "açık" : "kapalı"} · olay: ${$events}`}</p>
    {/* The props, group by group:
        - recipe: the data. `servings` in it is what the amounts are written for; ingredients take an amount, a unit
          id (or your own word), a name and a note; steps with `minutes` get a timer.
        - bind:servings: the − / + scaler (1–99). Amounts are rescaled and written as kitchen fractions.
        - bind:units: "written" (as in the recipe), "metric" or "imperial"; unitSwitch shows the switch for it.
        - bind:checked: the ticked ingredients (indexes). bind:step: the current step; onStep(i) when one becomes
          current (a step number pressed, or a timer started).
        - bind:awake / wakeLock: the "keep the screen on" button and its state (the browser may refuse it).
        - onTimerEnd(i): a step's timer ended. now: the timers' clock (pinned here, see AT).
        - labels: every text; servings(n), step(n), startTimer(minutes) and minutes(n) are functions.
        - motion: false / "none": the amounts do not roll and the step does not glide (reduced motion does the same).
        - class: our class on the card's root. */}
    <RecipeCard class="lab-recipe-card" recipe={BOREK}
      bind:servings={$servings} bind:units={$units} bind:checked={$checked} bind:step={$step} bind:awake={$awake}
      onStep={(i: number) => { $events = `adım ${i + 1} seçildi` }}
      onTimerEnd={(i: number) => { $events = `adım ${i + 1} süresi bitti` }}
      wakeLock={() => $wakeLock} unitSwitch={() => $unitSwitch} now={() => AT} motion={() => ($still ? "none" : true)}
      labels={{
        servings: (n: number) => `${n} porsiyon`, fewer: "Daha az porsiyon", more: "Daha çok porsiyon", units: "Birimler",
        asWritten: "Yazıldığı gibi", metric: "Metrik", imperial: "İngiliz", ingredients: "Malzemeler", steps: "Adımlar",
        step: (n: number) => `Adım ${n}`, startTimer: (m: number) => `${m} dk başlat`, stopTimer: "Zamanlayıcıyı durdur",
        timerDone: "Süre doldu", awake: "Ekranı açık tut", minutes: (n: number) => `${n} dakika`,
      }} />
  </div>
}
