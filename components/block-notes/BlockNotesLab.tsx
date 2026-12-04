// BlockNotesLab: the full-featured BlockNotes example; it uses every prop at least once.
//
// Props shown here: blocks (bind:blocks), onChange, markdown, readonly, disabled, types, placeholder, shortcuts, slash,
// toolbar, handles, history, upload, collab, motion, api, onSelect, labels and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BlockNotesLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: motion={{ duration: 240, easing: "out", stagger: 20 }} keeps enter, exit, move and unfold short; they stay
// on the motion engine, so reduced motion and "Stop all" apply.
import { BlockNotes, type Block, type BlockNotesApi } from "march/office"
import { createCollab, memoryRoom } from "march/collab"
import { undoHistory } from "march/managers/undo"
import { Button, Toggle, UndoRedo } from "march/ui"

export function BlockNotesLab() {
  let $blocks: Block[] = []
  let $changes = 0
  let $selected = 0
  let $readonly = false
  let api: BlockNotesApi | null = null
  // Our own undo history, shared by the editor and the collab replica, so UndoRedo outside can drive it.
  const history = undoHistory()
  const collab = createCollab({ base: { blocks: {} }, transport: memoryRoom().join(), name: "Lab", color: "brand-green", history })
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* UndoRedo: undo / redo buttons driven by our history (the class is a hook for the tests). */}
      <UndoRedo history={history} size="sm" class="lab-history" />
      {/* api.insert adds a block (here our own "rating" type) after the last one; it is one undo step. */}
      <Button size="sm" class="lab-add" on:click={() => api?.insert({ type: "rating", data: { stars: 4 } })}>Puan ekle</Button>
      <Toggle bind:value={$readonly}>Salt okunur</Toggle>
    </div>
    {/* Every prop:
        - bind:blocks + onChange: the page out (counted); markdown: where it starts; collab: the shared document.
        - types: our own "rating" block (render, toMarkdown, create) and the image block removed from the menus.
        - placeholder, shortcuts, slash, toolbar (only bold / italic / link), handles: what writing offers.
        - readonly / disabled; history: our undo stack; upload: image files become object URLs here.
        - motion: shorter; api: the editor's controls; onSelect: the block selection; labels: our own texts; class. */}
    <BlockNotes class="lab-notes" bind:blocks={$blocks} onChange={() => $changes++} collab={collab}
      markdown={"# Okuma listesi\n\nBu ay okunacaklar:\n\n- [ ] Kısa öyküler\n- [x] Gezi notları"}
      types={{
        rating: {
          label: "Puan", hint: "1–5 yıldız", icon: "★", keywords: "rating stars puan", text: false,
          create: () => ({ data: { stars: 3 } }),
          render: (b, ui) => <Button size="sm" variant="ghost" class="lab-stars" disabled={ui.readOnly()}
            on:click={() => ui.update({ data: { stars: ((Number(b.data?.stars) || 0) % 5) + 1 } })}>{"★".repeat(Number(b.data?.stars) || 0)}</Button>,
          toMarkdown: (b) => `Puan: ${b.data?.stars}/5`,
        },
        image: false,
      }}
      placeholder="Yazın…" shortcuts slash toolbar={["bold", "italic", "|", "link"]} handles readonly={$readonly} disabled={false}
      history={history} upload={(file) => URL.createObjectURL(file)}
      motion={{ duration: 240, easing: "out", stagger: 20 }} api={(a) => api = a}
      onSelect={(ids) => $selected = ids.length}
      labels={{ editor: "Okuma listesi", types: { todo: "Okunacak" }, deleted: (n) => `${n} blok gitti` }} />
    <span class="lab-status" sx={{ text: "sm", color: "muted" }}>{() => `blok: ${$blocks.length} · değişiklik: ${$changes} · seçili: ${$selected}`}</span>
  </div>
}
