import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,resize" });

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll<T>(s));

/* -------------------------------------------------------------------------
   Racing line geometry
   Normalised points -> smooth Catmull-Rom path in real pixels.
------------------------------------------------------------------------- */

type Pt = [number, number];

function smooth(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function buildLines() {
  const small = window.innerWidth < 900;
  const jobs = $$<SVGSVGElement>("svg.track-line").flatMap((svg) => {
    const parent = svg.parentElement;
    if (!parent) return [];
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    return w && h ? [{ svg, w, h }] : [];
  });
  // reads are done; now write (avoids layout thrash)
  jobs.forEach(({ svg, w, h }) => {
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const raw = (small ? svg.dataset.ptsM : svg.dataset.pts) ?? "";
    const pts = raw
      .trim()
      .split(/\s+/)
      .map((p) => p.split(",").map(Number))
      .map(([x, y]) => [x * w, y * h] as Pt);
    const d = smooth(pts);
    svg.querySelectorAll("path.tl").forEach((p) => p.setAttribute("d", d));
  });
}

/** Samples the same Catmull-Rom curve smooth() draws, with cumulative length, without touching the DOM. */
function sampleCurve(pts: Pt[], steps = 20) {
  const P: Pt[] = [pts[0]];
  const cum = [0];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const u = 1 - t;
      const a = u * u * u;
      const b = 3 * u * u * t;
      const c = 3 * u * t * t;
      const d = t * t * t;
      const q: Pt = [
        a * p1[0] + b * c1[0] + c * c2[0] + d * p2[0],
        a * p1[1] + b * c1[1] + c * c2[1] + d * p2[1],
      ];
      const prev = P[P.length - 1];
      cum.push(cum[cum.length - 1] + Math.hypot(q[0] - prev[0], q[1] - prev[1]));
      P.push(q);
    }
  }
  return { P, cum, L: cum[cum.length - 1] };
}

/* checkpoint line is built from the real DOM anchors */
type CpLine = {
  setHead: (x: number) => void;
  total: number;
  intro: number;
  built: boolean;
  /** last head position, or null while the line is drawn in full (reduced motion) */
  lastX: number | null;
};
const cp: CpLine = { setHead: () => {}, total: 0, intro: 0, built: false, lastX: null };

function buildCheckpointLine() {
  const track = $("#cp-track");
  const pin = $("#cp-pin");
  const svg = $<SVGSVGElement>(".cp-line");
  if (!track || !pin || !svg) return;
  const h = pin.clientHeight;
  const w = track.scrollWidth;
  const vw = window.innerWidth;
  svg.setAttribute("width", String(w));
  svg.setAttribute("height", String(h));
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

  const items = $$(".cp-item", track);
  const anchors = items.map((it) => {
    const a = $(".cp-anchor", it)!;
    return {
      it,
      x: it.offsetLeft + a.offsetLeft + a.offsetWidth / 2,
      y: it.offsetTop + a.offsetTop + a.offsetHeight / 2,
    };
  });
  const introW = $(".cp-intro", track)?.offsetWidth ?? vw * 0.6;
  const last = anchors[anchors.length - 1];
  const cw = items[0]?.offsetWidth ?? 300;
  const pts: Pt[] = [
    [-30, h * 0.9],
    [introW * 0.35, h * 0.95],
    [introW * 0.75, h * 0.84],
    ...anchors.map((a) => [a.x, a.y] as Pt),
    [last.x + cw * 0.55, h * 0.5],
    [w - vw * 0.2, h * 0.78],
    [w - vw * 0.1, h + 24],
  ];
  const d = smooth(pts);
  const paths = $$<SVGPathElement>("path.tl", svg);
  paths.forEach((p) => p.setAttribute("d", d));
  const head = $<SVGCircleElement>(".cp-head", svg)!;

  const { P, cum, L } = sampleCurve(pts);
  const N = P.length - 1;
  // make x monotone so we can binary-search by x
  const xs = P.map((p) => p[0]);
  for (let i = 1; i <= N; i++) if (xs[i] < xs[i - 1]) xs[i] = xs[i - 1];

  // Measure the real path once per build. Calling gsap.set({ drawSVG }) every frame made DrawSVG
  // re-run getTotalLength() + getBBox() on this very long path on each scroll tick (top JS cost in the run).
  const len = paths[0]?.getTotalLength() ?? L;
  paths.forEach((p) => (p.style.strokeDasharray = `${len.toFixed(1)} ${(len + 40).toFixed(1)}`));

  let lastOn = -1;
  let lastLo = -1;
  cp.setHead = (x: number) => {
    cp.lastX = x;
    let lo = 0;
    let hi = N;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    if (lo === lastLo) return; // scrub smoothing calls this every tick; skip identical writes
    lastLo = lo;
    const f = cum[lo] / L;
    const off = (len * (1 - f)).toFixed(1);
    // a zero-length dash with round caps still paints a dot, so hide the line until it has length
    const vis = f <= 0.002 ? "hidden" : "visible";
    paths.forEach((p) => {
      p.style.strokeDashoffset = off;
      p.style.visibility = vis;
    });
    head.setAttribute("cx", P[lo][0].toFixed(1));
    head.setAttribute("cy", P[lo][1].toFixed(1));
    head.style.opacity = f <= 0.002 || f >= 0.999 ? "0" : "1";
    let on = -1;
    anchors.forEach((a, i) => {
      if (x >= a.x) on = i;
    });
    if (on !== lastOn) {
      anchors.forEach((a, i) => a.it.classList.toggle("is-on", i <= on));
      lastOn = on;
    }
  };
  cp.total = w;
  cp.intro = introW;
  cp.built = true;
  // a rebuild (resize, fonts) changes the path length, so re-apply the last head position
  if (cp.lastX !== null) cp.setHead(cp.lastX);
}

