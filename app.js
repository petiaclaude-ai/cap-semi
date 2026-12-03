// ============================================================
// CAP SEMI — logique applicative (tout local, localStorage)
// ============================================================

const STORE_KEY = "capsemi_v1";

function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch (e) { return {}; }
}
function saveStore(s) { localStorage.setItem(STORE_KEY, JSON.stringify(s)); }
let store = loadStore();

// ---------- Navigation ----------
document.querySelectorAll("#tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tabs button").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// ---------- Accueil : bilan initial ----------
function renderBilan() {
  const grid = document.getElementById("bilanGrid");
  grid.innerHTML = "";
  BILAN_TESTS.forEach((t, i) => {
    const div = document.createElement("div");
    div.className = "bilan-item";
    div.innerHTML = `
      <label>${t.name}</label>
      <p>${t.how}</p>
      <span class="when">${t.when}</span>
      <textarea id="bilan_${i}" placeholder="Ton résultat / ressenti…">${(store.bilan && store.bilan[i]) || ""}</textarea>`;
    grid.appendChild(div);
  });
}
document.getElementById("saveBilan").addEventListener("click", () => {
  store.bilan = BILAN_TESTS.map((_, i) => document.getElementById("bilan_" + i).value);
  saveStore(store);
  document.getElementById("bilanSaved").textContent = "✔ Bilan enregistré (" + new Date().toLocaleDateString("fr-FR") + ")";
});

// ---------- Planning ----------
function renderSchedule() {
  const grid = document.getElementById("scheduleGrid");
  grid.innerHTML = "";
  WEEK_SCHEDULE.forEach(d => {
    const row = document.createElement("div");
    row.className = "sched-row " + d.color;
    row.innerHTML = `
      <div class="day">${d.day}</div>
      <div><div class="what">${d.main}</div><div class="dur">${d.alt}</div></div>
      <div></div>
      <div class="note">${d.note}</div>`;
    grid.appendChild(row);
  });
}

// ---------- Course : 24 semaines ----------
let currentWeek = parseInt(localStorage.getItem("capsemi_week") || "1", 10);

function phaseOfWeek(w) {
  return PHASES.find(p => w >= p.weeks[0] && w <= p.weeks[1]) || PHASES[0];
}

function renderRunWeek() {
  localStorage.setItem("capsemi_week", currentWeek);
  const data = RUN_PLAN[currentWeek - 1];
  const ph = phaseOfWeek(currentWeek);
  document.getElementById("weekLabel").textContent = `Semaine ${currentWeek} / 24`;
  document.getElementById("phaseLabel").textContent = ph.name;
  document.getElementById("phaseDesc").innerHTML =
    `<b>${ph.name}</b> — ${ph.desc}` +
    (data.step ? `<br><span class="step-tag">⚠ ${data.step}</span>` : "");

  let html = `<table class="tbl"><thead><tr>
    <th>Jour</th><th>Type</th><th>Durée</th><th>Distance</th><th>Intensité</th><th>Objectif de la séance</th><th>Récupération</th>
  </tr></thead><tbody>`;
  data.sessions.forEach(s => {
    html += `<tr>
      <td class="day">${s.day}</td>
      <td>${s.type}</td>
      <td>${s.dur}</td>
      <td>${s.dist}</td>
      <td>${s.int}</td>
      <td>${s.goal}</td>
      <td>${s.rec}</td>
    </tr>`;
  });
  html += "</tbody></table>";
  document.getElementById("runTable").innerHTML = html;
}
document.getElementById("prevWeek").addEventListener("click", () => {
  if (currentWeek > 1) { currentWeek--; renderRunWeek(); }
});
document.getElementById("nextWeek").addEventListener("click", () => {
  if (currentWeek < RUN_PLAN.length) { currentWeek++; renderRunWeek(); }
});

// ---------- Musculation ----------
function renderStrength() {
  const phWrap = document.getElementById("strengthPhases");
  phWrap.innerHTML = "";
  STRENGTH_PHASES.forEach(p => {
    const div = document.createElement("div");
    div.className = "phase-card";
    div.innerHTML = `<b>${p.label}</b>${p.sets} · ${p.reps}<br>Récup : ${p.rest}<div class="ph-note">${p.note}</div>`;
    phWrap.appendChild(div);
  });

  const wrap = document.getElementById("strengthSessions");
  wrap.innerHTML = "";
  STRENGTH_SESSIONS.forEach(sess => {
    const card = document.createElement("div");
    card.className = "session-card";
    let html = `<h3>${sess.name}</h3><p class="muted">${sess.day} · ${sess.time}</p>`;
    sess.blocks.forEach((b, idx) => {
      const ex = EXERCISES[b.ex];
      html += `
        <div class="ex-row">
          <div class="ex-head" data-ex="${b.ex}">
            <div>
              <div class="ex-name">${ex.name}</div>
              <div class="ex-muscles">${ex.muscles}</div>
            </div>
            <div class="ex-dose">${b.sets} × ${b.reps} · récup ${b.rest} <span class="toggle-hint">▾ détails</span></div>
          </div>
          <div class="ex-details" id="ex_${sess.id}_${idx}">
            <p><b>Technique :</b> ${ex.technique}</p>
            <p><b>Erreurs à éviter :</b> ${ex.errors}</p>
            <p><b>Si c'est trop dur :</b> ${ex.easier}</p>
            <p><b>Quand c'est maîtrisé :</b> ${ex.harder}</p>
          </div>
        </div>`;
    });
    card.innerHTML = html;
    wrap.appendChild(card);
  });

  wrap.querySelectorAll(".ex-head").forEach(h => {
    h.addEventListener("click", () => {
      const det = h.parentElement.querySelector(".ex-details");
      det.classList.toggle("open");
    });
  });
}

