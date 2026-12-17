import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "1. Off heat; don't stir. Crack lid 2 min so burnt steam escapes, not soaks back.\n2. Spoon top two-thirds into a clean bowl, stopping 1 cm above crust; leave charred grains.\n3. Fold in 1 tsp lemon juice + pinch of salt; rest 5 min uncovered. Smell fades, grains stay separate.";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, text + "\n");
chmodSync(file, 0o644);
console.log(text);
