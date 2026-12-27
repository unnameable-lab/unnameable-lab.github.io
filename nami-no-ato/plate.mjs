import { at, clamp, material, TYPES } from "./model.mjs";

const TAU = 2 * Math.PI;
function randomFor(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
function layerCanvas(w, h, ratio) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w * ratio));
  canvas.height = Math.max(1, Math.round(h * ratio));
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  return { canvas, ctx };
}
function line(g, x1, y1, x2, y2) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
function graph(g, fn, w, h, steps = 155, start = 0, end = 1, move = true) {
  for (let j = 0; j <= steps; j++) {
    const x = start + (end - start) * j / steps;
    if (!j && move) g.moveTo(x * w, fn(x) * h);
    else g.lineTo(x * w, fn(x) * h);
  }
}
function fillBelow(g, fn, w, h, color) {
  g.beginPath(); graph(g, fn, w, h); g.lineTo(w, h); g.lineTo(0, h);
  g.closePath(); g.fillStyle = color; g.fill();
}
function tint(g, w, h, seed, intensity = 1) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 128;
  const tg = tile.getContext("2d");
  const pixels = tg.createImageData(128, 128);
  const r = randomFor(seed);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const light = r() > 0.48;
    pixels.data[i] = light ? 254 : 39;
    pixels.data[i + 1] = light ? 246 : 54;
    pixels.data[i + 2] = light ? 216 : 49;
    pixels.data[i + 3] = r() * 30 * intensity;
  }
  tg.putImageData(pixels, 0, 0);
  g.fillStyle = g.createPattern(tile, "repeat");
  g.fillRect(0, 0, w, h);
}

