import { JogWheel } from "march/player"

// TimeMachine: turn the wheel to travel through the years.
// One full turn is ten years and each detent is one year. The wheel shows the year in its middle, and a line below tells
// you the event of that year, or the nearest known event and how far away it is.
// Use this pattern when the "time" being scrubbed is not media time at all: JogWheel is just a tactile number wheel.
const events: Record<number, string> = {
  1903: "İlk motorlu uçuş", 1923: "Cumhuriyet ilan edildi", 1969: "Ay'a ilk adım", 1989: "Web doğdu",
  2007: "Akıllı telefon cebe girdi", 2026: "March ile müzik çalarlar",
}

export function TimeMachine() {
  // The wheel's value counts "seconds" from 1900, so the start value is the year 2026.
  let $t = 2026 - 1900
  // The current year, and the known event nearest to it (reduce keeps whichever year is closer).
  const year = () => 1900 + Math.round($t)
  const near = () => Object.keys(events).map(Number).reduce((a, b) => (Math.abs(b - year()) < Math.abs(a - year()) ? b : a))
  return <div sx={{ flex: ["col", "center"], gap: 3, p: 4 }}>
    {/* No player here: bind:value is the number being turned. duration={126} spans 1900 to 2026, secondsPerTurn={10}
        and detents={10} give ten years per turn and one tick per year. spin={false} keeps it still, size="lg" and color
        style it. center replaces the default time text with the year in large type; format and valueText give the
        visible text and the spoken one ("2026 yılı": the year 2026). */}
    <JogWheel bind:value={$t} duration={126} secondsPerTurn={10} detents={10} spin={false} size="lg" color="brand-purple" label="Yıl"
      center={() => <strong sx={{ text: "xl" }}>{year()}</strong>} format={(s: number) => String(1900 + Math.round(s))}
      valueText={(s: number) => `${1900 + Math.round(s)} yılı`} />
    {/* The caption: a function child, so it updates as the wheel turns. */}
    <span>{() => (near() === year() ? `✨ ${events[year()]}` : `${near()}: ${events[near()]} (${Math.abs(near() - year())} yıl uzakta)`)}</span>
  </div>
}
