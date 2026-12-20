/**
 * Scroll-driven "builder" engine.
 *
 * Every <Build> component registers itself here. As the user scrolls (or, for
 * `auto` items, as time passes) each item receives a progress value `p` (0..1)
 * written to the element as the CSS variable `--p`. CSS uses it to reveal the
 * component diagonally from its top-left corner while a selection frame with
 * resize handles follows. A single cursor is moved to the bottom-right corner
 * of the frame that is currently being drawn - so the cursor visibly builds
 * the UI while the page is scrolled.
 */

export interface BuildOptions {
  label: string;
  tool: string;
  order: number;
  auto?: { delay: number; duration: number };
}

interface Item extends BuildOptions {
  el: HTMLElement;
  dimEl: HTMLElement | null;
  p: number;
  shown: number;
  built: boolean;
  t0: number;
  dim: string;
}

interface ProgressItem {
  el: HTMLElement;
  v: number;
}

export interface EngineDom {
  cursor: HTMLElement;
  action: HTMLElement;
  hud: HTMLElement;
  bar: HTMLElement;
}

const LOADER_MS = 1700;
/** Max build progress per second for scroll-driven items (0.5 => >= 2s per component). */
const BUILD_RATE = 0.5;
const BOOT = typeof performance !== "undefined" ? performance.now() : 0;

const items = new Set<Item>();
const progressItems = new Set<ProgressItem>();

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function registerBuild(el: HTMLElement, opts: BuildOptions) {
  const item: Item = {
    ...opts,
    el,
    dimEl: el.querySelector<HTMLElement>("[data-dim]"),
    p: 0,
    shown: -1,
    built: false,
    t0: Math.max(performance.now(), BOOT + LOADER_MS),
    dim: "",
  };
  items.add(item);
  return () => {
    items.delete(item);
  };
}

export function registerProgress(el: HTMLElement) {
  const item: ProgressItem = { el, v: -1 };
  progressItems.add(item);
  return () => {
    progressItems.delete(item);
  };
}

export function startEngine(dom: EngineDom) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let raf = 0;
  let last = performance.now();
  let cx = window.innerWidth / 2;
  let cy = window.innerHeight + 80;
  let current: Item | null = null;
  let lastAction = "";
  let lastHud = "";
  let flipped = false;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const atBottom = window.scrollY >= max - 40;

    let target = null as Item | null;
    let targetTop = -Infinity;
    let tx = cx;
    let ty = cy;
    let builtCount = 0;
    let completedCurrent = false;

    items.forEach((it) => {
      if (it.built) {
        builtCount++;
        return;
      }

      const rect = it.el.getBoundingClientRect();
      let raw: number;

      if (reduced) {
        raw = 1;
      } else if (it.auto) {
        raw = (now - it.t0 - it.auto.delay) / it.auto.duration;
      } else {
        const dist = Math.max(240, Math.min(rect.height, vh * 0.6));
        raw = (vh * 0.92 - it.order * 70 - rect.top) / dist;
        // Items near the end of the page may never reach the trigger line:
        // let them finish building over time once the page bottom is reached.
        if (atBottom && rect.top < vh * 0.98) raw = Math.max(raw, it.p + dt * 1.4);
      }
      raw = clamp(raw);
      if (raw > it.p) it.p = raw;

      const e = easeInOut(it.p);
      if (e !== it.shown) {
        it.el.style.setProperty("--p", e.toFixed(4));
        it.shown = e;
        if (it.dimEl) {
          const dim = `${Math.round(rect.width * e)} × ${Math.round(rect.height * e)}`;
          if (dim !== it.dim) {
            it.dimEl.textContent = dim;
            it.dim = dim;
          }
        }
      }

      if (it.p >= 1) {
        it.built = true;
        it.el.dataset.built = "true";
        builtCount++;
        if (it === current) completedCurrent = true;
        return;
      }

      if (it.p > 0 && rect.top > targetTop) {
        target = it;
        targetTop = rect.top;
        tx = rect.left + e * rect.width;
        ty = rect.top + e * rect.height;
      }
    });

    // Cursor ---------------------------------------------------------------
    if (target) {
      const t = target as Item;
      const k = 1 - Math.exp(-dt * 12);
      tx = clamp(tx, 12, vw - 12);
      ty = clamp(ty, 12, vh - 12);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      dom.cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      dom.cursor.classList.add("on");

      const shouldFlip = cx > vw - (vw < 640 ? 170 : 260);

      if (shouldFlip !== flipped) {
        flipped = shouldFlip;
        dom.cursor.classList.toggle("flip", flipped);
      }

      const action = `${t.tool} · ${t.label} ${Math.round(t.p * 100)}%`;
      if (action !== lastAction) {
        dom.action.textContent = action;
        lastAction = action;
      }
      current = t;
    } else {
      dom.cursor.classList.remove("on");
      if (completedCurrent) current = null;
    }

    if (completedCurrent) {
      dom.cursor.classList.remove("click");
      void dom.cursor.offsetWidth;
      dom.cursor.classList.add("click");
    }

    // HUD ------------------------------------------------------------------
    const hud = `${builtCount} / ${items.size} components built`;
    if (hud !== lastHud) {
      dom.hud.textContent = hud;
      lastHud = hud;
    }

    // Page progress bar + generic scroll-progress targets (timeline line) ---

    dom.bar.style.transform = `scaleX(${clamp(window.scrollY / max).toFixed(4)})`;

    progressItems.forEach((pi) => {
      const r = pi.el.getBoundingClientRect();
      const v = clamp((vh * 0.6 - r.top) / Math.max(1, r.height));
      if (Math.abs(v - pi.v) > 0.0005) {
        pi.el.style.setProperty("--tp", v.toFixed(4));
        pi.v = v;
      }
    });
  };

  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
