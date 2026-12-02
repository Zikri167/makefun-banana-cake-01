import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Banana Cake 12 slices",
  "1lb/454g flour",
  "1lb/454g butter",
  "1lb/454g sugar half caster half brown",
  "1lb/454g eggs ~9 room-temp",
  "1lb/454g very ripe black-spotted bananas peeled 4-5",
  "2tsp baking powder 1/2tsp salt 2tsp vanilla",
  "1 Heat oven 325F/165C/fan150C line deep 23cm/9in pan sling",
  "2 Cream soft butter sugar 4-5 min pale fluffy whipped cream",
  "3 Egg 1 by 1 each spoonful flour no curdle vanilla",
  "4 Sift flour baking powder salt fold just mixed mash banana coarse fold last small lumps seen",
  "5 Bake 75-85 min deep golden springs back pressed sides leave pan skewer moist crumbs no wet batter",
  "Rest 15 min pan cool rack golden crust tender moist crumb caramel-banana butter scent",
  "A 150g dark chocolate chunks 100g toasted hazelnuts demerara top",
  "B zest 2 limes 100g desiccated coconut 1tbsp lime juice no vanilla",
  "Moist banana brown sugar moist out moist crumbs wrap warm glossy crumb",
  "Even rise room-temp eggs cream traps air door shut 45 min level springy",
  "Banana flavour blacker skins deeper wrapped night richer",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
