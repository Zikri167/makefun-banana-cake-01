import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Banana Cake-12slices
1lb/454g each flour;butter;sugar1/2caster,1/2brown;eggs~9large,room-temp;ripe bananas,peeled wt,4-5 black-spotted;2tsp baking powder;1/2tsp salt;2tsp vanilla
1.Heat325F/165C/fan150C.Line deep23cm/9in round pan,paper sling handles lift
2.Cream soft butter+sugar4-5min pale fluffy,like whipped cream
3.Eggs1by1+spoonful flour each,no curdle;vanilla in
4.Sift dry,fold just-mixed;mash bananas,fold last-stop,small lumps show
5.Bake75-85min:deep golden,springs back pressed,sides pull away,skewer moist crumbs,no wet batter.Rest15min in pan,cool rack.Golden crust,moist crumb,caramel-banana butter scent
Var5x1lbA:150g dark choc chunks+100g toasted hazelnuts,demerara top.B:2-lime zest+100g desiccated coconut+1tbsp lime juice,no vanilla
Tips Moist crumb:banana+brown sugar=moist;out at moist-crumb,wrap warm=glossy crumb.Even rise:room-temp eggs+creaming trap air;door shut first45min=level springy top.Banana flavor:blacker skins=deeper;rest wrapped overnight=richer tomorrow`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
