# file-editors: a tour of MarchIDE's file editors

A small "studio board" app whose content lives in data files. The app is not the point: the files are. Open any of
them in the explorer and MarchIDE opens it in the visual editor made for its kind (`march/editors`), with a `</>`
button in the editor's bar that switches to the code editor and back. Both views edit the same text, so the dirty
dot, Ctrl+S, undo / redo and Source Control behave as for any file.

## Files and their editors

| File | Editor |
| --- | --- |
| `march.project.json` | the project manifest: keys grouped and explained, what can be added or removed |
| `src/styles.css` | the visual stylesheet editor: rules, controls by property kind with theme tokens first, live preview, side by side with the CSS |
| `app.settings.json` | this project's own form editor, defined in `editors/settings.editor.json` |
| `editors/settings.editor.json` | the visual editor of a form editor definition (fields on the left, the form live on the right) |
| `data/app.i18n.json` | translation table: keys × languages, missing texts marked and counted |
| `data/sales.chart.json` | a form with the live chart beside it |
| `data/seed.mock.json` | record collections (tabs) in a tree editor |
| `data/openapi.json` | API info form and the endpoint list (method, path, summary, responses) |
| `data/orders.flow.json` | a node flow on the flow canvas with its palette |
| `design/brand.palette.json` | named colours (a built-in form editor) |
| `design/brand.theme.json` | the theme editor with its live preview |
| `design/intro.anim.json` | the keyframe timeline |
| `design/pop.easing.json` | an easing curve editor in a form |
| `media/heart.led.json` | LED pixel art, frame by frame, with a live LED preview |
| `media/intro.vtt` | caption cues with their timing (also `.srt`, and `.lrc` lyrics) |
| `.env.example` | environment variables with masked values |

## Your own file type in one file

`editors/settings.editor.json` is a `march.editor/1` definition: a JSON Schema (fields, titles, defaults, limits,
formats) plus `ui` (order, groups, widgets). While it exists, every file ending in `.settings.json` opens as a form
made from it. Add a field there and the form of `app.settings.json` grows it at once. New files: the explorer's
"Türden yeni dosya" lists every type's starter, and a new file named like a type (`x.theme.json`) starts with that
type's starter text.
