/* =========================================================
   الأربعون — الجزء التفاعلي
   ========================================================= */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const pad = (n) => String(n).padStart(2, "0");
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
};

/* ---------- 1. اللغة ---------- */
let lang = store.get("arbaeen-lang") === "en" ? "en" : "ar";
const T = (key) => I18N[lang][key];
const num = (n) => (lang === "ar" ? String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(n));
const H = (h) => h[lang];   // نص الحديث باللغة الحالية

/* ---------- 2. بيانات المستخدمة (محفوظة في المتصفح) ---------- */
const KEY = "arbaeen-v3";   // غيّري الرقم ده لو عايزة تصفّري الأختام عند كل الناس
let user = load();
function load() {
  try {
    const data = JSON.parse(store.get(KEY));
    if (data && data.saved) return data;
  } catch {}
  return { name: "", saved: {} };
}
const persist = () => store.set(KEY, JSON.stringify(user));
const isSaved = (n) => Boolean(user.saved[n]);
const isComplete = () => HADITHS.every((h) => isSaved(h.n));   // الشهادة بس لما الـ ٤٢ يتختموا
if (user.completedAt && !isComplete()) delete user.completedAt;

/* ---------- 3. الدارك مود ---------- */
const root = document.documentElement;
function applyTheme(theme) {
  root.dataset.theme = theme;
  const btn = $(".js-theme");
  btn.textContent = theme === "dark" ? "☀" : "☾";
  btn.setAttribute("aria-label", theme === "dark" ? T("lightLabel") : T("darkLabel"));
}
$(".js-theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  store.set("arbaeen-theme", next);
  applyTheme(next);
});

/* ---------- 4. الساعة ---------- */
function tickClock() {
  $(".js-clock").textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}
tickClock();
setInterval(tickClock, 20000);

/* ---------- 5. لوحة الرحلات ---------- */
const rowsBox = $(".js-rows");
HADITHS.forEach((h, i) => {
  const row = document.createElement("button");
  row.className = "row";
  row.type = "button";
  row.setAttribute("role", "listitem");
  const d = Math.min(i, 15) * 0.035;   // أول ١٥ صف ورا بعض بسرعة
  row.innerHTML = `
    <span class="row__code">AR${pad(h.n)}</span>
    <span class="flap"><span class="ch route" style="--d:${d}s"><span class="js-from"></span><i aria-hidden="true">✈</i><b class="js-to"></b></span></span>
    <span class="row__gate">${pad(h.n)}</span>
    <span class="status js-status"></span>`;
  row.addEventListener("click", () => openTicket(i));
  rowsBox.append(row);
});

// اللوحة بتقلب كلماتها قبل ما توصلي لها بشوية
const board = $(".board");
new IntersectionObserver((entries, obs) => {
  if (!entries[0].isIntersecting) return;
  board.classList.add("is-live");
  setTimeout(() => board.classList.add("is-done"), 1600);   // نشيل will-change بعد الحركة علشان الأداء
  obs.disconnect();
}, { rootMargin: "0px 0px 25% 0px" }).observe(board);

/* ---------- 6. تحديث الكلام والحالة ---------- */
function refreshAll() {
  const name = user.name.trim();
  const count = Object.keys(user.saved).length;

  [...rowsBox.children].forEach((row, i) => {
    const h = HADITHS[i], L = H(h), done = isSaved(h.n);
    row.querySelector(".js-from").textContent = L.from;
    row.querySelector(".js-to").textContent = L.to;
    row.setAttribute("aria-label", T("rowLabel")(num(h.n), L.from, L.to));
    const s = row.querySelector(".js-status");
    s.textContent = done ? T("done") : T("available");
    s.classList.toggle("status--done", done);
  });

  $(".js-count-label").innerHTML = T("navCount")(num(count));
  $(".js-name-field").textContent = name || T("you");
  $(".js-t-name").textContent = name || T("you");
  $(".js-cert-open").hidden = !isComplete();
}

