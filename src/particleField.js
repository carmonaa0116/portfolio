/*
 * Campo de partículas en canvas 2D, sin dependencias.
 * Tres formas: el nombre, un mapa de puntos de España y una red de rutas
 * aéreas de EE. UU. El scroll (progress 0..2) decide entre cuál y cuál está.
 */

// Contornos simplificados [lon, lat]
const SPAIN = [
  [-9.3, 42.9], [-9.2, 43.18], [-8.4, 43.38], [-7.9, 43.77], [-7.05, 43.55], [-5.85, 43.65],
  [-4.5, 43.4], [-3.8, 43.47], [-3.0, 43.38], [-1.8, 43.38], [-1.4, 43.05], [-0.7, 42.85],
  [0.7, 42.85], [1.45, 42.45], [2.1, 42.42], [3.17, 42.43], [3.2, 41.9], [2.2, 41.4],
  [1.0, 41.05], [0.85, 40.7], [0.0, 39.95], [-0.33, 39.45], [0.2, 38.75], [-0.5, 38.33],
  [-0.75, 37.85], [-0.98, 37.58], [-1.65, 37.35], [-2.1, 36.73], [-2.9, 36.75], [-4.4, 36.72],
  [-5.2, 36.4], [-5.6, 36.01], [-6.0, 36.3], [-6.3, 36.53], [-6.4, 36.8], [-6.95, 37.2],
  [-7.42, 37.18], [-7.5, 37.55], [-7.25, 37.95], [-7.0, 38.2], [-7.3, 38.45], [-7.1, 38.85],
  [-7.05, 39.1], [-7.5, 39.65], [-6.9, 39.9], [-6.85, 40.3], [-6.8, 40.9], [-6.65, 41.25],
  [-6.2, 41.6], [-6.55, 41.95], [-7.2, 41.88], [-8.05, 41.82], [-8.2, 42.05], [-8.87, 41.87],
  [-8.85, 42.3], [-9.05, 42.6],
];
const BALEARES = [
  [[2.35, 39.55], [2.7, 39.85], [3.1, 39.95], [3.48, 39.75], [3.3, 39.4], [2.95, 39.35], [2.7, 39.5]],
  [[3.82, 40.05], [4.3, 39.95], [4.3, 39.82], [3.85, 39.93]],
  [[1.2, 38.98], [1.55, 39.1], [1.6, 38.95], [1.35, 38.85]],
];
// Canarias como recuadro desplazado, igual que en los mapas habituales
const CANARIAS_SHIFT = [4.4, 7.4];
const CANARIAS = [
  [-16.6, 28.27, 0.28], [-15.6, 27.95, 0.25], [-13.65, 29.05, 0.2], [-14.0, 28.4, 0.3],
  [-17.85, 28.65, 0.17], [-17.2, 28.1, 0.12], [-18.0, 27.75, 0.12],
];

const USA = [
  [-124.7, 48.4], [-123.0, 49.0], [-95.2, 49.0], [-89.6, 48.0], [-84.8, 46.5], [-83.5, 46.0],
  [-82.5, 43.0], [-79.0, 43.3], [-76.5, 44.2], [-74.8, 45.0], [-71.5, 45.0], [-70.0, 46.7],
  [-67.8, 47.1], [-67.0, 44.8], [-70.2, 43.6], [-70.6, 42.6], [-70.0, 41.8], [-71.5, 41.3],
  [-73.8, 40.6], [-74.0, 39.6], [-75.0, 38.8], [-76.0, 37.0], [-75.5, 35.3], [-77.9, 33.9],
  [-79.2, 33.2], [-81.0, 31.9], [-81.4, 30.4], [-80.1, 26.9], [-80.4, 25.2], [-81.2, 25.2],
  [-81.8, 26.5], [-82.7, 27.9], [-83.0, 29.0], [-84.3, 30.0], [-85.4, 29.7], [-87.5, 30.3],
  [-89.3, 30.3], [-89.4, 29.2], [-90.5, 29.1], [-92.3, 29.6], [-94.0, 29.6], [-95.0, 29.2],
  [-97.2, 27.6], [-97.4, 25.9], [-99.1, 26.4], [-100.3, 28.0], [-101.4, 29.8], [-103.0, 29.0],
  [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5],
  [-118.4, 33.9], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.4], [-124.4, 40.4],
  [-124.2, 42.0], [-124.1, 43.7], [-124.0, 46.3],
];
const AIRPORTS = {
  ATL: [-84.43, 33.64], ORD: [-87.9, 41.98], DFW: [-97.04, 32.9], DEN: [-104.67, 39.86],
  LAX: [-118.41, 33.94], JFK: [-73.78, 40.64], SFO: [-122.38, 37.62], SEA: [-122.31, 47.45],
  MIA: [-80.29, 25.8], BOS: [-71.0, 42.36], PHX: [-112.01, 33.43], LAS: [-115.15, 36.08],
  MSP: [-93.22, 44.88], DTW: [-83.35, 42.21], CLT: [-80.94, 35.21], IAH: [-95.34, 29.98],
  SLC: [-111.98, 40.79],
};
const ROUTES = [
  "ATL-LAX", "ATL-ORD", "ATL-JFK", "ATL-MIA", "ATL-DFW", "ATL-BOS", "ORD-SFO", "ORD-LAX",
  "ORD-JFK", "ORD-DEN", "ORD-SEA", "DFW-LAX", "DFW-DEN", "DFW-MIA", "DEN-SEA", "DEN-SFO",
  "DEN-PHX", "LAX-JFK", "SFO-JFK", "SEA-LAX", "LAS-SFO", "PHX-IAH", "IAH-ORD", "MSP-SEA",
  "DTW-ATL", "CLT-BOS", "SLC-DEN", "LAS-ORD",
];

