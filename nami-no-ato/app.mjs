import { BED, TYPES, clamp, createBeach, sendWave, takeCore, material, readableBands } from "./model.mjs";
import { BeachPlate, drawCore } from "./plate.mjs";

const byId = id => document.getElementById(id);
const key = "unnameable.berm.wave-traces.v1";
const short = { ripple: "r", swell: "u", storm: "b" };
const kindFor = { r: "ripple", u: "swell", b: "storm" };
const validMaterials = new Set([...Object.keys(TYPES), ...BED.map((_, i) => "bed-" + i)]);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const formatId = id => String(id).padStart(2, "0");
function validCore(c) {
  return c && Number.isSafeInteger(c.id) && c.id > 0 && Number.isInteger(c.position)
    && c.position >= 0 && c.position <= 100 && Number.isSafeInteger(c.waves) && c.waves >= 0
    && Array.isArray(c.bands) && c.bands.length > 0 && c.bands.every(b => b && validMaterials.has(b.key)
      && Number.isSafeInteger(b.event) && b.event >= 0 && Number.isFinite(b.depth) && b.depth > 0 && b.depth <= 1.00001);
}
let history = "", cores = [], position = 64, kind = "storm", beach = createBeach();
let saveFailed = false;
// Keep each specimen in its own entry, so collecting in two open tabs cannot
// overwrite either sample when one tab updates the experiment controls.
const samplePrefix = key + "/core/", records = new Map(), pendingRecords = new Set();
function orderCores() {
  const ordered = [...records.entries()].sort((a, b) => a[1].created - b[1].created || a[0].localeCompare(b[0]));
  // A specimen keeps its number after others are discarded. Two tabs may have
  // handed out the same number, so the later one moves on to the next free one.
  const used = new Set();
  cores = ordered.map(([uid, record]) => {
    let id = record.core.id; while (used.has(id)) id++;
    used.add(id); return { ...record.core, uid, id };
  }).reverse();
}
function acceptRecord(uid, json) {
  try {
    const record = JSON.parse(json);
    if (!record || !Number.isFinite(record.created) || !validCore(record.core)) return;
    records.set(uid, record);
  } catch { /* A damaged record does not prevent opening the rest of the notebook. */ }
}
try {
  const saved = JSON.parse(localStorage.getItem(key) || "null");
  if (saved) {
    if (Array.isArray(saved.cores)) {
      for (const core of saved.cores.filter(validCore)) {
        const uid = "legacy-" + core.id;
        records.set(uid, { created: core.id, core }); pendingRecords.add(uid);
      }
    }
    if (Number.isInteger(saved.position)) position = clamp(saved.position, 0, 100);
    if (Object.hasOwn(TYPES, saved.kind)) kind = saved.kind;
    if (typeof saved.history === "string" && /^[rub]*$/.test(saved.history)) {
      history = saved.history;
      for (const code of history) beach = sendWave(beach, kindFor[code]);
    }
  }
  for (let i = 0; i < localStorage.length; i++) {
    const entry = localStorage.key(i);
    if (entry?.startsWith(samplePrefix)) acceptRecord(entry.slice(samplePrefix.length), localStorage.getItem(entry));
  }
} catch { saveFailed = true; }
orderCores();
function persist() {
  try {
    for (const uid of pendingRecords) {
      localStorage.setItem(samplePrefix + uid, JSON.stringify(records.get(uid)));
      pendingRecords.delete(uid);
    }
    localStorage.setItem(key, JSON.stringify({ history, position, kind }));
    saveFailed = false;
  } catch { saveFailed = true; }
  updateStorageNote();
}
function updateStorageNote() {
  const note = byId("storage-note");
  note.hidden = !saveFailed && !cores.length;
  note.textContent = saveFailed
    ? "このブラウザには保存できません。開いている間は標本を見比べられます。"
    : "このブラウザに保存されています。";
}
const scene = byId("scene"), slider = byId("position"), marker = byId("marker");
const plate = new BeachPlate(byId("beach"), beach);
let active = null, frameId = 0, lastPaint = -Infinity, visible = true;
const startedAt = performance.now();
function draw(now) {
  frameId = 0;
  const playing = !reduced.matches && visible && !document.hidden;
  if (now - lastPaint >= (active ? 1000 / 35 : 1000 / 24) || !playing) {
    const elapsed = reduced.matches ? 0 : (now - startedAt) / 1000;
    const event = active ? { kind: active.kind, progress: clamp((now - active.start) / active.duration, 0, 1) } : null;
    plate.draw(elapsed, event);
    lastPaint = now;
  }
  if (playing) requestDraw();
}
function requestDraw(force = false) {
  if (force) lastPaint = -Infinity;
  if (!frameId) frameId = requestAnimationFrame(draw);
}
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestDraw(true);
  }, { rootMargin: "80px" }).observe(scene);
}
if ("ResizeObserver" in window) {
  new ResizeObserver(() => { plate.resize(); requestDraw(true); }).observe(scene);
} else {
  window.addEventListener("resize", () => { plate.resize(); requestDraw(true); });
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) requestDraw(true); });
reduced.addEventListener?.("change", () => requestDraw(true));
requestDraw(true);

