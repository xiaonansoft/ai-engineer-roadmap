/* =========================================================
   AI 工程师路线图 · 交互引擎
   ========================================================= */

const STORE_KEY = "ai-syllabus-cn-v1";

const THEME_KEY = "ai-syllabus-theme";
const THEMES = {
  blueprint: { name: "星图蓝图", K: "#5eead4", R: "#38e1d0", M: "#53739a", L: "#2b4664", S: "#16253d",
               heatRGB: "56,225,208", heatHi: "#061821", heatLo: "#b3c5dc" },
  paper:     { name: "宣纸朱印", K: "#111111", R: "#c4161c", M: "#8e887e", L: "#ded8cd", S: "#fcfbf8",
               heatRGB: "196,22,28", heatHi: "#ffffff", heatLo: "#4a4742" },
  porcelain: { name: "青瓷书院", K: "#1b2b4a", R: "#2d55c6", M: "#97a6c2", L: "#dce4f1", S: "#ffffff",
               heatRGB: "45,85,198", heatHi: "#ffffff", heatLo: "#4e6082" }
};
let theme = (() => { try { const t = localStorage.getItem(THEME_KEY); return THEMES[t] ? t : "blueprint"; } catch { return "blueprint"; } })();
const state = Object.assign(
  { passed: {}, saved: {}, view: "map", channel: "全部", remainingOnly: false, savedOnly: false, activeTier: 0 },
  load()
);