function backdrop(w, h, dpr) {
  const { canvas, ctx: g } = layerCanvas(w, h, dpr);
  const s = clamp(w / 780, 0.66, 1.35), r = randomFor(901);
  const sky = g.createLinearGradient(0, 0, w * 0.15, h * 0.4);
  sky.addColorStop(0, "#bad2c9"); sky.addColorStop(0.65, "#dce0c9"); sky.addColorStop(1, "#f4dfb5");
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  // Broken, horizontal ink marks give the sky and clouds a woodblock-print grain.
  for (let i = 0; i < 155; i++) {
    const x = r() * w, y = r() * h * 0.31;
    g.strokeStyle = i % 4 ? "rgba(255,248,218,.28)" : "rgba(79,112,104,.13)";
    g.lineWidth = (0.4 + r() * 0.9) * s;
    g.beginPath(); g.moveTo(x, y);
    const len = (0.004 + r() ** 3 * 0.15) * w;
    g.quadraticCurveTo(x + len * 0.5, y - r() * h * 0.004, x + len, y); g.stroke();
  }
  const sx = w * (w < 500 ? 0.345 : 0.253), sy = h * 0.153, sr = Math.min(h * 0.085, w * 0.066);
  g.save(); g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.clip();
  g.fillStyle = "#cd7655"; g.fillRect(sx - sr, sy - sr, 2 * sr, 2 * sr);
  for (let i = 0; i < 28; i++) {
    const yy = sy - sr + r() * sr * 2, xx = sx - sr + r() * sr * 1.45;
    g.strokeStyle = i % 4 ? "rgba(247,204,157,.38)" : "rgba(239,213,164,.78)";
    g.lineWidth = (0.35 + r() * 0.8) * s; line(g, xx, yy, xx + r() * sr * 1.3, yy);
  }
  g.restore();
  for (let i = 0; i < 3; i++) {
    const hy = h * (0.095 + i * 0.055), cx = w * [0.63, 0.035, 0.43][i];
    for (let j = 0; j < 4; j++) {
      const yy = hy + j * 2 * s, len = w * (0.11 + r() * 0.10);
      g.strokeStyle = "rgba(255,242,207,.69)"; g.lineWidth = (0.6 + r() * 1.1) * s;
      g.beginPath(); g.moveTo(cx + w * 0.015 * j, yy); g.bezierCurveTo(cx + len * 0.25, yy - 2 * s, cx + len * 0.6, yy + s, cx + len, yy); g.stroke();
    }
  }
  const mountains = (x, k) => {
    const distance = k ? 0.035 : 0.075;
    const crest = Math.max(0, 0.75 * Math.exp(-1 * ((x - 0.68) / 0.145) ** 2)
      + 0.94 * Math.exp(-1 * ((x - 1.01) / 0.16) ** 2) + 0.39 * Math.exp(-1 * ((x - 0.04) / 0.11) ** 2));
    const detail = 0.64 + 0.16 * Math.sin(38 * x + k * 2) + 0.12 * Math.sin(84 * x) + 0.055 * Math.cos(151 * x);
    return 0.297 + k * 0.010 - distance * crest * detail - 0.004 * Math.sin(18 * x + k);
  };
  for (let k = 0; k < 2; k++) {
    fillBelow(g, x => mountains(x, k), w, h, k ? "#93ada0" : "#b1c4b1");
    g.lineWidth = 0.65 * s; g.strokeStyle = k ? "rgba(82,119,110,.32)" : "rgba(84,123,105,.22)";
    for (let i = 0; i < 140; i++) {
      const x = r(), y = mountains(x, k), d = 0.003 + 0.012 * r();
      g.beginPath(); g.moveTo(w * x, y * h + 1);
      g.quadraticCurveTo(w * (x - d * 0.7), (y + d * 1.2) * h, w * (x - d), (y + d * 1.7) * h); g.stroke();
    }
  }
  const horizon = 0.311, sea = g.createLinearGradient(0, h * horizon, 0, h * 0.52);
  sea.addColorStop(0, "#91b9af"); sea.addColorStop(0.26, "#71a69c");
  sea.addColorStop(0.80, "#4f918c"); sea.addColorStop(1, "#528c83");
  g.fillStyle = sea; g.fillRect(0, h * horizon, w, h * (1 - horizon));
  g.strokeStyle = "#ebdfbe"; g.lineWidth = 1.1 * s; line(g, 0, h * horizon, w, h * horizon);
  for (let i = 0; i < 400; i++) {
    const x = r(), t = r() ** 1.5, y = (horizon + 0.215 * t) * h;
    const len = (0.003 + t * 0.018 + r() ** 3 * 0.10) * w;
    g.strokeStyle = i % 5 < 3 ? "rgba(227,233,203,.68)" : "rgba(57,112,106,.35)";
    g.lineWidth = (0.3 + 0.65 * t) * s;
    g.beginPath(); g.moveTo(x * w, y);
    g.bezierCurveTo(x * w + len * 0.30, y - (1 + 1.1 * t) * s, x * w + len * 0.62, y + s, x * w + len, y - s * 0.8); g.stroke();
  }
  // A narrow reflection ties the low sun to the distant sea plane.
  g.lineWidth = 0.9 * s;
  for (let i = 0; i < 67; i++) {
    const t = r(), xx = sx + (r() - 0.5) * (0.019 + t * 0.12) * w;
    const yy = (horizon + 0.10 * t) * h;
    g.strokeStyle = "rgba(246,216,164," + (0.23 + r() * 0.32) + ")";
    line(g, xx, yy, xx + (0.003 + r() * 0.023) * w, yy);
  }
  // Three distant shorebirds, each drawn with a pair of tapering wings.
  for (const [x, y, size] of [[0.534, 0.126, 1], [0.566, 0.111, 0.72], [0.585, 0.137, 0.53]]) {
    const bx = x * w, by = y * h, b = size * 8 * s;
    g.strokeStyle = "#456660"; g.lineWidth = 1.05 * s;
    g.beginPath(); g.moveTo(bx - b, by - b * 0.28);
    g.quadraticCurveTo(bx - b * 0.25, by - b * 0.47, bx, by);
    g.quadraticCurveTo(bx + b * 0.45, by - b * 0.55, bx + b, by - b * 0.40); g.stroke();
  }
  tint(g, w, h, 354, 0.74);
  return canvas;
}