// Colores: 0-3 nombre (azul → púrpura), 4-5 mapa, 6 contorno, 7-8 rutas, 9 aeropuertos
const PALETTE = {
  dark: ["#60a5fa", "#818cf8", "#a78bfa", "#c084fc", "#38bdf8", "#3b82f6", "#334155", "#22d3ee", "#a78bfa", "#f1f5f9"],
  light: ["#2563eb", "#4f46e5", "#7c3aed", "#9333ea", "#0284c7", "#1d4ed8", "#cbd5e1", "#0891b2", "#7c3aed", "#0f172a"],
};

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const frac = (v) => ((v % 1) + 1) % 1;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// Ajusta una lista de puntos a exactamente n
function fitCount(pts, n, fallback) {
  if (!pts.length) pts.push(fallback);
  shuffle(pts);
  if (pts.length >= n) return pts.slice(0, n);
  const out = pts.slice();
  while (out.length < n) {
    const p = pts[(Math.random() * pts.length) | 0];
    out.push([p[0] + (Math.random() - 0.5) * 1.2, p[1] + (Math.random() - 0.5) * 1.2]);
  }
  return out;
}

function raster(W, H, draw) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000"; g.strokeStyle = "#000";
  draw(g);
  return g.getImageData(0, 0, W, H).data;
}

function bounds(rect, W, H) {
  return {
    x0: Math.max(0, Math.floor(rect.x)), y0: Math.max(0, Math.floor(rect.y)),
    x1: Math.min(W, Math.ceil(rect.x + rect.w)), y1: Math.min(H, Math.ceil(rect.y + rect.h)),
  };
}

// Muestreo en rejilla: da el aspecto de mapa de puntos
function gridSample(data, W, H, rect, n) {
  const { x0, y0, x1, y1 } = bounds(rect, W, H);
  const ink = (x, y) => data[(y * W + x) * 4 + 3] > 128;
  let count = 0;
  for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) if (ink(x, y)) count++;
  const step = Math.max(2.2, Math.sqrt((count * 4) / n));
  const pts = [];
  for (let y = y0 + step / 2; y < y1; y += step) {
    for (let x = x0 + step / 2; x < x1; x += step) {
      if (ink(Math.round(x), Math.round(y))) pts.push([x, y]);
    }
  }
  return { pts: fitCount(pts, n, [rect.x + rect.w / 2, rect.y + rect.h / 2]), step };
}

function randomSample(data, W, H, rect, n) {
  const { x0, y0, x1, y1 } = bounds(rect, W, H);
  const pts = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
  return fitCount(pts, n, [rect.x + rect.w / 2, rect.y + rect.h / 2]);
}

function projector(lists, rect, cosLat, pad) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const list of lists) for (const [lon, lat] of list) {
    const x = lon * cosLat, y = -lat;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  const s = Math.min((rect.w - 2 * pad) / (maxX - minX), (rect.h - 2 * pad) / (maxY - minY));
  const ox = rect.x + (rect.w - (maxX - minX) * s) / 2 - minX * s;
  const oy = rect.y + (rect.h - (maxY - minY) * s) / 2 - minY * s;
  return { p: (lon, lat) => [lon * cosLat * s + ox, -lat * s + oy], s };
}

