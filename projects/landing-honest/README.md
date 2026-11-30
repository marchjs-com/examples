# landing-honest: not for everyone

An "anti-landing" page for a made-up app ("HADİ"): it starts with who the app is not for, lets the visitor strike out
the lines that do not apply and gives an honest verdict, then compares the app with a small event group, keeping the
rows where the app is behind. Built from March's website blocks (`march/landing`); the same page as marchjs.com ›
Örnek uygulamalar › Herkes için değil, as a standalone multi-file project.

What it shows:

- a self-check list with toggle cards, revealed positive sides and a verdict (`NotForYou check`)
- an honest comparison table with notes on the rows where the product loses, a summary and a "where we are behind"
  filter (`HonestCompare`)
- a solid navigation bar, a centred hero, a plain call to action and a footer (`SiteNav`, `Hero`, `CtaBand`,
  `SiteFooter`)

## Files

```
march.project.json       name, title, entry, the blocks and features of the project
src/main.tsx             the page (entry): navigation, hero, self-check, comparison, call to action, footer
src/styles.css           the page frame (everything else is styled by the blocks)
src/data/not-for-you.ts  who it is not for (with the positive side of each line) and who it is for
src/data/compare.ts      the columns and rows of the comparison
src/data/footer.ts       the footer link columns
```

## Adapting it

- **Your own lines**: edit `src/data/not-for-you.ts`; each "not for you" line has `text`, `detail` and `instead`.
- **The comparison**: edit `src/data/compare.ts`. Values are `true`, `false`, `"partial"` or a short text; give the
  rows where you are behind a fair `note`.
- **Headings and verdict text**: in `src/main.tsx` (`markedHint` is the text under a struck-out line).

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx`. Links are in-page anchors or `#`
placeholders, so the page runs as is inside the preview frame.
