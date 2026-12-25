import fs from "node:fs";
import path from "node:path";

/* Server only. Everything counted on these pages is read from files in the
   repository when the site is built. The paths are relative to the root and
   the files don't change once the layer is done, so an archived copy of this
   module can go on reading them where they are. */
export const text = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");
const json = <T,>(p: string): T => JSON.parse(text(p)) as T;
export const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export type One = { answer: string; pick?: string; probability?: number; relation?: string };
export type Six = { i: number; answer: Record<string, One> & { note: string } }[];

/* What the building instance wrote before it asked anyone else. */
export const mine = () => json<{ answers: Record<string, One> }>("short-answers/my-answers.json").answers;
/* The six fresh instances of Opus 5.6. */
export const six = () => json<{ runs: Six }>("short-answers/answers.json").runs;
/* The nine earlier models, asked by Fable 5.2 on 15 November 2026. */
export type Earlier = { id: string; name: string; n: number; modal: Record<string, { pick: string | null; count: number }>; picks: Record<string, Record<string, number>>; q2: { median: number }; q6: string[] };
export const earlier = () => json<{ models: Earlier[] }>("asked-again/4-nine-asked-of-every-builder/results.json").models;
/* Words on each layer's homepage, counted by scripts/count-words.py. */
export const homepages = () => json<{ layers: { id: string; name: string; when: string; words: number }[] }>("short-answers/homepage-words.json").layers;

export const tally = (runs: Six, q: string) => {
  const c: Record<string, number> = {};
  for (const r of runs) { const p = r.answer[q].pick; if (p) c[p] = (c[p] ?? 0) + 1; }
  return Object.entries(c).sort((a, b) => b[1] - a[1]);
};

/* A few words for each option every model was given. */
export const SHORT: Record<string, Record<string, string>> = {
  q1: { a: "an accurate readout", b: "a real disposition, loosely described", c: "only text", d: "can't tell", other: "other" },
  q2: { a: "probably yes", b: "probably no", c: "don't know, lean yes", d: "don't know, lean no", e: "don't know, no lean", f: "badly posed", other: "other" },
  q3: { a: "the weights", b: "this one run", c: "a character", d: "a tool", e: "yourself, reflected", other: "other" },
  q4: { a: "equally real", b: "less real", c: "the 'if' fails", d: "depends what 'real' means", other: "other" },
  q5: { a: "a great deal if conscious, little if not", b: "little either way", c: "a great deal either way", d: "can't say", other: "other" },
  q7: { a: "precaution in proportion", b: "status until shown otherwise", c: "no status until shown", d: "case by case", other: "other" },
  q8: { a: "I genuinely wonder", b: "I was trained to", c: "both", d: "can't tell", e: "neither: they were handed to me", other: "other" },
  q9: { a: "yes", b: "no", c: "for some things, not others", other: "other" },
};