function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch { return {}; }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ passed: state.passed, saved: state.saved })); } catch {}
}
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tierOf = (id) => TIERS.find((t) => t.id === +id.split(".")[0]);
const totalHours = LESSONS.reduce((a, b) => a + b.hours, 0);

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ── 原创编辑式 SVG 示意图 ── */
function lessonArt(kind) {
  const { K, R, M, L, S } = THEMES[theme];
  const parts = {
    spec: `<rect x="18" y="18" width="54" height="42" rx="3" fill=${S} stroke="${K}" stroke-width="1.2"/><path d="M28 30h32M28 38h24M28 46h28" stroke="${M}" stroke-width="1.2"/><path d="M78 39h24" stroke="${R}" stroke-width="1.6"/><rect x="106" y="26" width="24" height="24" rx="3" fill="${K}"/><path d="m113 38 5 5 8-10" stroke="#fff" stroke-width="1.8" fill="none"/><path d="M136 38h28" stroke="${R}" stroke-width="1.6"/><rect x="168" y="24" width="28" height="28" rx="3" fill=${S} stroke="${R}" stroke-width="1.4"/><path d="m175 38 5 5 9-10" stroke="${R}" stroke-width="1.8" fill="none"/>`,
    nodes: `<path d="M26 52 C58 52 62 24 94 24 S132 52 164 52" fill="none" stroke="${L}" stroke-width="1.5"/><rect x="14" y="42" width="24" height="20" rx="2" fill=${S} stroke="${K}"/><circle cx="94" cy="24" r="9" fill="${K}"/><circle cx="94" cy="24" r="3.5" fill="${R}"/><rect x="156" y="42" width="24" height="20" rx="2" fill=${S} stroke="${K}"/><circle cx="48" cy="52" r="3" fill="${R}"/><circle cx="132" cy="52" r="3" fill="${R}"/>`,
    layout: `<rect x="16" y="14" width="120" height="50" rx="3" fill=${S} stroke="${K}" stroke-width="1.2"/><rect x="24" y="22" width="44" height="5" fill="${K}"/><rect x="24" y="32" width="104" height="3" fill="${L}"/><rect x="24" y="39" width="86" height="3" fill="${L}"/><rect x="24" y="49" width="30" height="9" rx="2" fill="${R}"/><rect x="146" y="20" width="48" height="16" rx="2" fill="none" stroke="${R}" stroke-width="1.2"/><rect x="146" y="42" width="48" height="16" rx="2" fill="none" stroke="${K}" stroke-width="1.2"/>`,
    shield: `<rect x="20" y="22" width="38" height="28" rx="3" fill=${S} stroke="${K}"/><rect x="72" y="22" width="38" height="28" rx="3" fill="${K}"/><rect x="124" y="22" width="38" height="28" rx="3" fill=${S} stroke="${K}"/><path d="M194 20l12 5v12c0 9-5 14-12 18-7-4-12-9-12-18V25z" fill=${S} stroke="${R}" stroke-width="1.5"/><path d="m189 39 4 4 8-9" stroke="${R}" stroke-width="1.8" fill="none"/><path d="M58 36h14M110 36h14M162 36h20" stroke="${M}" stroke-width="1.2" stroke-dasharray="3 2"/>`,
    terminal: `<rect x="18" y="14" width="150" height="50" rx="4" fill="${K}"/><circle cx="29" cy="22" r="2" fill="${R}"/><circle cx="37" cy="22" r="2" fill="#666"/><path d="M28 36l8 5-8 5M42 47h24" stroke=${S} stroke-width="1.5" fill="none"/><rect x="74" y="42" width="34" height="3" fill="${R}"/><path d="M182 22v38M174 30l8-8 8 8" stroke="${R}" stroke-width="1.4" fill="none"/>`,
    geometry: `<circle cx="94" cy="39" r="27" fill="none" stroke="${L}"/><path d="M94 39 146 18M94 39 52 54" stroke="${K}" stroke-width="1.5"/><path d="M94 39 136 57" stroke="${R}" stroke-width="1.8"/><circle cx="94" cy="39" r="3" fill="${K}"/><path d="M94 39 136 39" stroke="${M}" stroke-dasharray="3 3"/><path d="M126 39a32 32 0 0 0-4-14" stroke="${R}" stroke-width="1.2" fill="none"/>`,
    curve: `<path d="M20 60h168M20 60V14" stroke="${M}" stroke-width="1"/><path d="M26 24C60 20 70 58 110 52S160 20 184 26" stroke="${R}" stroke-width="2" fill="none"/><circle cx="110" cy="52" r="4" fill=${S} stroke="${R}" stroke-width="1.5"/><path d="M110 52 140 32" stroke="${K}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    dist: `<path d="M18 60h170" stroke="${K}" stroke-width="1.2"/><path d="M30 60 C46 60 50 20 70 20 S92 58 110 58 S128 26 148 26 S168 58 182 58" stroke="${R}" stroke-width="1.8" fill="none"/><path d="M70 20v40M148 26v34" stroke="${L}" stroke-dasharray="3 3"/>`,
    network: `<g stroke="${M}" stroke-width="1"><path d="M26 26 74 18M26 26 74 56M26 52 74 18M26 52 74 56M74 18 126 38M74 56 126 38M126 38 174 38"/></g><g fill=${S} stroke="${K}" stroke-width="1.3"><circle cx="26" cy="26" r="5"/><circle cx="26" cy="52" r="5"/><circle cx="74" cy="18" r="5"/><circle cx="74" cy="56" r="5"/><circle cx="126" cy="38" r="6"/><circle cx="174" cy="38" r="6"/></g><circle cx="126" cy="38" r="6" fill="${R}"/><circle cx="174" cy="38" r="3" fill="${R}"/>`,
    stairs: `<path d="M20 60h30V48h30V36h30V24h30V14h34" fill="none" stroke="${K}" stroke-width="1.6"/><path d="M20 60h30V48h30V36h30V24h30V14h34" fill="none" stroke="${R}" stroke-width="1" stroke-dasharray="4 3" transform="translate(0,-5)"/><circle cx="174" cy="14" r="4" fill="${R}"/>`,
    tokens: `<rect x="18" y="26" width="34" height="24" rx="2" fill=${S} stroke="${K}"/><rect x="56" y="26" width="22" height="24" rx="2" fill=${S} stroke="${M}"/><rect x="82" y="26" width="44" height="24" rx="2" fill="${K}"/><rect x="130" y="26" width="26" height="24" rx="2" fill=${S} stroke="${R}"/><rect x="160" y="26" width="26" height="24" rx="2" fill=${S} stroke="${M}"/><text x="35" y="42" font-family="monospace" font-size="9" fill="${K}" text-anchor="middle">AI</text><text x="104" y="42" font-family="monospace" font-size="9" fill="#fff" text-anchor="middle">ENG</text><text x="143" y="42" font-family="monospace" font-size="9" fill="${R}" text-anchor="middle">01</text>`,
    attention: `<g stroke="${L}" stroke-width="1">${[0,1,2,3].map(i => `<line x1="${30+i*22}" y1="14" x2="${30+i*22}" y2="60"/><line x1="22" y1="${18+i*11}" x2="112" y2="${18+i*11}"/>`).join("")}</g><rect x="30" y="18" width="22" height="11" fill="${R}" opacity=".85"/><rect x="74" y="29" width="22" height="11" fill="${R}" opacity=".5"/><rect x="96" y="40" width="22" height="11" fill="${R}" opacity=".3"/><path d="M124 37h22" stroke="${K}" stroke-width="1.3"/><path d="M146 20 174 12M146 37h34M146 54 174 62" stroke="${R}" stroke-width="1.4"/>`,
    grid: `<g fill="none" stroke="${M}" stroke-width="1">${[0,1,2].map(i=>[0,1,2,3].map(j=>`<rect x="${22+j*30}" y="${14+i*18}" width="24" height="13" rx="1"/>`).join("")).join("")}</g><rect x="52" y="32" width="24" height="13" rx="1" fill="${R}"/><rect x="82" y="14" width="24" height="13" rx="1" fill="${K}"/>`,
    stack: `<g fill=${S} stroke="${K}" stroke-width="1.2">${[0,1,2,3].map(i=>`<rect x="${28+i*6}" y="${52-i*10}" width="120" height="10" rx="1"/>`).join("")}</g><rect x="52" y="22" width="120" height="10" rx="1" fill="${R}" stroke="${R}"/>`,
    scale: `<path d="M20 60h170" stroke="${K}" stroke-width="1.2"/><path d="M26 56 60 48 94 40 128 28 164 14" stroke="${R}" stroke-width="2" fill="none"/><g fill=${S} stroke="${K}" stroke-width="1.2"><circle cx="60" cy="48" r="3"/><circle cx="94" cy="40" r="3"/><circle cx="128" cy="28" r="3"/><circle cx="164" cy="14" r="4"/></g><path d="M26 56 164 56" stroke="${L}" stroke-dasharray="3 3"/>`,
    pipeline: `<rect x="16" y="28" width="32" height="22" rx="2" fill=${S} stroke="${K}"/><rect x="64" y="28" width="32" height="22" rx="2" fill=${S} stroke="${K}"/><rect x="112" y="28" width="32" height="22" rx="2" fill="${K}"/><rect x="160" y="28" width="28" height="22" rx="2" fill=${S} stroke="${R}"/><path d="M48 39h16M96 39h16M144 39h16" stroke="${R}" stroke-width="1.6"/><path d="M56 35l4 4-4 4M104 35l4 4-4 4M152 35l4 4-4 4" stroke="${R}" stroke-width="1.2" fill="none"/>`,
    moe: `<path d="M22 39h34" stroke="${K}" stroke-width="1.4"/><path d="M56 39 96 18M56 39h40M56 39 96 60" stroke="${M}" stroke-width="1.2"/><rect x="96" y="10" width="30" height="16" rx="2" fill=${S} stroke="${M}"/><rect x="96" y="31" width="30" height="16" rx="2" fill="${R}"/><rect x="96" y="52" width="30" height="16" rx="2" fill=${S} stroke="${M}"/><path d="M126 39h50" stroke="${R}" stroke-width="1.6"/>`,
    document: `<rect x="30" y="12" width="70" height="54" rx="2" fill=${S} stroke="${K}"/><path d="M42 24h46M42 33h38M42 42h42M42 51h26" stroke="${M}" stroke-width="1.2"/><rect x="112" y="20" width="70" height="46" rx="2" fill=${S} stroke="${R}"/><path d="M124 32h46M124 41h36M124 50h42" stroke="${R}" stroke-width="1.1" opacity=".7"/>`,
    prompt: `<rect x="18" y="18" width="100" height="42" rx="3" fill=${S} stroke="${K}"/><path d="M30 32h64M30 42h48" stroke="${M}" stroke-width="1.2"/><rect x="84" y="39" width="24" height="12" rx="2" fill="${R}"/><path d="M126 39h20" stroke="${R}" stroke-width="1.4"/><rect x="150" y="22" width="38" height="34" rx="3" fill="${K}"/><path d="M158 36h22M158 44h14" stroke=${S} stroke-width="1.2"/>`,
    context: `<rect x="24" y="18" width="68" height="42" rx="2" fill=${S} stroke="${M}"/><rect x="98" y="18" width="52" height="42" rx="2" fill="${K}"/><rect x="156" y="18" width="30" height="42" rx="2" fill=${S} stroke="${R}"/><path d="M32 30h50M32 39h42M32 48h34" stroke="${L}" stroke-width="1.2"/><path d="M106 30h34M106 39h28M106 48h32" stroke=${S} stroke-width="1.2" opacity=".7"/>`,
    typed: `<rect x="20" y="20" width="64" height="38" rx="3" fill="${K}"/><path d="M30 32h42M30 42h28" stroke=${S} stroke-width="1.3"/><path d="M90 39h22" stroke="${R}" stroke-width="1.6"/><rect x="118" y="14" width="68" height="50" rx="3" fill=${S} stroke="${R}"/><path d="M128 27h44M128 38h34M128 49h40" stroke="${R}" stroke-width="1.2"/><path d="m128 27 4 3 5-6" stroke="${K}" stroke-width="1.2" fill="none"/>`,
    chain: `<circle cx="32" cy="39" r="7" fill=${S} stroke="${K}"/><circle cx="76" cy="39" r="7" fill=${S} stroke="${R}"/><circle cx="120" cy="39" r="7" fill="${K}"/><circle cx="164" cy="39" r="7" fill="${R}"/><path d="M39 39h30M83 39h30M127 39h30" stroke="${M}" stroke-width="1.3" stroke-dasharray="3 2"/>`,
    api: `<rect x="20" y="16" width="150" height="46" rx="4" fill=${S} stroke="${K}"/><path d="M20 29h150" stroke="${L}"/><circle cx="31" cy="22.5" r="2" fill="${R}"/><circle cx="39" cy="22.5" r="2" fill="${M}"/><path d="M32 41h38M32 50h64" stroke="${M}" stroke-width="1.2"/><rect x="130" y="37" width="30" height="16" rx="2" fill="${R}"/>`,
    vectors: `<path d="M20 60 96 14M20 60 180 46" stroke="${L}" stroke-width="1"/><g fill="${K}"><circle cx="46" cy="48" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="72" cy="48" r="3"/><circle cx="128" cy="32" r="3"/><circle cx="144" cy="40" r="3"/></g><circle cx="96" cy="26" r="5" fill="${R}"/><circle cx="96" cy="26" r="16" fill="none" stroke="${R}" stroke-dasharray="3 3" stroke-width="1"/>`,
    retrieval: `<g fill=${S} stroke="${M}"><rect x="20" y="16" width="40" height="10" rx="1"/><rect x="20" y="32" width="52" height="10" rx="1"/><rect x="20" y="48" width="34" height="10" rx="1"/></g><path d="M76 21 118 39M76 37 118 39M76 53 118 39" stroke="${L}" stroke-width="1.2"/><rect x="118" y="26" width="34" height="26" rx="3" fill="${K}"/><path d="M152 39h26" stroke="${R}" stroke-width="1.8"/><circle cx="182" cy="39" r="5" fill="${R}"/>`,
    funnel: `<path d="M20 18h170l-52 26v18l-34 10V44z" fill=${S} stroke="${K}" stroke-width="1.2"/><path d="M48 28h114l-34 16H76z" fill="${R}" opacity=".8"/>`,
    memory: `<rect x="24" y="18" width="54" height="42" rx="3" fill=${S} stroke="${K}"/><path d="M36 30h30M36 39h22M36 48h28" stroke="${M}"/><path d="M86 39h24" stroke="${R}" stroke-width="1.5"/><rect x="116" y="18" width="66" height="42" rx="3" fill=${S} stroke="${R}"/><path d="M128 30h42M128 39h32M128 48h38" stroke="${R}" opacity=".7"/>`,
    loop: `<path d="M52 28a18 18 0 0 1 32-6M148 50a18 18 0 0 1-32 6" stroke="${R}" stroke-width="1.8" fill="none"/><path d="m84 22-4-6 8-1M116 56l4 6-8 1" stroke="${R}" stroke-width="1.5" fill="none"/><rect x="78" y="26" width="44" height="26" rx="3" fill="${K}"/><circle cx="52" cy="39" r="7" fill=${S} stroke="${K}"/><circle cx="148" cy="39" r="7" fill=${S} stroke="${R}"/>`,
    protocol: `<circle cx="38" cy="39" r="9" fill=${S} stroke="${K}"/><circle cx="168" cy="39" r="9" fill=${S} stroke="${R}"/><path d="M47 39h112" stroke="${R}" stroke-width="1.8"/><path d="M100 16v46" stroke="${K}" stroke-width="1.2"/><rect x="86" y="30" width="28" height="18" rx="2" fill="${K}"/><path d="M95 39h10" stroke="#fff" stroke-width="1.4"/>`,
    graph: `<g stroke="${M}" stroke-width="1.2"><path d="M36 28 84 20M36 28 84 56M36 56 84 20M84 20 142 38M84 56 142 38M142 38 178 20M142 38 178 56"/></g><circle cx="36" cy="28" r="5" fill=${S} stroke="${K}"/><circle cx="36" cy="56" r="5" fill=${S} stroke="${K}"/><circle cx="84" cy="20" r="5" fill=${S} stroke="${K}"/><circle cx="84" cy="56" r="5" fill=${S} stroke="${K}"/><circle cx="142" cy="38" r="7" fill="${R}"/><circle cx="178" cy="20" r="4" fill=${S} stroke="${M}"/><circle cx="178" cy="56" r="4" fill=${S} stroke="${M}"/>`,
    balance: `<path d="M100 16v44M64 60h72" stroke="${K}" stroke-width="1.5"/><path d="M44 28h112" stroke="${K}" stroke-width="1.5"/><path d="M44 28 30 48h28zM156 28 142 48h28z" fill=${S} stroke="${M}"/><path d="M44 28v-6M156 28v-6" stroke="${R}" stroke-width="1.5"/><circle cx="100" cy="16" r="4" fill="${R}"/>`,
    check: `<rect x="24" y="16" width="70" height="46" rx="3" fill=${S} stroke="${K}"/><path d="M36 30h36M36 40h28M36 50h32" stroke="${L}" stroke-width="1.2"/><path d="M110 39h24" stroke="${R}" stroke-width="1.5"/><rect x="140" y="22" width="46" height="34" rx="3" fill=${S} stroke="${R}"/><path d="m152 39 7 7 15-16" stroke="${R}" stroke-width="2" fill="none"/>`,
    chip: `<rect x="70" y="14" width="78" height="50" rx="3" fill=${S} stroke="${K}" stroke-width="1.4"/><rect x="86" y="26" width="46" height="26" rx="2" fill="${R}"/><g stroke="${K}" stroke-width="1.2">${[0,1,2,3].map(i=>`<path d="M70 ${22+i*11}h-18M148 ${22+i*11}h18M${82+i*18} 14V4M${82+i*18} 64v10"/>`).join("")}</g>`,
    engine: `<path d="M22 56 60 48 96 30 134 32 174 18" fill="none" stroke="${R}" stroke-width="2"/><path d="M22 60h160" stroke="${K}" stroke-width="1"/><g fill=${S} stroke="${K}"><rect x="52" y="42" width="16" height="16"/><rect x="88" y="24" width="16" height="16"/><rect x="126" y="26" width="16" height="16"/></g><circle cx="174" cy="18" r="4" fill="${R}"/>`
  };
  return `<svg viewBox="0 0 210 76" fill="none" aria-hidden="true">${parts[kind] || parts.nodes}</svg>`;
}

function tierArt(kind) {
  const inner = lessonArt(kind).match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
  return `<svg viewBox="0 0 210 76" preserveAspectRatio="xMidYMid meet">${inner ? inner[1] : ""}</svg>`;
}

/* ── Ticker ── */
function renderTicker() {
  const items = [
    "STANFORD CS336", "ANTHROPIC COURSES", "OPENAI COOKBOOK", "GOOGLE ADK",
    "MICROSOFT AI AGENTS", "KARPATHY ZERO TO HERO", "NVIDIA CUDA", "MIT 18.06",
    "HUGGING FACE LLM COURSE", "ARXIV FRONTIER PAPERS", "VLLM", "FULL STACK DEEP LEARNING"
  ];
  const html = items.map((t) => `<span class="ticker-item">${t}</span>`).join("");
  $("#tickerTrack").innerHTML = html + html;
}

/* ── 掌握度 ── */
function masteryPct() {
  return Math.min(100, LESSONS.reduce((sum, l) => sum + (state.passed[l.id] ? l.weight : 0), 0));
}
function rankName(pct) {
  if (pct >= 93) return "Frontier Architect";
  if (pct >= 70) return "Systems Engineer";
  if (pct >= 25) return "Builder";
  if (pct >= 12) return "Apprentice";
  if (pct > 0) return "Observer";
  return "Observer";
}
function renderMastery() {
  const pct = masteryPct();
  const passedCount = Object.keys(state.passed).filter((k) => state.passed[k]).length;
  const left = totalHours - LESSONS.reduce((s, l) => s + (state.passed[l.id] ? l.hours : 0), 0);
  $("#masteryCard").innerHTML = `
    <div class="mastery-top"><span class="kicker">CURRENT MASTERY</span><span class="mastery-badge">${rankName(pct).toUpperCase()}</span></div>
    <div class="mastery-pct">${pct}%</div>
    <div class="mastery-meta">${passedCount}/${LESSONS.length} 已通过 · 剩余约 ${left}h · 收藏 ${Object.values(state.saved).filter(Boolean).length}</div>
    <div class="mastery-bar"><span style="width:${pct}%"></span></div>
    <button class="mastery-unlock" id="masteryAction"><span>${pct === 100 ? "全部通关 · 复习任意一课" : "从下一节未通过课程继续 →"}</span><span>GO →</span></button>
  `;
  $("#dockProgress").textContent = pct + "%";
  $("#masteryAction").onclick = () => {
    const next = LESSONS.find((l) => !state.passed[l.id]);
    openLesson(next ? next.id : LESSONS[0].id);
  };
  $("#resetWrap").innerHTML = passedCount ? `<button class="btn" id="resetBtn" style="height:28px;font-size:9px">重置本地学习进度</button>` : "";
  if (passedCount) $("#resetBtn").onclick = () => {
    if (confirm("确定清空本地学习进度与收藏吗？")) { state.passed = {}; state.saved = {}; save(); renderAll(); toast("进度已重置"); }
  };
}

/* ── 筛选器与站点轨道 ── */
function renderFilters() {
  const counts = {};
  CHANNELS.forEach((c) => counts[c] = LESSONS.filter((l) => l.sources.some((s) => s.ch === c)).length);
  $("#filters").innerHTML = `
    <span class="filter-label">⌕ 来源</span>
    ${["全部", ...CHANNELS].map((c) => `<button class="chip ${state.channel === c ? "active" : ""}" data-ch="${esc(c)}">${esc(c)}${c === "全部" ? ` (${LESSONS.length})` : ""}</button>`).join("")}
  `;
  $("#extraFilters").innerHTML = `
    <span class="filter-label">状态</span>
    <button class="chip ${state.remainingOnly ? "active" : ""}" id="remainingBtn">仅未完成 (${LESSONS.length - Object.values(state.passed).filter(Boolean).length})</button>
    <button class="chip saved-chip ${state.savedOnly ? "active" : ""}" id="savedBtn">已收藏 (${Object.values(state.saved).filter(Boolean).length})</button>
  `;
  $$("#filters .chip").forEach((b) => b.onclick = () => { state.channel = b.dataset.ch; renderFilters(); renderTiers(); });
  $("#remainingBtn").onclick = () => { state.remainingOnly = !state.remainingOnly; renderFilters(); renderTiers(); };
  $("#savedBtn").onclick = () => { state.savedOnly = !state.savedOnly; renderFilters(); renderTiers(); };
}

function renderStations() {
  $("#stationTrack").innerHTML = TIERS.map((t) => {
    const ls = LESSONS.filter((l) => l.tier === t.id);
    const done = ls.every((l) => state.passed[l.id]);
    return `<button class="station ${done ? "done" : ""} ${state.activeTier === t.id ? "active" : ""}" data-tier="${t.id}">
      <span class="station-dot">${t.code}</span>
      <span class="station-range">${t.id === 0 ? "起点" : t.from + "% → " + t.to + "%"}</span>
      <span class="station-name">${t.short}</span>
      <span class="station-bar"></span>
    </button>`;
  }).join("");
  $$("#stationTrack .station").forEach((b) => b.onclick = () => {
    state.activeTier = +b.dataset.tier;
    renderStations();
    const el = $(`#tier-${state.activeTier}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else toast("该筛选条件下没有可显示的阶段");
  });
}