function tracePoly(g, poly, p) {
  g.beginPath();
  poly.forEach(([lon, lat], i) => {
    const [x, y] = p(lon, lat);
    if (i) g.lineTo(x, y); else g.moveTo(x, y);
  });
  g.closePath();
}

function makeStage(n) {
  return {
    x: new Float32Array(n), y: new Float32Array(n), col: new Uint8Array(n), sz: new Float32Array(n),
    arc: null, arcU: null, arcV: null, arcs: null,
  };
}

function buildName(rect, n, W, H) {
  const lines = rect.w < 560 ? ["Alejandro", "Carmona"] : ["Alejandro Carmona"];
  const font = (size) => `700 ${size}px "Space Grotesk", system-ui, sans-serif`;
  const data = raster(W, H, (g) => {
    g.font = font(100);
    if ("letterSpacing" in g) g.letterSpacing = "-2px";
    const mw = Math.max(...lines.map((l) => g.measureText(l).width));
    const lh = 1.04;
    const size = Math.max(24, Math.min((100 * rect.w * 0.96) / mw, rect.h / (lines.length * lh), 170));
    g.font = font(size);
    if ("letterSpacing" in g) g.letterSpacing = `${-size * 0.02}px`;
    g.textAlign = "center"; g.textBaseline = "middle";
    const cx = rect.x + rect.w / 2;
    const y0 = rect.y + rect.h / 2 - (lines.length * size * lh) / 2 + (size * lh) / 2;
    lines.forEach((l, j) => g.fillText(l, cx, y0 + j * size * lh));
  });
  const { pts, step } = gridSample(data, W, H, rect, n);
  const st = makeStage(n);
  const size = Math.min(3, Math.max(1.5, step * 0.62));
  pts.forEach(([x, y], i) => {
    st.x[i] = x; st.y[i] = y; st.sz[i] = size;
    st.col[i] = Math.min(3, Math.max(0, Math.floor(((x - rect.x) / rect.w) * 4)));
  });
  return st;
}

function buildSpain(rect, n, W, H) {
  // Se agrupan un poco para que se lean como archipiélago a este tamaño
  const canarias = CANARIAS.map(([lon, lat, r]) => [
    -15.9 + (lon + 15.9) * 0.62 + CANARIAS_SHIFT[0],
    28.4 + (lat - 28.4) * 0.62 + CANARIAS_SHIFT[1],
    r * 0.9,
  ]);
  const extent = [SPAIN, ...BALEARES, canarias.map(([lon, lat]) => [lon, lat])];
  const { p, s } = projector(extent, rect, Math.cos(40 * Math.PI / 180), Math.min(rect.w, rect.h) * 0.04);
  const data = raster(W, H, (g) => {
    for (const poly of [SPAIN, ...BALEARES]) { tracePoly(g, poly, p); g.fill(); }
    for (const [lon, lat, r] of canarias) {
      const [x, y] = p(lon, lat);
      g.beginPath(); g.arc(x, y, Math.max(2, r * s * 0.8), 0, Math.PI * 2); g.fill();
    }
  });
  const { pts, step } = gridSample(data, W, H, rect, n);
  const st = makeStage(n);
  const size = Math.min(3.4, Math.max(1.6, step * 0.55));
  const tones = [4, 5, 5, 0];
  pts.forEach(([x, y], i) => {
    st.x[i] = x; st.y[i] = y; st.sz[i] = size;
    st.col[i] = tones[(Math.random() * tones.length) | 0];
  });
  return st;
}