/* ---------- 7. تبديل اللغة ---------- */
function applyLang() {
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = T("pageTitle");
  $$("[data-i18n]").forEach((el) => (el.textContent = T(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = T(el.dataset.i18nHtml)));
  const lb = $(".js-lang");
  lb.textContent = T("langBtn");
  lb.setAttribute("aria-label", T("langLabel"));
  $(".js-prev").setAttribute("aria-label", T("prev"));
  $(".js-next").setAttribute("aria-label", T("next"));
  // الأسهم بتتقلب مع اتجاه اللغة
  $(".js-prev").textContent = lang === "ar" ? "→" : "←";
  $(".js-next").textContent = lang === "ar" ? "←" : "→";
  $(".js-cert-input").placeholder = T("certPlaceholder");
  applyTheme(root.dataset.theme || "light");
  refreshAll();
  if (!modal.hidden) fillTicket(current);
  if (!certModal.hidden) fillCert();
}

$(".js-lang").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  store.set("arbaeen-lang", lang);
  applyLang();
});

/* ---------- 8. التذكرة ---------- */
const modal = $(".modal");
const ticket = $(".ticket");
const stamp = $(".js-stamp");
const zone = $(".stamp-zone");
const saveBtn = $(".js-save");
let current = 0;
let lastFocus = null;

function fillTicket(i) {
  const h = HADITHS[i], L = H(h);
  current = i;
  const len = L.text.length * (lang === "en" ? 0.6 : 1);   // الإنجليزي حروفه أكتر
  ticket.classList.toggle("is-long", len > 450 && len <= 900);
  ticket.classList.toggle("is-xlong", len > 900);

  $(".js-t-code").textContent = T("code")(`AR${pad(h.n)}`, num(h.n));
  $(".js-t-from").textContent = L.from;
  $(".js-t-to").textContent = L.to;
  $(".js-t-title").textContent = T("hadith")(num(h.n), L.title);
  $(".js-t-text").textContent = L.text;
  $(".js-t-source").textContent = L.source;
  $(".js-t-sharh").textContent = L.sharh;
  $(".js-t-gate").textContent = pad(h.n);

  const done = isSaved(h.n);
  stamp.classList.remove("is-stamping");
  stamp.classList.toggle("is-on", done);
  zone.classList.toggle("has-stamp", done);
  $(".js-stamp-date").textContent = done ? new Date(user.saved[h.n]).toLocaleDateString("en-GB") : "";
  saveBtn.textContent = done ? T("saved") : T("save");
  saveBtn.classList.toggle("is-done", done);
  $(".ticket__body").scrollTop = 0;
}

function openTicket(i) {
  lastFocus = document.activeElement;
  fillTicket(i);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => modal.classList.add("is-open"));
  $(".js-close").focus({ preventScroll: true });
}

function closeTicket() {
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => { modal.hidden = true; }, 400);
  if (lastFocus) lastFocus.focus({ preventScroll: true });   // من غير ما الصفحة تتحرك
}

saveBtn.addEventListener("click", () => {
  const n = HADITHS[current].n;
  if (isSaved(n)) return;
  user.saved[n] = new Date().toISOString();
  persist();
  $(".js-stamp-date").textContent = new Date().toLocaleDateString("en-GB");
  zone.classList.add("has-stamp");
  stamp.classList.remove("is-on");
  void stamp.offsetWidth;
  stamp.classList.add("is-stamping");
  ticket.classList.remove("shake");
  void ticket.offsetWidth;
  ticket.classList.add("shake");
  saveBtn.textContent = T("saved");
  saveBtn.classList.add("is-done");

  if (isComplete()) {   // آخر حديث؟ اقفلي التذكرة وافتحي الشهادة
    user.completedAt = new Date().toISOString();
    persist();
    setTimeout(() => { closeTicket(); setTimeout(openCert, 450); }, 1300);
  }
  refreshAll();
});