/* -------------------------------------------------------------------------
   Boot
------------------------------------------------------------------------- */

function scrubLine(svg: SVGSVGElement) {
  const parent = svg.parentElement!;
  gsap.fromTo(
    svg.querySelectorAll(".tl"),
    { drawSVG: "0% 0%" },
    {
      drawSVG: "0% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: parent,
        start: "top 62%",
        end: "bottom 58%",
        scrub: 0.7,
        invalidateOnRefresh: true,
      },
    },
  );
}

const yieldToMain = (): Promise<void> => {
  const s = (window as unknown as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  return s?.yield ? s.yield() : new Promise((r) => setTimeout(r, 0));
};

function boot() {
  if (document.body.classList.contains("cv-page")) return;

  const header = $(".site-header");
  const mm = gsap.matchMedia();

  const rebuild = () => {
    buildLines();
    buildCheckpointLine();
  };
  ScrollTrigger.addEventListener("refreshInit", rebuild);

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      still: "(prefers-reduced-motion: reduce)",
      fine: "(hover: hover) and (pointer: fine)",
    },
    (ctx) => {
      const { motion, fine } = ctx.conditions as { motion: boolean; still: boolean; fine: boolean };
      rebuild();

      // header: solid after the hero starts to leave, progress bar
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => header?.classList.toggle("is-solid", self.scroll() > 48),
      });

      if (!motion) {
        stillMode();
        return;
      }

      /* ---- header progress ---- */
      gsap.to(".progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });

      /* ---- initial hidden states -> released together ---- */
      const hidden = $$("[data-hide]");
      const reveals = $$("[data-reveal], .fig");
      gsap.set(reveals, { autoAlpha: 0, y: 44 });
      reveals.forEach((el) => el.removeAttribute("data-reveal"));


      /* Everything below the fold is built in small chunks, in page order, so
         no single task blocks the main thread (the hero is already running). */
      const steps: (() => void)[] = [
        () => initHero(fine, hidden),
        () => {
          sectionLine(".figures");
          initCounts();
          batchReveal(reveals.filter((el) => el.closest(".figures")));
        },
        () => {
          sectionLine(".blast");
          titleSlide(".blast-title", -1);
          initLane();
        },
        () => {
          sectionLine(".work");
          titleSlide(".work-title", 1);
          batchReveal(reveals.filter((el) => el.closest(".work")));
        },
        () => initCheckpoints(),
        () => initFinish(),
        () => {
          titleSlide(".podium-title", -1);
          batchReveal(reveals.filter((el) => el.closest(".podium")));
        },
        () => {
          sectionLine(".contact");
          titleSlide(".contact-title", -1);
          gsap.fromTo(
            ".c-ring path",
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: 1.5,
              ease: "power2.inOut",
              scrollTrigger: { trigger: ".c-mail", start: "top 80%", once: true },
            },
          );
        },
        () => {
          initVelocity();
          if (fine) initMagnetic();
        },
      ];
      const fontsReady = document.fonts.status === "loaded";
      void (async () => {
        for (const step of steps) {
          await yieldToMain();
          ctx.add(step);
        }
        // one settle pass once fonts and every trigger exist (replaces GSAP's load/DOMContentLoaded refreshes)
        await document.fonts.ready;
        await yieldToMain();
        if (!fontsReady) ScrollTrigger.refresh();
      })();
    },
  );

  // reduced motion builds no triggers, so just re-measure the racing lines once fonts land
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}