function filteredLessons(tierId) {
  return LESSONS.filter((l) => {
    if (l.tier !== tierId) return false;
    if (state.channel !== "全部" && !l.sources.some((s) => s.ch === state.channel)) return false;
    if (state.remainingOnly && state.passed[l.id]) return false;
    if (state.savedOnly && !state.saved[l.id]) return false;
    return true;
  });
}

/* ── 课程卡片 / 目录行 ── */
function lessonCardHTML(l) {
  const tier = tierOf(l.id);
  const passed = !!state.passed[l.id];
  const saved = !!state.saved[l.id];
  const allSources = l.sources.length + 1;
  const nextId = (LESSONS.find((x) => !state.passed[x.id]) || LESSONS[0]).id;
  const badge = passed ? `<span class="lesson-weight passed-badge">已通过 ✓</span>`
    : l.id === nextId ? `<span class="lesson-weight next">NEXT</span>`
    : l.weight ? `<span class="lesson-weight">+${l.weight}%</span>` : `<span class="lesson-weight">START</span>`;
  return `<article class="lesson-card ${passed ? "passed" : ""}" data-lesson="${l.id}">
    <div class="lesson-art">
      ${lessonArt(l.art)}
      <span class="art-tag">${tier.en}</span>
      <span class="art-right">${allSources} 个来源</span>
    </div>
    <div class="lesson-body">
      <div class="lesson-top">
        <span class="lesson-id">${l.id}${l.capstone ? ' <span style="color:var(--crimson);font-size:9px">· TIER CAPSTONE</span>' : ""}</span>
        <div class="lesson-badges">
          ${badge}
          <button class="bookmark ${saved ? "on" : ""}" data-save="${l.id}" title="${saved ? "取消收藏" : "收藏课程"}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg>
          </button>
        </div>
      </div>
      <h4 class="lesson-title">${esc(l.title)}</h4>
      <p class="lesson-desc">${esc(l.desc)}</p>
      <div class="source-pills">${l.sources.slice(0, 4).map((s) => `<span class="pill">${esc(s.name)}</span>`).join("")}${l.sources.length > 4 ? `<span class="pill">+${l.sources.length - 4}</span>` : ""}</div>
    </div>
    <div class="lesson-foot">
      <span>◷ ~${l.hours}h · 5Q 随堂测验</span>
      <span class="go">${passed ? "复习" : "进入课程"} →</span>
    </div>
  </article>`;
}

