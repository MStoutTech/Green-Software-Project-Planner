import {
  CATEGORY_BANDS,
  CONFIDENCE_THRESHOLDS,
  ITEM_CATEGORY,
  ITEM_OVERRIDES,
  type Band,
  type Confidence,
  type Estimate,
  type ImpactCategory,
  type ReductionCategory,
} from "../data/impact.ts";

export function combine(percents: number[]): number {
  if (percents.length === 0) return 0;
  if (percents.length === 1) {
    return Math.min(Math.max(percents[0]!, 0), 99.99999999999999);
  }
  const result = (1 - percents.reduce(
    (product, percent) => product * (1 - Math.min(100, Math.max(0, percent)) / 100),
    1,
  )) * 100;
  return Math.min(Math.max(result, 0), 99.99999999999999);
}

export function estimate(
  selectedIds: string[],
  itemCategory: Record<string, ImpactCategory> = ITEM_CATEGORY,
  overrides: Record<string, Band> = ITEM_OVERRIDES,
): Estimate {
  const reductionCategories: ReductionCategory[] = ["data", "compute", "running", "energy", "avoided"];
  const bandsByCategory: Record<ReductionCategory, Band[]> = {
    data: [],
    compute: [],
    running: [],
    energy: [],
    avoided: [],
  };
  const measuredLow: number[] = [];
  const measuredHigh: number[] = [];
  const headlineLow: number[] = [];
  const headlineHigh: number[] = [];

  for (const id of selectedIds) {
    if (!Object.prototype.hasOwnProperty.call(itemCategory, id)) continue;
    const category = itemCategory[id];
    if (!category) continue;
    const band = Object.prototype.hasOwnProperty.call(overrides, id)
      ? overrides[id]!
      : CATEGORY_BANDS[category];
    if (category === "measured") {
      measuredLow.push(band.low);
      measuredHigh.push(band.high);
    } else {
      bandsByCategory[category].push(band);
      headlineLow.push(band.low);
      headlineHigh.push(band.high);
    }
  }

  const byCategory = {} as Record<ReductionCategory, Band>;
  for (const category of reductionCategories) {
    const bands = bandsByCategory[category];
    byCategory[category] = {
      low: combine(bands.map((band) => band.low)),
      high: combine(bands.map((band) => band.high)),
    };
  }

  const coverageLow = combine(measuredLow);
  const coverage = { low: coverageLow, high: combine(measuredHigh) };
  let confidence: Confidence = "unverified";
  if (coverageLow >= CONFIDENCE_THRESHOLDS.high) confidence = "high";
  else if (coverageLow >= CONFIDENCE_THRESHOLDS.medium) confidence = "medium";
  else if (coverageLow > 0) confidence = "low";

  return {
    headline: {
      low: combine(headlineLow),
      high: combine(headlineHigh),
    },
    coverage,
    confidence,
    byCategory,
  };
}
