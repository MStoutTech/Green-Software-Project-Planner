export interface StretchTool {
  name: string;
  url: string;
  tells: string;
}

export const STRETCH_TOOLS: StretchTool[] = [
  { name: "The Green Web Foundation", url: "https://www.thegreenwebfoundation.org/", tells: "Whether a host runs on verified green energy" },
  { name: "Website Carbon", url: "https://www.websitecarbon.com/", tells: "A per-page carbon estimate and how it compares" },
  { name: "Ecograder", url: "https://legacy.ecograder.com/", tells: "A graded page audit covering weight, performance and hosting" },
  { name: "Branch", url: "https://branch.climateaction.tech/", tells: "Grid-aware design and carbon-aware delivery" },
  { name: "EcoFriendly Web", url: "https://ecofriendlyweb.org/carbon-conscious-website-accreditation/", tells: "A carbon-conscious website accreditation" },
  { name: "Digital Beacon", url: "https://digitalbeacon.co/", tells: "A page-level carbon and performance score" },
  { name: "Clean Creatives", url: "https://cleancreatives.org/", tells: "Whether an agency or vendor works with fossil-fuel clients" },
  { name: "Web Neutral Project", url: "https://www.webneutralproject.com/get-certified", tells: "A certification route for a site's footprint" },
  { name: "UN Sustainable Development Goals", url: "https://sdgs.un.org/goals", tells: "Which goals a project can credibly claim to support" },
  { name: "Warming Watch", url: "https://www.warmingwatch.com/warming-stripes/", tells: "Warming-stripe visuals for communicating change" },
  { name: "CarbonFooter", url: "https://carbonfooter.nl/", tells: "A footer badge showing a page's estimated footprint" },
];