/* ---- reduced motion: everything drawn, still ---- */
function stillMode() {
  $$("[data-hide], [data-reveal]").forEach((el) => {
    el.removeAttribute("data-hide");
    el.removeAttribute("data-reveal");
  });
  const svg = $<SVGSVGElement>(".lane-svg");
  if (svg) {
    svg.dataset.step = "4";
    placeRunner(1);
  }
  $$(".beat").forEach((b) => b.classList.add("is-active"));
  $$(".cp-item").forEach((i) => i.classList.add("is-on"));
  // the run's line is drawn with plain dash styles (not GSAP), so clear them here
  cp.lastX = null;
  $$<SVGPathElement>(".cp-line path.tl").forEach((p) => {
    p.style.strokeDasharray = "";
    p.style.strokeDashoffset = "";
    p.style.visibility = "";
  });
  const prog = $<HTMLElement>(".progress");
  if (prog) prog.style.transform = "scaleX(1)";
}

/* ---- section line ---- */
function sectionLine(sel: string) {
  const sec = $(sel);
  const svg = sec?.querySelector<SVGSVGElement>(":scope > svg.track-line");
  if (svg) scrubLine(svg);
}

function batchReveal(els: HTMLElement[]) {
  if (!els.length) return;
  ScrollTrigger.batch(els, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.12, ease: "power3.out", overwrite: true }),
  });
}

function titleSlide(sel: string, dir: 1 | -1) {
  const el = $(sel);
  if (!el) return;
  gsap.fromTo(
    el,
    { xPercent: 14 * dir, opacity: 0 },
    {
      xPercent: 0,
      opacity: 1,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 },
    },
  );
}

/* ---- hero ---- */
function initHero(fine: boolean, hidden: HTMLElement[]) {
  const stage = $(".hero-stage");
  const rig = $(".rig");
  const rigInner = $(".rig-inner");
  if (!stage || !rig || !rigInner) return;

  const copyKids = $$(".hero-copy > *, .hero-copy .cta-row > *");
  gsap.set(copyKids, { autoAlpha: 0, y: 26 });
  gsap.set(".hero-caption", { autoAlpha: 0 });
  hidden.forEach((el) => el.removeAttribute("data-hide"));
  gsap.set(".hero-copy", { autoAlpha: 1 });

  const lines = $$(".hero-stage .track-line .tl");
  gsap.set(lines, { drawSVG: "0% 0%" });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.fromTo(".plate img", { scale: 1.14 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
    .fromTo(".floor", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0.1)
    .to(lines, { drawSVG: "0% 100%", duration: 2.6, ease: "power2.inOut" }, 0.5)
    .to(".hero-caption", { autoAlpha: 1, duration: 0.8 }, 1.5)
    .to(copyKids, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.9);

  /* scroll-out depth: back plate slowest, cutout fastest + scales/lifts */
  const out = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.5 };
  gsap.to(".plate", { yPercent: 9, ease: "none", scrollTrigger: out });
  gsap.to(".hero-name", { yPercent: 14, ease: "none", scrollTrigger: out });
  gsap.to(".hero-stage .track-line", { yPercent: -4, ease: "none", scrollTrigger: out });
  gsap.to(rig, {
    yPercent: -10,
    scale: 1.16,
    transformOrigin: "50% 100%",
    ease: "none",
    scrollTrigger: out,
  });
  gsap.to(".hero-copy", { yPercent: -26, autoAlpha: 0, ease: "none", scrollTrigger: { ...out, end: "70% top" } });

  if (fine) {
    /* mouse: each layer travels a different distance, the rig also tilts (max 6deg) */
    const layers: [string, number, number][] = [
      [".plate", 10, 6],
      [".floor", 22, 0],
      [".hero-name", -14, -8],
      [".hero-stage .track-line", -26, -14],
      [".rig", -36, -18],
      [".rig .aura", 20, 12],
      [".rig .rim", -3, -2],
    ];
    const movers = layers.flatMap(([sel, kx, ky]) =>
      $$(sel).map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        kx,
        ky,
      })),
    );
    const rx = gsap.quickTo(rigInner, "rotationX", { duration: 0.9, ease: "power3.out" });
    const ry = gsap.quickTo(rigInner, "rotationY", { duration: 0.9, ease: "power3.out" });
    gsap.set(rigInner, { transformPerspective: 1100 });
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach((m) => {
        m.x(nx * m.kx);
        m.y(ny * m.ky);
      });
      ry(nx * 12); // +-6deg
      rx(ny * -8); // +-4deg
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }

  /* touch: slow idle sway so the cutout still feels like it floats in space */
  gsap.set(rigInner, { transformPerspective: 900 });
  gsap.to(rigInner, { rotationY: 4, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });
}

