import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Banana Cake, 12 slices",
  "Flour 1lb/454g; butter 1lb/454g; sugar 1lb/454g, 1/2 caster 1/2 brown; eggs 1lb/454g, ~9, room-temp; very ripe bananas 1lb/454g, peeled, black-spotted; 2tsp baking powder, 1/2tsp salt, 2tsp vanilla",
  "1. Heat 325F/165C/fan150C. Line deep 23cm/9in pan; sling.",
  "2. Cream soft butter, sugars 4-5min: pale, whipped-cream.",
  "3. Add eggs 1 by 1, spoonful flour each; no curdle; vanilla in.",
  "4. Sift flour, baking powder, salt; fold mixed. Mash bananas coarse, fold last; stop: lumps.",
  "5. Bake 75-85min: golden, springs back, sides leave pan, skewer moist crumbs, not wet batter. Rest 15min; rack-cool. Golden crust, moist crumb, caramel-banana scent.",
  "A) Add 150g dark chocolate chunks, 100g hazelnuts; demerara",
  "B) Zest 2 limes, 100g desiccated coconut, 1tbsp lime juice; no vanilla",
  "Moist: banana, brown sugar moisten; out: moist crumbs; wrap; glossy crumb",
  "Even rise: room-temp eggs, creaming trap air; door shut 45min; level top",
  "Banana flavour: blacker skins, deeper; overnight, richer",
];

const text = lines.join("\n");
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
