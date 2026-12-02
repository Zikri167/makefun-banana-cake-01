import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Banana Cake 12 slices
1lb/454g flour, 1lb/454g butter, 1lb/454g sugar half caster/brown, 1lb/454g eggs about 9 room temp, 1lb/454g very ripe bananas peeled 4-5 black-spot, 2 tsp baking powder, 1/2 tsp salt, 2 tsp vanilla
1. 325F/165C/fan150C; line 23cm/9in round pan, paper handles
2. Cream soft butter/sugars 4-5 min: fluffy, whipped soft
3. Eggs 1 by 1, spoon flour, no curdle; vanilla in
4. Sift dry mix, fold; mash bananas, fold last; stop: small lumps
5. Bake 75-85 min: golden/springs back/sides pull/skewer moist crumbs, no wet batter. Rest 15 min in pan; rack-cool. Golden crust, moist crumb, caramel-banana butter scent
A) 150g dark choc, 100g toasted hazelnuts in; demerara top. B) 2 limes zest, 100g desiccated coconut, 1 tbsp lime juice; no vanilla
Moist crumb: banana/brown sugar moisten; out, moist crumbs, wrap warm; glossy crumb. Rise: warm eggs/creaming trap air; door shut 45 min; level springy top. Banana flavor: blacker skins, more flavor; wrap overnight; richer tomorrow.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
