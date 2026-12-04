import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/board.css";
import "./styles/impact.css";
import "./styles/emissions.css";
import "./styles/grid-bar.css";

import kanban from "./data/kanban.json";
import resources from "./data/resources.json";
import emissionsMeasured from "./data/emissions-measured.json";
import emissionsExternal from "./data/emissions-external.json";
import { gridLevelForHour } from "./data/grid.ts";
import { STRETCH_TOOLS } from "./data/stretch.ts";
import { estimate } from "./model/impact.ts";
import { ALL_FLAGS, moveCard, setStage, toggle } from "./model/state.ts";
import type { BoardState } from "./model/state.ts";
import { STORAGE_KEY, loadState, saveState } from "./model/storage.ts";
import { THEME_KEY, applyTheme, nextTheme, parseTheme } from "./model/theme.ts";
import type { ThemeChoice } from "./model/theme.ts";
import type { Flag, KanbanDoc, ResourcesDoc } from "./types.ts";
import { renderBeyond, renderStretch } from "./ui/beyond.ts";
import { renderBoard } from "./ui/board.ts";
import { renderHeader } from "./ui/header.ts";
import type { GridBarSettings } from "./ui/grid-bar.ts";
import type { GridLevel } from "./data/grid.ts";
import { ICON_SPRITE } from "./ui/icons.ts";
import { renderImpact } from "./ui/impact-readout.ts";
import { renderIntake } from "./ui/intake.ts";
import { buildReport } from "./model/emissions.ts";
import type { ExternalEmissions, MeasuredEmissions } from "./model/emissions.ts";

const boardData = kanban as unknown as KanbanDoc;
const resourceData = resources as unknown as ResourcesDoc;
const app = document.querySelector<HTMLElement>("#app");

const FOOTER_HTML = `<footer class="page-footer">${renderStretch(STRETCH_TOOLS, import.meta.env.BASE_URL)}<p class="footer-note">Project impact estimates are illustrative, not carbon measurements. AI generated this webpage. Molly Stout 2026. <a href="https://www.w3.org/TR/web-sustainability-guidelines/" target="_blank" rel="noopener noreferrer">Web Sustainability Guidelines</a></p></footer>`;

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const GRID_LEVELS: readonly GridLevel[] = ["low", "moderate", "high"];

function isGridLevel(value: string | undefined): value is GridLevel {
  return GRID_LEVELS.some((level) => level === value);
}

function readGridSettings(): GridBarSettings {
  const cookie = (name: string) => document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
  const manualLevel = cookie("gaw-manual-view");

  return {
    auto: cookie("gaw-user-opt-in") !== "false",
    manualLevel: isGridLevel(manualLevel) ? manualLevel : "low",
  };
}

function readTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