// ---------- Nutrition ----------
function renderNutrition() {
  document.getElementById("nutriTable").innerHTML = NUTRITION_PRINCIPES.map(p =>
    `<tr><td><b>${p.role}</b></td><td>${p.why}</td><td>${p.sources}</td></tr>`).join("");

  document.getElementById("journeesGrid").innerHTML = NUTRITION_JOURNEES.map(j => `
    <div class="card">
      <h3>${j.title}</h3>
      <p class="muted">${j.budget}</p>
      <ul>${j.repas.map(r => `<li><b>${r.nom} :</b> ${r.contenu}</li>`).join("")}</ul>
    </div>`).join("");

  document.getElementById("budgetList").innerHTML = NUTRITION_BUDGET.map(x => `<li>${x}</li>`).join("");
  document.getElementById("reglesList").innerHTML = NUTRITION_REGLES.map(x => `<li>${x}</li>`).join("");
}

// ---------- Récupération ----------
function renderRecovery() {
  document.getElementById("recoveryGuide").innerHTML = RECOVERY_GUIDE.map(g => `
    <div class="card">
      <h3>${g.title}</h3>
      <ul>${g.items.map(i => `<li>${i}</li>`).join("")}</ul>
    </div>`).join("");
  document.getElementById("medicalFlags").innerHTML = MEDICAL_FLAGS.map(f => `<li>${f}</li>`).join("");
}

// ---------- Suivi hebdomadaire ----------
let surveyWeek = currentWeek;

function renderSurvey() {
  surveyWeek = currentWeek;
  document.getElementById("surveyWeekLabel").textContent = "semaine " + currentWeek + " du plan";
  const form = document.getElementById("surveyForm");
  const key = "w" + currentWeek;
  const saved = (store.surveys && store.surveys[key]) || {};
  form.innerHTML = `<div class="survey-grid">` + SURVEY_QUESTIONS.map(q => {
    const val = saved[q.id] !== undefined ? saved[q.id] : "";
    if (q.type === "choice") {
      return `<div class="survey-item"><label>${q.label}</label>
        <select id="sv_${q.id}">
          <option value="">— choisir —</option>
          ${q.options.map(o => `<option ${val === o ? "selected" : ""}>${o}</option>`).join("")}
        </select></div>`;
    }
    return `<div class="survey-item"><label>${q.label}</label>
      <input type="number" id="sv_${q.id}" min="${q.min}" max="${q.max}" value="${val}"></div>`;
  }).join("") + `</div>
  <div class="survey-item"><label>Notes librement (ressenti, douleur, météo, progrès…)</label>
  <input type="text" id="sv_note" value="${saved.note || ""}" placeholder="Ex : sortie longue plus facile qu'il y a 4 semaines"></div>`;
}

document.getElementById("saveSurvey").addEventListener("click", () => {
  store.surveys = store.surveys || {};
  const entry = { date: new Date().toISOString().slice(0, 10) };
  SURVEY_QUESTIONS.forEach(q => {
    const el = document.getElementById("sv_" + q.id);
    entry[q.id] = el ? el.value : "";
  });
  entry.note = (document.getElementById("sv_note") || {}).value || "";
  store.surveys["w" + surveyWeek] = entry;
  saveStore(store);
  document.getElementById("surveySaved").textContent = "✔ Semaine " + surveyWeek + " enregistrée";
  renderHistory();
});

function renderHistory() {
  const wrap = document.getElementById("historyTable");
  const keys = Object.keys(store.surveys || {}).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
  if (!keys.length) { wrap.innerHTML = `<p class="muted">Aucune semaine enregistrée pour l'instant.</p>`; return; }
  wrap.innerHTML = keys.map(k => {
    const s = store.surveys[k];
    const douleur = s.douleur || "";
    const cls = /persistante|Marquée/.test(douleur) ? "flag" : (/Aucune/.test(douleur) ? "good" : "");
    return `<div class="history-item">
      <b>Semaine ${k.slice(1)}</b> (${s.date}) —
      ${s.seances || "?"} course(s), ${s.muscu || "?"} muscu,
      sommeil ${s.sommeil || "?"} h,
      respi : ${s.respi || "?"}, jambes : ${s.jambes || "?"},
      motivation : ${s.motivation || "?"}/5,
      <span class="${cls}">douleur : ${douleur || "?"}</span>
      ${s.technique ? ` · technique : ${s.technique}` : ""}
      ${s.note ? `<br><em>${s.note}</em>` : ""}
    </div>`;
  }).join("");
}

document.getElementById("exportData").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "cap-semi-suivi.json";
  a.click();
});
document.getElementById("clearData").addEventListener("click", () => {
  if (confirm("Effacer définitivement ton bilan et tout ton suivi ?")) {
    localStorage.removeItem(STORE_KEY);
    localStorage.removeItem("capsemi_week");
    store = {};
    renderBilan(); renderSurvey(); renderHistory();
  }
});

// ---------- Semi : critères cochables ----------
function renderCriteria() {
  const ul = document.getElementById("criteriaList");
  ul.innerHTML = "";
  const saved = store.criteria || [];
  SEMI_CRITERIA.forEach((c, i) => {
    const li = document.createElement("li");
    li.textContent = c;
    if (saved[i]) li.classList.add("done");
    li.addEventListener("click", () => {
      saved[i] = !saved[i];
      store.criteria = saved;
      saveStore(store);
      li.classList.toggle("done");
    });
    ul.appendChild(li);
  });
}

// ---------- Init ----------
renderBilan();
renderSchedule();
renderRunWeek();
renderStrength();
renderNutrition();
renderRecovery();
renderSurvey();
renderHistory();
renderCriteria();