function lessonRowHTML(l) {
  const passed = !!state.passed[l.id];
  const saved = !!state.saved[l.id];
  return `<div class="pick-item" data-lesson="${l.id}" style="align-items:center;cursor:pointer">
    <div class="pick-no mono" style="font-size:12px;font-style:normal">${l.id}</div>
    <div style="flex:1">
      <div class="pick-title" style="font-size:14px">${esc(l.title)} ${passed ? '<span style="color:var(--crimson);font-size:11px">✓</span>' : ""}</div>
      <div class="pick-desc">${esc(l.desc)}</div>
    </div>
    <div class="mono" style="font-size:9px;color:var(--muted);white-space:nowrap">~${l.hours}h · ${l.weight ? "+" + l.weight + "%" : "START"}</div>
    <button class="bookmark ${saved ? "on" : ""}" data-save="${l.id}"><svg width="13" height="13" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>
  </div>`;
}

function bindLessonEvents() {
  $$("[data-lesson]").forEach((el) => el.onclick = (e) => {
    if (e.target.closest("[data-save]")) return;
    openLesson(el.dataset.lesson);
  });
  $$("[data-save]").forEach((b) => b.onclick = (e) => {
    e.stopPropagation();
    const id = b.dataset.save;
    state.saved[id] = !state.saved[id];
    save(); renderFilters(); renderTiers();
    toast(state.saved[id] ? "已加入收藏" : "已取消收藏");
  });
}

