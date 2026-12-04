// SplitTheBill: the creative-but-minimal Spreadsheet example.
//
// What it shows: a dinner bill for four friends. Type what each person ordered in column B; the total, the tip and
// each share are formulas, so they recalculate (and tick into place) the moment a number changes.
// When to use this pattern: any small calculation people want to see and tweak: a quote, a budget, a recipe scaler.
// Spreadsheet only needs `cells`; everything else is optional.
//
// How the cells work: every cell is `{ v }` (a value) or `{ f }` (a formula without "="), plus an optional style `s`.
// Numbers are typed the Turkish way in the grid ("1.250,50"), stored as plain numbers.
//
// Animation: recalculated values tick on the motion engine; the selection frame glides. Reduced motion and the global
// speed / "Stop all" apply; motion={false} turns it off.
// Keyboard: arrows move, typing replaces a cell, Enter commits and moves down, Ctrl+Z undoes.
import { Spreadsheet, type SheetCells } from "march/office"

export function SplitTheBill() {
  // The sheet as plain data. bind:cells keeps this signal up to date with every edit made in the grid.
  let $cells: SheetCells = {
    A1: { v: "Kişi", s: { b: true } }, B1: { v: "Sipariş", s: { b: true, align: "end" } },
    A2: { v: "Deniz" }, B2: { v: 420 },
    A3: { v: "Ece" }, B3: { v: 365 },
    A4: { v: "Mert" }, B4: { v: 510 },
    A5: { v: "Selin" }, B5: { v: 290 },
    // formulas: the sum, a 10 % tip (a percent-formatted rate in B7) and the share each person pays
    A6: { v: "Toplam", s: { b: true } }, B6: { f: "SUM(B2:B5)", s: { b: true, fmt: "currency" } },
    A7: { v: "Bahşiş oranı" }, B7: { v: 0.1, s: { fmt: "percent" } },
    A8: { v: "Kişi başı", s: { b: true } }, B8: { f: "B6*(1+B7)/COUNT(B2:B5)", s: { b: true, fmt: "currency", fill: "primary-soft" } },
  }
  // A small sheet: 10 rows, 3 columns, no toolbar; the formula bar stays so people can see the formulas.
  return <Spreadsheet bind:cells={$cells} rows={10} cols={3} height={340} toolbar={false} statusBar={false}
    columnWidth={{ A: 130, B: 130 }} />
}
