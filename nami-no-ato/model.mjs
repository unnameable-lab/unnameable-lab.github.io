// All elevations are fractions of the drawing height, measured down from the sky.
// A column in the landscape and a core taken there use the same layer boundaries.
export const COLUMNS = 181;
export const CORE_DEPTH = 0.205;
// How far the berm may build above the old sand, and the steepest slope sand can hold.
const MAX_BUILD = 0.12, REPOSE = 1.5;
export const TYPES = Object.freeze({
  ripple: { name: "さざ波", color: "#f0d8a1", ink: "#8b754f", texture: "fine",
    center: 0.50, width: 0.128, deposit: 0.016, scour: 0.0018, reach: 0.68, lift: 0.036 },
  swell: { name: "うねり", color: "#86aaa0", ink: "#3f6b63", texture: "lined",
    center: 0.60, width: 0.161, deposit: 0.026, scour: 0.0060, reach: 0.81, lift: 0.079 },
  storm: { name: "大波", color: "#ba6748", ink: "#78482f", texture: "gravel",
    center: 0.69, width: 0.181, deposit: 0.042, scour: 0.0190, reach: 0.95, lift: 0.135 }
});

// The inherited beach is visible even before the visitor sends a wave.
export const BED = [
  { name: "淡い表砂", color: "#dcb47e", ink: "#957650", texture: "fine" },
  { name: "黒砂の薄層", color: "#6b7770", ink: "#405452", texture: "lined" },
  { name: "黄褐色の砂", color: "#c59462", ink: "#89623f", texture: "cross" },
  { name: "青灰色の砂", color: "#849486", ink: "#546c61", texture: "lined" },
  { name: "錆色の砂礫", color: "#ad7455", ink: "#734a3d", texture: "gravel" },
  { name: "細砂の縞", color: "#d2ad79", ink: "#94785c", texture: "cross" },
  { name: "深部の砂礫", color: "#687d76", ink: "#394d4b", texture: "gravel" }
];

export const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export function at(values, x) {
  const index = clamp(x, 0, 1) * (values.length - 1);
  const a = Math.floor(index);
  return values[a] + (values[Math.min(a + 1, values.length - 1)] - values[a]) * (index - a);
}
function curve(fn) {
  return Float64Array.from({ length: COLUMNS }, (_, i) => fn(i / (COLUMNS - 1), i));
}
const gaussian = (distance, width) => Math.exp(-0.5 * (distance / width) ** 2);
const ease = x => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

// Sand steeper than the angle of repose slides away (elevation grows downward).
function settle(top) {
  const out = Float64Array.from(top), step = REPOSE / (COLUMNS - 1);
  for (let i = 1; i < out.length; i++) out[i] = Math.max(out[i], out[i - 1] - step);
  for (let i = out.length - 2; i >= 0; i--) out[i] = Math.max(out[i], out[i + 1] - step);
  return out;
}

export function createBeach() {
  const surface = curve(x => 0.727 - 0.368 * ease((x - 0.12) / 0.70)
    - 0.021 * gaussian(x - 0.80, 0.085) + 0.010 * Math.sin(13 * x + 0.6)
    + 0.004 * Math.sin(34 * x + 0.4) + 0.002 * Math.cos(58 * x));
  let top = surface;
  const strata = BED.map((material, k) => {
    const thickness = [0.039, 0.014, 0.071, 0.044, 0.095, 0.066][k] || 0;
    const bottom = curve((x, i) => k === BED.length - 1 ? 1.28 :
      top[i] + thickness * (0.91 + 0.34 * Math.sin(11 * x + k * 1.7)
        + 0.14 * Math.cos(24 * x - k * 0.9) + 0.12 * Math.sin(4 * x + 0.4)));
    const band = { ...material, key: "bed-" + k, event: 0, top, bottom };
    top = bottom;
    return band;
  });
  return { count: 0, strata };
}

export function sendWave(beach, kind) {
  const wave = TYPES[kind];
  if (!wave) throw new RangeError("Unknown wave");
  const event = beach.count + 1;
  const oldTop = beach.strata[0].top;
  const center = wave.center + 0.013 * Math.sin(event * 2.19);
  const deposit = curve(x => {
    const envelope = gaussian(x - center, wave.width) * ease((x - 0.16) / 0.12)
      * ease((wave.reach + 0.04 - x) / 0.075);
    const ripples = 0.93 + 0.13 * Math.sin(x * 30 + event) + 0.08 * Math.cos(x * 57 - event);
    const depth = wave.deposit * envelope * ripples;
    return depth > 0.0011 ? depth : 0;
  });
  const inheritedReference = beach.strata.find(layer => layer.key === "bed-0").bottom;
  const cutTop = curve((x, i) => {
    // Scour is stronger seaward of the deposit. The berm also sheds excess sand near its crest.
    const scour = wave.scour * gaussian(x - (center - 0.18), wave.width * 0.74);
    const overflow = oldTop[i] - deposit[i] - (inheritedReference[i] - MAX_BUILD);
    const cut = Math.max(scour, -overflow);
    return Math.min(inheritedReference[i] - 0.002, oldTop[i] + cut);
  });
  const settled = settle(curve((_, i) => cutTop[i] - deposit[i]));
  const top = curve((_, i) => Math.min(settled[i], inheritedReference[i] - 0.002));
  const erodedTop = curve((_, i) => Math.max(cutTop[i], top[i]));
  const remaining = [];
  for (const original of beach.strata) {
    // Collapse fully eroded layers onto the same cut. Their contacts must still
    // meet when a core falls between two columns at a layer's pinch-out.
    const upper = curve((_, i) => Math.max(original.top[i], erodedTop[i]));
    const lower = curve((_, i) => Math.max(original.bottom[i], erodedTop[i]));
    if (original.event && !upper.some((v, i) => lower[i] - v > 0.00000001)) continue;
    remaining.push({ ...original, top: upper, bottom: lower });
  }
  return { count: event, strata: [
    { name: wave.name, color: wave.color, ink: wave.ink, texture: wave.texture,
      key: kind, event, top, bottom: erodedTop }, ...remaining
  ] };
}

export function takeCore(beach, x, id) {
  const position = clamp(x, 0, 1);
  const surface = at(beach.strata[0].top, position);
  const end = surface + CORE_DEPTH;
  const bands = [];
  for (const layer of beach.strata) {
    const top = Math.max(surface, at(layer.top, position));
    const bottom = Math.min(end, at(layer.bottom, position));
    if (bottom <= top + 0.000001) continue;
    bands.push({ key: layer.key, event: layer.event, depth: (bottom - top) / CORE_DEPTH });
    if (bottom >= end - 0.000001) break;
  }
  return { id, position: Math.round(position * 100), waves: beach.count, bands };
}

export function material(key) {
  return Object.hasOwn(TYPES, key) ? TYPES[key] : BED[Number(key.slice(4))];
}

// Only traces substantial enough to be distinguishable count as readable.
export function readableBands(core) {
  return core.bands.filter(band => band.event && band.depth >= 0.007);
}
