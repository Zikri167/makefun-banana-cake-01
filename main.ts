import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const text = `BANANA CAKE, 12 slices
1lb/454g each: plain flour; soft butter; sugar 1/2 caster+1/2 light brown; eggs ~9 large room-temp; very ripe bananas 4-5 black-spotted peeled. +2tsp baking powder, 1/2tsp salt, 2tsp vanilla
1 Heat 325F/165C/fan150C. Line deep 23cm/9in round pan, paper handles
2 Cream butter+sugars 4-5min, pale+fluffy, air lifts
3 Eggs 1 by 1 +spoon flour, no curdle; vanilla in
4 Sift flour+baking powder+salt, fold just mixed. Fork-mash coarse, fold gently: lumps/pockets=stop
5 Bake 75-85min: deep gold+springs back+sides leave pan+skewer moist crumbs. Rest 15min in pan, rack-cool. Golden crust, tender moist crumb, caramel-banana butter scent
A Fold 150g dark choc chunks+100g toasted hazelnuts; demerara sugar top
B Fold zest 2 limes+100g desiccated coconut+1tbsp lime juice; no vanilla
Moist: brown sugar+banana hold water; out moist-crumbed, wrap warm
Even rise: room-temp eggs+creaming trap air; door shut 45min
Banana flavour: blacker skins=deeper taste; overnight deepens`;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