/* ---- figure counters ---- */
function initCounts() {
  $$("[data-count]").forEach((el) => {
    const raw = el.dataset.count ?? "";
    const n = Number.parseFloat(raw);
    if (Number.isNaN(n)) return;
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const obj = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    gsap.to(obj, {
      v: n,
      duration: 1.6,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = obj.v.toFixed(decimals);
      },
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });
}

/* ---- B.L.A.S.T lane diagram ---- */
// The lane path never changes (fixed viewBox), so sample it once. Before, every scroll update ran
// getTotalLength() + 3x getPointAtLength() + a DrawSVG set (another getTotalLength + getBBox),
// plus four querySelector calls.
type Lane = {
  path: SVGPathElement;
  runner: SVGGElement | null;
  cone: SVGElement | null;
  cues: SVGGElement[];
  L: number;
  pts: DOMPoint[];
};
let lane: Lane | null = null;
const LANE_STEPS = 240;
function getLane(): Lane | null {
  if (lane) return lane;
  const svg = $<SVGSVGElement>(".lane-svg");
  const path = $<SVGPathElement>(".run-trail");
  if (!svg || !path) return null;
  const L = path.getTotalLength();
  const pts = Array.from({ length: LANE_STEPS + 1 }, (_, i) => path.getPointAtLength((i / LANE_STEPS) * L));
  path.style.strokeDasharray = `${L.toFixed(1)} ${(L + 40).toFixed(1)}`;
  lane = { path, runner: $<SVGGElement>(".runner", svg), cone: $<SVGElement>(".cone", svg), cues: $$<SVGGElement>(".cue", svg), L, pts };
  return lane;
}
/** point at fraction u of the lane, linearly interpolated from the lookup table */
function lanePoint(pts: DOMPoint[], u: number) {
  const t = Math.max(0, Math.min(1, u)) * LANE_STEPS;
  const i = Math.min(LANE_STEPS - 1, Math.floor(t));
  const k = t - i;
  return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * k, y: pts[i].y + (pts[i + 1].y - pts[i].y) * k };
}
function placeRunner(p: number) {
  const ln = getLane();
  if (!ln) return;
  const u = Math.max(0, Math.min(1, p));
  const d = 3 / ln.L; // look 3px either side for the heading, as before
  const a = lanePoint(ln.pts, u);
  const b = lanePoint(ln.pts, u + d);
  const back = lanePoint(ln.pts, u - d);
  const ang = (Math.atan2(b.x - back.x, -(b.y - back.y)) * 180) / Math.PI;
  const at = `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)})`;
  ln.runner?.setAttribute("transform", at);
  ln.cone?.setAttribute("transform", `rotate(${ang.toFixed(1)})`);
  ln.cues.forEach((c) => c.setAttribute("transform", at));
  ln.path.style.strokeDashoffset = (ln.L * (1 - u)).toFixed(1);
  ln.path.style.visibility = u <= 0.002 ? "hidden" : "visible";
}

function initLane() {
  const svg = $<SVGSVGElement>(".lane-svg");
  const beats = $$(".beat");
  if (!svg || !beats.length) return;
  placeRunner(0);
  gsap.set(svg.querySelectorAll(".lane-lines line"), { drawSVG: "0% 100%" });

  ScrollTrigger.create({
    trigger: ".beats",
    start: "top 62%",
    end: "bottom 62%",
    scrub: 0.5,
    onUpdate: (self) => placeRunner(self.progress),
  });

  beats.forEach((b, i) => {
    ScrollTrigger.create({
      trigger: b,
      start: "top 60%",
      end: "bottom 60%",
      onToggle: (self) => {
        b.classList.toggle("is-active", self.isActive);
        if (self.isActive) svg.dataset.step = String(i + 1);
      },
    });
  });
  beats[0].classList.add("is-active");
}