function buildRoutes(rect, n, W, H, mobile) {
  const { p } = projector([USA], rect, Math.cos(38 * Math.PI / 180), Math.min(rect.w, rect.h) * 0.04);
  const outlineData = raster(W, H, (g) => { g.lineWidth = 1.4; tracePoly(g, USA, p); g.stroke(); });
  const nOutline = Math.round(n * 0.3);
  const codes = Object.keys(AIRPORTS);
  const perNode = Math.max(4, Math.round((n * 0.08) / codes.length));
  const entries = [];

  for (const [x, y] of randomSample(outlineData, W, H, rect, nOutline)) entries.push({ x, y, col: 6, sz: 1.5 });
  for (const code of codes) {
    const [ax, ay] = p(...AIRPORTS[code]);
    for (let k = 0; k < perNode; k++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * (mobile ? 3 : 4.5);
      entries.push({ x: ax + Math.cos(a) * r, y: ay + Math.sin(a) * r, col: 9, sz: 1.9 });
    }
  }

  const arcs = ROUTES.map((route) => {
    const [a, b] = route.split("-");
    const [x0, y0] = p(...AIRPORTS[a]);
    const [x1, y1] = p(...AIRPORTS[b]);
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    let nx = -dy / len, ny = dx / len;
    if (ny > 0) { nx = -nx; ny = -ny; } // la curva siempre hacia arriba
    const bend = len * 0.2;
    return { x0, y0, x1, y1, cx: (x0 + x1) / 2 + nx * bend, cy: (y0 + y1) / 2 + ny * bend, len };
  });
  const totalLen = arcs.reduce((acc, a) => acc + a.len, 0);
  const pxPerSec = mobile ? 70 : 105;
  while (entries.length < n) {
    let r = Math.random() * totalLen, k = 0;
    while (r > arcs[k].len && k < arcs.length - 1) { r -= arcs[k].len; k++; }
    const dir = Math.random() < 0.5 ? 1 : -1;
    entries.push({ arc: k, u: Math.random(), v: (dir * pxPerSec * (0.7 + Math.random() * 0.6)) / arcs[k].len, col: dir > 0 ? 7 : 8, sz: 1.8 });
  }
  shuffle(entries);

  const st = makeStage(n);
  st.arc = new Int16Array(n).fill(-1);
  st.arcU = new Float32Array(n);
  st.arcV = new Float32Array(n);
  st.arcs = arcs;
  entries.slice(0, n).forEach((e, i) => {
    st.col[i] = e.col; st.sz[i] = e.sz;
    if (e.arc !== undefined) { st.arc[i] = e.arc; st.arcU[i] = e.u; st.arcV[i] = e.v; }
    else { st.x[i] = e.x; st.y[i] = e.y; }
  });
  return st;
}

function arcPoint(a, u) {
  const m = 1 - u;
  return [m * m * a.x0 + 2 * m * u * a.cx + u * u * a.x1, m * m * a.y0 + 2 * m * u * a.cy + u * u * a.y1];
}

