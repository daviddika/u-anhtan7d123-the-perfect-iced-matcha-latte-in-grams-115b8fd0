// Spoon-layered iced matcha latte, measured entirely in grams.
// Paste-first whisking at 75°C keeps the matcha sweet, not scalded.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe: string =
  "One glass: 4g ceremonial matcha, 60g water at 75°C, 150g cold milk, " +
  "10g honey, 120g ice. Sift matcha; whisk with 20g water to a smooth " +
  "paste, add remaining 40g and whisk fast in a W for 20 seconds until " +
  "foamy. Stir honey into milk over ice, then pour matcha slowly over " +
  "a spoon so it layers green on white. Tip: 75°C and 1:15 " +
  "matcha-to-water gives sweetness without scalded bitterness.";

// Bounty gate: the entry must stay within 1..500 characters.
const limit = 500;
if (recipe.length < 1 || recipe.length > limit) {
  throw new Error("recipe length " + recipe.length + " outside 1.." + limit);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf8");
