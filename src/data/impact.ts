// Every band is an illustrative authoring choice, not a measurement.
// Measured items make savings visible or enforceable rather than reducing a metric directly.

export type ImpactCategory =
  | "data"
  | "compute"
  | "running"
  | "energy"
  | "avoided"
  | "measured";

export type ReductionCategory = Exclude<ImpactCategory, "measured">;

export interface Band {
  low: number;
  high: number;
}

export type Confidence = "unverified" | "low" | "medium" | "high";

export interface Estimate {
  headline: Band;
  coverage: Band;
  confidence: Confidence;
  byCategory: Record<ReductionCategory, Band>;
}

export const CATEGORY_BANDS: Record<ImpactCategory, Band> = {
  data: { low: 5, high: 25 },
  compute: { low: 5, high: 20 },
  running: { low: 10, high: 40 },
  energy: { low: 10, high: 50 },
  avoided: { low: 25, high: 100 },
  measured: { low: 15, high: 40 },
};

export const CONFIDENCE_THRESHOLDS = { high: 30, medium: 15 } as const;

export const CATEGORY_LABELS: Record<ImpactCategory, string> = {
  data: "Less data sent",
  compute: "Less compute",
  running: "Less time running",
  energy: "Cleaner energy",
  avoided: "Avoided entirely",
  measured: "Measured, not saved",
};

const categoriesByStage: ImpactCategory[][] = [
  "avoided avoided avoided energy measured measured measured data running measured data energy measured measured".split(" ") as ImpactCategory[],
  "running energy compute compute running data compute data data running energy compute running data data data avoided energy".split(" ") as ImpactCategory[],
  "data data energy data data data measured data data data data data data data data data data data compute compute avoided".split(" ") as ImpactCategory[],
  "compute data data compute data data data data compute running avoided compute compute compute avoided data".split(" ") as ImpactCategory[],
  "measured measured measured measured measured measured measured measured measured".split(" ") as ImpactCategory[],
  "running data compute data running compute energy compute energy energy".split(" ") as ImpactCategory[],
  "measured compute running data avoided avoided compute compute running energy energy data avoided measured".split(" ") as ImpactCategory[],
  "avoided running data running data avoided measured running avoided measured avoided".split(" ") as ImpactCategory[],
];

export const ITEM_CATEGORY: Record<string, ImpactCategory> = Object.fromEntries(
  categoriesByStage.flatMap((categories, stageIndex) =>
    categories.map((category, ordinalIndex) => [`s${stageIndex + 1}-${ordinalIndex + 1}`, category]),
  ),
);

export const ITEM_OVERRIDES: Record<string, Band> = {
  "s1-2": { low: 10, high: 40 },
  "s2-2": { low: 20, high: 70 },
  "s3-5": { low: 30, high: 60 },
  "s4-5": { low: 20, high: 45 },
  "s4-6": { low: 30, high: 70 },
  "s5-1": { low: 5, high: 15 },
  "s6-1": { low: 40, high: 80 },
  "s6-10": { low: 20, high: 70 },
  "s7-1": { low: 5, high: 15 },
  "s7-4": { low: 2, high: 8 },
  "s8-1": { low: 10, high: 30 },
  "s8-5": { low: 2, high: 10 },
};
