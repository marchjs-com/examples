// The studio board: a small app whose content lives in data files, each one edited in its own visual editor.
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App, in the
// preview. The point of the project is the files around it, not this code: open any of them in the explorer and
// MarchIDE opens it in the editor made for its kind (march/editors), not as raw JSON:
//
//   app.settings.json        → this project's OWN form editor, defined in editors/settings.editor.json
//   data/app.i18n.json       → a translation table (keys × languages, missing texts marked)
//   data/sales.chart.json    → a form with the live chart beside it
//   data/seed.mock.json      → record collections in a tree editor
//   data/openapi.json        → API info and endpoints
//   data/orders.flow.json    → a node flow on a canvas
//   design/*.palette|theme|anim|easing.json, media/heart.led.json, media/intro.vtt, .env.example → their editors
//
// Every visual editor has a </> button in its bar: it switches to the code editor showing the same text, and back.
// Both views write the same buffer, so the dirty dot, Ctrl+S, undo and Source Control work the same way.
//
// When to change this file: to show another file's data on the board. Import the JSON (the project build has a JSON
// loader), then draw it with March components. Edits made in the visual editors reach the preview on the next build
// (Ctrl+Enter, or on save when auto-run is on).
import "./styles.css";
import { Card, Grid, Stack, Badge, Avatar, Swatch, Segmented } from "march/ui";
import { BarChart } from "march/charts";
import { PixelSprite } from "march/led";
import { signal } from "march";
// The data files. Their shapes are what the editors write: the editors keep the JSON stable (two spaces, key order
// kept, short lists on one line), so a diff of an edit stays small and readable in Source Control.
import settingsFile from "../app.settings.json";
import textsFile from "../data/app.i18n.json";
import chartFile from "../data/sales.chart.json";
import seedFile from "../data/seed.mock.json";
import paletteFile from "../design/brand.palette.json";
import heartFile from "../media/heart.led.json";

// The project build reads a JSON import as plain data with no type of its own, so each file gets its shape here.
// These shapes are exactly what the visual editors write (the settings form, the chart form, the mock data tree…);
// when you add a field in an editor, add it here too and TypeScript checks every use of it.
interface Settings { title: string; language: string; accent: string; columns: number; compact: boolean }
type Texts = Record<string, Record<string, string>>;
interface Chart { kind: string; title?: string; labels: string[]; series: { name: string; values: number[] }[] }
interface Seed { users: { id: number; name: string; role: string }[]; teams: { id: string; members: number[] }[] }
interface Palette { name: string; colors: { name: string; value: string }[] }
interface Sprite { fps?: number; palette?: Record<string, string>; frames: string[][] }
const settings = settingsFile as Settings;
const texts = textsFile as Texts;
const chart = chartFile as Chart;
const seed = seedFile as Seed;
const palette = paletteFile as Palette;
const heart = heartFile as Sprite;

// The language starts from app.settings.json (change it there, in the settings form) and can be switched here.
// `texts` maps languages to { key: text }; `tr()` reads a key in the chosen language and falls back to English, so
// a key that is still missing in one language (the i18n editor marks it) never shows up empty.
const lang = signal<string>(settings.language ?? "en");
const tr = (key: string): string => texts[lang()]?.[key] ?? texts["en"]?.[key] ?? key;

// The chart file keeps one list of labels and one list of values per series. BarChart wants rows, so each label
// becomes a row with one column per series ("s0", "s1"…); `series` names those columns for the legend and tooltip.
// Change a number in the chart editor and the bar grows or shrinks with an animation (charts animate data changes).
const rows = chart.labels.map((label, i) => Object.fromEntries([["quarter", label], ...chart.series.map((s, j) => [`s${j}`, s.values[i] ?? 0])]));
const ys = chart.series.map((_, j) => `s${j}`);

export default function App() {
  // The accent colour and the number of columns come from the settings file (the form editor of
  // editors/settings.editor.json limits columns to 1–4 and offers a colour picker for the accent); the ref below
  // hands the colour to the stylesheet as --board-accent through the CSSOM (a CSP-safe inline style).
  return (
    <main class={settings.compact ? "board is-compact" : "board"} ref={(el: HTMLElement) => el.style.setProperty("--board-accent", settings.accent)}>
      <Stack direction="row" align="center" justify="between" wrap class="board-head">
        <Stack gap={1}>
          <h1>{settings.title}</h1>
          <p class="board-sub">{() => tr("subtitle")}</p>
        </Stack>
        {/* Segmented writes the chosen language into the `lang` signal; every tr() call above re-reads it. */}
        <Segmented value={lang} options={Object.keys(texts).map((l) => ({ value: l, label: l.toUpperCase() }))} aria-label="Language" />
      </Stack>
      <Grid cols={settings.columns} min="16rem" gap={4}>
        <Card title={() => tr("chart")} subtitle={chart.title}>
          <BarChart data={rows} x="quarter" y={ys} series={chart.series.map((s) => s.name)} />
        </Card>
        {/* PixelSprite plays a .led.json file as it is: palette letters, frames and fps. Paint it in the LED
            editor (drag to paint, right button erases) and the sprite here follows on the next build. */}
        <Card title={() => tr("led")} subtitle={`${heart.frames.length} frames · ${heart.fps ?? 4} fps`}>
          <div class="board-led"><PixelSprite sprite={heart} label="Heart" /></div>
        </Card>
        <Card title={() => tr("palette")} subtitle={palette.name}>
          <Stack direction="row" wrap gap={2}>
            {palette.colors.map((c) => <Swatch color={c.value} label={`${c.name} ${c.value}`} size="lg" />)}
          </Stack>
        </Card>
        {/* The mock data editor keeps collections of records; the board lists the users with their roles. */}
        <Card title={() => tr("people")} subtitle={`${seed.users.length} users · ${seed.teams.length} team`}>
          <Stack gap={2}>
            {seed.users.map((u) => (
              <Stack direction="row" align="center" gap={2}>
                <Avatar name={u.name} size="sm" />
                <span class="board-name">{u.name}</span>
                <Badge tone="info">{u.role}</Badge>
              </Stack>
            ))}
          </Stack>
        </Card>
      </Grid>
    </main>
  );
}