function paintBand(g, band, w, h, s, seed) {
  const upper = x => at(band.top, x), lower = x => at(band.bottom, x);
  g.save(); g.beginPath(); graph(g, upper, w, h, 180);
  graph(g, lower, w, h, 180, 1, 0, false); g.closePath();
  g.fillStyle = band.color; g.fill(); g.clip();
  const r = randomFor(seed), dark = band.ink;
  const coarse = band.texture === "gravel", fine = band.texture === "fine";
  // Marks follow the local bedding so the print texture reads as a material.
  const curves = fine ? 9 : coarse ? 6 : 17;
  for (let j = 0; j < curves; j++) {
    const p = (j + 0.2 + r() * 0.66) / curves;
    const phase = r() * TAU;
    g.beginPath();
    graph(g, x => {
      const a = upper(x), b = lower(x), thickness = b - a;
      const angle = band.texture === "cross" ? x * 49 - p * 11 : x * 25;
      return a + thickness * (p + Math.sin(angle + phase) * (coarse ? 0.07 : 0.037));
    }, w, h, 150);
    g.strokeStyle = j % 3 ? dark : "#ffedc7";
    g.globalAlpha = j % 3 ? 0.30 : 0.60; g.lineWidth = (j % 4 ? 0.65 : 1.25) * s;
    if (j % 3 === 1) g.setLineDash([1.5 * s, 2.5 * s, 9 * s, 3 * s]);
    g.stroke(); g.setLineDash([]);
  }
  const count = Math.round((band.event ? 470 : 1500) * (w / 820) * (coarse ? 1.15 : 1));
  const palettes = [dark, "#f5dfb1", "#53695f", "#bc7953"];
  for (let i = 0; i < count; i++) {
    const x = r(), top = upper(x), thickness = lower(x) - top;
    const y = top + r() * thickness;
    if (thickness < 0.001 || y > 1.003) continue;
    const grain = (coarse ? 0.40 + r() ** 3 * 2.60 : 0.27 + r() ** 3 * 1.20) * s;
    g.globalAlpha = 0.34 + r() * 0.47; g.fillStyle = palettes[i % palettes.length];
    if (grain < 1.3 * s) g.fillRect(x * w, y * h, grain * (fine ? 1.7 : 1.3), grain * 0.76);
    else {
      g.beginPath(); g.ellipse(x * w, y * h, grain * 1.5, grain * 0.64, (r() - 0.5) * 0.7, 0, TAU); g.fill();
    }
  }
  g.restore();
  g.beginPath(); graph(g, upper, w, h, 180);
  g.lineWidth = (band.event ? 0.62 : 0.85) * s; g.strokeStyle = dark; g.globalAlpha = 0.48;
  // Do not draw a continuous ink line where a deposited layer has pinched out.
  if (!band.event) g.stroke();
  g.globalAlpha = 1;
}

