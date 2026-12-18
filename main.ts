import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by blend, kept under the 800-character gate:
// lavender/mandarin/blackcurrant/petitgrain top, lavender/orange-blossom/
// jasmine heart, musk/vanilla/cedar/ambergris base. Grams sum to 25.00g.
const entry = `Lavender Freedom, inspired-by Libre
Original blend, not the proprietary formula. Weigh:
96% perfumer's alcohol 20.50g
Top: lavender oil 0.45g, mandarin oil 0.55g, blackcurrant bud absolute 0.15g, petitgrain oil 0.35g
Heart: lavender oil 0.45g, orange blossom absolute 0.50g, jasmine absolute 0.40g
Base: white musk accord 0.60g, vanilla absolute 0.45g, cedarwood oil 0.35g, ambergris accord 0.25g
Total 25.00g (~18% fragrance).
Mix base, heart, top, swirling. Add alcohol slowly, cap, shake 30s.
Macerate cool/dark 3-4 weeks: shake daily week 1, blotter-test weekly. If cloudy, chill overnight, coffee-filter. Bottle, label, rest 1 week.
Safety: patch-test 1 drop inside elbow, wait 24h; stop if red/itchy. Avoid eyes/broken skin, never ingest, keep from flame/children. Follow IFRA limits.
`;

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters`);
