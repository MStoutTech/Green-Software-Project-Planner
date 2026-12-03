// Content curation applied at import time. The .xlsx stays the untouched source
// of record; this module is the reviewable diff that sits on top of it.
// Keys are normalised URLs: trimmed, one trailing slash removed, lowercased.

export const DROP_URLS = new Set([
  // Not about software or its carbon: waste sorting, sanitation, poetry, networking.
  "https://devpost.com/software/garbology-nyc",
  "https://sanitation.lacity.gov/services/ask-professor-green-your-247-sorting-expert",
  "https://poetsforscience.org",
  "https://climatecollective.org",
  "https://econect.life",
  // Unidentified or unverifiable: no subject, no reachable content, no detail.
  "https://docsend.com/view/tah9nsaz3qkxsud2",
  "https://apps.apple.com/us/app/climoralens/id6808344842",
  "https://www.korulabs.ai",
  "https://www.terra-cognita.ai/en",
  "https://www.carbon2c.com",
  "https://the-sustainable.dev",
  // Superseded by the grid-aware bar and the Warming Watch embed in the footer.
  "https://branch.climateaction.tech",
]);

export const DESCRIPTION_OVERRIDES = {
  "https://jevrouter.io": "Model API routing with transparent pricing.",
  "https://bowwe.com/blog/sustainable-website": "Builder-side guide to sustainable site design, useful for component choices.",
  "https://www.reforesthosting.com": "Eco web hosting tied to nature restoration. Offset-based, so treat it as an offset rather than a reduction.",
  "https://sustainabilityexchange.amazon.com": "Amazon sustainability resource hub.",
  "https://greenpt.com/us/pricing": "Pricing for the GreenPT service, from $5.00 per month.",
  "https://chromewebstore.google.com/detail/offset-ai/cmbidpkgjeeobhifdhhjkbmfbjicoalk": "Chrome extension that offsets AI usage. Offset-based, so treat it as an offset rather than a reduction.",
  "https://maven.com/p/6d33b9": "Course listing on the sustainability of AI.",
  "https://github.com/saintslab/carbontracker/blob/master/readme.md": "README for the carbontracker project, covering installation and usage.",
  "https://genai-impact.org": "Project page for measuring the energy and carbon impact of generative AI.",
};