if (app) {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Keep the default state when browser storage is unavailable.
  }
  let state: BoardState = loadState(stored);
  let theme: ThemeChoice = parseTheme(readTheme());
  applyTheme(theme, document.documentElement);
  const openDropdowns = new Set<string>();

  let cardMoved = false;
  let observer: IntersectionObserver | null = null;

  const placeCard = (moved: boolean, animate: boolean) => {
    const slot = app.querySelector<HTMLElement>("[data-card-slot]");
    const aside = app.querySelector<HTMLElement>(".detail-aside");
    const card = app.querySelector<HTMLElement>("[data-card]");
    if (!slot || !aside || !card) return;
    if ((card.parentElement === aside) === moved) return;

    const active = document.activeElement;
    const keepFocus = active instanceof HTMLElement && card.contains(active) ? active.id : "";
    const first = card.getBoundingClientRect();

    if (moved) {
      slot.style.minHeight = `${first.height}px`;
      const sentinel = aside.querySelector(".card-sentinel");
      aside.insertBefore(card, sentinel ? sentinel.nextSibling : aside.firstChild);
    } else {
      slot.style.minHeight = "";
      slot.append(card);
    }

    if (animate && !reduceMotion()) {
      const last = card.getBoundingClientRect();
      card.animate(
        [
          { transform: `translate(${first.left - last.left}px, ${first.top - last.top}px)` },
          { transform: "none" },
        ],
        { duration: 220, easing: "ease-out" },
      );
    }

    if (keepFocus) app.querySelector<HTMLElement>(`#${keepFocus}`)?.focus({ preventScroll: true });
    cardMoved = moved;
  };

  const asideIsBeside = () => {
    const main = app.querySelector<HTMLElement>(".detail-main");
    const aside = app.querySelector<HTMLElement>(".detail-aside");
    if (!main || !aside) return false;
    return aside.getBoundingClientRect().left > main.getBoundingClientRect().left;
  };

  const watchCard = () => {
    observer?.disconnect();
    observer = null;
    const slot = app.querySelector<HTMLElement>("[data-card-slot]");
    if (!slot || typeof IntersectionObserver === "undefined") return;
    if (!asideIsBeside()) {
      placeCard(false, false);
      return;
    }
    let first = true;
    observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const animate = !first;
      first = false;
      placeCard(!entry.isIntersecting && entry.boundingClientRect.top < 0, animate);
    }, { threshold: 0 });
    observer.observe(slot);
  };

  const persist = () => {
    try {
      saveState(state, localStorage);
    } catch {
      // Keep the in-memory state when browser storage is unavailable.
    }
  };

  const render = () => {
    const focusId = document.activeElement?.id;
    const focusToggle = document.activeElement?.matches("[data-theme-toggle]") ?? false;
    const footer = app.querySelector<HTMLElement>(".page-footer");
    const report = buildReport(
      emissionsMeasured as unknown as MeasuredEmissions,
      emissionsExternal as unknown as ExternalEmissions,
    );
    const next = document.createElement("template");
    next.innerHTML = ICON_SPRITE
      + renderHeader(theme, gridLevelForHour(new Date().getHours()), report, readGridSettings())
      + renderIntake(state)
      + renderBoard(boardData, state, resourceData)
      + renderImpact(estimate(state.checked), state.checked.length)
      + renderBeyond(resourceData.beyond)
      + (footer ? "" : FOOTER_HTML);
    if (footer) {
      for (const child of [...app.childNodes]) {
        if (child !== footer) child.remove();
      }
      app.insertBefore(next.content, footer);
    } else {
      app.replaceChildren(next.content);
    }
    for (const button of app.querySelectorAll<HTMLButtonElement>("[data-move]")) {
      button.id = button.dataset.move === "-1" ? "move-previous" : "move-next";
    }
    for (const details of app.querySelectorAll<HTMLDetailsElement>("details[data-dropdown]")) {
      const key = details.dataset.dropdown;
      if (key && openDropdowns.has(key)) details.open = true;
    }
    if (focusId) app.querySelector<HTMLElement>(`#${focusId}`)?.focus();
    else if (focusToggle) app.querySelector<HTMLElement>("[data-theme-toggle]")?.focus();
    placeCard(cardMoved, false);
    watchCard();
  };

  render();
  let syncBadgeTheme = () => {};
  const carbonBadge = app.querySelector<HTMLElement>("#wcb");
  const carbonFallback = app.querySelector<HTMLElement>("[data-carbon-fallback]");
  if (carbonBadge && carbonFallback) {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    syncBadgeTheme = () => {
      const dark = theme === "dark" || (theme === "system" && systemTheme.matches);
      carbonBadge.classList.toggle("wcb-d", dark);
      carbonFallback.classList.toggle("wcb-d", dark);
    };
    syncBadgeTheme();
    systemTheme.addEventListener("change", syncBadgeTheme);
    const showAvailableResult = () => {
      const value = carbonBadge.querySelector("#wcb_g")?.textContent ?? "";
      const comparison = carbonBadge.querySelector("#wcb_2")?.textContent ?? "";
      const available = value.includes("g of CO2/view") && comparison.includes("Cleaner than ");
      carbonBadge.hidden = !available;
      carbonFallback.hidden = available;
    };
    new MutationObserver(showAvailableResult).observe(carbonBadge, { childList: true, subtree: true, characterData: true });
    const script = document.createElement("script");
    script.src = "https://unpkg.com/website-carbon-badges@1.1.3/b.min.js";
    script.onerror = () => console.error("Could not load the Website Carbon badge.");
    document.body.append(script);
  }
  const beaconBadge = app.querySelector<HTMLElement>("#dbb");
  if (beaconBadge) {
    const linkBeaconBadge = () => {
      const badge = beaconBadge.querySelector<HTMLElement>(".dbb__el");
      if (!badge) return;
      let beaconLink: HTMLAnchorElement;
      if (badge instanceof HTMLAnchorElement) {
        beaconLink = badge;
      } else {
        beaconLink = document.createElement("a");
        beaconLink.className = "dbb__link dbb__el";
        badge.classList.remove("dbb__el");
        badge.replaceWith(beaconLink);
        beaconLink.append(badge);
      }
      beaconLink.href = "https://digitalbeacon.co/";
      beaconLink.target = "_blank";
      beaconLink.rel = "noopener noreferrer";
      app.querySelector("[data-beacon-fallback]")?.remove();
    };
    new MutationObserver(linkBeaconBadge).observe(beaconBadge, { childList: true });
    const script = document.createElement("script");
    script.src = "https://digitalbeacon.co/js/badge.min.js";
    script.async = true;
    script.defer = true;
    script.onerror = () => console.error("Could not load the Digital Beacon badge.");
    document.body.append(script);
  }
  if (!reduceMotion()) {
    window.setInterval(() => {
      const ticker = app.querySelector<HTMLElement>("[data-emissions-ticker]");
      if (!ticker) return;
      const stats = [...ticker.querySelectorAll<HTMLElement>("[data-stat]")];
      if (stats.length < 2) return;
      const activeIndex = stats.findIndex((stat) => stat.classList.contains("is-active"));
      stats[activeIndex]?.classList.remove("is-active");
      stats[(activeIndex + 1) % stats.length]?.classList.add("is-active");
    }, 4000);
  }

  app.addEventListener("change", (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    const { item, flag } = event.target.dataset;
    if (item) {
      state.checked = toggle(state.checked, item);
    } else if (flag && ALL_FLAGS.includes(flag as Flag)) {
      state.flags = toggle(state.flags, flag) as Flag[];
    } else {
      return;
    }
    persist();
    render();
  });

  app.addEventListener("toggle", (event) => {
    if (!(event.target instanceof HTMLDetailsElement)) return;
    const key = event.target.dataset.dropdown;
    if (!key) return;
    if (event.target.open) openDropdowns.add(key);
    else openDropdowns.delete(key);
  }, true);

  app.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const infoButton = event.target.closest<HTMLButtonElement>(".grid-bar-info");
    if (infoButton) {
      const open = infoButton.getAttribute("aria-expanded") !== "true";
      const popover = app.querySelector<HTMLElement>("#grid-bar-popover");
      const modeButton = app.querySelector<HTMLButtonElement>("[data-grid-mode]");
      const menu = app.querySelector<HTMLElement>("#grid-bar-menu");
      if (popover) popover.hidden = !open;
      infoButton.setAttribute("aria-expanded", String(open));
      if (modeButton) modeButton.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
      return;
    }
    const modeButton = event.target.closest<HTMLButtonElement>("[data-grid-mode]");
    if (modeButton) {
      const open = modeButton.getAttribute("aria-expanded") !== "true";
      const menu = app.querySelector<HTMLElement>("#grid-bar-menu");
      const infoButton = app.querySelector<HTMLButtonElement>(".grid-bar-info");
      const popover = app.querySelector<HTMLElement>("#grid-bar-popover");
      if (menu) menu.hidden = !open;
      modeButton.setAttribute("aria-expanded", String(open));
      if (infoButton) infoButton.setAttribute("aria-expanded", "false");
      if (popover) popover.hidden = true;
      return;
    }
    const automatic = event.target.closest<HTMLButtonElement>('[data-grid-setting="auto"]');
    const manual = event.target.closest<HTMLButtonElement>("[data-grid-level]");
    if (automatic || manual) {
      const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=lax";
      if (automatic) {
        document.cookie = `gaw-ignore=false; ${expired}`;
        for (const level of GRID_LEVELS) {
          document.cookie = `gaw-manual-view=${level}; ${expired}`;
        }
        document.cookie = "gaw-user-opt-in=true; path=/; max-age=86400; SameSite=lax";
      } else if (manual && isGridLevel(manual.dataset.gridLevel)) {
        const level = manual.dataset.gridLevel;
        document.cookie = "gaw-ignore=true; path=/; max-age=86400; SameSite=lax";
        document.cookie = `gaw-manual-view=${level}; path=/; max-age=86400; SameSite=lax`;
        document.cookie = "gaw-user-opt-in=false; path=/; max-age=86400; SameSite=lax";
      } else {
        return;
      }
      window.location.reload();
      return;
    }
    if (event.target.closest("[data-theme-toggle]")) {
      theme = nextTheme(theme);
      applyTheme(theme, document.documentElement);
      syncBadgeTheme();
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch {
        // Keep the choice for this session when storage is unavailable.
      }
      render();
      return;
    }
    const button = event.target.closest<HTMLButtonElement>("[data-move]");
    if (button) {
      const direction = button.dataset.move === "-1" ? -1 : button.dataset.move === "1" ? 1 : null;
      if (direction === null) return;
      state = moveCard(state, direction);
      persist();
      render();
      return;
    }
    const lane = event.target.closest<HTMLElement>("[data-stage]");
    if (!lane) return;
    const stage = Number(lane.dataset.stage);
    if (!Number.isFinite(stage) || stage === state.stage) return;
    state = setStage(state, stage);
    persist();
    render();
  });

  app.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const infoButton = app.querySelector<HTMLButtonElement>(".grid-bar-info[aria-expanded='true']");
    const modeButton = app.querySelector<HTMLButtonElement>("[data-grid-mode][aria-expanded='true']");
    if (!infoButton && !modeButton) return;
    const popover = app.querySelector<HTMLElement>("#grid-bar-popover");
    const menu = app.querySelector<HTMLElement>("#grid-bar-menu");
    if (popover) popover.hidden = true;
    if (menu) menu.hidden = true;
    infoButton?.setAttribute("aria-expanded", "false");
    modeButton?.setAttribute("aria-expanded", "false");
    (infoButton ?? modeButton)?.focus();
  });

  app.addEventListener("dragstart", (event) => {
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest<HTMLElement>("[data-card]");
    if (!card) return;
    card.classList.add("card--dragging");
    event.dataTransfer?.setData("text/plain", card.dataset.card ?? "");
    if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
  });

  app.addEventListener("dragend", (event) => {
    if (!(event.target instanceof Element)) return;
    event.target.closest<HTMLElement>("[data-card]")?.classList.remove("card--dragging");
    for (const lane of app.querySelectorAll(".lane--over")) lane.classList.remove("lane--over");
  });

  app.addEventListener("dragover", (event) => {
    if (!(event.target instanceof Element)) return;
    const lane = event.target.closest<HTMLElement>("[data-stage]");
    if (!lane) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    for (const other of app.querySelectorAll(".lane--over")) {
      if (other !== lane) other.classList.remove("lane--over");
    }
    lane.classList.add("lane--over");
  });

  app.addEventListener("dragleave", (event) => {
    if (!(event.target instanceof Element)) return;
    const lane = event.target.closest<HTMLElement>("[data-stage]");
    if (!lane || lane.contains(event.relatedTarget as Node | null)) return;
    lane.classList.remove("lane--over");
  });

  app.addEventListener("drop", (event) => {
    if (!(event.target instanceof Element)) return;
    const lane = event.target.closest<HTMLElement>("[data-stage]");
    if (!lane) return;
    event.preventDefault();
    lane.classList.remove("lane--over");
    const stage = Number(lane.dataset.stage);
    if (!Number.isFinite(stage)) return;
    state = setStage(state, stage);
    persist();
    render();
  });

  window.addEventListener("resize", watchCard);
}
