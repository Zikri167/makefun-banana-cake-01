import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Banana cake 12 slices",
  "flour 1lb/454g; butter 1lb/454g; sugar 1lb/454g 1/2 caster+1/2 brown; eggs 1lb/454g ~9 room-temp; ripe bananas peeled 1lb/454g 4-5 black-spotted; 2tsp baking powder+1/2tsp salt+2tsp vanilla",
  "1 Heat 325F/165C/fan150C; line deep 23cm/9in pan+paper sling",
  "2 Cream soft butter+sugars 4-5min pale+fluffy+whipped-cream soft",
  "3 Eggs 1 by 1+spoon flour+no curdle+vanilla in",
  "4 Sift flour+baking powder+salt+fold just mixed+mash coarse+fold last+lumps remain=stop",
  "5 Bake 75-85min deep gold+springs back+sides leave pan+skewer moist crumbs, not wet batter. Rest 15min in pan+rack-cool. Golden crust+moist crumb+caramel-banana butter scent",
  "A: 150g dark choc chunks+100g toasted hazelnuts+demerara top",
  "B: zest 2 limes+100g desiccated coconut+1tbsp lime juice+no vanilla",
  "Moist: banana+brown sugar=moist+out moist-crumbed+wrap warm+glossy crumb",
  "Even rise: room-temp eggs+creaming traps air+door shut 45min+level+springy",
  "Banana flavour: blacker skins=sweeter+deeper+overnight wrapped=richer",
];

const text = lines.join("\n");
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
