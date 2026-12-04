import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `SMOKY CHORIZO & PEPPER OMELETTE - serves 1

3 large eggs, 1 tbsp milk, 40g chorizo diced, 1/4 red pepper diced, 30g Manchego grated, 1 tbsp butter, 1/2 tsp smoked paprika, 1 tbsp chopped chives, salt and pepper.

1. Beat eggs, milk, paprika and salt 20 sec until just mixed.
2. Fry chorizo in a 20cm non-stick pan, medium heat, 2 min until its fat runs; add pepper, 1 min more; tip onto a plate.
3. Melt butter in the wiped pan over medium-low heat, 30 sec, until foaming.
4. Pour in eggs. Stir gently 20 sec, then leave to set 30 sec.
5. Scatter chorizo, pepper and cheese on one half, fold, slide onto a plate and rest 30 sec. Scatter chives.

VARIATIONS: 1) Veggie: swap chorizo for 60g black beans + 2 tbsp sweetcorn. 2) Burrito: roll the folded omelette in a warm tortilla with salsa.

TIPS: 1) Medium-low heat stays golden, never brown. 2) Take it off while the top still looks wet - it finishes in its own heat. 3) Do not overbeat; streaks of white make fluffier curds.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Validate the entry before writing: the make.fun gate requires
// 1-1000 characters, and a silently written empty/overlong file would
// fail the round with no useful error. Fail loudly instead.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(
    `entry.txt must be 1-1000 characters, got ${recipe.length}`
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
