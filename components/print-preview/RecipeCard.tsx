// RecipeCard: the smallest fun PrintPreview — grandma's lemonade recipe, laid out on an A5 card ready to stick on the
// fridge. Change the paper or the margins in the bar and the card is cut into sheets again at once.
//
// What it shows:
// - children: whatever you want on paper; here a small recipe made of plain elements. It is drawn once at the
//   paper's printable width, and every sheet shows its slice of it.
// - paper="a5" picks the starting paper; the bar above the sheets lets people change paper, orientation and margins.
// - header: drawn in the top margin of every sheet. The footer is left out, so it shows the default "1 / 1".
// - title: the document title while printing, which is also the file name "Save as PDF" suggests.
// - Sheets are white with black ink in every theme (paper is paper). They slide in one after another; with reduced
//   motion (or motion={false}) they simply appear.
// When to use it: anything people print at home: a recipe, a ticket, a certificate, a shopping list.
import { PrintPreview } from "march/files"

const STEPS = [
  "6 limonu ılık suda yuvarla, sonra sık.",
  "1 su bardağı şekeri 1 su bardağı sıcak suda erit.",
  "Limon suyu, şerbet ve 1 litre soğuk suyu karıştır.",
  "Nane yaprakları ve buzla servis et.",
]

export function RecipeCard() {
  return <PrintPreview paper="a5" title="Babaannemin limonatası"
    header={() => <span>🍋 Mutfak defteri</span>}>
    {/* The printed content: plain elements with inline styles, because the sheets copy it as it is. */}
    <div sx={{ flex: "col", gap: 2 }}>
      <h2 style={{ margin: "0", fontSize: "22px" }}>Babaannemin limonatası</h2>
      <p style={{ margin: "0", fontStyle: "italic" }}>4 bardak · 15 dakika · bol nane</p>
      <ol style={{ margin: "0", paddingInlineStart: "20px", lineHeight: "1.7" }}>
        {STEPS.map((step) => <li>{step}</li>)}
      </ol>
      <p style={{ margin: "0", fontSize: "13px" }}>İpucu: bir gece buzdolabında beklerse daha güzel olur.</p>
    </div>
  </PrintPreview>
}
