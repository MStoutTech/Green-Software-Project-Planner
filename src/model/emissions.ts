export interface MeasuredAsset {
  path: string;
  gzippedBytes: number;
}

export interface MeasuredEmissions {
  measuredAt: string | null;
  assets: MeasuredAsset[];
  totalGzippedBytes: number;
  requestCount: number;
}

export interface ExternalFigure {
  value: number | null;
  unit: string;
  source: string | null;
  measuredAt: string | null;
  method: string | null;
  todo?: string;
}

export interface ExternalEmissions {
  hostingProvider: ExternalFigure;
  hostingRegion: ExternalFigure;
  gridCarbonIntensity: ExternalFigure;
  pue: ExternalFigure;
  monthlyPageViews: ExternalFigure;
  lighthousePerformance: ExternalFigure;
  websiteCarbon: ExternalFigure;
  digitalBeacon: ExternalFigure;
}

export interface EmissionsReport {
  measured: MeasuredEmissions;
  external: ExternalEmissions;
  energyPerViewKwh: number;
  co2PerViewG: number | null;
  co2PerThousandViewsG: number | null;
  outstanding: string[];
}

// Whole-system energy per gigabyte transferred, from the Sustainable Web Design
// model. It covers data transfer, data centre, network and device, so it is
// deliberately larger than a network-only figure.
export const KWH_PER_GB = 0.81;

export const EXTERNAL_LABELS: Record<keyof ExternalEmissions, string> = {
  hostingProvider: "Hosting provider",
  hostingRegion: "Hosting region",
  gridCarbonIntensity: "Grid carbon intensity",
  pue: "Power usage effectiveness",
  monthlyPageViews: "Monthly page views",
  lighthousePerformance: "Lighthouse performance",
  websiteCarbon: "Website Carbon estimate",
  digitalBeacon: "Digital Beacon estimate",
};

export function buildReport(measured: MeasuredEmissions, external: ExternalEmissions): EmissionsReport {
  const gigabytes = measured.totalGzippedBytes / 1e9;
  const energyPerViewKwh = gigabytes * KWH_PER_GB;
  const intensity = external.gridCarbonIntensity.value;
  const co2PerViewG = intensity === null ? null : energyPerViewKwh * intensity;
  const outstanding = (Object.keys(EXTERNAL_LABELS) as (keyof ExternalEmissions)[])
    .filter((key) => external[key].value === null)
    .map((key) => EXTERNAL_LABELS[key]);

  return {
    measured,
    external,
    energyPerViewKwh,
    co2PerViewG,
    co2PerThousandViewsG: co2PerViewG === null ? null : co2PerViewG * 1000,
    outstanding,
  };
}