function drawWaveIcons() {
  for (const box of document.querySelectorAll("[data-icon]")) {
    const c = document.createElement("canvas"); c.width = 100; c.height = 48; box.replaceChildren(c);
    const g = c.getContext("2d"); g.scale(2, 2); g.lineCap = g.lineJoin = "round";
    const icon = box.dataset.icon;
    g.strokeStyle = "#466f66"; g.fillStyle = { ripple: "#cbb381", swell: "#83a69a", storm: "#bd795b" }[icon];
    g.beginPath(); g.moveTo(1, 16);
    if (icon === "ripple") {
      g.bezierCurveTo(8, 16, 10, 10, 15, 11); g.bezierCurveTo(21, 12, 20, 16, 25, 16);
      g.bezierCurveTo(32, 16, 33, 10, 38, 11); g.bezierCurveTo(42, 12, 44, 15, 49, 15);
    } else if (icon === "swell") {
      g.bezierCurveTo(11, 16, 16, 4, 24, 5); g.bezierCurveTo(32, 5, 31, 16, 40, 16);
      g.bezierCurveTo(44, 16, 46, 14, 49, 13);
    } else {
      g.bezierCurveTo(13, 16, 17, 9, 23, 5); g.bezierCurveTo(28, 1, 35, 0.5, 38, 5);
      g.bezierCurveTo(34, 3, 30, 5, 32, 9); g.bezierCurveTo(34, 15, 42, 16, 49, 14);
    }
    g.lineWidth = 1; g.stroke(); g.lineTo(49, 19); g.lineTo(1, 19); g.closePath(); g.globalAlpha = 0.75; g.fill();
    g.globalAlpha = 1; g.lineWidth = 0.75;
    g.beginPath(); g.moveTo(1, 21); g.bezierCurveTo(13, 22, 29, 19, 48, 21); g.stroke();
  }
}
drawWaveIcons();
document.querySelector('input[name="wave"][value="' + kind + '"]').checked = true;
byId("wave-choices").addEventListener("change", e => {
  if (Object.hasOwn(TYPES, e.target.value)) { kind = e.target.value; persist(); }
});
function setPosition(n) {
  position = clamp(Math.round(n), 0, 100); slider.value = String(position);
  slider.setAttribute("aria-valuetext", "沖から " + position + " パーセント");
  byId("position-value").textContent = position + " %";
  marker.style.setProperty("--x", position + "%");
}
setPosition(position);
slider.addEventListener("input", () => setPosition(Number(slider.value)));
slider.addEventListener("change", persist);
let drag = null;
function positionFromPointer(e) {
  const bounds = scene.getBoundingClientRect();
  setPosition(100 * (e.clientX - bounds.left) / bounds.width);
}
scene.addEventListener("pointerdown", e => {
  if (!e.isPrimary || e.button !== 0) return;
  drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, horizontal: false };
  if (e.pointerType === "mouse") { positionFromPointer(e); drag.horizontal = true; }
  scene.setPointerCapture(e.pointerId);
});
scene.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = Math.abs(e.clientX - drag.startX), dy = Math.abs(e.clientY - drag.startY);
  if (!drag.horizontal && dx > 5 && dx > dy * 1.15) drag.horizontal = true;
  if (drag.horizontal) positionFromPointer(e);
});
scene.addEventListener("pointerup", e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (drag.horizontal || Math.abs(e.clientY - drag.startY) < 8) positionFromPointer(e);
  drag = null; persist();
});
scene.addEventListener("pointercancel", () => { drag = null; });