function terrain(beach, w, h, dpr) {
  const { canvas, ctx: g } = layerCanvas(w, h, dpr);
  const s = clamp(w / 800, 0.64, 1.40), r = randomFor(30429);
  const top = x => at(beach.strata[0].top, x);
  const relief = x => clamp((x - 0.62) * 5.3, 0, 1)
    * (0.021 + 0.008 * Math.cos(x * 42) + 0.003 * Math.cos(x * 103));
  const ridge = x => top(x) - relief(x);
  fillBelow(g, ridge, w, h, "#e1c894");
  g.lineWidth = 0.85 * s; g.strokeStyle = "rgba(125,119,77,.5)";
  for (let i = 0; i < 1200; i++) {
    const x = 0.59 + r() * 0.41, y = ridge(x) + r() * relief(x);
    const length = (0.001 + r() ** 2 * 0.016) * w;
    g.strokeStyle = i % 3 ? "rgba(131,125,83,.37)" : "rgba(244,223,174,.8)";
    line(g, x * w, y * h, x * w + length, y * h - s * (0.3 + r() * 0.6));
  }
  for (let group = 0; group < 70; group++) {
    const gx = 0.69 + 0.33 * r(), gy = ridge(gx) + r() * relief(gx) * 0.85;
    const size = (0.004 + 0.023 * r() ** 2) * h;
    for (let j = 0; j < 5; j++) {
      const dx = (r() - 0.2) * size * 1.04, dy = (0.3 + r() * 0.85) * size;
      g.strokeStyle = j % 2 ? "#85814f" : "#6e7956";
      g.lineWidth = (0.55 + r() * 0.42) * s;
      g.beginPath(); g.moveTo(gx * w, gy * h);
      g.quadraticCurveTo(gx * w + dx * 0.45, gy * h - dy * 0.8, gx * w + dx, gy * h - dy); g.stroke();
    }
  }
  for (let i = beach.strata.length - 1; i >= 0; i--) {
    const layer = beach.strata[i];
    const seed = layer.event ? layer.event * 631 + 11 : 269 + Number(layer.key.slice(4)) * 617;
    paintBand(g, layer, w, h, s, seed);
  }
  g.beginPath(); graph(g, top, w, h, 180);
  g.strokeStyle = "#f2d9a5"; g.lineWidth = 2.3 * s; g.stroke();
  g.save(); g.beginPath(); graph(g, top, w, h, 180); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.clip();
  tint(g, w, h, 3177, 1.25); g.restore();
  return canvas;
}

function waveGeometry(time, event) {
  const p = event?.progress || 0, w = event ? TYPES[event.kind] : null;
  const attack = Math.min(1, p / 0.68);
  const front = w ? -0.10 + (w.reach + 0.10) * (1 - (1 - attack) ** 1.26) - Math.max(0, p - 0.68) * 0.49 : -0.5;
  const amplitude = w ? w.lift * Math.sin(Math.PI * p) ** 0.78 : 0;
  const width = w ? 0.062 + w.lift * 0.24 : 0.07;
  const profile = x => {
    const phase = x * 29 - time * 1.19;
    const roll = 0.008 * Math.sin(phase) - 0.014 * Math.max(0, Math.cos(phase + 0.42)) ** 5;
    const pulse = amplitude * Math.exp(-0.6 * ((x - front) / width) ** 2);
    const trough = amplitude * 0.27 * Math.exp(-1 * ((x - (front - width * 1.7)) / width) ** 2);
    return 0.477 + roll + 0.0035 * Math.cos(x * 59 - time * 2.1) - pulse + trough;
  };
  return { profile, front, amplitude };
}

