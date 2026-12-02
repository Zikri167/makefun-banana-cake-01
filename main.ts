import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "BANANA CAKE 12 slices: 1lb/454g each: plain flour; soft butter; sugar 1/2 caster 1/2 light brown; eggs ~9 large room-temp; very ripe bananas 4-5 black-spotted, peeled. +2tsp baking powder, 1/2tsp salt, 2tsp vanilla",
  "1 Heat 325F/165C fan150C. Deep 23cm/9in round pan, paper-lined+handles",
  "2 Cream butter+sugars 4-5min pale+fluffy (air lifts) 3 Eggs 1 by 1 +spoon flour, no curdle; vanilla in",
  "4 Sift flour+baking powder+salt; fold just mixed. Fork-mash coarse; lumps/pockets=stop; fold gently",
  "5 Bake 75-85min: deep gold, springs back, sides leave pan, skewer moist crumbs. Rest 15min in pan, rack-cool. Tender moist crumb, caramel banana scent",
  "Vars(base) A fold 150g dark choc chunks+100g toasted hazelnuts, demerara sugar top. B zest 2 limes+100g desiccated coconut+1tbsp lime juice, no vanilla",
  "Tips Moist: brown sugar+banana hold water; out moist-crumbed, wrap warm. Even rise: room-temp eggs+creaming trap air; door shut 45min. Banana flavour: blacker skins=deeper taste; overnight deepens",
].join("\n");

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