function updateControls(message) {
  byId("send").disabled = Boolean(active); byId("sample").disabled = Boolean(active);
  byId("send-label").textContent = active ? "波が通過中…" : "波を送る";
  byId("reset").disabled = Boolean(active) || beach.count === 0;
  byId("wave-count").textContent = String(beach.count);
  if (message) byId("status").textContent = message;
}
function finishWave(token) {
  if (active !== token) return;
  plate.commit(); beach = plate.beach; history += short[token.kind]; active = null;
  updateControls(TYPES[token.kind].name + "が引きました。砂を採れます。");
  persist(); requestDraw(true);
}
byId("send").addEventListener("click", () => {
  if (active) return;
  const choice = kind;
  plate.prepare(sendWave(beach, choice));
  const token = { kind: choice, start: performance.now(), duration: reduced.matches ? 1 : 2080 };
  active = token; updateControls(TYPES[choice].name + "が浜に向かっています。");
  requestDraw(true); setTimeout(() => finishWave(token), token.duration);
});

function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
  });
  for (const button of dialog.querySelectorAll("[data-close]")) button.addEventListener("click", () => dialog.close());
}
byId("open-guide").addEventListener("click", () => openDialog(byId("guide-dialog")));
byId("reset").addEventListener("click", () => { if (!active) openDialog(byId("reset-dialog")); });
byId("confirm-reset").addEventListener("click", () => {
  if (active) return;
  beach = createBeach(); history = ""; plate.prepare(beach); plate.commit();
  byId("reset-dialog").close(); updateControls("砂をならしました。次の波を選べます。");
  persist(); requestDraw(true);
});
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
let currentCore = null;
function openCore(core) {
  currentCore = core;
  byId("detail-title").textContent = "砂の標本 " + formatId(core.id);
  byId("detail-meta").textContent = "沖から " + core.position + " % の位置　·　" + core.waves + " 回の波のあと";
  byId("answer").hidden = true; byId("answer").textContent = "";
  for (const b of byId("quiz-actions").querySelectorAll("button")) b.setAttribute("aria-pressed", "false");
  const readable = readableBands(core);
  const list = byId("layer-list"); list.replaceChildren();
  for (const band of core.bands) {
    if (band.event && !readable.includes(band)) continue;
    const mat = material(band.key), item = el("li");
    const swatch = el("i", undefined, "swatch"); swatch.style.background = mat.color; swatch.setAttribute("aria-hidden", "true");
    item.append(swatch, document.createTextNode(band.event ? "第" + band.event + "波 · " + mat.name : "実験前 · " + mat.name)); list.append(item);
  }
  byId("layer-record").open = false;
  byId("discard").textContent = "この標本を捨てる"; byId("discard").dataset.armed = "";
  const grainNames = { ripple: "淡黄の細い縞", swell: "青緑の縞", storm: "赤茶の筋" };
  const added = readable.map(b => grainNames[b.key]);
  const inherited = core.bands.filter(b => !b.event).map(b => material(b.key).name);
  const c = byId("detail-core"); c.setAttribute("aria-label", "表面から下へ、" +
    [...added, "実験前の砂との境目", ...inherited].join("、"));
  openDialog(byId("sample-dialog")); drawCore(c, core);
}
byId("back-to-experiment").addEventListener("click", () => {
  byId("sample-dialog").close(); byId("send").focus({ preventScroll: true });
  byId("experiment").scrollIntoView({ block: "start", behavior: reduced.matches ? "instant" : "smooth" });
});
byId("discard").addEventListener("click", () => {
  const button = byId("discard"), core = currentCore; if (!core) return;
  if (!button.dataset.armed) {
    button.dataset.armed = "yes"; button.textContent = "もう一度押すと捨てます"; return;
  }
  records.delete(core.uid); pendingRecords.delete(core.uid);
  try { localStorage.removeItem(samplePrefix + core.uid); } catch { saveFailed = true; }
  currentCore = null; orderCores(); renderBook(); byId("sample-dialog").close();
  updateControls("標本 " + formatId(core.id) + " を捨てました。");
});
byId("quiz-actions").addEventListener("click", e => {
  const picked = e.target.closest("[data-answer]"); if (!picked || !currentCore) return;
  for (const b of byId("quiz-actions").querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === picked));
  const readable = readableBands(currentCore), storm = readable.find(b => b.key === "storm");
  const correct = (picked.dataset.answer === "yes") === Boolean(storm);
  const answer = byId("answer"); answer.hidden = false;
  answer.textContent = (correct ? "その読みで合っています。" : "縞をたどってみましょう。") +
    (storm ? "赤茶の筋は、第" + storm.event + "波の大波で積もった砂です。" :
      "この位置・深さでは、大波の筋は読み取れません。");
});
function renderBook() {
  const n = cores.length, collection = byId("collection"); collection.replaceChildren();
  byId("book-count").textContent = n + " 本"; byId("nav-count").textContent = String(n);
  byId("nav-count").hidden = !n; byId("compare").hidden = n < 2;
  if (!n) {
    collection.append(el("p", "採った砂がここに並びます。", "empty"));
  } else {
    const grid = el("div", undefined, "collection-grid"); collection.append(grid);
    const fragment = document.createDocumentFragment(), thumbs = [];
    for (const core of cores) {
      const card = el("button", undefined, "specimen-card"); card.type = "button";
      const thumb = el("canvas"); thumb.setAttribute("aria-hidden", "true");
      const label = el("span"); label.append(el("strong", "標本 " + formatId(core.id)),
        el("small", "沖から " + core.position + " %"), el("small", core.waves + " 回の波のあと"));
      card.append(thumb, label); card.addEventListener("click", () => openCore(core));
      fragment.append(card); thumbs.push([thumb, core]);
    }
    grid.append(fragment); for (const [canvas, core] of thumbs) drawCore(canvas, core);
  }
  updateStorageNote();
}
byId("sample").addEventListener("click", () => {
  if (active) return;
  const created = Date.now(), uid = window.crypto?.randomUUID?.() || created + "-" + Math.random().toString(36).slice(2);
  records.set(uid, { created, core: takeCore(beach, position / 100, Math.max(0, ...cores.map(c => c.id)) + 1) });
  pendingRecords.add(uid); orderCores(); persist();
  const core = cores.find(c => c.uid === uid); renderBook(); openCore(core);
  marker.classList.remove("picked"); requestAnimationFrame(() => marker.classList.add("picked"));
  updateControls("標本 " + formatId(core.id) + " を採りました。");
});
window.addEventListener("storage", e => {
  if (!e.key?.startsWith(samplePrefix)) return;
  const uid = e.key.slice(samplePrefix.length);
  if (e.newValue) acceptRecord(uid, e.newValue); else records.delete(uid);
  orderCores(); renderBook();
});

