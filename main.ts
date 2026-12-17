import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Velvet Espresso — Vanilla-Coffee Room Scent

Ingredients: 750 ml water; 3 tbsp coarse dark-roast coffee; 2 tsp vanilla extract (or 1 split vanilla pod); 1 cinnamon stick; 4 wide strips orange peel; 1 tbsp dark brown sugar; 1 tsp cocoa powder; 1 pinch fine salt.

1. Add everything to a small saucepan and stir once.
2. Bring to a brief boil, then drop to the gentlest simmer — lazy wisps of steam, never a rolling boil.
3. Simmer 45–60 minutes, topping up with hot water below half; stir every 15 minutes.
4. Turn off the heat and rest 10 minutes. Re-simmer tomorrow with 1 tsp fresh coffee and ½ tsp vanilla added.

Scent: warm espresso softened by vanilla cream, cinnamon-orange warmth, and a dark cocoa finish — a quiet luxury café.
Room scent only; do not apply to skin.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
