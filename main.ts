// The Midnight Toast Recipe Contest entry — writes one short toast recipe
// to /output/entry.txt. Node 22 stdlib only. No deps, no network, no secrets.
//
// Revision pass (draft 2): the first draft said "butter it generously" and
// "drizzle honey" with no quantities, and the chilli flakes had no job.
// This draft names quantities (a thick knob of butter, a teaspoon of honey),
// lets the honey "pool in the cracks" for a visual, and gives the chilli a
// purpose — "wakes the whole thing up" — so the twist reads as deliberate
// rather than decoration. The last line stays, because eating over the sink
// is the most honest midnight instruction there is.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Hot-Honey Butter Toast
Toast one thick slice of sourdough until deep gold and crisp at the edges. Spread a thick knob of salted butter over it while it is still steaming, so it melts right into the crumb. Drizzle a teaspoon of runny honey in slow zigzags and let it pool in the cracks, then scatter a pinch of chilli flakes and flaky sea salt over the top. The chilli wakes the whole thing up. Eat it standing over the sink, while the butter is still dripping.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