function water(g, w, h, time, waveEvent) {
  const s = clamp(w / 800, 0.66, 1.4), { profile, front, amplitude } = waveGeometry(time, waveEvent);
  const body = g.createLinearGradient(0, h * 0.39, 0, h * 0.78);
  body.addColorStop(0, "#8ec1b1"); body.addColorStop(0.23, "#64a397"); body.addColorStop(0.69, "#397e79"); body.addColorStop(1, "#326a69");
  g.save(); g.beginPath(); graph(g, profile, w, h, 175); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fillStyle = body; g.fill(); g.clip();
  const r = randomFor(931);
  for (let i = 0; i < 72; i++) {
    const depth = (i + 1) / 73, start = r() * 0.76 - 0.12;
    const len = 0.035 + r() ** 2 * 0.35, ph = r() * TAU, y0 = depth * 0.34;
    g.beginPath();
    graph(g, x => 0.477 + y0 + (profile(x) - 0.477) * Math.exp(-depth * 3.8)
      + 0.0042 * Math.sin(x * 29 + ph - time * (0.2 + 0.25 * depth)),
      w, h, 38, start, start + len);
    g.strokeStyle = i % 3 ? "rgba(207,226,194,.39)" : "rgba(31,99,94,.38)";
    g.lineWidth = (i % 9 ? 0.75 : 1.45) * s; g.stroke();
  }
  for (let i = 0; i < 150; i++) {
    const xx = r(), yy = r(), x = xx * 0.77 + 0.002 * Math.sin(time * 0.7 + i);
    const y = profile(x) + yy * 0.31 + 0.003 * Math.cos(time * 0.5 + i);
    g.fillStyle = i % 4 ? "rgba(225,228,191,.45)" : "rgba(37,99,89,.44)";
    g.fillRect(x * w, y * h, (0.65 + r() * 1.65) * s, (0.55 + r()) * s);
  }
  g.restore();
  g.beginPath(); graph(g, profile, w, h, 175); g.strokeStyle = "#e6e9ca"; g.lineWidth = 2 * s; g.stroke();
  for (let k = 0; k < 7; k++) {
    const crest = ((time * 0.041 + k * 0.215 + 1) % 1.38) - 0.18;
    g.beginPath(); graph(g, x => profile(x) - 0.003 - 0.002 * Math.cos(100 * x), w, h, 14, crest - 0.019, crest + 0.032);
    g.strokeStyle = "rgba(253,244,209,.84)"; g.lineWidth = 2 * s; g.stroke();
  }
  if (waveEvent && amplitude > 0.012) {
    for (let j = 0; j < 3; j++) {
      g.beginPath();
      graph(g, x => profile(x) - 0.003 * j + 0.0015 * Math.sin(350 * x + j), w, h, 34, front - 0.05 + 0.01 * j, front + 0.035);
      g.strokeStyle = j ? "rgba(246,239,201,.68)" : "#f6edcc"; g.lineWidth = (2.5 - j * 0.5) * s; g.stroke();
    }
  }
}
function movingSand(g, beach, w, h, waveEvent) {
  if (!waveEvent) return;
  const { progress: p, kind } = waveEvent, type = TYPES[kind], r = randomFor(723);
  const dir = p < 0.70 ? 1 : -1;
  const energy = Math.sin(Math.PI * p), head = waveGeometry(0, waveEvent).front;
  for (let i = 0; i < (kind === "storm" ? 155 : 90); i++) {
    const x = head + (r() - 0.60) * 0.24;
    const hop = (0.007 + r() ** 2 * 0.070) * energy;
    const y = at(beach.strata[0].top, x) - hop * Math.abs(Math.sin(p * 14 + i));
    if (x < 0 || x > 1 || y > 1) continue;
    g.strokeStyle = i % 3 ? type.color : "#eaddb8"; g.globalAlpha = energy * 0.88;
    g.lineWidth = (0.8 + r() * 0.95) * clamp(w / 800, 0.7, 1.45);
    line(g, x * w, y * h, (x + dir * 0.0035) * w, (y - 0.0009) * h);
  }
  g.globalAlpha = 1;
}

export class BeachPlate {
  constructor(canvas, beach) {
    this.canvas = canvas;
    this.beach = beach;
    this.w = this.h = 0;
    this.pending = null;
    this.resize();
  }
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width)), h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === this.w && h === this.h && dpr === this.ratio) return;
    this.w = w; this.h = h; this.ratio = dpr;
    this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
    this.ctx = this.canvas.getContext("2d", { alpha: false });
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.mix = layerCanvas(w, h, dpr);
    this.back = backdrop(w, h, dpr); this.sand = terrain(this.beach, w, h, dpr);
    if (this.pending) this.nextSand = terrain(this.pending, w, h, dpr);
  }
  prepare(beach) {
    this.pending = beach; this.nextSand = terrain(beach, this.w, this.h, this.ratio);
  }
  commit() {
    if (!this.pending) return;
    this.beach = this.pending; this.sand = this.nextSand; this.pending = this.nextSand = null;
  }
  draw(time, event) {
    const { ctx: g, w, h } = this;
    g.drawImage(this.back, 0, 0, w, h);
    water(g, w, h, time, event);
    const transition = event && this.pending ? clamp((event.progress - 0.36) / 0.48, 0, 1) : 0;
    if (transition < 1) g.drawImage(this.sand, 0, 0, w, h);
    if (transition > 0) {
      // Compose the new beach apart, then let it in behind a soft edge.
      // Water is repainted there wherever the new surface has been eroded.
      const soft = 0.12, edge = transition * (2 - transition) * (1 + soft);
      const m = this.mix.ctx;
      m.globalCompositeOperation = "source-over";
      m.drawImage(this.back, 0, 0, w, h); water(m, w, h, time, event);
      m.drawImage(this.nextSand, 0, 0, w, h);
      const fade = m.createLinearGradient((edge - soft) * w, 0, edge * w, 0);
      fade.addColorStop(0, "rgba(0,0,0,1)"); fade.addColorStop(1, "rgba(0,0,0,0)");
      m.globalCompositeOperation = "destination-in"; m.fillStyle = fade; m.fillRect(0, 0, w, h);
      g.drawImage(this.mix.canvas, 0, 0, w, h);
    }
    movingSand(g, transition > 0.7 && this.pending ? this.pending : this.beach, w, h, event);
  }
}

