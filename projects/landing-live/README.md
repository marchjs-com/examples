# landing-live: living wall

A page for a made-up app ("HADİ") that shows it is busy instead of saying so: counters that grow while you watch and
feeds of activity that keep arriving. Built from `LiveCounter`, `LiveFeed` and the other website blocks
(`march/landing`); the same page as marchjs.com › Örnek uygulamalar › Canlı duvar, as a standalone multi-file project.

What it shows:

- three live counters that add small steps only while they are on screen (`LiveCounter`)
- a wall of activity cards and a list feed with drop / fall motion (`LiveFeed variant="wall"`, `enter`, `leave`)
- feeds that pause while the pointer or focus is inside and have a pause button
- an aurora hero, a gradient call to action and a footer (`Hero`, `CtaBand`, `SiteFooter`)

## Files

```
march.project.json      name, title, entry, the blocks and features of the project
src/main.tsx            the page (entry): navigation, hero, counters, the two feeds, call to action, footer
src/styles.css          the page frame and the layout of the counter and feed sections
src/data/activity.ts    activitySource(): a generator of sample activity lines (stands in for a server)
src/data/footer.ts      the footer link columns
```

## Adapting it

- **Real data**: give `LiveCounter` a `value` (a signal your server updates) instead of `from` / `rate`, and give
  `LiveFeed` either a `next` that returns your next item or `items` (a reactive list, newest first).
- **Speed and size**: `every` (ms between new items) and `max` (items kept) on each `LiveFeed`.
- **Motion**: `enter` / `leave` on `LiveFeed` (`"none"` turns them off).

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx`. Links are in-page anchors or `#`
placeholders, so the page runs as is inside the preview frame.
