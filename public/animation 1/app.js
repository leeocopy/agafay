gsap.registerPlugin(ScrollTrigger);
gsap.config({ force3D: true });
ScrollTrigger.config({ ignoreMobileResize: true });

const phaseOneData = [
  { src: "/PHOTO/797158485.jpg", w: 0.089, left: 0.05, bottom: 0.07559550561797752, ar: "1500 / 1128" },
  { src: "/PHOTO/799870323.jpg", w: 0.14, left: 0.11, bottom: 0.21179775280898877, ar: "1500 / 1121" },
  { src: "/PHOTO/799870401.jpg", w: 0.207, left: 0.23, bottom: 0.13972134831460675, ar: "1500 / 934" },
  { src: "/PHOTO/799870425.jpg", w: 0.345, left: 0.36, bottom: 0.2424269662921349, ar: "1500 / 989" },
  { src: "/PHOTO/799870451.jpg", w: 0.17, left: 0.67, bottom: 0.17856179775280898, ar: "1500 / 1202" },
  { src: "/PHOTO/799870467.jpg", w: 0.089, left: 0.76, bottom: 0.4757303370786517, ar: "1500 / 1091" },
  { src: "/PHOTO/799870468.jpg", w: 0.046, left: 0.904, bottom: 0.5408988764044944, ar: "1500 / 1119" },
];

const phaseTwoData = [
  { color: "blue", w: "2.18vw", left: "88%", top: "-3%", ar: "29 / 22" },
  { src: "/PHOTO/799870476.jpg", w: "4vw", left: "80%", top: "-5%", ar: "1500 / 1872" },
  { src: "/PHOTO/799870479.jpg", w: "8.4vw", left: "69%", top: "-7%", ar: "1500 / 998" },
  { src: "/PHOTO/799870488.jpg", w: "14vw", left: "50%", top: "-1%", ar: "1500 / 1000" },
  { src: "/PHOTO/799870495.jpg", w: "8.39vw", left: "42%", top: "14%", ar: "1500 / 844" },
  { src: "/PHOTO/799870508.jpg", w: "5.88vw", left: "28%", top: "31%", ar: "1500 / 2138" },
  { color: "green", w: "4.16vw", left: "22%", top: "45%", ar: "54 / 41" },
  { src: "/PHOTO/799870511.jpg", w: "8.46vw", left: "14%", top: "48%", ar: "1500 / 998" },
  { color: "yellow", w: "3vw", left: "9%", top: "68%", ar: "28 / 21" },
];

const phaseThreeData = [
  { src: "/PHOTO/799870520.jpg", w: "11.5vw", left: "-14%", top: "-10%", mw: "21.5vw", ml: "-18%", mt: "-10%", ar: "1500 / 1209" },
  { src: "/PHOTO/799870527.jpg", w: "22.7vw", left: "-10%", top: "3.6%", mw: "42vw", ml: "-14%", mt: "4%", ar: "1500 / 1157" },
  { src: "/PHOTO/799870529.jpg", w: "7vw", left: "1%", top: "38%", mw: "12.8vw", ml: "6%", mt: "44%", ar: "1500 / 1132" },
  { color: "blue", w: "1.9vw", left: "14.3%", top: "52%", mw: "3.5vw", ml: "30%", mt: "55%", ar: "29 / 22" },
  { src: "/PHOTO/799870530.jpg", w: "17.7vw", left: "19.9%", top: "42%", mw: "33.3vw", ml: "37%", mt: "50%", ar: "1500 / 1041" },
  { src: "/PHOTO/799870537.jpg", w: "7vw", left: "27.6%", top: "37%", ar: "1500 / 1132", desktop: true },
  { color: "green", w: "3.5vw", left: "44.2%", top: "40%", ar: "54 / 41", desktop: true },
  { color: "yellow", w: "1.8vw", left: "43.2%", top: "64%", mw: "3.3vw", ml: "78%", mt: "70%", ar: "28 / 21" },
  { src: "/PHOTO/799870546.jpg", w: "6.9vw", left: "52%", top: "66%", mw: "6.6vw", ml: "80%", mt: "50%", ar: "1500 / 1122" },
  { src: "/PHOTO/799870556.jpg", w: "11.5vw", left: "71.5%", top: "48%", ar: "1500 / 1200", desktop: true },
  { src: "/PHOTO/799870558.jpg", w: "22.8vw", left: "69.5%", top: "60%", ar: "1500 / 1122", desktop: true },
  { color: "brown", w: "1.8vw", left: "83.9%", top: "100%", ar: "28 / 21", desktop: true },
];

const circleData = [
  { color: "yellow", w: 5, ar: "121 / 91" },
  { src: "/PHOTO/799870559.jpg", w: 11, ar: "1500 / 1134" },
  { color: "brown", w: 4, ar: "341 / 178" },
  { src: "/PHOTO/799885023.jpg", w: 12, ar: "1500 / 1157" },
  { src: "/PHOTO/799885039.jpg", w: 9, ar: "1500 / 1200" },
  { src: "/PHOTO/799885076.jpg", w: 5, ar: "1500 / 1869" },
  { src: "/PHOTO/799885095.jpg", w: 11, ar: "1500 / 1131" },
  { color: "green", w: 4, ar: "3000 / 2000" },
  { src: "/PHOTO/799885114.jpg", w: 12, ar: "1500 / 1198" },
  { src: "/PHOTO/799885118.jpg", w: 9, ar: "1500 / 1151" },
  { color: "blue", w: 3.5, ar: "1500 / 2000" },
  { src: "/PHOTO/799886803.jpg", w: 8, ar: "1500 / 1869" },
  { src: "/PHOTO/799886827.jpg", w: 8, ar: "1500 / 1131" },
  { src: "/PHOTO/800154081.jpg", w: 12, ar: "1500 / 1157" },
  { src: "/PHOTO/800162318.jpg", w: 9, ar: "1500 / 1200" },
];

