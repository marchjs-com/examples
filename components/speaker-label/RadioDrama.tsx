import { SpeakerLabel } from "march/player"

// RadioDrama: the script of a radio play. Every character's name is a chip in that character's own color, and the
// same name always gets the same color on every line, so the reader can follow who speaks without reading the name.
// Use this pattern for any dialogue where speakers should be told apart at a glance. The default variant (a chip)
// needs only the name; the color is derived from it.
// The script lines and names are Turkish content and stay as they are.
const SCRIPT: [string, string][] = [["Anlatıcı", "Gece yarısı, eski bir konakta…"], ["Leyla", "Bu ses de neydi?"], ["Kemal", "Rüzgâr olmalı."], ["Leyla", "Rüzgâr şarkı söylemez, Kemal."]]

export function RadioDrama() {
  return <div sx={{ flex: "col", gap: 1 }} style={{ maxWidth: "26rem", fontSize: "1.05rem" }}>
    {/* One paragraph per line of the script: the chip first, then the spoken text. */}
    {SCRIPT.map(([who, line]) => <p><SpeakerLabel name={who} /> {line}</p>)}
  </div>
}
