// StorySeeds: a creative, simple MindMap. Brainstorm a short story: characters, places and twists grow around the title.
//
// What it shows and why: a mind map is a tree you think with. `bind:value` is all it needs — the map reads the tree
// and writes every edit back into $story, so the rest of your page always sees the current ideas.
// - Edit like an outliner: Enter adds a topic next to the focused one, Tab adds one under it, F2 (or a double click)
//   renames in place, Delete removes, Space folds a branch, Ctrl+Z / Ctrl+Y undo and redo.
// - The arrows move to the nearest topic in that direction, so moving around feels like moving on the page.
// - Each first-level branch gets its own colour from the theme's category tokens (cat-1 … cat-8), and every change
//   glides: topics slide to their new places, new ones grow out of their parent.
import { MindMap, type MindNode } from "march/workspace"

// The seed of the story: the centre and three branches.
const SEED: MindNode = { id: "story", text: "Kayıp fener", children: [
  { id: "who", text: "Kahramanlar", children: [{ id: "keeper", text: "Yaşlı bekçi" }, { id: "girl", text: "Meraklı kız" }] },
  { id: "where", text: "Mekân", children: [{ id: "island", text: "Sisli ada" }] },
  { id: "twist", text: "Sürpriz", children: [{ id: "map", text: "Fenerin içinde harita" }] },
] }

export function StorySeeds() {
  // $story holds the whole tree; the strip below counts the ideas so you see that edits really land in it.
  let $story = SEED
  const count = (n: MindNode): number => 1 + (n.children ?? []).reduce((s, c) => s + count(c), 0)
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <p sx={{ text: "sm", color: "muted" }}>{() => `${count($story)} fikir · bir konuya tıklayıp Tab ile yenisini ekleyin`}</p>
    <MindMap bind:value={$story} />
  </div>
}
