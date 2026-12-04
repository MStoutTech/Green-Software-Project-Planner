export interface StretchTool {
  name: string;
  url: string;
  tells: string;
  badge?: { src: string; alt: string; width: number; height: number };
  websiteCarbon?: boolean;
  digitalBeacon?: boolean;
  carbonRating?: { grade: string; score: number; date: string };
}

export const STRETCH_TOOLS: StretchTool[] = [
  { name: "The Green Web Foundation", url: "https://www.thegreenwebfoundation.org/", tells: "Whether a host runs on verified green energy", badge: { src: "greenprojectplannergreenhostingbadge.webp", alt: "Green hosting badge from The Green Web Foundation: mstouttech.github.io hosted by Fastly", width: 200, height: 95 } },
  { name: "Website Carbon", url: "https://www.websitecarbon.com/", tells: "A per-page carbon estimate and how it compares", websiteCarbon: true },
  { name: "Ecograder", url: "https://ecograder.com/pro/report/f569dc32-2e92-4e17-ba64-85adfc0c4aec/combined", tells: "Digital Carbon Rating", carbonRating: { grade: "A+", score: 100, date: "2026-12-04" } },
  { name: "EcoFriendly Web", url: "https://ecofriendlyweb.org/carbon-conscious-website-accreditation/", tells: "A carbon-conscious website accreditation" },
  { name: "Digital Beacon", url: "https://digitalbeacon.co/", tells: "A page-level carbon and performance score", digitalBeacon: true },
  { name: "Clean Creatives", url: "https://cleancreatives.org/", tells: "Whether an agency or vendor works with fossil-fuel clients", badge: { src: "Clean-Creatives-Seal[GRADIENT].webp", alt: "Clean Creatives seal", width: 160, height: 160 } },
  { name: "Web Neutral Project", url: "https://www.webneutralproject.com/get-certified", tells: "A certification route for a site's footprint" },
  { name: "UN Sustainable Development Goals", url: "https://sdgs.un.org/goals", tells: "Which goals a project can credibly claim to support" },
  { name: "CarbonFooter", url: "https://carbonfooter.nl/", tells: "A footer badge showing a page's estimated footprint" },
];
