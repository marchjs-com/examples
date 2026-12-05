// GrandmaRecipe: a creative, simple Footnote. Grandma's cookie recipe, where every vague amount has a footnote that
// explains what she really means.
//
// What it shows and why: footnotes keep the main text short and put the extra detail one tap away. mode="inline"
// opens the note right after the word, which suits a short card on any screen size. Grandma does not number her notes:
// `marker` sets her own signs ("*", "†", "‡"). The numbers are real buttons, so Tab and Enter open them too.
import { Card } from "march/ui"
import { Footnote } from "march/text"

export function GrandmaRecipe() {
  return <Card title="Babaannemin kurabiyesi" subtitle="Ölçüler babaanneden">
    {/* data-m-notes: the scope in which footnotes count themselves; here each one has its own `marker` instead. */}
    <div data-m-notes="" sx={{ flex: "col", gap: 2, p: 3 }}>
      {/* mode="inline": the note opens after the word, pushing the text along. */}
      <p>
        {"Bir "}
        <Footnote mode="inline" marker="*" note="Yani tam 2 su bardağı. Babaanne bardağı biraz büyüktür.">göz kararı</Footnote>
        {" un, bir parça tereyağı ve "}
        <Footnote mode="inline" marker="†" note="Yaklaşık yarım çay kaşığı. Fazlası kurabiyeyi sertleştirir.">bir tutam</Footnote>
        {" kabartma tozu."}
      </p>
      {/* A note without children: just the sign after the sentence. */}
      <p>
        {"Fırında kızarana kadar pişir."}
        <Footnote mode="inline" marker="‡" note="180 derecede 15 dakika. Kokusu evi sarınca hazırdır." />
      </p>
    </div>
  </Card>
}
