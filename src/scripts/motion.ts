import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
const coarseMq = window.matchMedia("(pointer: coarse)");

function lengthOf(path: SVGPathElement) {
  return path.getTotalLength();
}

function initCursor() {
  if (reduceMq.matches || coarseMq.matches) {
    document.body.classList.add("touch");
    return;
  }
  const el = document.createElement("div");
  el.className = "cursor";
  el.setAttribute("aria-hidden", "true");
  document.body.appendChild(el);
  const x = gsap.quickTo(el, "left", { duration: 0.18, ease: "power2.out" });
  const y = gsap.quickTo(el, "top", { duration: 0.18, ease: "power2.out" });
  window.addEventListener(
    "pointermove",
    (e) => {
      x(e.clientX);
      y(e.clientY);
    },
    { passive: true },
  );
}

function initMagnetic() {
  if (reduceMq.matches || coarseMq.matches) return;
  document.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
    const mx = gsap.quickTo(btn, "x", { duration: 0.25, ease: "power2.out" });
    const my = gsap.quickTo(btn, "y", { duration: 0.25, ease: "power2.out" });
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * 0.28);
      my((e.clientY - r.top - r.height / 2) * 0.28);
    });
    btn.addEventListener("pointerleave", () => {
      mx(0);
      my(0);
    });
  });
}

function initSpine() {
  const path = document.querySelector<SVGPathElement>("#racing-path");
  if (!path) return;
  const len = lengthOf(path);
  path.style.strokeDasharray = `${len}`;
  if (reduceMq.matches) {
    path.style.strokeDashoffset = "0";
    return;
  }
  path.style.strokeDashoffset = `${len}`;
  const proxy = { t: 0 };
  const draw = () => {
    path.style.strokeDashoffset = `${len * (1 - proxy.t)}`;
  };
  gsap.to(proxy, {
    t: 0.18,
    duration: 1.15,
    ease: "power2.out",
    onUpdate: draw,
    onComplete: () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
        },
      });
      tl.fromTo(proxy, { t: 0.18 }, { t: 1, ease: "none", onUpdate: draw });
    },
  });
}

function initCounts() {
  if (reduceMq.matches) return;
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const raw = el.dataset.count ?? "";
    const n = Number.parseFloat(raw);
    if (Number.isNaN(n)) return;
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: n,
      duration: 1.1,
      delay: 0.35,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = obj.v.toFixed(decimals);
      },
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  });
}

function setBeat(i: number) {
  document.querySelectorAll<HTMLElement>("[data-beat]").forEach((node) => {
    const on = Number(node.dataset.beat) === i;
    node.classList.toggle("is-on", on);
    node.hidden = !on;
  });
}

function initBlast() {
  const pin = document.getElementById("blast-pin");
  const runner = document.getElementById("blast-runner");
  const detect = document.querySelectorAll(".blast-detect");
  const wavesL = document.querySelectorAll(".wave-l");
  const wavesR = document.querySelectorAll(".wave-r");
  if (!pin || !runner) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    setBeat(0);
    const state = { beat: 0, x: 188, y: 168 };
    const apply = () => {
      runner.setAttribute("cx", String(state.x));
      runner.setAttribute("cy", String(state.y));
      const b = Math.round(state.beat);
      setBeat(b);
      const vis = b >= 1 ? "1" : "0";
      detect.forEach((n) => n.setAttribute("opacity", vis));
      const left = b === 2 ? "1" : "0.15";
      const right = b === 2 ? "1" : "0.15";
      wavesL.forEach((n) => n.setAttribute("opacity", left));
      wavesR.forEach((n) => n.setAttribute("opacity", right));
    };
    apply();
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: "+=240%",
        pin: true,
        scrub: 0.55,
      },
    });
    tl.to(state, { beat: 1, x: 228, y: 118, ease: "none", onUpdate: apply, duration: 1 });
    tl.to(state, { beat: 2, x: 176, y: 78, ease: "none", onUpdate: apply, duration: 1 });
    tl.to(state, { beat: 3, x: 200, y: 36, ease: "none", onUpdate: apply, duration: 1 });
    return () => {
      document.querySelectorAll<HTMLElement>("[data-beat]").forEach((node) => {
        node.hidden = false;
        node.classList.add("is-on");
      });
    };
  });

  mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
    document.querySelectorAll<HTMLElement>("[data-beat]").forEach((node) => {
      node.hidden = false;
      node.classList.add("is-on");
    });
    runner.setAttribute("cx", "200");
    runner.setAttribute("cy", "70");
    detect.forEach((n) => n.setAttribute("opacity", "1"));
    wavesL.forEach((n) => n.setAttribute("opacity", "0.7"));
    wavesR.forEach((n) => n.setAttribute("opacity", "0.7"));
  });
}

function initBatch() {
  if (reduceMq.matches) return;
  ScrollTrigger.batch(".reveal-on", {
    start: "top 88%",
    onEnter: (els) => {
      gsap.from(els, {
        y: 16,
        duration: 0.4,
        stagger: 0.07,
        ease: "power2.out",
        overwrite: true,
      });
    },
  });
}

function boot() {
  if (document.body.classList.contains("cv-page")) return;
  if (reduceMq.matches) document.body.classList.add("reduced");
  if (coarseMq.matches) document.body.classList.add("touch");
  initCursor();
  initMagnetic();
  initSpine();
  initCounts();
  initBlast();
  initBatch();
  const refresh = () => ScrollTrigger.refresh();
  void document.fonts.ready.then(refresh);
  window.addEventListener("load", refresh);
}

boot();