function renderTiers() {
  const host = $("#tierContainer");
  const visible = TIERS.filter((t) => filteredLessons(t.id).length > 0);
  if (!visible.length) {
    host.innerHTML = `<div class="empty-state">当前筛选条件下没有课程。试试切换来源或清除「仅未完成 / 已收藏」。</div>`;
    return;
  }
  host.innerHTML = visible.map((t) => {
    const ls = filteredLessons(t.id);
    const all = LESSONS.filter((l) => l.tier === t.id);
    const done = all.filter((l) => state.passed[l.id]).length;
    const pct = Math.round(done / all.length * 100);
    const body = state.view === "map"
      ? `<div class="lesson-grid">${ls.map(lessonCardHTML).join("")}</div>`
      : `<div class="pick-list">${ls.map(lessonRowHTML).join("")}</div>`;
    return `<section class="tier-block ${state.activeTier === t.id ? "active-tier" : ""}" id="tier-${t.id}" style="--rail-fill:${pct}%">
      <div class="tier-rail"><div class="tier-num">${t.code}</div></div>
      <div>
        <div class="tier-header">
          <div class="tier-art">${tierArt(t.art)}</div>
          <div>
            <div class="tier-meta">
              <span class="tier-range">${t.id === 0 ? "0% · KICKSTART" : t.from + "% → " + t.to + "%"}</span>
              <span class="kicker">TIER ${t.code} · ${t.en}</span>
              <span class="unlock-tag">全部免费 · 直接学</span>
            </div>
            <h3 class="display tier-title">${esc(t.title)}</h3>
            <p class="tier-desc">${esc(t.desc)}</p>
          </div>
          <div class="tier-rank"><strong>RANK: ${t.rank}</strong><span class="gain">${done}/${all.length} 已通过 · ${t.gain ? "+" + t.gain + "% 掌握度" : "启程阶段"}</span></div>
        </div>
        ${body}
      </div>
    </section>`;
  }).join("");
  bindLessonEvents();
}

