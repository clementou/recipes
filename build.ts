import { prepare } from "./src/lib/build";
import { buildRecipes } from "./src/lib/render-recipes";

await prepare();
await buildRecipes();
if (process.argv.includes("--serve")) await import("./preview");