$(".js-close").addEventListener("click", closeTicket);
$(".js-next").addEventListener("click", () => fillTicket((current + 1) % HADITHS.length));
$(".js-prev").addEventListener("click", () => fillTicket((current - 1 + HADITHS.length) % HADITHS.length));
modal.addEventListener("click", (e) => { if (e.target === modal) closeTicket(); });

/* ---------- 9. الشهادة ---------- */
const certModal = $(".cert-modal");

function fillCert() {
  const name = user.name.trim();
  $(".js-cert-name").textContent = name || "…";
  $(".js-cert-ask").hidden = Boolean(name);
  const when = user.completedAt || Object.values(user.saved).sort().pop() || new Date().toISOString();
  $(".js-cert-date").textContent = new Date(when).toLocaleDateString(T("locale"), { day: "numeric", month: "long", year: "numeric" });
}

function openCert() {
  if (!isComplete()) return;
  fillCert();
  certModal.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => certModal.classList.add("is-open"));
}
function closeCert() {
  certModal.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => { certModal.hidden = true; }, 500);
}

$(".js-cert-open").addEventListener("click", openCert);
$(".js-cert-close").addEventListener("click", closeCert);
$(".js-cert-print").addEventListener("click", () => { if (isComplete()) window.print(); });
$(".js-cert-input").addEventListener("input", (e) => { $(".js-cert-name").textContent = e.target.value.trim() || "…"; });
$(".js-cert-input").addEventListener("change", (e) => {
  user.name = e.target.value.trim().slice(0, 24);
  persist();
  refreshAll();
});

// تنزيل الشهادة صورة — دايمًا بألوان فاتحة، مهما كان الثيم
$(".js-cert-download").addEventListener("click", async () => {
  if (!isComplete()) return;
  // نتأكد إن الخطوط اتحملت للحروف اللي هنرسمها (عربي أو إنجليزي)
  const sample = [user.name, T("certKicker"), T("certLead"), ...T("certBodyLines"), T("arrival"), T("one")].join(" ");
  await Promise.all([
    document.fonts.load('600 40px "Readex Pro"', sample),
    document.fonts.load('300 40px "IBM Plex Sans Arabic"', sample),
    document.fonts.load('400 40px "IBM Plex Sans Arabic"', sample),
    document.fonts.load('22px "IBM Plex Mono"', "AR 42"),
  ]).catch(() => {});
  const C = { paper: "#F8F2EC", ink: "#2E2622", soft: "#6E5F59", muted: "#8A7A73", pink: "#C77D8E", deep: "#8E4D5E" };
  const W = 1600, Hh = 1130, rtl = lang === "ar";
  const c = document.createElement("canvas");
  c.width = W; c.height = Hh;
  const g = c.getContext("2d");
  const display = '"Readex Pro", sans-serif', body = '"IBM Plex Sans Arabic", sans-serif';

  g.fillStyle = C.paper; g.fillRect(0, 0, W, Hh);
  g.strokeStyle = C.deep; g.lineWidth = 3; g.strokeRect(40, 40, W - 80, Hh - 80);
  g.globalAlpha = 0.4; g.lineWidth = 2; g.strokeRect(58, 58, W - 116, Hh - 116); g.globalAlpha = 1;

  g.direction = rtl ? "rtl" : "ltr";
  g.textAlign = "center";
  const text = (t, y, font, color) => { g.font = font; g.fillStyle = color; g.fillText(t, W / 2, y); };

  g.font = `500 22px ${body}`; g.fillStyle = C.muted;
  g.textAlign = rtl ? "right" : "left";
  g.fillText(T("certBrand"), rtl ? W - 110 : 110, 120);
  g.textAlign = rtl ? "left" : "right";
  g.font = '22px "IBM Plex Mono", monospace';
  g.fillText("AR · 42 / 42", rtl ? 110 : W - 110, 120);
  g.textAlign = "center";

  text(T("certKicker"), 250, `600 36px ${display}`, C.pink);
  text(T("certLead"), 320, `300 34px ${body}`, C.soft);
  text(user.name.trim() || "…", 450, `600 112px ${display}`, C.ink);
  g.setLineDash([8, 8]); g.strokeStyle = "rgba(46,38,34,.3)"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(W / 2 - 330, 495); g.lineTo(W / 2 + 330, 495); g.stroke(); g.setLineDash([]);
  const [l1, l2] = T("certBodyLines");
  text(l1, 590, `400 32px ${body}`, C.ink);
  text(l2, 648, `400 32px ${body}`, C.ink);

  const sideA = rtl ? W - 330 : 330, sideB = rtl ? 330 : W - 330;
  g.font = `400 24px ${body}`; g.fillStyle = C.muted;
  g.fillText(T("arrival"), sideA, 850); g.fillText(T("fDestination"), sideB, 850);
  g.font = `600 36px ${display}`; g.fillStyle = C.ink;
  g.fillText($(".js-cert-date").textContent, sideA, 900); g.fillText(T("one"), sideB, 900);

  g.save(); g.translate(W / 2, 870); g.rotate(-0.21);
  g.strokeStyle = C.pink; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 110, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 94, 0, Math.PI * 2); g.stroke();
  const [s1, s2] = T("sealLines");
  g.fillStyle = C.pink; g.font = `600 ${rtl ? 32 : 26}px ${display}`; g.fillText(s1, 0, -6); g.fillText(s2, 0, 34);
  g.restore();

  const a = document.createElement("a");
  a.download = T("certFile");
  a.href = c.toDataURL("image/png");
  a.click();
});

