import type { Property } from "../types";

const caseStudy = {
  objective:
    "Improve visual consistency and prepare the home for a confident market launch.",
  workCompleted:
    "Repairs, paint coordination, furniture staging and final styling.",
  timeline: "14 working days — sample only.",
  outcome: "More listing enquiries in week one. Not a guaranteed result.",
};

/** Shown when the properties API isn't available (e.g. the static GitHub Pages build). */
export const sampleProperties: Property[] = [
  ["HDB", "Four-room listing refresh", "Makeover", "Bukit Merah"],
  ["Condominium", "Vacant unit staging", "Staging", "River Valley"],
  ["Landed", "Rental-ready reset", "Rental Preparation", "Serangoon Gardens"],
  ["HDB", "Resale presentation", "Staging", "Queenstown"],
  ["Condominium", "Investor makeover", "Makeover", "Novena"],
  ["Landed", "Pre-listing refresh", "Makeover", "East Coast"],
].map(([type, title, service, area], i) => ({
  id: `sample-${i}`,
  type,
  title,
  service,
  area,
  ...caseStudy,
}));