const scatterData = [
  { src: "/PHOTO/800162319.jpg", w: "11.5vw", left: "99.5%", top: "-40%", ar: "1500 / 1209", desktop: true },
  { src: "/PHOTO/797158485.jpg", w: "17.6vw", left: "91.5%", top: "-19%", mw: "21.2vw", ml: "97%", mt: "-42%", ar: "1500 / 1124" },
  { src: "/PHOTO/799870323.jpg", w: "7vw", left: "93%", top: "34%", mw: "12.8vw", ml: "93%", mt: "60%", ar: "1500 / 1132" },
  { color: "blue", w: "3.6vw", left: "79.8%", top: "22%", mw: "3.6vw", ml: "93%", mt: "42%", ar: "54 / 41" },
  { color: "green", w: "1.85vw", left: "78%", top: "52%", ar: "28 / 21", desktop: true },
  { src: "/PHOTO/799870401.jpg", w: "7vw", left: "68%", top: "74%", mw: "21.5vw", ml: "32%", mt: "110%", ar: "1500 / 1132" },
  { forest: true, w: "18.9vw", left: "52.25%", top: "40%", mw: "31.2vw", ml: "48%", mt: "34%", ar: "0.8218390804597702" },
  { color: "yellow", w: "1.85vw", left: "49%", top: "65%", mw: "6.4vw", ml: "16%", mt: "95%", ar: "28 / 21" },
  { src: "/PHOTO/799870425.jpg", w: "6.9vw", left: "39%", top: "80%", ar: "1500 / 1157", desktop: true },
  { src: "/PHOTO/799870451.jpg", w: "8.8vw", left: "16%", top: "62%", ar: "1500 / 1198", desktop: true },
  { src: "/PHOTO/799870467.jpg", w: "22.8vw", left: "10%", top: "75%", ar: "1500 / 1122", desktop: true },
  { color: "brown", w: "1.85vw", left: "19%", top: "126%", mw: "3.5vw", ml: "11%", mt: "150%", ar: "28 / 21" },
];

const mobile = () => window.matchMedia("(max-width: 767px)").matches;

function stage() {
  return `min(100vw, calc(100svh / 0.651685393258427))`;
}

function paintGrain() {
  const grain = document.getElementById("grain");
  if (!grain) return;
  // Skip heavy full-screen grain canvas when embedded or on reduced motion for 60fps
  if (
    location.search.indexOf("embed=1") !== -1 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    grain.style.display = "none";
    return;
  }
  const ctx = grain.getContext("2d");
  const noise = document.createElement("canvas");
  noise.width = 128;
  noise.height = 128;
  const nctx = noise.getContext("2d");
  const data = nctx.createImageData(128, 128);
  for (let i = 0; i < data.data.length; i += 4) {
    const v = Math.floor(Math.random() * 256);
    data.data[i] = v;
    data.data[i + 1] = v;
    data.data[i + 2] = v;
    data.data[i + 3] = 255;
  }
  nctx.putImageData(data, 0, 0);
  grain.width = innerWidth;
  grain.height = innerHeight;
  ctx.fillStyle = ctx.createPattern(noise, "repeat");
  ctx.fillRect(0, 0, grain.width, grain.height);
}
paintGrain();

function placeTrail(el, item) {
  const useMobile = mobile() && item.mw;
  el.style.width = useMobile ? item.mw : item.w;
  el.style.left = useMobile ? item.ml : item.left;
  el.style.top = useMobile ? item.mt : item.top;
  el.style.aspectRatio = item.ar;
  if (item.desktop) el.style.display = mobile() ? "none" : "";
}

const phaseOne = document.getElementById("phaseOne");
const underlays = [];
const fronts = [];
phaseOneData.forEach((item) => {
  const s = stage();
  const style = {
    left: `calc((100vw - ${s}) / 2 + ${item.left} * ${s})`,
    bottom: `calc(50svh - 0.3258426966292135 * ${s} + ${item.bottom} * ${s} + var(--phase-one-bottom-shift))`,
    width: `calc(${item.w} * ${s})`,
    aspectRatio: item.ar,
  };
  const back = document.createElement("div");
  back.className = "p1-back";
  Object.assign(back.style, style);
  const imgWrap = document.createElement("div");
  imgWrap.className = "p1-item";
  Object.assign(imgWrap.style, style);
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = "";
  imgWrap.appendChild(img);
  phaseOne.append(back, imgWrap);
  underlays.push(back);
  fronts.push(imgWrap);
});

function addTrail(parent, items, className = "trail-item") {
  const nodes = [];
  items.forEach((item) => {
    const el = document.createElement("div");
    el.className = className + (item.color ? " bg-" + item.color : "") + (item.forest ? " forest-tile" : "");
    placeTrail(el, item);
    if (item.forest) {
      el.innerHTML = `<div class="forest-clip"><div class="forest-frame"><div class="forest-shift"><img src="/PHOTO/797158485.jpg" alt="Agafay Ecolodge"></div></div></div>`;
    } else if (item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      el.appendChild(img);
    }
    parent.appendChild(el);
    nodes.push(el);
  });
  return nodes;
}

