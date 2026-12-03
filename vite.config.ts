import { defineConfig } from "vite";

// A project Pages site is served from /<repo>/, so every asset URL needs the
// prefix. A wrong base produces a blank page with 404s, so `npm run preview`
// must be checked under the same base before pushing.
export default defineConfig({
  base: "/Green-Software-Project-Planner/",
});
