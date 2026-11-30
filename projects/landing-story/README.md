# landing-story: choose your own story

A landing page that replaces the feature list with a short interactive story: the visitor plays a Saturday on a
made-up app ("HADİ") and meets its features by choosing. Built from `BranchingStory` and the other website blocks
(`march/landing`); the same page as marchjs.com › Örnek uygulamalar › Kendi hikâyeni seç, as a standalone multi-file
project.

What it shows:

- ten passages and five endings, each painted in its own brand colour with a decorative scene
- page turns that swing in from the reading direction (mirrored in RTL), a trail of the path that rewinds to any
  step, and a count of the endings found
- keys 1–9 for the choices, focus moved to each new passage's heading
- a call to action at every ending, then a mesh call-to-action band and a footer

## Files

```
march.project.json      name, title, entry, the blocks and features of the project
src/main.tsx            the page (entry): navigation, hero, the story, call to action, footer
src/styles.css          the page frame, the story column and the decorative scenes
src/data/saturday.tsx   the story: passages, choices, endings and the Scene picture
src/data/footer.ts      the footer link columns
```

## Adapting it

- **Your story**: edit `src/data/saturday.tsx`. Start at `intro`, point every choice's `to` at an existing passage,
  and give every end an `ending` name.
- **Pictures**: `media` of a passage can be any node; replace `Scene` with a `Picture` from `march/ui` for real
  images.
- **Motion**: `transition` on `BranchingStory` (`"turn"`, `"slide"`, `"fade"`, `"none"` or your own keyframes).

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx`. Links are in-page anchors or `#`
placeholders, so the page runs as is inside the preview frame.