const phaseTwo = document.getElementById("phaseTwo");
const phaseThree = document.getElementById("phaseThree");
const scatterInner = document.getElementById("scatterInner");
const circleOrbit = document.getElementById("circleOrbit");
const p2 = addTrail(phaseTwo, phaseTwoData);
const p3 = addTrail(phaseThree, phaseThreeData);
const scatters = addTrail(scatterInner, scatterData);
const forest = scatters[scatterData.findIndex((item) => item.forest)];
const circles = circleData.map((item) => {
  const el = document.createElement("div");
  el.className = "circle-item" + (item.color ? " bg-" + item.color : "");
  el.style.width = item.w + "%";
  el.style.aspectRatio = item.ar;
  if (item.src) {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = "";
    el.appendChild(img);
  }
  circleOrbit.appendChild(el);
  return el;
});

function fitTitle() {
  const title = document.getElementById("heroTitle");
  const lines = [...title.querySelectorAll(".line span")];
  title.style.fontSize = "100px";
  let max = 0;
  lines.forEach((line) => {
    const display = line.style.display;
    const white = line.style.whiteSpace;
    line.style.display = "inline-block";
    line.style.whiteSpace = "nowrap";
    max = Math.max(max, line.offsetWidth);
    line.style.display = display;
    line.style.whiteSpace = white;
  });
  if (!max) return;
  let size = (100 * innerWidth * 0.85) / max;
  title.style.fontSize = size + "px";
  if (title.scrollHeight > innerHeight * 0.85) {
    size *= (innerHeight * 0.85) / title.scrollHeight;
    title.style.fontSize = size + "px";
  }
}

function createPathSampler(svg, path, samples = 60) {
  let points = [];
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const refresh = () => {
    const box = svg.getBoundingClientRect();
    const parent = svg.parentElement.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const sx = box.width / vb.width;
    const sy = box.height / vb.height;
    const ox = box.left - parent.left;
    const oy = box.top - parent.top;
    const len = path.getTotalLength();
    points = Array.from({ length: samples + 1 }, (_, i) => {
      const t = i / samples;
      const p = path.getPointAtLength(t * len);
      return { x: (p.x - vb.x) * sx + ox, y: (p.y - vb.y) * sy + oy, t };
    });
  };
  const sample = (t) => {
    const u = clamp01(t);
    const s = u * samples;
    const n = Math.floor(s);
    const r = Math.min(samples, n + 1);
    const a = points[n];
    const b = points[r];
    if (!a || !b) return a || b || { x: 0, y: 0, t: u };
    const d = s - n;
    return { x: a.x + (b.x - a.x) * d, y: a.y + (b.y - a.y) * d, t: u };
  };
  sample.refresh = refresh;
  sample.closestT = (x, y, start = 0, end = 1) => {
    const a0 = clamp01(Math.min(start, end));
    const a1 = clamp01(Math.max(start, end));
    const from = Math.ceil(a0 * samples);
    const to = Math.floor(a1 * samples);
    let best = a0;
    let dist = Infinity;
    for (let i = from; i <= to; i++) {
      const p = points[i];
      if (!p) continue;
      const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < dist) {
        dist = d;
        best = p.t;
      }
    }
    return best;
  };
  sample.tangent = (t) => {
    const a = sample(Math.max(0, t - 0.012));
    const b = sample(Math.min(1, t + 0.012));
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: dx / len, y: dy / len };
  };
  refresh();
  return sample;
}

function arcSegment(index, count, span, a = 0.02, b = 0.06) {
  const o = count > 1 ? index / (count - 1) : 0;
  const l = b - o * (b - a);
  const c = l + o * (span - l);
  return { startT: c - l, endT: c };
}

const lotties = {};
function whenDotLottie() {
  if (window.DotLottie) return Promise.resolve(window.DotLottie);
  return new Promise((resolve) => {
    window.addEventListener("dotlottie-ready", () => resolve(window.DotLottie), { once: true });
  });
}
function loadLottie(DotLottie, id, src) {
  return new Promise((resolve) => {
    const host = document.getElementById(id);
    const canvas = document.createElement("canvas");
    host.appendChild(canvas);
    const player = new DotLottie({
      canvas,
      src,
      autoplay: false,
      loop: false,
      layout: { fit: "contain", align: [0.5, 0.5] },
      renderConfig: { autoResize: true },
    });
    const api = {
      totalFrames: 0,
      ready: false,
      pending: 0,
      goToAndStop(frame) {
        this.pending = frame;
        if (this.ready) player.setFrame(frame);
      },
    };
    lotties[id] = api;
    player.addEventListener("load", () => {
      api.totalFrames = player.totalFrames;
      api.ready = true;
      player.setFrame(api.pending);
      resolve(api);
    });
    player.addEventListener("loadError", () => resolve(api));
  });
}
const lottieReady = whenDotLottie().then((DotLottie) => Promise.all([
  loadLottie(DotLottie, "lottie67", "assets/lottie/67percent.json"),
  loadLottie(DotLottie, "lottieTwice", "assets/lottie/more-than-twice.json"),
  loadLottie(DotLottie, "lottie710", "assets/lottie/7in10.json"),
]));

function seeded(n) {
  const t = 10000 * Math.sin(n);
  return t - Math.floor(t);
}
function circleAngles(count) {
  const step = (Math.PI * 2) / count;
  const arr = [];
  for (let i = 0; i < count; i++) {
    const base = i * step;
    const r = 2 * seeded(5 + i) * Math.PI;
    arr.push(base + (r - base) * 0.05);
  }
  arr.sort((a, b) => a - b);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < count - 1; i++) {
      const gap = arr[i + 1] - arr[i];
      if (gap < 0.2) {
        const push = (0.2 - gap) / 2;
        arr[i] -= push;
        arr[i + 1] += push;
      }
    }
  }
  return arr.map((v) => Math.PI * 2 + v);
}

const header = document.getElementById("siteHeader");
const menuBtn = document.getElementById("menuBtn");
const progress = document.getElementById("progress");
const progressDot = document.getElementById("progressDot");
const report = document.getElementById("report");
const menuLabel = document.querySelector(".menu-label");