/* ---- checkpoints: pinned horizontal run ---- */
function initCheckpoints() {
  const pin = $("#cp-pin");
  const track = $("#cp-track");
  if (!pin || !track || !cp.built) return;

  const vw = () => window.innerWidth;
  const dist = () => Math.max(track.scrollWidth - vw(), 1);
  const start = () => vw() * 0.62;

  cp.setHead(0);

  // the run's photos are lazy; fetch and decode them one by one before the pin starts, so no frame pays for it mid-scroll
  ScrollTrigger.create({
    trigger: ".cp",
    start: "top 300%",
    once: true,
    onEnter: () => {
      void (async () => {
        for (const img of $$<HTMLImageElement>(".cp img", track)) {
          img.loading = "eager";
          await img.decode().catch(() => {});
          await yieldToMain();
        }
      })();
    },
  });

  // line enters while the section scrolls into view
  ScrollTrigger.create({
    trigger: ".cp",
    start: "top 85%",
    end: "top top",
    scrub: 0.5,
    onUpdate: (self) => cp.setHead(start() * self.progress),
  });

  const run = gsap.to(track, {
    x: () => -dist(),
    ease: "none",
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: () => "+=" + dist(),
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      // phones: every checkpoint is one screen wide and the run settles on it, so no title is ever caught mid-slide
      snap:
        vw() < 900
          ? {
              snapTo: (p: number) => {
                const pts = [0, ...$$(".cp-item", track).map((it) => it.offsetLeft / dist())].map((x) => Math.min(1, x));
                return pts.reduce((best, x) => (Math.abs(x - p) < Math.abs(best - p) ? x : best), 0);
              },
              inertia: false,
              duration: { min: 0.15, max: 0.45 },
              delay: 0.08,
              ease: "power1.inOut",
            }
          : undefined,
      onUpdate: (self) => {
        const p = self.progress;
        cp.setHead(p * dist() + vw() * (0.62 + 0.38 * p));
      },
    },
  });

  // sideways input (trackpad, shift-wheel, touch swipe) drives the run like a vertical scroll.
  // Listeners stay passive so they never hold up native scrolling; CSS stops the browser acting on the sideways part.
  pin.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) window.scrollBy({ top: e.deltaX, behavior: "instant" });
    },
    { passive: true },
  );
  let tx = 0;
  let ty = 0;
  let mode: "" | "x" | "y" = "";
  pin.addEventListener("touchstart", (e) => {
    tx = e.touches[0].clientX;
    ty = e.touches[0].clientY;
    mode = "";
  }, { passive: true });
  pin.addEventListener(
    "touchmove",
    (e) => {
      const x = e.touches[0].clientX;
      if (!mode) {
        const dx = Math.abs(x - tx);
        const dy = Math.abs(e.touches[0].clientY - ty);
        if (dx + dy < 8) return;
        mode = dx > dy ? "x" : "y";
      }
      if (mode === "x") {
        window.scrollBy({ top: tx - x, behavior: "instant" });
        tx = x;
      }
    },
    { passive: true },
  );

  // staggered entrance for the title
  const title = SplitText.create(".cp-title", { type: "chars", charsClass: "ch" });
  gsap.from(title.chars, {
    xPercent: -60,
    skewX: -24,
    autoAlpha: 0,
    stagger: 0.04,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: { trigger: ".cp", start: "top 70%", once: true },
  });
}

/* ---- finish / start line ---- */
function initFinish() {
  const stage = $(".finish-stage");
  if (!stage) return;
  // aria "none": the words stay real text, so no aria-label lands on a plain span
  const a = SplitText.create(".fq-a", { type: "words", wordsClass: "word", aria: "none" });
  const b = SplitText.create(".fq-b", { type: "words", wordsClass: "word", aria: "none" });
  const out = $$(".x-out path");
  const under = $$(".x-under path");
  const trk = $$(".finish-line-trk .tl");

  gsap.set([out, under], { drawSVG: "0% 0%" });
  gsap.set(trk, { drawSVG: "0% 0%" });
  gsap.set(".checker", { scaleX: 0 });
  gsap.set(".finish-quote footer", { autoAlpha: 0 });

  // 1) while the orange scrolls in, the first sentence and the line are already arriving
  gsap
    .timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: { trigger: stage, start: "top 85%", end: "top top", scrub: 0.5 },
    })
    .fromTo(trk, { drawSVG: "0% 0%" }, { drawSVG: "0% 35%", duration: 1, ease: "none" }, 0)
    .from(a.words, { autoAlpha: 0, y: 80, skewX: -14, stagger: 0.1, duration: 0.5 }, 0);

  // 2) one short pin finishes the quote; the checker is complete before the pin lets go
  gsap
    .timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: {
        trigger: stage,
        start: "top top",
        end: "+=230%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })
    .fromTo(trk, { drawSVG: "0% 35%" }, { drawSVG: "0% 100%", duration: 1.6, ease: "none" }, 0)
    .to(out, { drawSVG: "0% 100%", duration: 0.3 }, 0)
    .to(".x-out", { opacity: 0.6, duration: 0.2 }, 0.1)
    .from(b.words, { autoAlpha: 0, y: 80, skewX: -14, stagger: 0.08, duration: 0.45 }, 0.3)
    .to(under, { drawSVG: "0% 100%", duration: 0.4 }, 0.95)
    .to(".checker", { scaleX: 1, duration: 0.5, ease: "power3.out" }, 1.0)
    .to(".finish-quote footer", { autoAlpha: 1, duration: 0.3 }, 1.2)
    .to({}, { duration: 0.2 }, 1.6);
}