/* ---------- 10. الريست برسالة تأكيد ---------- */
const confirmBox = $(".confirm");
function askReset() {
  confirmBox.hidden = false;
  requestAnimationFrame(() => confirmBox.classList.add("is-open"));
  $(".js-confirm-no").focus({ preventScroll: true });
}
function hideConfirm() {
  confirmBox.classList.remove("is-open");
  setTimeout(() => { confirmBox.hidden = true; }, 300);
}
$$(".js-reset").forEach((b) => b.addEventListener("click", askReset));
$(".js-confirm-no").addEventListener("click", hideConfirm);
confirmBox.addEventListener("click", (e) => { if (e.target === confirmBox) hideConfirm(); });
$(".js-confirm-yes").addEventListener("click", () => {
  user.saved = {};
  delete user.completedAt;
  persist();
  refreshAll();
  hideConfirm();
  if (!certModal.hidden) closeCert();
});

/* ---------- 11. الكيبورد ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!confirmBox.hidden) hideConfirm();
    else if (!certModal.hidden) closeCert();
    else if (!modal.hidden) closeTicket();
    return;
  }
  if (modal.hidden) return;
  const forward = lang === "ar" ? "ArrowLeft" : "ArrowRight";
  const backward = lang === "ar" ? "ArrowRight" : "ArrowLeft";
  if (e.key === forward) $(".js-next").click();
  if (e.key === backward) $(".js-prev").click();
});

/* ---------- 12. ظهور الأقسام بنعومة ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
$$("[data-reveal]").forEach((el) => revealObserver.observe(el));

/* ---------- 13. نوقف حركة الطيارات لما الهيرو يبقى برا الشاشة (علشان الأداء) ---------- */
const routes = $(".hero__routes");
if (routes && routes.pauseAnimations) {
  new IntersectionObserver(([e]) => (e.isIntersecting ? routes.unpauseAnimations() : routes.pauseAnimations()))
    .observe($(".hero"));
}

/* ---------- البداية ---------- */
applyLang();

/* اللودر: بيستنى الصفحة والخطوط، وأقل حاجة ثانية علشان الحركة تتشاف */
const loadStart = performance.now();
const pageLoaded = new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r)));
const ready = () => root.classList.add("is-ready");
Promise.all([pageLoaded, document.fonts.ready])
  .then(() => setTimeout(ready, Math.max(0, 600 - (performance.now() - loadStart))))
  .catch(ready);
setTimeout(ready, 3000);   // أمان: لو حاجة اتأخرت، الموقع يظهر برضه
