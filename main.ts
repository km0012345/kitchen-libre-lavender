import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by blend: lavender/mandarin/blackcurrant/petitgrain top,
// lavender/orange-blossom/jasmine heart, musk/vanilla/cedar/ambergris base.
const entry = `Lavender Freedom, an original inspired-by Libre blend for one small
bottle (about 25 g). This is a home interpretation of the public notes,
not the proprietary formula. Weigh everything on a 0.01 g scale into a
clean amber glass bottle:
96% perfumer's alcohol 20.50 g
Top: lavender oil 0.45 g, mandarin oil 0.55 g,
blackcurrant bud absolute 0.15 g, petitgrain oil 0.35 g
Heart: lavender oil 0.45 g, orange blossom absolute 0.50 g,
jasmine absolute 0.40 g
Base: white musk accord 0.60 g, vanilla absolute 0.45 g,
cedarwood oil 0.35 g, ambergris accord 0.25 g
Total 25.00 g, about 18% fragrance. If any material is pre-diluted,
adjust so the neat amounts above stay the same.
Mixing: add the base materials first and swirl, then the heart, then
the top. Pour in the alcohol slowly, cap tightly and shake 30 seconds.
Maceration: keep cool and dark for 3-4 weeks, shaking daily in the
first week and testing on a paper blotter once a week. If it turns
cloudy, chill overnight and pass it through a coffee filter, then
bottle, label with the date and ingredients, and rest one more week.
Safety: patch-test one drop inside the elbow and wait 24 hours; stop
using it if the skin turns red, itchy or burning. Avoid eyes and
broken skin, never ingest, keep away from flame, heat, children and
pets, and follow each supplier's IFRA usage limits.
`;

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters`);