function updateChrome() {
  const y = window.scrollY;
  const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
  const scrolled = y > 24;
  document.querySelector(".logo").classList.toggle("is-hidden", scrolled);
  progress.style.opacity = scrolled ? "1" : "0";
  progressDot.style.top = (y / max) * 100 + "%";

  const scatterTop = document.getElementById("scatter").getBoundingClientRect().top;
  const cine = document.getElementById("cineScroll").getBoundingClientRect();
  const inCine = cine.top <= 1 && cine.bottom > innerHeight * 0.35;
  const nearEnd = cine.bottom <= innerHeight * 1.05 && cine.top < 0;
  const showReport = scatterTop < innerHeight * 0.72 && cine.bottom > 40;
  report.style.opacity = showReport ? "1" : "0";
  report.style.pointerEvents = showReport ? "auto" : "none";

  const maskOn = Number(gsap.getProperty(document.getElementById("deeperMask"), "scale") || 0) > 0.02;
  const cinematicChrome = inCine && !nearEnd && !maskOn;
  menuBtn.classList.toggle("is-round", cinematicChrome);
  header.classList.toggle("on-dark", cinematicChrome);
  menuLabel.style.opacity = scrolled && !cinematicChrome ? "1" : "0";
}

async function setup() {
  await lottieReady;
  fitTitle();
  requestAnimationFrame(fitTitle);
  const titleLines = gsap.utils.toArray(".hero-title .line span");
  const title = document.getElementById("heroTitle");
  const cue = document.getElementById("scrollCue");
  const cueLine = document.getElementById("cueLine");
  const hero = document.getElementById("hero");
  const heroPin = document.getElementById("heroPin");
  const pathTwo = document.getElementById("pathTwo");
  const pathThree = document.getElementById("pathThree");
  const pathScatter = document.getElementById("pathScatter");
  const svgTwo = pathTwo.ownerSVGElement;
  const svgThree = pathThree.ownerSVGElement;
  const svgScatter = pathScatter.ownerSVGElement;

  gsap.set(titleLines, { yPercent: 50, opacity: 0, rotation: 5, transformOrigin: "0% 100%" });
  gsap.set(cue, { opacity: 0 });
  gsap.set(cueLine, { height: 6 });
  gsap.set([...fronts, ...underlays], { scale: 0, opacity: 0 });

  const samplerTwo = createPathSampler(svgTwo, pathTwo);
  const samplerThree = createPathSampler(svgThree, pathThree);
  const samplerScatter = createPathSampler(svgScatter, pathScatter);

  fronts.forEach((el, i) => {
    const seg = arcSegment(i, fronts.length, 0.5);
    const a = samplerTwo(seg.startT);
    const b = samplerTwo(seg.endT);
    gsap.set([fronts[i], underlays[i]], { x: a.x - b.x, y: a.y - b.y });
  });

  const isEmbed = location.search.indexOf("embed=1") !== -1;
  const intro = gsap.timeline({ delay: isEmbed ? 0 : 0.15, paused: isEmbed });
  intro.to(titleLines, { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.15, duration: 0.5, ease: "power1.out" })
    .to(cue, { opacity: 1, duration: 0.75, ease: "power1.out" }, "<")
    .to(cueLine, { height: 56, duration: 0.75, ease: "power1.out" }, "<")
    .to(fronts, { stagger: { amount: 0.7 }, x: 0, y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" })
    .to(underlays, { stagger: { amount: 0.7 }, x: 0, y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" }, "<");

  if (isEmbed) {
    let played = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const playIntro = () => {
      if (played) return;
      played = true;
      if (reducedMotion) {
        intro.progress(1);
      } else {
        intro.play(0);
      }
      ScrollTrigger.refresh();
    };
    let entryGraceUntil = 0;
    let edgeAccum = 0;
    let edgeResetTimer = 0;

    window.addEventListener("message", (e) => {
      if (!e.data) return;
      if (e.data.type === "anim1-play") {
        playIntro();
      } else if (e.data.type === "anim1-ping") {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: "anim1-ready" }, "*");
        }
      } else if (e.data.type === "anim1-reset-edge") {
        // Grace period so residual parent wheel/trackpad momentum never kicks the user out on entry
        entryGraceUntil = Date.now() + 450;
        edgeAccum = 0;
        // Position cleanly at top or bottom when re-entering
        if (e.data.edge === "bottom") {
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo(0, Math.max(0, maxScroll - 2));
        } else {
          window.scrollTo(0, 0);
        }
      }
    });
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "anim1-ready" }, "*");
      let edgeCooldown = 0;
      const notifyEdge = (dir) => {
        const now = Date.now();
        if (now < entryGraceUntil || now - edgeCooldown < 600) return;
        edgeCooldown = now;
        edgeAccum = 0;
        window.parent.postMessage({ type: "anim1-edge", dir }, "*");
      };
      const checkEdge = (deltaY, immediate) => {
        const now = Date.now();
        if (now < entryGraceUntil) return;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const atBottom = deltaY > 0 && window.scrollY >= maxScroll - 6;
        const atTop = deltaY < 0 && window.scrollY <= 4;
        if (!atBottom && !atTop) {
          edgeAccum = 0;
          return;
        }
        if (immediate) {
          notifyEdge(atBottom ? "down" : "up");
          return;
        }
        // Reset accumulator if direction flips
        if ((edgeAccum > 0 && deltaY < 0) || (edgeAccum < 0 && deltaY > 0)) {
          edgeAccum = 0;
        }
        edgeAccum += deltaY;
        clearTimeout(edgeResetTimer);
        edgeResetTimer = setTimeout(() => { edgeAccum = 0; }, 280);
        if (atBottom && edgeAccum >= 80) {
          notifyEdge("down");
        } else if (atTop && edgeAccum <= -80) {
          notifyEdge("up");
        }
      };
      window.addEventListener("wheel", (e) => {
        if (Math.abs(e.deltaY) < 2) return;
        checkEdge(e.deltaY, false);
      }, { passive: true });
      let touchStartY = 0;
      window.addEventListener("touchstart", (e) => {
        if (e.touches && e.touches[0]) touchStartY = e.touches[0].clientY;
      }, { passive: true });
      window.addEventListener("touchmove", (e) => {
        if (!e.touches || !e.touches[0]) return;
        const deltaY = touchStartY - e.touches[0].clientY;
        if (Math.abs(deltaY) > 18) checkEdge(deltaY, false);
      }, { passive: true });
      window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") checkEdge(100, true);
        if (e.key === "ArrowUp" || e.key === "PageUp") checkEdge(-100, true);
      });
    }
  }

  gsap.fromTo(title, { scale: 1, y: 0, opacity: 1 }, {
    scale: 0.75,
    opacity: 0,
    ease: "none",
    transformOrigin: "50% 50%",
    scrollTrigger: { trigger: hero, start: "center 90%", end: "center top", scrub: 0.5 },
  });
  gsap.fromTo(cueLine, { height: 56 }, {
    height: 164,
    ease: "none",
    immediateRender: false,
    scrollTrigger: { trigger: cueLine, start: "top 90%", end: "top 70%", scrub: 0.5 },
  });

  ScrollTrigger.create({
    trigger: heroPin,
    start: "top top",
    end: "bottom center",
    pin: true,
    pinSpacing: false,
  });

  const exit = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      endTrigger: phaseThree,
      end: () => (mobile() ? "bottom 25%" : "bottom center"),
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });

  const parentBox = () => svgTwo.parentElement.getBoundingClientRect();
  fronts.forEach((el, i) => {
    const box = parentBox();
    const rect = el.getBoundingClientRect();
    const cx = rect.left - box.left + rect.width / 2;
    const cy = rect.top - box.top + rect.height / 2;
    const closest = samplerTwo.closestT(cx, cy, 0, 0.6);
    const origin = samplerTwo(closest);
    const seg = arcSegment(i, fronts.length + 1, 0.6);
    const endT = Math.min(0.6, closest + (seg.endT - seg.startT));
    const state = { p: 0 };
    exit.to(state, {
      p: 1,
      duration: 0.8,
      ease: "power2.inOut",
      immediateRender: false,
      onUpdate() {
        const point = samplerTwo(closest + (endT - closest) * state.p);
        const dx = point.x - origin.x;
        const dy = point.y - origin.y;
        const sc = 1 - state.p;
        const op = Math.max(0, 1 - Math.max(0, (state.p - 0.6) / 0.4));
        const tf = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
        const f = fronts[i];
        const u = underlays[i];
        if (f) { f.style.transform = tf; f.style.opacity = String(op); }
        if (u) { u.style.transform = tf; u.style.opacity = String(op); }
      },
    }, 0.2 * i);
  });

  const enter = (time, sampler, fromT, toT, items) => {
    const count = items.length;
    items.forEach((el, i) => {
      if (!el || el.style.display === "none") return;
      exit.set(el, { visibility: "visible" }, time + 0.5 * i);
      const t = fromT + (count > 1 ? i / (count - 1) : 0) * (toT - fromT);
      const tangent = sampler.tangent(t);
      const dist = 0.15 * innerWidth;
      exit.fromTo(el, {
        x: -tangent.x * dist,
        y: -tangent.y * dist,
        scale: 0,
        opacity: 0,
      }, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        immediateRender: false,
      }, time + 0.5 * i);
    });
  };

  const phaseTwoStart = 0.8 + (fronts.length - 1) * 0.2 - 0.3;
  fronts.forEach((el, i) => exit.set(el, { zIndex: -(i + 1) }, phaseTwoStart));
  underlays.forEach((el, i) => exit.set(el, { zIndex: -(i + 1 + fronts.length) }, phaseTwoStart));
  enter(phaseTwoStart, samplerTwo, 0.6, 1, p2);
  const phaseThreeStart = phaseTwoStart + (p2.length - 1) * 0.5 + 1 + 1.5;
  enter(phaseThreeStart, samplerThree, 0, 1, p3);

  const drift = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      endTrigger: phaseThree,
      end: "bottom top",
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });
  const span = exit.duration();
  const addDrift = (entries, sampler, at, amount) => {
    if (!entries.length || span <= 0) return;
    const state = { p: 0 };
    drift.to(state, {
      p: 1,
      duration: span,
      ease: "none",
      onUpdate() {
        const dist = amount * innerWidth;
        entries.forEach(({ el, t }) => {
          if (!el) return;
          const tangent = sampler.tangent(t);
          el.style.translate = `${tangent.x * dist * state.p}px ${tangent.y * dist * state.p}px`;
        });
      },
    }, at);
  };
  const frontDrift = [];
  fronts.forEach((el, i) => {
    const seg = arcSegment(i, fronts.length, 0.6);
    frontDrift.push({ el, t: seg.endT }, { el: underlays[i], t: seg.endT });
  });
  addDrift(frontDrift, samplerTwo, 0, 0.2);
  addDrift(p2.map((el, i) => ({ el, t: 0.6 + (p2.length > 1 ? i / (p2.length - 1) : 0) * 0.4 })), samplerTwo, phaseTwoStart, 0.2);
  addDrift(p3.map((el, i) => ({ el, t: p3.length > 1 ? i / (p3.length - 1) : 0 })), samplerThree, phaseThreeStart, 0.2);

  const chapter = document.getElementById("chapter-01");
  gsap.from(chapter.querySelectorAll(".caption, h2, p"), {
    y: 36,
    opacity: 0,
    stagger: 0.08,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: { trigger: chapter, start: "top 82%", toggleActions: "play none none reverse" },
  });

  const circle = document.getElementById("chapter-02");
  const orbit = circleOrbit;
  const angles = circleAngles(circles.length);
  const conditions = document.getElementById("conditions");
  const heading = document.getElementById("circleCopy");
  gsap.set(conditions, { yPercent: -250 });
  gsap.set(heading, { opacity: 0, y: 24 });

  const circleTl = gsap.timeline({
    scrollTrigger: {
      trigger: circle,
      start: "center center",
      end: "+=200%",
      pin: ".circular-trail__inner",
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });
  const spin = 0.5 * circles.length + 1;
  const place = (el, angle) => {
    const w = orbit.offsetWidth;
    const h = orbit.offsetHeight;
    const radius = 0.42 * Math.min(w, h);
    const cx = w / 2;
    const cy = h / 2;
    const size = el.offsetWidth;
    return {
      finalX: cx + Math.cos(angle) * radius - size / 2,
      finalY: cy + Math.sin(angle) * radius - size / 2,
      startX: cx + Math.cos(angle - 0.3) * radius - size / 2,
      startY: cy + Math.sin(angle - 0.3) * radius - size / 2,
      radius,
      cx,
      cy,
      size,
    };
  };
  circles.forEach((el, i) => {
    const angle = angles[i];
    circleTl.set(el, {
      x: () => place(el, angle).startX,
      y: () => place(el, angle).startY,
      scale: 0,
      opacity: 0,
      rotation: 0,
      zIndex: circles.length - i,
    }, 0);
    circleTl.to(el, {
      x: () => place(el, angle).finalX,
      y: () => place(el, angle).finalY,
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
    }, 0.5 * i);
    circleTl.to(el, { rotation: -180, duration: spin, ease: "power1.out" }, 0);
  });
  let lastBg = "";
  circleTl.to(orbit, {
    rotation: 180,
    duration: spin,
    ease: "power1.out",
    onUpdate() {
      const rot = gsap.getProperty(orbit, "rotation");
      const nextBg = rot >= 180 ? "#fbf3e6" : "#fffcf8";
      if (nextBg !== lastBg) {
        lastBg = nextBg;
        document.body.style.background = nextBg;
        document.documentElement.style.background = nextBg;
      }
    },
  }, 0);
  circleTl.to(conditions, { opacity: 0, duration: 0.45, ease: "none" }, 0);
  circleTl.to(heading, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 0.4);
  circles.forEach((el, i) => {
    const angle = angles[i];
    circleTl.to(el, {
      x: () => {
        const p = place(el, angle);
        return p.cx + Math.cos(angle) * p.radius * 2 - el.offsetWidth / 2;
      },
      y: () => {
        const p = place(el, angle);
        return p.cy + Math.sin(angle) * p.radius * 2 - el.offsetWidth / 2;
      },
      scale: 1.4,
      opacity: 0,
      duration: 2,
      ease: "power2.in",
    }, spin);
  });
  circleTl.to(heading, { opacity: 0, duration: 0.8 }, spin + 0.4);

  gsap.timeline({
    scrollTrigger: { trigger: circle, start: "top 40%", end: "bottom bottom", scrub: 0.6 },
  }).to(conditions, { yPercent: 0, duration: 0.1, ease: "none" })
    .to({}, { duration: 0.1 });

  gsap.from(".cta-copy p", {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: "power2.out",
    scrollTrigger: { trigger: ".cta", start: "top 78%", toggleActions: "play none none reverse" },
  });

  const scatterTl = gsap.timeline({
    scrollTrigger: {
      trigger: scatterInner,
      start: "top 80%",
      end: "bottom 60%",
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });
  scatters.forEach((el, i) => {
    if (!el || el.style.display === "none") return;
    const t = scatters.length > 1 ? i / (scatters.length - 1) : 0;
    const tangent = samplerScatter.tangent(t);
    scatterTl.set(el, { visibility: "visible" }, 0.5 * i);
    scatterTl.fromTo(el, {
      x: () => -tangent.x * 0.15 * innerWidth,
      y: () => -tangent.y * 0.15 * innerWidth,
      scale: 0,
      opacity: 0,
    }, {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
      immediateRender: false,
    }, 0.5 * i);
  });

  const scatterDrift = gsap.timeline({
    scrollTrigger: { trigger: "#scatter", start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
  });
  const forestIndex = scatters.indexOf(forest);
  const centerOffset = () => {
    if (!forest) return 0;
    const prev = forest.style.translate;
    forest.style.translate = "";
    const rect = forest.getBoundingClientRect();
    forest.style.translate = prev;
    const x = gsap.getProperty(forest, "x") || 0;
    return innerWidth / 2 - (rect.left + rect.width / 2 - x);
  };
  let forestCenter = centerOffset();
  const driftState = { p: 0 };
  scatterDrift.to(driftState, {
    p: 1,
    duration: Math.max(scatterTl.duration(), 1),
    ease: "none",
    onUpdate() {
      const dist = 0.3 * innerWidth;
      scatters.forEach((el, i) => {
        if (!el || el.style.display === "none") return;
        const t = scatters.length > 1 ? i / (scatters.length - 1) : 0;
        const tangent = samplerScatter.tangent(t);
        let ox = tangent.x * dist * driftState.p;
        let oy = tangent.y * dist * driftState.p;
        if (i === forestIndex && ox !== 0) {
          const x = gsap.getProperty(el, "x") || 0;
          const target = forestCenter - x;
          if (Math.sign(ox) === Math.sign(target) && Math.abs(ox) > Math.abs(target)) {
            const ratio = target / ox;
            ox = target;
            oy *= ratio;
          }
        }
        el.style.translate = `${ox}px ${oy}px`;
      });
    },
  });

  const firstSlide = document.querySelector('.slide[data-slide="0"]');
  const forestClip = forest.querySelector(".forest-clip");
  const forestFrame = forest.querySelector(".forest-frame");
  const expandBase = { w: 0, h: 0, fw: 0, fh: 0 };
  ScrollTrigger.create({
    trigger: "#scatter",
    start: "top top",
    end: () => `+=${0.5 * innerHeight + innerHeight}`,
    scrub: true,
    invalidateOnRefresh: true,
    onRefresh() {
      expandBase.w = 0;
      gsap.set(forestClip, { clearProps: "width,height,x,y" });
      gsap.set(forestFrame, { clearProps: "width,height" });
    },
    onUpdate(self) {
      if (!forest || !forestClip || !forestFrame) return;
      const hold = 0.5 * innerHeight;
      const growFor = innerHeight;
      const n = hold / (hold + growFor);
      const parent = forest.getBoundingClientRect();
      const section = document.getElementById("scatter").getBoundingClientRect();
      const progress = self.progress;
      const grow = gsap.utils.clamp(0, 1, (progress - n) / (1 - n));
      const marginBottom = parseFloat(getComputedStyle(document.getElementById("scatter")).marginBottom) || 0;
      const yFollow = progress < n ? self.scroll() - self.start : hold;
      const yTarget = section.bottom - parent.bottom + forest.offsetHeight + marginBottom - hold;
      if (!expandBase.w) {
        expandBase.w = forestClip.offsetWidth || forest.offsetWidth;
        expandBase.h = forestClip.offsetHeight || forest.offsetHeight;
        expandBase.fw = forestFrame.offsetWidth;
        expandBase.fh = forestFrame.offsetHeight;
      }
      gsap.set(forestClip, {
        x: -parent.left * grow,
        y: yFollow + grow * yTarget,
        width: expandBase.w + (innerWidth - expandBase.w) * grow,
        height: expandBase.h + (innerHeight - expandBase.h) * grow,
      });
      gsap.set(forestFrame, {
        width: expandBase.fw + (innerWidth - expandBase.fw) * grow,
        height: expandBase.fh + (innerHeight - expandBase.fh) * grow,
      });
      forest.style.mixBlendMode = grow > 0.02 ? "normal" : "multiply";
      forest.style.zIndex = grow > 0 ? "8" : "";
      const cineTop = document.getElementById("cine").getBoundingClientRect().top;
      const handoff = grow >= 1 && cineTop <= 2;
      forestClip.style.opacity = handoff ? "0" : "1";
      firstSlide.style.opacity = grow >= 1 ? "1" : "0";
    },
  });

  const cine = document.getElementById("cineScroll");
  const slides = gsap.utils.toArray(".slide");
  const inners = gsap.utils.toArray(".slide-inner");
  const images = gsap.utils.toArray(".slide-image");
  const slidesBox = document.getElementById("slides");
  const slidesInner = document.getElementById("slidesInner");
  const mask = document.getElementById("deeperMask");
  const deeper = document.getElementById("deeper");
  const g = slides.length;

  gsap.set(slides, { yPercent: 100 });
  gsap.set(slides[0], { yPercent: 0 });
  gsap.set(inners, { yPercent: -100 });
  gsap.set(inners[0], { yPercent: 0 });

  const slideTrigger = {
    trigger: cine,
    start: () => `top+=${0.5 * innerHeight} top`,
    end: () => `top+=${innerHeight * (0.5 + (g - 1) * 1.25)} top`,
    scrub: 0.75,
    invalidateOnRefresh: true,
  };
  const slideTl = gsap.timeline({ scrollTrigger: slideTrigger });
  slides.forEach((slide, i) => {
    if (i === 0) return;
    const at = (i - 1) * 1.5 + 0.5;
    slideTl.to(slide, { yPercent: 0, ease: "none", duration: 1 }, at);
    slideTl.to(inners[i], { yPercent: 0, ease: "none", duration: 1 }, at);
  });

  images.forEach((img, i) => {
    const last = i === g - 1;
    const from = i === 0 ? 10 : 30;
    const to = last ? -10 : -30;
    gsap.set(img, { yPercent: from });
    gsap.fromTo(img, { y: 0, yPercent: from, scale: 1.2 }, {
      y: 0,
      yPercent: to,
      scale: 1.3,
      ease: "none",
      scrollTrigger: {
        trigger: cine,
        start: () => `top+=${0.5 * innerHeight} top`,
        end: () => `top+=${innerHeight * (0.5 + (g - 1) * 1.5 + 1)} top`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });

  const ids = ["lottie67", "lottieTwice", "lottie710"];
  ids.forEach((id, i) => {
    const startAt = innerHeight * (0.5 + 1.5 * i - 0.5);
    const endAt = innerHeight * (0.5 + 1.5 * i + 1.5 - 1);
    const play = () => {
      const anim = lotties[id];
      if (!anim || !anim.totalFrames) return;
      ScrollTrigger.create({
        trigger: cine,
        start: () => `top+=${startAt} top`,
        end: () => `top+=${endAt} top`,
        scrub: true,
        onUpdate(self) {
          anim.goToAndStop(self.progress * (anim.totalFrames - 1), true);
        },
      });
    };
    if (lotties[id].totalFrames) play();
    else lotties[id].addEventListener("DOMLoaded", play);
  });

  slides.forEach((slide, i) => {
    const copy = slide.querySelector(".slide-copy");
    const share = slide.querySelector(".share");
    const graphic = slide.querySelector(".lottie-wrap");
    gsap.set(copy, { opacity: 0, y: 18 });
    if (i !== 0) gsap.set(graphic, { opacity: 0 });
    const startAt = () => innerHeight * (0.5 + 1.5 * i - 0.5);
    const endAt = () => innerHeight * (0.5 + 1.5 * i + 0.5);
    ScrollTrigger.create({
      trigger: cine,
      start: () => `top+=${startAt()} top`,
      end: () => `top+=${endAt()} top`,
      onEnter: () => {
        gsap.to(copy, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" });
        gsap.to(share, { opacity: 1, duration: 0.4 });
        gsap.to(graphic, { opacity: 1, duration: 0.75, ease: "power2.out" });
      },
      onLeave: () => {
        if (i !== g - 1) {
          gsap.to(copy, { opacity: 0, duration: 0.35 });
          gsap.to(graphic, { opacity: 0, duration: 0.45 });
        }
        gsap.to(share, { opacity: 0, duration: 0.3 });
      },
      onEnterBack: () => {
        gsap.to(copy, { opacity: 1, y: 0, duration: 0.55 });
        gsap.to(share, { opacity: 1, duration: 0.35 });
        gsap.to(graphic, { opacity: 1, duration: 0.45 });
      },
      onLeaveBack: () => {
        gsap.to(copy, { opacity: 0, duration: 0.3 });
        gsap.to(share, { opacity: 0, duration: 0.3 });
        if (i === 0) gsap.to(graphic, { opacity: 0, duration: 0.3 });
      },
    });
  });

  const maskStart = innerHeight * (0.5 + 1.5 * g);
  const maskEnd = innerHeight * (0.5 + 1.5 * g + 0.5);
  const maskTrigger = {
    trigger: cine,
    start: () => `top+=${maskStart} top`,
    end: () => `top+=${maskEnd} top`,
    scrub: 0.5,
    invalidateOnRefresh: true,
  };
  gsap.set(mask, { scale: 0 });
  gsap.fromTo(mask, { scale: 0 }, { scale: 0.76, ease: "none", immediateRender: true, scrollTrigger: maskTrigger });
  ScrollTrigger.create({
    trigger: cine,
    start: () => `top+=${maskEnd} top`,
    end: () => `top+=${maskEnd + innerHeight * 0.7} top`,
    scrub: 0.5,
    invalidateOnRefresh: true,
    onUpdate(self) {
      if (self.progress <= 0) return;
      gsap.set(mask, { scale: 0.76 + (1.45 - 0.76) * self.progress });
    },
    onLeaveBack() {
      gsap.set(mask, { scale: 0.76 });
    },
  });
  gsap.set(mask, { scale: 0 });
  gsap.fromTo(slidesBox, { scale: 1 }, { scale: 0.75, ease: "none", scrollTrigger: maskTrigger });
  gsap.fromTo(slidesInner, { scale: 1 }, { scale: 1 / 0.75, ease: "none", scrollTrigger: maskTrigger });
  ScrollTrigger.create({
    trigger: cine,
    start: () => `top+=${maskStart + 0.25 * innerHeight} top`,
    onEnter: () => gsap.to(deeper, { opacity: 1, duration: 0.45 }),
    onEnterBack: () => gsap.to(deeper, { opacity: 1, duration: 0.45 }),
    onLeaveBack: () => gsap.to(deeper, { opacity: 0, duration: 0.3 }),
  });

  gsap.fromTo(slidesBox, { scale: 0.5 }, {
    scale: 1,
    ease: "none",
    scrollTrigger: { trigger: cine, start: "top bottom", end: "top top", scrub: 0.5 },
  });
  gsap.fromTo(slidesInner, { scale: 2 }, {
    scale: 1,
    ease: "none",
    scrollTrigger: { trigger: cine, start: "top bottom", end: "top top", scrub: 0.5 },
  });

  ScrollTrigger.create({
    trigger: cine,
    start: () => `top+=${innerHeight * (0.5 + 1.5 * g)} top`,
    onEnter: () => header.classList.remove("on-dark"),
    onLeaveBack: () => header.classList.add("on-dark"),
  });

  updateChrome();
  ScrollTrigger.addEventListener("refresh", updateChrome);
  window.addEventListener("scroll", updateChrome, { passive: true });
  ScrollTrigger.refresh();
}

Promise.all([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  ...[...document.images].map((img) => img.complete ? Promise.resolve() : new Promise((resolve) => {
    img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
  })),
]).then(() => {
  setup();
  requestAnimationFrame(() => ScrollTrigger.refresh());
});

window.addEventListener("resize", () => {
  paintGrain();
  fitTitle();
  ScrollTrigger.refresh();
});

const menu = document.getElementById("siteMenu");
menuBtn.addEventListener("click", () => {
  menu.hidden = false;
  menuBtn.setAttribute("aria-expanded", "true");
});
document.getElementById("menuClose").addEventListener("click", () => {
  menu.hidden = true;
  menuBtn.setAttribute("aria-expanded", "false");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.hidden = true; }));

const sharePop = document.getElementById("sharePop");
document.querySelectorAll(".share").forEach((btn) => {
  btn.addEventListener("click", () => { sharePop.hidden = false; });
});
document.getElementById("closeShare").addEventListener("click", () => { sharePop.hidden = true; });
document.getElementById("copyLink").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(location.href); } catch {}
  sharePop.hidden = true;
});
document.querySelector(".gallup").addEventListener("click", () => {
  window.top.location.href = "/pass-journee/";
});