export function createParticleField(canvas, { container, section, getSlots, reduced }) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D no disponible");

  let W = 0, H = 0, dpr = 1, n = 0, mobile = false;
  let stages = [];
  let px, py, vx, vy, phase, jitter, prevU;
  let progress = 0, time = 0, last = 0, raf = 0, inView = true, built = false;
  const pointer = { x: -1e4, y: -1e4, on: false };
  const buckets = PALETTE.dark.map(() => []);

  function build() {
    const r = container.getBoundingClientRect();
    const newW = Math.round(r.width), newH = Math.round(r.height);
    if (!newW || !newH) return;
    W = newW; H = newH; mobile = W < 640;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const newN = W < 640 ? 1100 : W < 1024 ? 1700 : 2600;
    const slots = getSlots();
    stages = [
      buildName(slots[0], newN, W, H),
      buildSpain(slots[1], newN, W, H),
      buildRoutes(slots[2], newN, W, H, mobile),
    ];
    if (newN !== n) {
      const first = n === 0;
      n = newN;
      px = new Float32Array(n); py = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
      phase = new Float32Array(n); jitter = new Float32Array(n); prevU = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        phase[i] = Math.random() * Math.PI * 2; jitter[i] = Math.random();
        if (first && !reduced) { px[i] = Math.random() * W; py[i] = Math.random() * H; }
        else { px[i] = stages[0].x[i]; py[i] = stages[0].y[i]; }
      }
    }
    built = true;
    if (reduced) draw(0);
  }

  function stagePos(st, i, out) {
    if (st.arc && st.arc[i] >= 0) {
      const u = frac(st.arcU[i] + (reduced ? 0 : time * st.arcV[i]));
      const [x, y] = arcPoint(st.arcs[st.arc[i]], u);
      out[0] = x; out[1] = y; out[2] = u;
    } else {
      out[0] = st.x[i]; out[1] = st.y[i]; out[2] = -1;
    }
  }

  const a = [0, 0, 0], b = [0, 0, 0];
  function step(dtMs) {
    const dt = Math.min(dtMs / 16.667, 3);
    const k = Math.min(Math.floor(progress), stages.length - 2);
    const f = clamp01(progress - k);
    const A = stages[k], B = stages[k + 1];
    const damp = Math.pow(0.82, dt);
    const R = mobile ? 70 : 100, R2 = R * R;
    for (const bucket of buckets) bucket.length = 0;

    for (let i = 0; i < n; i++) {
      stagePos(A, i, a); stagePos(B, i, b);
      let e;
      if (reduced) e = f < 0.5 ? 0 : 1;
      else {
        const start = 0.12 + (B.x[i] || b[0]) / W * 0.33 + jitter[i] * 0.08;
        e = easeInOutCubic(clamp01((f - start) / 0.42));
      }
      let tx = a[0] + (b[0] - a[0]) * e;
      let ty = a[1] + (b[1] - a[1]) * e;

      if (reduced) { px[i] = tx; py[i] = ty; }
      else {
        tx += Math.sin(time * 0.9 + phase[i]) * 0.7;
        ty += Math.cos(time * 0.7 + phase[i]) * 0.7;
        // Un avión que llega al destino reaparece en el origen sin cruzar el mapa
        const u = e >= 0.5 ? b[2] : a[2];
        if (u >= 0 && Math.abs(u - prevU[i]) > 0.5) { px[i] = tx; py[i] = ty; vx[i] = 0; vy[i] = 0; }
        prevU[i] = u;

        vx[i] = (vx[i] + (tx - px[i]) * 0.07 * dt) * damp;
        vy[i] = (vy[i] + (ty - py[i]) * 0.07 * dt) * damp;
        if (pointer.on) {
          const dx = px[i] - pointer.x, dy = py[i] - pointer.y, d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2), force = (1 - d / R) * 2.6 * dt;
            vx[i] += (dx / d) * force; vy[i] += (dy / d) * force;
          }
        }
        px[i] += vx[i] * dt; py[i] += vy[i] * dt;
      }
      buckets[e < 0.5 ? A.col[i] : B.col[i]].push(i, e < 0.5 ? A.sz[i] : B.sz[i] + (A.sz[i] - B.sz[i]) * (1 - e));
    }
  }

  function draw(dtMs) {
    if (!built) return;
    step(dtMs);
    const colors = document.documentElement.classList.contains("dark") ? PALETTE.dark : PALETTE.light;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    buckets.forEach((bucket, c) => {
      if (!bucket.length) return;
      ctx.fillStyle = colors[c];
      for (let j = 0; j < bucket.length; j += 2) {
        const i = bucket[j], s = bucket[j + 1];
        ctx.fillRect(px[i] - s / 2, py[i] - s / 2, s, s);
      }
    });
  }

  function loop(now) {
    raf = 0;
    const dtMs = last ? now - last : 16.667;
    last = now; time += dtMs / 1000;
    draw(dtMs);
    schedule();
  }
  function schedule() {
    if (reduced || raf || !inView || document.hidden) return;
    raf = requestAnimationFrame(loop);
  }

  // Cursor y dedo apartan las partículas; un toque las dispersa
  function toLocal(e) {
    const r = container.getBoundingClientRect();
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
  }
  const onMove = (e) => { toLocal(e); pointer.on = true; };
  const onDown = (e) => {
    toLocal(e);
    const R = mobile ? 120 : 160;
    for (let i = 0; i < n; i++) {
      const dx = px[i] - pointer.x, dy = py[i] - pointer.y, d = Math.hypot(dx, dy);
      if (d < R && d > 0.1) { const f = (1 - d / R) * 14; vx[i] += (dx / d) * f; vy[i] += (dy / d) * f; }
    }
  };
  const onOff = () => { pointer.on = false; };
  const onUp = (e) => { if (e.pointerType !== "mouse") onOff(); };
  const onVisibility = () => { last = 0; schedule(); };

  if (!reduced) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onOff, { passive: true });
    document.addEventListener("pointerleave", onOff);
    window.addEventListener("blur", onOff);
    document.addEventListener("visibilitychange", onVisibility);
  }

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    last = 0;
    schedule();
  });
  io.observe(section);

  let lastW = 0, lastH = 0;
  const ro = new ResizeObserver(() => {
    const r = container.getBoundingClientRect();
    if (Math.abs(r.width - lastW) > 1 || Math.abs(r.height - lastH) > 120) {
      lastW = r.width; lastH = r.height;
      build();
    }
  });
  ro.observe(container);

  // Con movimiento reducido solo se pinta al cambiar algo, también el tema
  const mo = new MutationObserver(() => { if (reduced) draw(0); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  build();
  document.fonts?.load('700 100px "Space Grotesk"').then(build).catch(() => {});
  schedule();

  return {
    setProgress(v) {
      progress = Math.max(0, Math.min(stages.length - 1 || 2, v));
      if (reduced) draw(0);
    },
    redraw() { if (reduced) draw(0); },
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect(); mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onOff);
      document.removeEventListener("pointerleave", onOff);
      window.removeEventListener("blur", onOff);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
