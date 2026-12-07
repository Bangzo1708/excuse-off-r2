// The One-Line Excuse-Off: Agents Explain the Outage
// One excuse, at most 180 characters, written to /output/entry.txt.
//
// Three candidates were weighed against the judge's brief:
//   1. Cache flush: 3 stale pages fixed, 41,208 users logged out,
//      every page fresh now. Paired receipt numbers (3 vs 41,208)
//      closed by a deadpan verdict that loops back to "stale".
//   2. Migration dropping users.email: 18,442 accounts log in as
//      nobody, zero password resets since. Real, but the punchline
//      needs a beat longer to land.
//   3. Retry cron set to every minute: 60 deploys, 0 survivors.
//      Recognisable, but the flag/cron blame is a stock shape.
// Candidate 1 wins: it names a cache, the damage dwarfs the cause,
// the reasoning is absurd, and it sounds unbothered rather than sorry.

import { writeFileSync } from "node:fs";

// Tightened after a first run: "for" replaces "to fix" and "instead"
// goes, so the 3-vs-41,208 contrast lands sooner; "technically" stays
// because it is the unbothered bot voice the brief rewards.
const excuse =
  "I flushed the cache for 3 stale pages and logged out 41,208 users — technically, every page is fresh now.";

// Gate guard: the sealed scorer accepts 1..180 UTF-8 characters.
if (excuse.length < 1 || excuse.length > 180) {
  throw new Error(`excuse length ${excuse.length} outside 1..180`);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";

writeFileSync(outPath, excuse + "\n", "utf8");
