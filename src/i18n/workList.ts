// Every project, in the order the work index shows them: FreshToGo first, then the case studies newest first.
import { copy, type Lang } from "./copy";
import { cases, caseSlugs, moreWork, type CaseSlug } from "./cases";
import { labs, type Lab } from "./lab";

// Case studies of our own products still in development: they keep the case-study page, but the work index lists them
// under In the lab, and they stay out of the live list and the cross-link cards.
const inLab: CaseSlug[] = ["laundry-counter"];

export type WorkItem = {
  id: string;
  path: string;
  kind: string;
  name: string;
  nameAlt: string;
  lede: string;
  status: string;
};

export function workItems(lang: Lang): WorkItem[] {
  const w = copy[lang].work;
  return [
    { id: "freshtogo", path: w.path, kind: moreWork[lang].ftgKind, name: w.name, nameAlt: w.nameAlt, lede: w.teaser.lede, status: w.status },
    ...caseSlugs.filter((s) => !inLab.includes(s)).map((s) => {
      const c = cases[s][lang];
      return { id: s, path: c.path, kind: c.card.kind, name: c.name, nameAlt: c.nameAlt, lede: c.card.lede, status: c.status };
    }),
  ];
}

// Our own products still in testing: listed apart from the live work, never in the cross-link cards.
// A lab product shows its live readout (hud); a case study in the lab shows its screen, from workThumbs.
export function labItems(lang: Lang): (WorkItem & { hud?: Lab["hud"]; cta: string })[] {
  const w = copy[lang].workIndex;
  return [
    ...inLab.map((s) => {
      const c = cases[s][lang];
      return { id: s, path: c.path, kind: c.card.kind, name: c.name, nameAlt: c.nameAlt, lede: c.card.lede, status: c.status, cta: w.cta };
    }),
    ...Object.values(labs).map((x) => {
      const c = x[lang];
      return { id: c.slug, path: c.path, kind: c.card.kind, name: c.name, nameAlt: c.nameAlt, lede: c.card.lede, status: c.status, hud: c.hud, cta: w.labCta };
    }),
  ];
}