/* ---- scroll-velocity: big type leans into the speed ---- */
function initVelocity() {
  const els = $$("[data-skew]");
  if (!els.length) return;
  const setters = els.map((el) => gsap.quickTo(el, "skewX", { duration: 0.6, ease: "power3.out" }));
  const root = ScrollTrigger.create({ start: 0, end: "max" });
  let idle = true;
  gsap.ticker.add(() => {
    const v = root.getVelocity();
    if (Math.abs(v) < 40) {
      if (!idle) {
        setters.forEach((s) => s(0));
        idle = true;
      }
      return;
    }
    idle = false;
    const k = gsap.utils.clamp(-9, 9, v / -450);
    setters.forEach((s) => s(k));
  });
}

/* ---- magnetic CTAs ---- */
function initMagnetic() {
  const items = $$(".magnetic").map((el) => {
    const inner = el.querySelector<HTMLElement>(":scope > span");
    const ring = el.parentElement?.querySelector<SVGElement>(":scope > .c-ring") ?? null;
    return {
      el,
      x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
      ix: inner ? gsap.quickTo(inner, "x", { duration: 0.5, ease: "power3.out" }) : null,
      iy: inner ? gsap.quickTo(inner, "y", { duration: 0.5, ease: "power3.out" }) : null,
      // the hand-drawn ring around the e-mail address travels with the link instead of staying behind
      rx: ring ? gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" }) : null,
      ry: ring ? gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" }) : null,
      on: false,
      near: false,
    };
  });
  if (!items.length) return;
  type Item = (typeof items)[number];

  // Only links on or near the screen are measured at all (was: getBoundingClientRect on every link, every move).
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const m = items.find((i) => i.el === e.target);
        if (m) m.near = e.isIntersecting;
      }),
    { rootMargin: "80px 0px" },
  );
  items.forEach((m) => io.observe(m.el));

  const release = (m: Item) => {
    m.on = false;
    m.x(0);
    m.y(0);
    m.ix?.(0);
    m.iy?.(0);
    m.rx?.(0);
    m.ry?.(0);
  };

  let px = 0;
  let py = 0;
  let queued = false;
  const update = () => {
    queued = false;
    items.forEach((m) => {
      if (!m.near) {
        if (m.on) release(m);
        return;
      }
      const r = m.el.getBoundingClientRect();
      // r already includes the pull we applied. Measure from the resting position instead, or the
      // link chases its own moving centre and wobbles before it settles (the contact-section lag).
      const cx = r.left + r.width / 2 - Number(gsap.getProperty(m.el, "x"));
      const cy = r.top + r.height / 2 - Number(gsap.getProperty(m.el, "y"));
      const dx = px - cx;
      const dy = py - cy;
      const reach = Math.max(r.width, r.height) * 0.5 + 56;
      if (dx * dx + dy * dy < reach * reach) {
        m.on = true;
        m.x(dx * 0.28);
        m.y(dy * 0.34);
        m.ix?.(dx * 0.12);
        m.iy?.(dy * 0.14);
        m.rx?.(dx * 0.28);
        m.ry?.(dy * 0.34);
      } else if (m.on) release(m);
    });
  };

  // High-rate mice fire pointermove several times per frame. Keep only the latest position and do
  // the layout reads once, at the start of the next frame, before GSAP's writes in the same frame.
  window.addEventListener(
    "pointermove",
    (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

// let first paint happen before any GSAP work starts
void yieldToMain().then(() => requestAnimationFrame(() => setTimeout(boot, 0)));