let pair = [];
function renderComparison() {
  const slots = byId("compare-slots"); slots.replaceChildren();
  pair.forEach((core, slot) => {
    const pane = el("div", undefined, "compare-pane"), select = el("select");
    select.setAttribute("aria-label", slot ? "右の標本" : "左の標本");
    for (const candidate of cores) {
      const option = el("option", "標本 " + formatId(candidate.id)); option.value = String(candidate.id);
      option.selected = candidate.id === core.id; select.append(option);
    }
    select.addEventListener("change", () => {
      const next = cores.find(c => c.id === Number(select.value)); if (!next) return;
      if (pair[1 - slot].id === next.id) pair[1 - slot] = pair[slot];
      pair[slot] = next; renderComparison(); slots.querySelectorAll("select")[slot].focus();
    });
    const tube = el("canvas"); tube.setAttribute("role", "img"); tube.setAttribute("aria-label", "標本" + core.id + "の断面");
    const readable = readableBands(core).length;
    pane.append(select, tube, el("p", "沖から " + core.position + " %　·　" + core.waves + " 波"),
      el("p", "読める波の跡 " + readable + " 層"));
    slots.append(pane); drawCore(tube, core);
  });
  const hasStorm = pair.map(c => readableBands(c).some(b => b.key === "storm"));
  byId("compare-result").textContent = hasStorm.every(Boolean) ? "どちらの標本にも、赤茶の大波の筋が残っています。" :
    hasStorm.some(Boolean) ? "大波の筋を読めるのは、標本 " + formatId(pair[hasStorm.indexOf(true)].id) + " です。" :
      "どちらの標本にも、読み取れる大波の筋はありません。";
}
byId("compare").addEventListener("click", () => {
  if (cores.length < 2) return;
  pair = [cores[1], cores[0]]; openDialog(byId("compare-dialog")); renderComparison();
});
renderBook(); updateControls(beach.count ? "前回の浜から続けられます。" : "最初の浜です。");