export function drawCore(canvas, core) {
  const rect = canvas.getBoundingClientRect();
  const w = rect.width || 65, h = rect.height || 160;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  const g = canvas.getContext("2d"); g.scale(dpr, dpr);
  const r = randomFor(4881 + core.id), x0 = w * 0.18, ww = w * 0.64, y0 = h * 0.045, hh = h * 0.91;
  g.save(); g.beginPath(); g.roundRect(x0, y0, ww, hh, [1.5, 1.5, ww * 0.18, ww * 0.18]); g.clip();
  let y = y0;
  for (const band of core.bands) {
    const mat = material(band.key), size = hh * band.depth;
    g.fillStyle = mat.color; g.fillRect(x0, y, ww, size + 0.45);
    g.fillStyle = mat.ink;
    for (let i = 0; i < size * ww * 0.23; i++) {
      g.globalAlpha = 0.28 + r() * 0.58; const xx = r(), yy = r();
      const len = (mat.texture === "lined" ? 0.04 + r() * 0.20 : 0.015 + r() * 0.045) * ww;
      g.fillRect(x0 + xx * ww, y + yy * size, len, Math.min(size, 0.36 + r() * 0.9));
    }
    g.globalAlpha = 1;
    y += size;
  }
  const glass = g.createLinearGradient(x0, 0, x0 + ww, 0);
  glass.addColorStop(0, "rgba(23,59,56,.28)"); glass.addColorStop(0.16, "rgba(255,253,225,.22)");
  glass.addColorStop(0.36, "rgba(255,250,218,.05)"); glass.addColorStop(0.77, "rgba(0,0,0,0)");
  glass.addColorStop(1, "rgba(26,55,51,.26)"); g.fillStyle = glass; g.fillRect(x0, y0, ww, hh); g.restore();
  g.strokeStyle = "#727d6c"; g.lineWidth = 0.9;
  g.beginPath(); g.roundRect(x0, y0, ww, hh, [1.5, 1.5, ww * 0.18, ww * 0.18]); g.stroke();
  g.strokeStyle = "rgba(255,255,241,.8)"; line(g, x0 + ww * 0.15, y0 + 2, x0 + ww * 0.15, y0 + hh - 4);
  g.strokeStyle = "#939b89"; g.lineWidth = 0.7;
  for (let i = 0; i <= 10; i++) {
    const yy = y0 + hh * i / 10; line(g, x0 + ww + 3, yy, x0 + ww + (i % 5 ? 5 : 9), yy);
  }
  const added = core.bands.reduce((sum, b) => sum + (b.event ? b.depth : 0), 0);
  if (added < 1 - 0.00001) {
    const contact = y0 + hh * added;
    g.lineWidth = 2; g.strokeStyle = "#fff5d5"; line(g, x0 - 3, contact, x0 + ww + 3, contact);
    g.lineWidth = 1.2; g.setLineDash([3, 2]); g.strokeStyle = "#344e46";
    line(g, x0 - 3, contact, x0 + ww + 3, contact); g.setLineDash([]);
  }
}
