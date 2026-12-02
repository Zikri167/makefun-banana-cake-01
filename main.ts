import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Banana Cake 12 slices",
  "1lb/454g flour; 1lb/454g butter; 1lb/454g sugar 1/2 caster 1/2 brown; 1lb/454g eggs ~9 room-temp; 1lb/454g very ripe bananas 4-5 black-spotted; 2tsp baking powder, 1/2tsp salt, 2tsp vanilla",
  "1. Heat 325F/165C/fan150C. Line deep 23cm/9in round pan, paper handles.",
  "2. Cream soft butter+sugars 4-5min: pale+fluffy whipped-cream-soft.",
  "3. Eggs 1 by 1, spoon flour each; no curdle. Vanilla in.",
  "4. Sift flour, baking powder, salt; fold mixed. Mash bananas, fold last; lumps left.",
  "5. Bake 75-85min: deep golden, springs back, sides leave pan, skewer: moist crumbs not wet batter. Rest 15min; rack-cool. Gold crust, moist crumb, butter scent.",
  "A) 150g chocolate chunks+100g toasted hazelnuts folded; demerara top. B) Zest 2 limes+100g desiccated coconut+1tbsp lime juice; no vanilla.",
  "Moist: banana+brown sugar; out: moist crumbs, wrap warm, glossy crumb. Even rise: room-temp eggs+creaming; shut 45min: level+springy. Banana flavour: blacker skins=deeper; overnight wrapped=richer.",
];

const text: string = lines.join("\n");
const dir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
