import { mkdirSync, writeFileSync } from "node:fs";
// Revision note: entry logic unchanged.

const entry = `Pillowy Tangzhong Donuts (24)
1000g high-protein flour, 550g milk, 140g sugar, 3 eggs (150g), 100g soft butter, 15g instant yeast, 16g salt, 2g nutmeg.
1. Whisk 50g flour + 250g milk (from totals) to 65°C, thick; cool 5 min.
2. Mix rest of flour, sugar, salt, nutmeg, tangzhong, remaining milk (35°C), eggs, yeast. Rest 20 min. Knead 5 min; add butter in 3 parts; knead 8-10 min to windowpane. Proof 60-75 min at 25°C, doubled.
3. Roll 1.3cm thick, cut 8cm rings; re-roll scraps once. Proof 30-40 min at 25°C until puffy; poke springs back slowly.
4. Fry in 5cm oil at 175-180°C, 3-4 at a time, 60-90 sec/side, golden. Drain 2 min on a rack.
Toppings: A) Vanilla glaze: 250g icing sugar + 60g milk + 5g vanilla; dip warm. B) Cinnamon sugar: 150g sugar + 8g cinnamon; toss warm.
Tips: 1) Keep oil 175-180°C; cooler = greasy. 2) Proof fully, not to collapse; under-proofed = dense. 3) Rest + windowpane tame strong flour; store airtight when cool to stay soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
