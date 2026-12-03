import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `One Pound, One Perfect Banana Cake, 12 slices
1 lb/454g each: flour, soft butter, caster sugar, room-temp eggs (~9), peeled black-ripe bananas (4-5); 2 tsp baking powder, 1/2 tsp salt, 2 tsp vanilla.
1. Oven 325F/165C/fan 150C; paper-line deep 23cm tin.
2. Beat butter, sugar 4-5 min to pale, like whipped cream.
3. Add eggs singly, spoon of flour each to stop curdling; add vanilla.
4. Sift in dry mix; fold just mixed. Fork-mash bananas, lumps left; fold last, stop.
5. Bake 75-85 min: deep golden, springy, sides shrink, skewer moist crumbs not wet batter. Rest 15 min, rack-cool. Crisp crust, soft buttery crumb, caramel banana.
A Brown-butter pecan: melt butter nutty-amber, cool, beat as 2; add 100g toasted pecans.
B Cocoa swirl: stir 40g cocoa into 1/3 batter, swirl through rest; add 100g choc chips.
Moist crumb: stop at moist crumbs; clean skewer: overbaked. Even rise: weigh eggs in-shell to 454g; oven shut 45 min. Banana flavour: freeze overripe bananas, thaw, use all syrup.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