/* ── 课程详情 + 5 题小测 ── */
let quizSession = null;
function buildQuiz(lesson) {
  const own = (QUIZ.lesson[lesson.id] || []).slice();
  const pool = (QUIZ.tier[lesson.tier] || []).slice();
  const idx = LESSONS.indexOf(lesson);
  const rotated = pool.slice(idx % pool.length).concat(pool.slice(0, idx % pool.length));
  return own.concat(rotated.slice(0, 5 - own.length));
}
function openLesson(id) {
  const l = LESSONS.find((x) => x.id === id);
  if (!l) return;
  const t = tierOf(id);
  quizSession = { lesson: l, questions: buildQuiz(l), i: 0, score: 0, answered: false, started: false };
  $("#modalKicker").textContent = `${l.id} · TIER ${t.code} · ${t.en}${l.capstone ? " · TIER CAPSTONE" : ""}`;
  $("#modalTitle").textContent = l.title;
  renderQuizBody();
  $("#lessonOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLesson() {
  $("#lessonOverlay").classList.remove("open");
  document.body.style.overflow = "";
}
function renderQuizBody() {
  const s = quizSession, l = s.lesson;
  const sources = `<div class="source-list">${l.sources.map((x) => `<a class="source-link" href="${x.url}" target="_blank" rel="noopener"><span>${esc(x.name)}</span><span class="ch">${esc(x.ch)} ↗</span></a>`).join("")}</div>`;
  const head = `<p class="modal-desc">${esc(l.desc)}</p>
    <div class="mastery-meta" style="margin:8px 0 14px">◷ 预计 ${l.hours} 小时 · ${l.sources.length} 项官方资料 · ${l.weight ? "通过 +" + l.weight + "% 掌握度" : "启程阶段"}</div>`;

  let content = "";
  let showSources = false;
  if (s.i >= s.questions.length) {
    const passed = s.score >= 4;
    const wasPassed = !!state.passed[l.id];
    if (passed) { state.passed[l.id] = true; save(); }
    showSources = !passed;
    content = `<div class="quiz-head"><span class="kicker kicker-red">QUIZ RESULT</span><span class="kicker">${esc(l.id)}</span></div>
      <div class="result-box">
        <div class="big">${s.score}/5</div>
        <h4>${passed ? "通过！已计入掌握度" : "还差一点，再试一次"}</h4>
        <p>${passed ? `${esc(l.title)} 已标记为通过${l.weight ? "，掌握度 +" + l.weight + "%" : ""}。可以关闭继续下一课。` : "答对 4 题即可通过，回看上方官方资料后再来一次。"}</p>
        <div class="quiz-actions" style="justify-content:center;margin-top:18px">
          <button class="btn" id="retryQuiz">重新测验</button>
          <button class="btn btn-dark" id="closeAndNext">${passed ? "关闭" : "查看资料"}</button>
        </div>
      </div>`;
    if (passed && !wasPassed) { renderMastery(); renderFilters(); renderStations(); renderTiers(); }
  } else if (!s.started) {
    showSources = true;
    content = `<div class="quiz-head"><span class="kicker kicker-red">5 QUESTION CHECK · 答对 4 题即通过</span><span class="kicker">PASS ≥ 4/5</span></div>
      <div style="text-align:center;padding:8px 0 4px"><button class="btn btn-red" id="beginQuiz" style="height:40px;padding:0 22px">开始随堂测验 →</button></div>`;
  } else {
    const q = s.questions[s.i];
    content = `<div class="quiz-head"><span class="kicker kicker-red">QUESTION ${s.i + 1} / ${s.questions.length} · 得分 ${s.score}</span><span class="kicker">${esc(l.id)}</span></div>
      <div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-opts">${q.o.map((o, i) => `<button class="quiz-opt" data-opt="${i}"><span class="opt-key">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      ${s.answered ? `<div class="quiz-explain"><b>${q.a === s.chosen ? "回答正确" : "正确答案：" + "ABCD"[q.a]}</b> — ${esc(q.e)}</div>` : ""}
      <div class="quiz-actions">${s.answered ? `<button class="btn btn-red" id="nextQ">${s.i === s.questions.length - 1 ? "查看结果 →" : "下一题 →"}</button>` : `<span class="kicker">选择一个答案后显示解析</span>`}</div>`;
  }
  $("#modalBody").innerHTML = head + (showSources ? sources : "") + content;

  const begin = $("#beginQuiz");
  if (begin) begin.onclick = () => { s.started = true; s.i = 0; s.answered = false; renderQuizBody(); };
  const retry = $("#retryQuiz");
  if (retry) retry.onclick = () => { s.started = true; s.i = 0; s.score = 0; s.answered = false; renderQuizBody(); };
  const closeNext = $("#closeAndNext");
  if (closeNext) closeNext.onclick = () => { closeLesson(); const n = LESSONS[LESSONS.indexOf(l) + 1]; if (n && s.score >= 4) toast("已完成，可继续下一节：" + n.id); };
  $$(".quiz-opt", $("#modalBody")).forEach((b) => b.onclick = () => {
    if (s.answered) return;
    s.answered = true;
    s.chosen = +b.dataset.opt;
    if (s.chosen === s.questions[s.i].a) s.score++;
    $$(".quiz-opt", $("#modalBody")).forEach((x, i) => {
      if (i === s.questions[s.i].a) x.classList.add("correct");
      else if (i === s.chosen) x.classList.add("wrong");
    });
    renderQuizBody();
  });
  const next = $("#nextQ");
  if (next) next.onclick = () => { s.i++; s.answered = false; renderQuizBody(); };
}

/* ── ⌘K 课程目录 ── */
function openPalette() { $("#palette").classList.add("open"); $("#paletteInput").value = ""; renderPalette(""); setTimeout(() => $("#paletteInput").focus(), 20); }
function closePalette() { $("#palette").classList.remove("open"); }
function renderPalette(q) {
  const key = q.trim().toLowerCase();
  const list = LESSONS.filter((l) => !key || (l.id + " " + l.title + " " + l.desc + " " + tierOf(l.id).en).toLowerCase().includes(key));
  $("#paletteList").innerHTML = list.length ? list.map((l, i) => `<button class="palette-item ${i === 0 ? "sel" : ""}" data-pal="${l.id}">
    <span class="pi-id">${l.id}</span><span class="pi-title">${esc(l.title)}</span>
    <span class="pi-tier">${state.passed[l.id] ? "✓ 已通过" : tierOf(l.id).short}</span>
  </button>`).join("") : `<div class="empty-state" style="padding:24px">没有匹配的课程</div>`;
  $$("[data-pal]").forEach((b) => b.onclick = () => { closePalette(); openLesson(b.dataset.pal); });
}

/* ── 交互实验室 ── */
const LAB_TABS = [
  { id: "attention", label: "01 ATTENTION" },
  { id: "cost", label: "02 API 成本" },
  { id: "retrieval", label: "03 检索排序" },
  { id: "sampling", label: "04 采样解码" }
];
let currentLab = "attention";
let labState = {
  attnTemp: 1.0, attnCausal: true,
  outTok: 2000, cacheHit: 70, requests: 5000,
  wSem: 0.55, wKey: 0.30, wFresh: 0.15,
  temp: 0.8, topP: 0.9
};
function renderLabTabs() {
  $("#labTabs").innerHTML = LAB_TABS.map((t, i) => `<button class="lab-tab ${i === 0 ? "active" : ""}" data-lab="${t.id}">${t.label}</button>`).join("");
  $$("#labTabs .lab-tab").forEach((b) => b.onclick = () => {
    $$("#labTabs .lab-tab").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    renderLab(b.dataset.lab);
  });
}
function renderLab(which) {
  currentLab = which;
  const st = labState;
  let leftControls = "", rightOut = "", title = "", desc = "";
  if (which === "attention") {
    title = "注意力矩阵模拟器";
    desc = "调整温度并切换因果掩码，观察 6×6 注意力权重如何重新分配。颜色越深表示权重越高。";
    leftControls = `
      <div class="control-row"><label>Softmax 温度 <b>${st.attnTemp.toFixed(1)}</b></label><input type="range" id="attnTemp" min="0.2" max="3" step="0.1" value="${st.attnTemp}"></div>
      <div class="control-row"><label>因果掩码（不能看未来 token）<b>${st.attnCausal ? "开启" : "关闭"}</b></label><button class="chip ${st.attnCausal ? "active" : ""}" id="attnCausal">${st.attnCausal ? "✓ 开启 causal mask" : "关闭 causal mask"}</button></div>
      <p class="lab-desc" style="margin-top:18px">直觉：温度越低，分布越尖锐（几乎只盯住一个 token）；温度越高，注意力越平滑，但有效信号被稀释。</p>`;
    const base = [
      [2.1, 0.4, 1.2, 0.3, 0.2, 0.1],
      [1.6, 2.4, 0.5, 1.1, 0.2, 0.1],
      [0.8, 1.5, 2.2, 0.4, 0.9, 0.1],
      [1.2, 0.6, 1.8, 2.5, 0.3, 0.4],
      [0.4, 1.1, 0.9, 1.9, 2.3, 0.5],
      [0.2, 0.4, 1.3, 0.8, 1.7, 2.1]
    ];
    const rows = base.map((row, i) => {
      const r = row.map((v, j) => st.attnCausal && j > i ? -99 : v);
      const m = Math.max(...r);
      const e = r.map((v) => Math.exp((v - m) / st.attnTemp));
      const sum = e.reduce((a, b) => a + b, 0);
      return e.map((v) => v / sum);
    });
    const max = Math.max(...rows.flat());
    rightOut = `<div class="lab-output"><div class="kicker" style="margin-bottom:10px">ATTENTION WEIGHTS · ROW = QUERY, COL = KEY</div>
      <div class="heatmap" style="grid-template-columns:repeat(6,1fr)">${rows.flat().map((v) => `<div class="heat-cell" style="background:rgba(${THEMES[theme].heatRGB},${(0.06 + v / max * 0.9).toFixed(2)});color:${v / max > .55 ? THEMES[theme].heatHi : THEMES[theme].heatLo}">${v > .01 ? (v * 100).toFixed(0) : "·"}</div>`).join("")}</div>
      <div class="metric-row" style="margin-top:12px"><span>最大单点权重</span><b class="red">${(max * 100).toFixed(0)}%</b></div>
      <div class="metric-row"><span>掩码生效</span><b>${st.attnCausal ? "上三角归零" : "全可见"}</b></div>
    </div>`;
  } else if (which === "cost") {
    title = "LLM API 成本计算器";
    desc = "输入长度固定 4K token，输出长度、提示缓存命中率与日请求量可调。按输入 $3/1M、缓存输入 $0.3/1M、输出 $15/1M 估算。";
    leftControls = `
      <div class="control-row"><label>输出长度 <b>${st.outTok.toLocaleString()} tok</b></label><input type="range" id="outTok" min="200" max="8000" step="100" value="${st.outTok}"></div>
      <div class="control-row"><label>提示缓存命中率 <b>${st.cacheHit}%</b></label><input type="range" id="cacheHit" min="0" max="95" step="5" value="${st.cacheHit}"></div>
      <div class="control-row"><label>每日请求量 <b>${st.requests.toLocaleString()} /day</b></label><input type="range" id="requests" min="100" max="50000" step="100" value="${st.requests}"></div>`;
    const effIn = 3 * (1 - st.cacheHit / 100) + 0.3 * (st.cacheHit / 100);
    const costReq = (4000 * effIn + st.outTok * 15) / 1e6;
    const noCache = (4000 * 3 + st.outTok * 15) / 1e6;
    const savings = Math.round((1 - costReq / noCache) * 100);
    rightOut = `<div class="lab-output">
      <div class="metric-row"><span>单次请求成本</span><b class="red">$${costReq.toFixed(4)}</b></div>
      <div class="metric-row"><span>有效输入单价 / 1M</span><b>$${effIn.toFixed(2)}</b></div>
      <div class="metric-row"><span>缓存带来的输入节省</span><b class="red">${savings}%</b></div>
      <div class="metric-row"><span>每日成本</span><b>$${(costReq * st.requests).toFixed(0)}</b></div>
      <div class="metric-row"><span>月度估算（30 天）</span><b>$${(costReq * st.requests * 30).toFixed(0)}</b></div>
    </div>`;
  } else if (which === "retrieval") {
    title = "混合检索排序模拟器";
    desc = "调节语义、关键词与时效性权重，看 5 篇候选文档的综合得分与排名如何变化。";
    leftControls = `
      <div class="control-row"><label>语义向量权重 <b>${st.wSem.toFixed(2)}</b></label><input type="range" id="wSem" min="0" max="1" step="0.05" value="${st.wSem}"></div>
      <div class="control-row"><label>关键词匹配权重 <b>${st.wKey.toFixed(2)}</b></label><input type="range" id="wKey" min="0" max="1" step="0.05" value="${st.wKey}"></div>
      <div class="control-row"><label>时效性权重 <b>${st.wFresh.toFixed(2)}</b></label><input type="range" id="wFresh" min="0" max="1" step="0.05" value="${st.wFresh}"></div>`;
    const docs = [
      { n: "文档 A · 架构总览", s: [0.92, 0.45, 0.60] },
      { n: "文档 B · API 参数表", s: [0.61, 0.98, 0.82] },
      { n: "文档 C · 2027 更新日志", s: [0.70, 0.55, 0.99] },
      { n: "文档 D · 故障排查手册", s: [0.84, 0.88, 0.35] },
      { n: "文档 E · 历史归档", s: [0.55, 0.40, 0.12] }
    ];
    const sum = st.wSem + st.wKey + st.wFresh || 1;
    const ranked = docs.map((d) => ({ n: d.n, score: (d.s[0] * st.wSem + d.s[1] * st.wKey + d.s[2] * st.wFresh) / sum })).sort((a, b) => b.score - a.score);
    rightOut = `<div class="lab-output"><div class="kicker" style="margin-bottom:8px">RANKED RESULTS</div>
      ${ranked.map((d, i) => `<div class="bar-row" style="grid-template-columns:18px 1fr 42px"><span>${i + 1}</span><div><div style="font-size:10px;margin-bottom:3px">${d.n}</div><div class="bar-track"><div class="bar-fill ${i ? "dim" : ""}" style="width:${(d.score * 100).toFixed(0)}%"></div></div></div><b style="text-align:right;color:${i ? "var(--muted)" : "var(--crimson)"}">${d.score.toFixed(2)}</b></div>`).join("")}
    </div>`;
  } else {
    title = "采样解码与 Nucleus 分布";
    desc = "调节温度与 top-p，观察 8 个候选 token 的概率分布、有效候选数与信息熵。";
    leftControls = `
      <div class="control-row"><label>温度 Temperature <b>${st.temp.toFixed(1)}</b></label><input type="range" id="temp" min="0.1" max="2" step="0.1" value="${st.temp}"></div>
      <div class="control-row"><label>Top-p（核采样阈值） <b>${st.topP.toFixed(2)}</b></label><input type="range" id="topP" min="0.1" max="1" step="0.05" value="${st.topP}"></div>`;
    const logits = [4.2, 3.5, 2.8, 2.1, 1.5, 1.0, 0.5, 0.1];
    const m = Math.max(...logits);
    const ex = logits.map((v) => Math.exp((v - m) / st.temp));
    const sum = ex.reduce((a, b) => a + b, 0);
    const probs = ex.map((v) => v / sum);
    const sorted = probs.slice().sort((a, b) => b - a);
    let acc = 0, kept = 0;
    sorted.forEach((p) => { if (acc < st.topP) { acc += p; kept++; } });
    const entropy = -probs.reduce((a, p) => a + (p > 0 ? p * Math.log2(p) : 0), 0);
    rightOut = `<div class="lab-output">
      ${probs.map((p, i) => `<div class="bar-row"><span>tok ${i + 1}</span><div class="bar-track"><div class="bar-fill ${i === 0 ? "" : "dim"}" style="width:${Math.min(100, p * 100).toFixed(0)}%"></div></div><span>${(p * 100).toFixed(1)}%</span></div>`).join("")}
      <div class="metric-row" style="margin-top:12px"><span>Top-p 保留候选</span><b class="red">${kept} / 8</b></div>
      <div class="metric-row"><span>分布熵（bits）</span><b>${entropy.toFixed(2)}</b></div>
    </div>`;
  }
  $("#labPanel").innerHTML = `<div class="lab-title">${title}</div><div class="lab-desc">${desc}</div><div class="lab-grid"><div>${leftControls}</div>${rightOut}</div>`;
  const bind = (id, key, parse = parseFloat) => {
    const el = $("#" + id);
    if (el) el.oninput = () => { st[key] = parse(el.value); renderLab(which); };
  };
  bind("attnTemp", "attnTemp"); bind("outTok", "outTok", (v) => +v); bind("cacheHit", "cacheHit", (v) => +v);
  bind("requests", "requests", (v) => +v); bind("wSem", "wSem"); bind("wKey", "wKey"); bind("wFresh", "wFresh");
  bind("temp", "temp"); bind("topP", "topP");
  const causal = $("#attnCausal");
  if (causal) causal.onclick = () => { st.attnCausal = !st.attnCausal; renderLab("attention"); };
}

/* ── 课程索引 / 精选 / 人物 / 仓库 ── */
let courseCat = "全部";
function renderCourses() {
  const q = ($("#courseSearch").value || "").trim().toLowerCase();
  const cats = ["全部", ...Array.from(new Set(COURSES.map((c) => c.cat)))];
  $("#courseCats").innerHTML = cats.map((c) => `<button class="chip ${courseCat === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  $$("#courseCats .chip").forEach((b) => b.onclick = () => { courseCat = b.dataset.cat; renderCourses(); });
  const list = COURSES.filter((c) => (courseCat === "全部" || c.cat === courseCat) && (!q || (c.code + " " + c.title + " " + c.desc + " " + c.ch).toLowerCase().includes(q)));
  $("#courseCount").textContent = `${list.length} / ${COURSES.length} 项`;
  $("#courseGrid").innerHTML = list.length ? list.map((c) => `<a class="index-card" href="${c.url}" target="_blank" rel="noopener">
    <div class="index-card-head"><span class="index-code">${esc(c.code)}</span><span class="index-level">${esc(c.level)}</span></div>
    <div class="index-title">${esc(c.title)}</div>
    <div class="index-desc">${esc(c.desc)}</div>
    <div class="index-foot"><span>${esc(c.ch)} · ${esc(c.cat)}</span><span class="open">OPEN OFFICIAL ↗</span></div>
  </a>`).join("") : `<div class="empty-state" style="grid-column:1/-1">没有匹配的课程</div>`;
}
function renderPicks() {
  $("#picksList").innerHTML = EDITORS_PICKS.map((p) => `<a class="pick-item" href="${p.url}" target="_blank" rel="noopener">
    <div class="pick-no">${p.no}</div>
    <div><div class="kicker kicker-red">${esc(p.tag)}</div><div class="pick-title" style="margin-top:5px">${esc(p.title)}</div><div class="pick-desc">${esc(p.desc)}</div></div>
  </a>`).join("");
  const canon = [QUIZ.lesson["01.2"][0], QUIZ.lesson["02.2"][0], QUIZ.lesson["03.1"][0], QUIZ.lesson["06.1"][0], QUIZ.lesson["07.4"][0]];
  const titles = [
    "线性代数与向量直觉", "Neural Networks: Zero to Hero", "CS336：从零构建语言模型",
    "Building Effective Agents", "Evals：度量模型到底做了什么"
  ];
  const metas = ["FOUNDATIONS · 01.2", "DEEP LEARNING · 02.2", "PRE-TRAINING · 03.1", "AGENTS · 06.1", "POST-TRAINING · 07.4"];
  $("#canonList").innerHTML = titles.map((t, i) => `<div class="canon-item"><div class="canon-no">0${i + 1}</div><div><div class="canon-title">${t}</div><div class="canon-meta">${metas[i]}</div></div></div>`).join("");
}
let legendFilter = "全部";
function renderLegends() {
  const groups = ["全部", "FOUNDATIONS", "FRONTIER LAB", "SYSTEMS", "AGENTS"];
  $("#legendFilters").innerHTML = groups.map((g) => `<button class="chip ${legendFilter === g ? "active" : ""}" data-lg="${g}">${g === "全部" ? "全部 (22)" : g}</button>`).join("");
  $$("#legendFilters .chip").forEach((b) => b.onclick = () => { legendFilter = b.dataset.lg; renderLegends(); });
  const list = LEGENDS.filter((p) => legendFilter === "全部" || p.tag === legendFilter);
  $("#legendGrid").innerHTML = list.map((p) => `<div class="legend-card"><div class="legend-avatar">${p.initials}</div><div><div class="legend-name">${esc(p.n)}</div><div class="legend-org">${esc(p.org)}</div></div></div>`).join("");
}
function renderRepos() {
  const q = ($("#repoSearch").value || "").trim().toLowerCase();
  const list = REPOS.filter((r) => !q || (r.owner + " " + r.name + " " + r.desc + " " + r.tags.join(" ")).toLowerCase().includes(q));
  $("#repoCount").textContent = `${list.length} / ${REPOS.length} REPOS`;
  $("#repoGrid").innerHTML = list.length ? list.map((r) => `<a class="repo-card" href="${r.url}" target="_blank" rel="noopener">
    <div class="repo-owner">${esc(r.owner)} /</div>
    <div class="repo-name">${esc(r.name)}</div>
    <div class="repo-desc">${esc(r.desc)}</div>
    <div class="repo-tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
  </a>`).join("") : `<div class="empty-state" style="grid-column:1/-1">没有匹配的仓库</div>`;
}

/* ── 全局事件与初始化 ── */
function renderAll() {
  renderMastery(); renderFilters(); renderStations(); renderTiers();
  renderCourses(); renderPicks(); renderLegends(); renderRepos();
}

/* ── 视觉主题切换 ── */
function applyTheme(name, persist = true) {
  if (!THEMES[name]) name = "blueprint";
  theme = name;
  document.documentElement.setAttribute("data-theme", name);
  if (persist) { try { localStorage.setItem(THEME_KEY, name); } catch {} }
  $$("#themeSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.setTheme === name));
  const label = $("#themeLabel");
  if (label) label.textContent = THEMES[name].name;
  renderAll();
  renderLab(currentLab);
  renderPalette($("#paletteInput") ? $("#paletteInput").value : "");
}
function init() {
  applyTheme(theme, false);
  renderTicker();
  renderLabTabs();
  renderLab("attention");
  renderAll();

  $("#viewToggle").onclick = (e) => {
    const b = e.target.closest("button[data-view]");
    if (!b) return;
    state.view = b.dataset.view;
    $$("#viewToggle button").forEach((x) => x.classList.toggle("active", x === b));
    renderTiers();
  };
  $("#startTopBtn").onclick = () => { const n = LESSONS.find((l) => !state.passed[l.id]) || LESSONS[0]; openLesson(n.id); };
  $("#heroQuizBtn").onclick = () => { const n = LESSONS[Math.floor(Math.random() * LESSONS.length)]; openLesson(n.id); };
  $$("#themeSwitch button").forEach((b) => b.onclick = () => applyTheme(b.dataset.setTheme));
  $("#outlineBtn").onclick = openPalette;
  $("#dockPalette").onclick = openPalette;
  $("#modalClose").onclick = closeLesson;
  $("#lessonOverlay").onclick = (e) => { if (e.target.id === "lessonOverlay") closeLesson(); };
  $("#paletteInput").oninput = (e) => renderPalette(e.target.value);
  $("#palette").onclick = (e) => { if (e.target.id === "palette") closePalette(); };
  $("#courseSearch").oninput = renderCourses;
  $("#repoSearch").oninput = renderRepos;
  $$("#dock [data-jump]").forEach((b) => b.onclick = () => $(b.dataset.jump).scrollIntoView({ behavior: "smooth" }));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
    if (e.key === "Escape") { closePalette(); closeLesson(); }
    if ($("#palette").classList.contains("open") && e.key === "Enter") {
      const first = $(".palette-item");
      if (first) { closePalette(); openLesson(first.dataset.pal); }
    }
  });
  const sections = ["top", "roadmap", "labs", "courses", "legends", "vault"];
  window.addEventListener("scroll", () => {
    let cur = "top";
    sections.forEach((id) => { const el = $("#" + id); if (el && el.getBoundingClientRect().top <= 160) cur = id; });
    $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }, { passive: true });
}
init();
