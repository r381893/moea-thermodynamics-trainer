// 經濟部國營機械專B｜熱力學與熱機學 250 堂自學系統 主程式 app.js
(function () {
  const STORAGE_KEY = "moea_thermo_trainer_v1";

  // 預設同步使用者先前於進度帳本已完成的 Day 1 與 Day 2（亦可隨時點擊取消勾選）
  const defaultState = {
    completedDays: {
      "1": { manual: true, score: null, date: "2026-12-27" },
      "2": { manual: true, score: null, date: "2026-12-27" }
    },
    mistakes: [],          // ["m01", ...]
    essayRubrics: {},      // { "e01": [0, 1, 2], ... } 記錄每道申論題勾選的得分項索引
    mockHistory: [],       // [{ mode, score, total, pct, date }]
    selectedDay: 3,        // 接續 Day 3 開始
    theme: "dark"
  };

  let state = loadState();
  let currentView = "dashboard";
  let scheduleFilter = "all"; // "all" | "p1" | "p2" | "p3" | "p4" | "todo" | "done" | "friday"
  let scheduleSearch = "";
  let essayFilter = "all";
  let essaySearch = "";

  // 30-min (10-15-5) study timer
  let timerSeconds = 30 * 60;
  let timerInterval = null;

  // Mock exam timer
  let mockInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      return { ...JSON.parse(JSON.stringify(defaultState)), ...JSON.parse(raw) };
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateBadges();
  }

  // KaTeX Math Rendering Helper
  function renderMathInPage(targetEl) {
    const el = targetEl || document.getElementById("viewRoot");
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch {}
    }
  }
  window.renderMathInPage = renderMathInPage;
  window.addEventListener("load", () => renderMathInPage(document.body));

  function getMcqById(id) {
    return (window.MCQ_BANK || []).find(q => q.id === id);
  }

  function getEssayById(id) {
    return (window.MOEA_ESSAY_BANK || []).find(e => e.id === id);
  }

  function getDayObj(dayNum) {
    return (window.CURRICULUM_DAYS || []).find(d => d.day === Number(dayNum)) || window.CURRICULUM_DAYS[0];
  }

  function getNextUncompletedDay() {
    for (let d = 1; d <= 250; d++) {
      if (!state.completedDays[String(d)]) return d;
    }
    return 250;
  }

  function toggleDayComplete(dayNum) {
    const key = String(dayNum);
    if (state.completedDays[key]) {
      delete state.completedDays[key];
    } else {
      state.completedDays[key] = {
        manual: true,
        score: null,
        date: new Date().toLocaleDateString("zh-TW")
      };
    }
    saveState();
  }

  function addMistake(qId) {
    if (!state.mistakes.includes(qId)) {
      state.mistakes.push(qId);
      saveState();
    }
  }

  function removeMistake(qId) {
    state.mistakes = state.mistakes.filter(id => id !== qId);
    saveState();
  }

  function calcEssayScore(essay) {
    const checked = state.essayRubrics[essay.id] || [];
    return checked.reduce((acc, idx) => acc + (essay.rubric[idx] ? essay.rubric[idx].pts : 0), 0);
  }

  function updateBadges() {
    const doneCount = Object.keys(state.completedDays).length;
    const progEl = document.getElementById("navProgBadge");
    const dayEl = document.getElementById("navDayBadge");
    const essayEl = document.getElementById("navEssayBadge");
    const mBadge = document.getElementById("navMistakeBadge");

    if (progEl) progEl.textContent = `${doneCount}/250`;
    if (dayEl) dayEl.textContent = `Day ${state.selectedDay}`;
    if (essayEl) essayEl.textContent = `${(window.MOEA_ESSAY_BANK || []).length}題`;
    if (mBadge) {
      mBadge.textContent = String(state.mistakes.length);
      mBadge.className = state.mistakes.length > 0 ? "badge danger" : "badge success";
    }
  }

  // Theme
  function applyTheme() {
    document.body.classList.toggle("light", state.theme === "light");
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "light" ? "🌙 深色模式" : "☀️ 淺色模式";
  }

  // Navigation
  const VIEW_TITLES = {
    dashboard: "📊 學習總覽（經濟部國營機械專B・一年期 250 堂）",
    lesson: "📖 今日 10-15-5 微課堂",
    schedule: "📅 50 週 / 250 堂年度完整課表",
    lab: "🎬 熱力學與熱機學互動實驗室",
    toolkit: "📚 熱力學九大物性表（表 A-1 ~ A-27）＆智慧自動內插中心",
    essays: "🏛️ 經濟部國營聯招（台電／中油／台水）歷屆申論題庫",
    mistakes: "📝 自動錯題本",
    mock: "🏆 國營機械專B 雙模式限時模擬考"
  };

  function navigate(view, opts = {}) {
    if (mockInterval && view !== "mock") {
      clearInterval(mockInterval);
      mockInterval = null;
    }
    if (window.ThermoSimulators) window.ThermoSimulators.stopAnimLoop();
    if (window.ProblemVisuals) window.ProblemVisuals.clearVisualTimers();
    if (window.ThermoVoice && opts.keepVoice !== true) window.ThermoVoice.stop();

    currentView = view;
    if (opts.day) {
      state.selectedDay = Number(opts.day);
      saveState();
    }

    document.querySelectorAll("#sidebarNav .nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("viewTitle").textContent = VIEW_TITLES[view] || "國營熱力學基地";

    const root = document.getElementById("viewRoot");
    if (view === "dashboard") renderDashboard(root);
    else if (view === "lesson") renderLesson(root);
    else if (view === "schedule") renderSchedule(root);
    else if (view === "lab") window.ThermoSimulators.renderLab(root, opts.simId || "rankine_cycle");
    else if (view === "toolkit") window.SteamToolkit.renderToolkit(root);
    else if (view === "essays") renderEssays(root);
    else if (view === "mistakes") renderMistakes(root);
    else if (view === "mock") renderMock(root);

    renderMathInPage(root);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // VIEW 1: DASHBOARD
  // =========================================================================
  function renderDashboard(root) {
    const doneCount = Object.keys(state.completedDays).length;
    const pct = ((doneCount / 250) * 100).toFixed(1);
    const nextDayNum = getNextUncompletedDay();
    const nextDay = getDayObj(nextDayNum);
    const essays = window.MOEA_ESSAY_BANK || [];
    const gradedEssays = essays.filter(e => (state.essayRubrics[e.id] || []).length > 0).length;
    const deepCount = (window.CURRICULUM_DAYS || []).filter(d => d.depthLevel === "deep").length;
    const bestMock = state.mockHistory.length
      ? `${Math.max(...state.mockHistory.map(m => m.pct))}%`
      : "尚未測驗";

    root.innerHTML = `
      <div class="grid-4">
        <div class="card">
          <div style="font-size:12.5px;color:var(--muted);font-weight:700;">年度微課程完成進度</div>
          <div class="stat-value" style="color:var(--primary);">${doneCount} <span style="font-size:15px;color:var(--muted);">/ 250 堂</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="stat-sub">完成率 ${pct}%（目前已內建 ${deepCount} 堂深度詳解講義）</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px;color:var(--muted);font-weight:700;">國營專B申論題實戰自評</div>
          <div class="stat-value" style="color:var(--accent);">${gradedEssays} <span style="font-size:15px;color:var(--muted);">/ ${essays.length} 題</span></div>
          <div class="stat-sub">每題滿分 25 分・四步驟拆解與配分檢核</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px;color:var(--muted);font-weight:700;">待複習觀念錯題</div>
          <div class="stat-value" style="color:${state.mistakes.length ? "var(--danger)" : "var(--success)"};">${state.mistakes.length} <span style="font-size:15px;color:var(--muted);">題</span></div>
          <div class="stat-sub">${state.mistakes.length ? "點擊左側「自動錯題本」重做歸零" : "目前零錯題，保持絕佳手感！"}</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px;color:var(--muted);font-weight:700;">專B模擬考最佳得分率</div>
          <div class="stat-value" style="color:var(--success);">${bestMock}</div>
          <div class="stat-sub">累計完成 ${state.mockHistory.length} 次限時模擬考</div>
        </div>
      </div>

      <!-- Today's Recommended Lesson Hero -->
      <div class="lesson-header-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
              <span class="badge primary">今日推薦進度・Day ${nextDay.day}（Week ${nextDay.week}）</span>
              <span class="badge ${nextDay.isFridayExam ? "warning" : "success"}">${nextDay.type}</span>
              ${nextDay.depthLevel === "deep" ? `<span class="badge purple">✨ 含手把手詳解範例</span>` : ""}
            </div>
            <h3 style="font-size:20px;margin:4px 0 8px;">${nextDay.title}</h3>
            <p style="margin:0;font-size:14px;color:var(--muted);max-width:760px;">${nextDay.summary}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn primary" id="dashGoLessonBtn">▶️ 開始今日 30 分鐘學習</button>
            <button class="btn accent" id="dashVoiceBtn">🔊 聽語音導讀</button>
          </div>
        </div>
        <div class="callout warn" style="margin:14px 0 0;">
          <strong>🚨 今日考場一句話防呆金句：</strong>${nextDay.siTrap}
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:18px;">
        <!-- 4 Phases Roadmap -->
        <div class="card">
          <h3>🗺️ 一年期四階段奪榜地圖（50 週 × 每週 5 天）</h3>
          <div class="phase-grid">
            ${(window.CURRICULUM_PHASES || []).map(p => {
              const pDays = window.CURRICULUM_DAYS.filter(d => d.phase === p.phase);
              const pDone = pDays.filter(d => state.completedDays[String(d.day)]).length;
              const pPct = Math.round((pDone / pDays.length) * 100);
              return `
                <div class="phase-card ${nextDay.phase === p.phase ? "active-phase" : ""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="font-size:13.5px;color:var(--primary);">${p.title.split("｜")[0]}</strong>
                    <span class="badge">${pDone}/${pDays.length} 堂</span>
                  </div>
                  <div style="font-size:13px;font-weight:700;">${p.title.split("｜")[1]}</div>
                  <div style="font-size:11.5px;color:var(--muted);">${p.weeks}</div>
                  <div class="progress-bar" style="height:7px;margin-top:4px;"><div class="progress-fill" style="width:${pPct}%"></div></div>
                  <button class="btn xs" style="align-self:flex-start;margin-top:4px;" data-jump-phase="${p.phase}">查看本階段課表 →</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Quick Tools & Updates Log -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <h3>⚡ 考場高頻快捷工具</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <button class="btn" data-quick-sim="rankine_cycle">🏭 台電朗肯循環 T-s 圖</button>
              <button class="btn" data-quick-sim="phase_dome">💧 蒸汽鐘罩相變化模擬</button>
              <button class="btn" data-quick-sim="gas_cycles">🔥 Otto/Diesel/Brayton</button>
              <button class="btn" id="dashGoToolkit">📐 蒸汽表線性內插器</button>
            </div>
          </div>

          <div class="card">
            <h3>✨ 網站深度教材＆國營考古題擴充日誌</h3>
            <div style="display:flex;flex-direction:column;gap:10px;max-height:195px;overflow-y:auto;">
              ${(window.UPDATES_LOG || []).slice(0, 6).map(u => `
                <div style="background:var(--surface-2);border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:12.5px;">
                  <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:3px;">
                    <span class="badge primary">${u.tag}</span>
                    <span style="color:var(--muted);font-size:11.5px;">${u.date}</span>
                  </div>
                  <div style="font-weight:700;">${u.title}</div>
                  <div style="color:var(--muted);margin-top:2px;">${u.detail}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector("#dashGoLessonBtn").addEventListener("click", () => {
      navigate("lesson", { day: nextDay.day });
    });
    root.querySelector("#dashVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(nextDay.voiceScript, `Day ${nextDay.day}：${nextDay.title}`);
    });
    root.querySelector("#dashGoToolkit").addEventListener("click", () => navigate("toolkit"));
    root.querySelectorAll("[data-quick-sim]").forEach(btn => {
      btn.addEventListener("click", () => navigate("lab", { simId: btn.dataset.quickSim }));
    });
    root.querySelectorAll("[data-jump-phase]").forEach(btn => {
      btn.addEventListener("click", () => {
        scheduleFilter = "p" + btn.dataset.jumpPhase;
        navigate("schedule");
      });
    });
  }

  // =========================================================================
  // VIEW 2: DAILY 10-15-5 LESSON
  // =========================================================================
  function renderLesson(root) {
    const d = getDayObj(state.selectedDay);
    const doneInfo = state.completedDays[String(d.day)];
    const essay = getEssayById(d.essayId);
    const mcqs = (d.quizIds || []).map(getMcqById).filter(Boolean);
    const illus = window.ProblemVisuals ? window.ProblemVisuals.getPhaseIllustration(d) : null;

    root.innerHTML = `
      <div class="schedule-toolbar">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button class="btn sm" id="prevDayBtn" ${d.day <= 1 ? "disabled" : ""}>← 上一堂</button>
          <select class="select-field" id="dayJumpSelect" style="max-width:300px;">
            ${window.CURRICULUM_DAYS.map(item => `
              <option value="${item.day}" ${item.day === d.day ? "selected" : ""}>
                ${state.completedDays[String(item.day)] ? "✓ " : ""}Day ${item.day}｜${item.title}
              </option>
            `).join("")}
          </select>
          <button class="btn sm" id="nextDayBtn" ${d.day >= 250 ? "disabled" : ""}>下一堂 →</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button class="btn sm accent" id="lessonVoiceBtn">🔊 台灣中文語音講解</button>
          <button class="btn sm check-pill-btn ${doneInfo ? "is-done" : ""}" id="lessonCheckBtn">
            <span class="day-check-box">${doneInfo ? "✓" : ""}</span>
            <span>${doneInfo ? "已完成本堂（點擊取消）" : "標記本堂完成"}</span>
          </button>
        </div>
      </div>

      <div class="lesson-header-card">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
          <span class="badge primary">Week ${d.week}・Phase ${d.phase}</span>
          <span class="badge ${d.isFridayExam ? "warning" : "success"}">${d.type}</span>
          ${d.depthLevel === "deep" ? `<span class="badge purple">✨ 深度詳解講義</span>` : ""}
        </div>
        <h3 style="font-size:21px;margin:4px 0 8px;">Day ${d.day}：${d.title}</h3>
        <p style="margin:0;font-size:14px;color:var(--muted);">${d.summary}</p>
      </div>

      <!-- Embedded Interactive Simulator for Today's Topic -->
      <div style="margin-bottom:16px;" id="lessonSimMount"></div>

      ${illus ? `
        <div class="illus-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:13.5px;color:var(--primary);">${illus.caption}</strong>
            <button class="btn xs" id="toggleIllusBtn">收合插畫</button>
          </div>
          <div id="illusImgWrap">
            <img src="${illus.src}" alt="${illus.caption}" loading="lazy" />
          </div>
        </div>
      ` : ""}

      <div class="lesson-layout">
        <!-- Left Column: 10-min Core Concepts, Formulas, Worked Example -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <h3>🧠 【前 10 分鐘】核心物理直覺與必背公式</h3>
            <div class="formula-box">
              <div class="formula-title">本單元核心方程式</div>
              <div>${d.formulas}</div>
            </div>
            <ul class="lesson-list">
              ${d.keyPoints.map(kp => `<li>${kp}</li>`).join("")}
            </ul>
            <div class="callout warn">
              <strong>🚨 考場 SI 單位＆觀念防呆金句：</strong><br/>${d.siTrap}
            </div>
          </div>

          ${d.workedExample ? `
            <div class="card">
              <h3>✍️ 手把手實戰範例拆解：${d.workedExample.title}</h3>
              <div class="callout" style="margin-top:6px;">
                <strong>【題目】</strong>${d.workedExample.problem}
              </div>
              <div class="sim-canvas-wrap" style="margin:10px 0;">
                ${window.ProblemVisuals.getWorkedExampleDiagramSVG(d.day)}
              </div>
              ${window.ProblemVisuals.formatSolutionAsCards(d.workedExample.solution)}
            </div>
          ` : `
            <div class="card">
              <h3>🧭 本單元標準三步破題視覺流程</h3>
              <div class="sim-canvas-wrap">
                ${window.ProblemVisuals.getWorkedExampleDiagramSVG(d.day)}
              </div>
            </div>
          `}

          ${essay ? `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <h3 style="margin:0;">🏛️ 對應國營機械專B 申論計算實戰（25 分）</h3>
                <span class="badge warning">${essay.yearTag.split("｜")[0]}</span>
              </div>
              <div style="font-weight:700;font-size:15px;margin-bottom:6px;">${essay.title}</div>
              <div class="callout warn" style="font-size:12.5px;"><strong>🎯 審題雷達：</strong>${essay.radar}</div>
              <div id="lessonEssayVisMount"></div>
              ${window.ProblemVisuals.formatEssayPromptHTML(essay.prompt)}
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn sm primary" id="toggleLessonEssaySol">📖 展開四步驟標準申論擬答＆自評表</button>
                <button class="btn sm" id="goFullEssayBankBtn">前往申論題庫看更多 →</button>
              </div>
              <div id="lessonEssaySolWrap" style="display:${d.isFridayExam ? "block" : "none"};margin-top:12px;">
                ${renderEssayStepsAndRubricHTML(essay)}
              </div>
            </div>
          ` : ""}
        </div>

        <!-- Right Column: 15-min Quick Concept & Calculation Check -->
        <div class="card">
          <h3>⚡ 【隨堂快測】觀念與單位防呆檢核（${mcqs.length} 題）</h3>
          <p style="font-size:12.5px;color:var(--muted);margin-top:0;">
            答對率達 60% 以上自動打卡完成 Day ${d.day}；答錯題目會自動收錄至「自動錯題本」！
          </p>
          <div id="lessonQuizBox">
            ${mcqs.map((q, idx) => `
              <div class="q-item" data-qid="${q.id}">
                <div class="q-stem">${idx + 1}. ${q.stem}</div>
                <div class="q-options">
                  ${q.options.map((opt, oi) => `
                    <button class="q-opt" data-oi="${oi}">
                      <strong>(${String.fromCharCode(65 + oi)})</strong>
                      <span>${opt}</span>
                    </button>
                  `).join("")}
                </div>
                <div class="q-exp" style="display:none;"></div>
              </div>
            `).join("")}
          </div>
          <button class="btn primary" style="width:100%;" id="submitLessonQuizBtn">送出隨堂快測並批改</button>
          <div id="lessonQuizResult" style="margin-top:12px;"></div>
        </div>
      </div>
    `;

    // Mount embedded simulator & essay problem visualizer
    window.ThermoSimulators.mountSimulator(root.querySelector("#lessonSimMount"), d.simId);
    if (essay && window.ProblemVisuals) {
      const visEl = root.querySelector("#lessonEssayVisMount");
      if (visEl) window.ProblemVisuals.mountEssayVisualizer(visEl, essay.id);
    }
    const toggleIllusBtn = root.querySelector("#toggleIllusBtn");
    if (toggleIllusBtn) {
      toggleIllusBtn.addEventListener("click", () => {
        const wrap = root.querySelector("#illusImgWrap");
        const hidden = wrap.style.display === "none";
        wrap.style.display = hidden ? "block" : "none";
        toggleIllusBtn.textContent = hidden ? "收合插畫" : "展開插畫";
      });
    }

    // Controls
    root.querySelector("#prevDayBtn").addEventListener("click", () => {
      if (d.day > 1) navigate("lesson", { day: d.day - 1 });
    });
    root.querySelector("#nextDayBtn").addEventListener("click", () => {
      if (d.day < 250) navigate("lesson", { day: d.day + 1 });
    });
    root.querySelector("#dayJumpSelect").addEventListener("change", (e) => {
      navigate("lesson", { day: Number(e.target.value) });
    });
    root.querySelector("#lessonVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(d.voiceScript, `Day ${d.day}：${d.title}`);
    });
    root.querySelector("#lessonCheckBtn").addEventListener("click", () => {
      toggleDayComplete(d.day);
      renderLesson(root);
      renderMathInPage(root);
    });

    // Essay toggle & rubric binding
    const toggleBtn = root.querySelector("#toggleLessonEssaySol");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const wrap = root.querySelector("#lessonEssaySolWrap");
        const open = wrap.style.display === "none";
        wrap.style.display = open ? "block" : "none";
        toggleBtn.textContent = open ? "🔼 收合四步驟標準申論擬答" : "📖 展開四步驟標準申論擬答＆自評表";
      });
    }
    const goEssayBtn = root.querySelector("#goFullEssayBankBtn");
    if (goEssayBtn) goEssayBtn.addEventListener("click", () => navigate("essays"));
    bindRubricCheckboxes(root);

    // Quiz selection & grading
    const selections = {};
    root.querySelectorAll("#lessonQuizBox .q-item").forEach(qEl => {
      const qid = qEl.dataset.qid;
      qEl.querySelectorAll(".q-opt").forEach(optBtn => {
        optBtn.addEventListener("click", () => {
          selections[qid] = Number(optBtn.dataset.oi);
          qEl.querySelectorAll(".q-opt").forEach(b => b.classList.toggle("selected", b === optBtn));
        });
      });
    });

    root.querySelector("#submitLessonQuizBtn").addEventListener("click", () => {
      let correct = 0;
      mcqs.forEach(q => {
        const qEl = root.querySelector(`.q-item[data-qid="${q.id}"]`);
        const chosen = selections[q.id];
        const isRight = chosen === q.answer;
        if (isRight) {
          correct += 1;
          removeMistake(q.id);
        } else {
          addMistake(q.id);
        }
        qEl.querySelectorAll(".q-opt").forEach(b => {
          const oi = Number(b.dataset.oi);
          b.classList.remove("selected", "correct", "wrong");
          if (oi === q.answer) b.classList.add("correct");
          else if (oi === chosen) b.classList.add("wrong");
        });
        const expEl = qEl.querySelector(".q-exp");
        expEl.style.display = "block";
        expEl.innerHTML = `<strong>詳解：</strong>${q.exp}`;
      });

      const score = Math.round((correct / Math.max(1, mcqs.length)) * 100);
      if (score >= 60) {
        state.completedDays[String(d.day)] = {
          manual: false,
          score,
          date: new Date().toLocaleDateString("zh-TW")
        };
        saveState();
      }
      const resBox = root.querySelector("#lessonQuizResult");
      resBox.innerHTML = `
        <div class="callout ${score >= 60 ? "success" : "danger"}">
          <strong>測驗結果：${score} 分（答對 ${correct}/${mcqs.length} 題）</strong><br/>
          ${score >= 60 ? `🎉 已自動為您打卡完成 Day ${d.day}！` : "錯題已自動收錄至「錯題本」，看完詳解可再試一次！"}
        </div>
      `;
      renderMathInPage(root);
    });
  }

  // =========================================================================
  // VIEW 3: 250-DAY FULL SCHEDULE
  // =========================================================================
  function renderSchedule(root) {
    const doneCount = Object.keys(state.completedDays).length;

    root.innerHTML = `
      <div class="schedule-toolbar">
        <div class="filter-group" id="schedFilters">
          <button class="filter-btn ${scheduleFilter === "all" ? "active" : ""}" data-f="all">全部 (250)</button>
          <button class="filter-btn ${scheduleFilter === "p1" ? "active" : ""}" data-f="p1">Phase 1 基礎與第一定律</button>
          <button class="filter-btn ${scheduleFilter === "p2" ? "active" : ""}" data-f="p2">Phase 2 第二定律與熵</button>
          <button class="filter-btn ${scheduleFilter === "p3" ? "active" : ""}" data-f="p3">Phase 3 熱機與冷凍循環</button>
          <button class="filter-btn ${scheduleFilter === "p4" ? "active" : ""}" data-f="p4">Phase 4 國營考古衝刺</button>
          <button class="filter-btn ${scheduleFilter === "friday" ? "active" : ""}" data-f="friday">🏛️ 週五申論日 (50)</button>
          <button class="filter-btn ${scheduleFilter === "todo" ? "active" : ""}" data-f="todo">未完成 (${250 - doneCount})</button>
          <button class="filter-btn ${scheduleFilter === "done" ? "active" : ""}" data-f="done">已完成 (${doneCount})</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <input class="input-field" type="search" id="schedSearchInput" placeholder="搜尋主題（如：朗肯、噴嘴、熵、露點）..." value="${scheduleSearch}" style="min-width:220px;" />
        </div>
      </div>
      <div id="schedWeeksList"></div>
    `;

    function renderWeeksList() {
      const listEl = root.querySelector("#schedWeeksList");
      const kw = scheduleSearch.trim().toLowerCase();

      const html = window.CURRICULUM_WEEKS.map(w => {
        const days = window.CURRICULUM_DAYS.filter(d => d.week === w.week).filter(d => {
          const isDone = Boolean(state.completedDays[String(d.day)]);
          if (scheduleFilter === "p1" && d.phase !== 1) return false;
          if (scheduleFilter === "p2" && d.phase !== 2) return false;
          if (scheduleFilter === "p3" && d.phase !== 3) return false;
          if (scheduleFilter === "p4" && d.phase !== 4) return false;
          if (scheduleFilter === "friday" && !d.isFridayExam) return false;
          if (scheduleFilter === "todo" && isDone) return false;
          if (scheduleFilter === "done" && !isDone) return false;
          if (kw) {
            const hay = `${d.day} ${d.title} ${w.title} ${w.focus} ${d.siTrap}`.toLowerCase();
            if (!hay.includes(kw)) return false;
          }
          return true;
        });

        if (!days.length) return "";
        const weekAllDays = window.CURRICULUM_DAYS.filter(d => d.week === w.week);
        const weekDone = weekAllDays.filter(d => state.completedDays[String(d.day)]).length;

        return `
          <div class="week-block">
            <div class="week-header">
              <div>
                <strong style="font-size:15.5px;">${w.title}</strong>
                <span style="font-size:12.5px;color:var(--muted);margin-left:8px;">${w.range}｜焦點：${w.focus}</span>
              </div>
              <span class="badge ${weekDone === 5 ? "success" : "primary"}">本週完成 ${weekDone}/5</span>
            </div>
            <div class="day-grid">
              ${days.map(d => {
                const info = state.completedDays[String(d.day)];
                const isCurrent = d.day === state.selectedDay;
                return `
                  <div class="day-card ${info ? "done" : ""} ${isCurrent ? "current" : ""} ${d.isFridayExam ? "friday-exam" : ""}" data-open-day="${d.day}">
                    <div class="day-top">
                      <div class="day-top-left">
                        <button class="day-check-btn ${info ? "checked" : ""}" data-toggle-day="${d.day}" title="點擊切換完成狀態">
                          <span class="day-check-box">${info ? "✓" : ""}</span>
                        </button>
                        <strong>Day ${d.day}</strong>
                      </div>
                      <div style="display:flex;gap:4px;">
                        ${d.depthLevel === "deep" ? `<span class="badge purple">詳解</span>` : ""}
                        <span class="badge ${d.isFridayExam ? "warning" : ""}">${d.isFridayExam ? "專B實戰" : "微課堂"}</span>
                      </div>
                    </div>
                    <div class="day-title">${d.title}</div>
                    <div class="day-meta ${info ? "done-text" : ""}">
                      ${info ? (typeof info.score === "number" ? `✓ 已完成（快測 ${info.score} 分）` : `✓ 已打卡完成`) : "點擊進入微課堂 →"}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("");

      listEl.innerHTML = html || `<div class="card">找不到符合篩選條件的課程單元。</div>`;

      listEl.querySelectorAll("[data-toggle-day]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleDayComplete(Number(btn.dataset.toggleDay));
          renderSchedule(root);
        });
      });
      listEl.querySelectorAll("[data-open-day]").forEach(card => {
        card.addEventListener("click", () => {
          navigate("lesson", { day: Number(card.dataset.openDay) });
        });
      });
    }

    root.querySelectorAll("#schedFilters .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        scheduleFilter = btn.dataset.f;
        renderSchedule(root);
      });
    });
    root.querySelector("#schedSearchInput").addEventListener("input", (e) => {
      scheduleSearch = e.target.value;
      renderWeeksList();
    });

    renderWeeksList();
  }

  // =========================================================================
  // VIEW 6: MOEA PAST EXAM ESSAY BANK
  // =========================================================================
  function renderEssayStepsAndRubricHTML(essay) {
    const checked = state.essayRubrics[essay.id] || [];
    const curPts = calcEssayScore(essay);
    return `
      <div class="essay-steps">
        ${essay.steps.map(st => `
          <div class="essay-step">
            <div class="essay-step-title">${st.title}</div>
            <div style="font-size:13.5px;white-space:pre-line;">${st.content}</div>
          </div>
        `).join("")}
      </div>
      <div class="rubric-box" data-rubric-essay="${essay.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="color:var(--success);font-size:13.5px;">✅ 國營閱卷給分點自評檢核表（勾選已寫對項目）</strong>
          <span class="badge success" data-essay-score-badge="${essay.id}">自評得分：${curPts} / ${essay.points} 分</span>
        </div>
        ${essay.rubric.map((r, ri) => `
          <label class="rubric-item">
            <input type="checkbox" data-essay-id="${essay.id}" data-rubric-idx="${ri}" ${checked.includes(ri) ? "checked" : ""} />
            <span>${r.text} <strong>(+${r.pts} 分)</strong></span>
          </label>
        `).join("")}
      </div>
    `;
  }

  function bindRubricCheckboxes(container) {
    container.querySelectorAll("input[data-essay-id]").forEach(cb => {
      cb.addEventListener("change", () => {
        const eid = cb.dataset.essayId;
        const idx = Number(cb.dataset.rubricIdx);
        const cur = new Set(state.essayRubrics[eid] || []);
        if (cb.checked) cur.add(idx);
        else cur.delete(idx);
        state.essayRubrics[eid] = Array.from(cur);
        saveState();
        const essay = getEssayById(eid);
        const badge = container.querySelector(`[data-essay-score-badge="${eid}"]`);
        if (essay && badge) {
          badge.textContent = `自評得分：${calcEssayScore(essay)} / ${essay.points} 分`;
        }
      });
    });
  }

  function renderEssays(root) {
    const essays = window.MOEA_ESSAY_BANK || [];
    root.innerHTML = `
      <div class="callout" style="margin-top:0;margin-bottom:16px;">
        <strong>💡 國營專B手寫申論練習建議：</strong>經濟部聯招專B為全手寫申論計算卷。建議先在計算紙親手畫出系統邊界與循環圖、按完簡易計算機後，再點開「四步驟標準申論擬答」對照給分點自評；若不確定手寫算式哪裡卡關，可隨時拍照傳回 Antigravity 對話批改！
      </div>
      <div class="schedule-toolbar">
        <div class="filter-group" id="essayFilters">
          <button class="filter-btn ${essayFilter === "all" ? "active" : ""}" data-ef="all">全部母題 (${essays.length})</button>
          <button class="filter-btn ${essayFilter === "1" ? "active" : ""}" data-ef="1">第一定律與充洩氣</button>
          <button class="filter-btn ${essayFilter === "2" ? "active" : ""}" data-ef="2">第二定律、熵與Maxwell</button>
          <button class="filter-btn ${essayFilter === "3" ? "active" : ""}" data-ef="3">動力循環／朗肯／冷凍／燃燒</button>
          <button class="filter-btn ${essayFilter === "4" ? "active" : ""}" data-ef="4">複循環跨章節壓軸</button>
        </div>
        <input class="input-field" type="search" id="essaySearchInput" placeholder="搜尋申論題關鍵字..." value="${essaySearch}" style="min-width:210px;" />
      </div>
      <div id="essayCardsMount"></div>
    `;

    function drawList() {
      const mount = root.querySelector("#essayCardsMount");
      if (window.ProblemVisuals) window.ProblemVisuals.clearVisualTimers(mount);
      const kw = essaySearch.trim().toLowerCase();
      const filtered = essays.filter(e => {
        if (essayFilter !== "all" && String(e.phase) !== essayFilter) return false;
        if (kw && !`${e.title} ${e.yearTag} ${e.prompt} ${e.radar}`.toLowerCase().includes(kw)) return false;
        return true;
      });

      mount.innerHTML = filtered.map(e => {
        const pts = calcEssayScore(e);
        return `
          <div class="essay-card">
            <div class="essay-meta">
              <span class="badge warning">${e.yearTag}</span>
              <span class="badge primary">配分 ${e.points} 分</span>
              ${pts > 0 ? `<span class="badge success">已自評 ${pts}/${e.points} 分</span>` : ""}
            </div>
            <h3 style="font-size:17.5px;margin:4px 0 8px;">${e.title}</h3>
            <div class="callout warn" style="font-size:13px;"><strong>🎯 考場審題雷達：</strong>${e.radar}</div>
            <div data-essay-vis="${e.id}"></div>
            ${window.ProblemVisuals.formatEssayPromptHTML(e.prompt)}
            <button class="btn sm primary" data-toggle-sol="${e.id}">📖 展開／收合四步驟標準申論擬答＆配分檢核</button>
            <div id="sol_${e.id}" style="display:none;margin-top:12px;">
              ${renderEssayStepsAndRubricHTML(e)}
            </div>
          </div>
        `;
      }).join("") || `<div class="card">沒有符合搜尋條件的申論題。</div>`;

      mount.querySelectorAll("[data-essay-vis]").forEach(el => {
        window.ProblemVisuals.mountEssayVisualizer(el, el.dataset.essayVis);
      });

      mount.querySelectorAll("[data-toggle-sol]").forEach(btn => {
        btn.addEventListener("click", () => {
          const box = mount.querySelector(`#sol_${btn.dataset.toggleSol}`);
          box.style.display = box.style.display === "none" ? "block" : "none";
        });
      });
      bindRubricCheckboxes(mount);
      renderMathInPage(mount);
    }

    root.querySelectorAll("#essayFilters .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        essayFilter = btn.dataset.ef;
        renderEssays(root);
        renderMathInPage(root);
      });
    });
    root.querySelector("#essaySearchInput").addEventListener("input", (e) => {
      essaySearch = e.target.value;
      drawList();
    });
    drawList();
  }

  // =========================================================================
  // VIEW 7: MISTAKE NOTEBOOK
  // =========================================================================
  function renderMistakes(root) {
    const list = state.mistakes.map(getMcqById).filter(Boolean);
    if (!list.length) {
      root.innerHTML = `
        <div class="card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:42px;">🎉</div>
          <h3>目前錯題本完全歸零！</h3>
          <p style="color:var(--muted);font-size:14px;">在每日微課堂隨堂快測或觀念模考答錯的題目會自動收錄於此，答對後自動消除。</p>
          <button class="btn primary" id="mistakeGoLesson">前往今日微課堂繼續推進</button>
        </div>
      `;
      root.querySelector("#mistakeGoLesson").addEventListener("click", () => navigate("lesson"));
      return;
    }

    root.innerHTML = `
      <div class="schedule-toolbar">
        <div>共 <strong>${list.length}</strong> 道待複習觀念題（重做答對即自動從錯題本移除）</div>
        <button class="btn sm danger" id="clearAllMistakesBtn">清空錯題本</button>
      </div>
      <div>
        ${list.map((q, idx) => `
          <div class="q-item" data-mqid="${q.id}">
            <div style="margin-bottom:6px;"><span class="badge primary">Phase ${q.phase}｜${q.tag}</span></div>
            <div class="q-stem">${idx + 1}. ${q.stem}</div>
            <div class="q-options">
              ${q.options.map((opt, oi) => `
                <button class="q-opt" data-oi="${oi}">
                  <strong>(${String.fromCharCode(65 + oi)})</strong> <span>${opt}</span>
                </button>
              `).join("")}
            </div>
            <div class="q-exp" style="display:none;"></div>
          </div>
        `).join("")}
      </div>
    `;

    root.querySelector("#clearAllMistakesBtn").addEventListener("click", () => {
      state.mistakes = [];
      saveState();
      renderMistakes(root);
    });

    root.querySelectorAll("[data-mqid]").forEach(qEl => {
      const q = getMcqById(qEl.dataset.mqid);
      qEl.querySelectorAll(".q-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          const oi = Number(btn.dataset.oi);
          qEl.querySelectorAll(".q-opt").forEach(b => {
            const bi = Number(b.dataset.oi);
            b.classList.remove("correct", "wrong");
            if (bi === q.answer) b.classList.add("correct");
            else if (bi === oi) b.classList.add("wrong");
          });
          const exp = qEl.querySelector(".q-exp");
          exp.style.display = "block";
          if (oi === q.answer) {
            removeMistake(q.id);
            exp.innerHTML = `<strong style="color:var(--success);">✅ 答對了！已從錯題本移除。</strong><br/>${q.exp}`;
          } else {
            exp.innerHTML = `<strong style="color:var(--danger);">❌ 再看一次防呆詳解：</strong><br/>${q.exp}`;
          }
          renderMathInPage(qEl);
        });
      });
    });
  }

  // =========================================================================
  // VIEW 8: DUAL-MODE TIMED MOCK EXAM
  // =========================================================================
  function renderMock(root) {
    root.innerHTML = `
      <div class="grid-2" style="margin-bottom:18px;">
        <div class="card">
          <span class="badge primary">模式 A｜25 分鐘快篩</span>
          <h3 style="margin-top:8px;">⚡ 熱力公式與單位防呆快考（15 題）</h3>
          <p style="font-size:13.5px;color:var(--muted);">隨機抽取全範圍 15 道觀念與快算題，檢驗公式熟練度、正負號與 SI 單位陷阱反應速度。</p>
          <button class="btn primary" id="startMcqMockBtn">開始 25 分鐘觀念快篩模考</button>
        </div>
        <div class="card">
          <span class="badge warning">模式 B｜60 分鐘全真配速</span>
          <h3 style="margin-top:8px;">🏛️ 經濟部國營專B 申論全真模考（4 大題＝100 分）</h3>
          <p style="font-size:13.5px;color:var(--muted);">完全比照國營機械專B熱力學半場配速（60 分鐘寫 4 道 25 分手寫申論計算大題），交卷後依給分點自評總分！</p>
          <button class="btn accent" id="startEssayMockBtn">開始 60 分鐘專B申論模考</button>
        </div>
      </div>

      <div id="mockArena"></div>

      ${state.mockHistory.length ? `
        <div class="card" style="margin-top:18px;">
          <h3>📈 歷史模擬考紀錄</h3>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>日期</th><th>模式</th><th>得分</th><th>得分率</th></tr></thead>
              <tbody>
                ${state.mockHistory.slice().reverse().slice(0, 10).map(h => `
                  <tr>
                    <td>${h.date}</td>
                    <td style="text-align:left;">${h.mode}</td>
                    <td>${h.score} / ${h.total}</td>
                    <td><strong>${h.pct}%</strong></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : ""}
    `;

    const arena = root.querySelector("#mockArena");
    root.querySelector("#startMcqMockBtn").addEventListener("click", () => startMcqMock(arena));
    root.querySelector("#startEssayMockBtn").addEventListener("click", () => startEssayMock(arena));
  }

  function startTimerBar(secondsTotal, elId, onExpire) {
    if (mockInterval) clearInterval(mockInterval);
    let rem = secondsTotal;
    const tick = () => {
      const el = document.getElementById(elId);
      if (!el) {
        clearInterval(mockInterval);
        return;
      }
      const m = String(Math.floor(rem / 60)).padStart(2, "0");
      const s = String(rem % 60).padStart(2, "0");
      el.textContent = `⏱️ 剩餘時間 ${m}:${s}`;
      if (rem <= 0) {
        clearInterval(mockInterval);
        if (onExpire) onExpire();
      }
      rem -= 1;
    };
    tick();
    mockInterval = setInterval(tick, 1000);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMcqMock(arena) {
    const questions = shuffle(window.MCQ_BANK).slice(0, 15);
    const answers = {};

    arena.innerHTML = `
      <div class="card">
        <div class="schedule-toolbar" style="margin-bottom:14px;">
          <strong>⚡ 觀念與公式快篩模考進行中（共 15 題）</strong>
          <span class="badge warning" id="mockClock" style="font-size:14px;">⏱️ 剩餘時間 25:00</span>
        </div>
        ${questions.map((q, idx) => `
          <div class="q-item" data-mockq="${q.id}">
            <div class="q-stem">${idx + 1}. ${q.stem}</div>
            <div class="q-options">
              ${q.options.map((opt, oi) => `
                <button class="q-opt" data-oi="${oi}">
                  <strong>(${String.fromCharCode(65 + oi)})</strong> <span>${opt}</span>
                </button>
              `).join("")}
            </div>
            <div class="q-exp" style="display:none;"></div>
          </div>
        `).join("")}
        <button class="btn primary" id="finishMcqMockBtn" style="width:100%;">交卷並檢視成績與詳解</button>
        <div id="mcqMockSummary" style="margin-top:14px;"></div>
      </div>
    `;
    renderMathInPage(arena);

    arena.querySelectorAll("[data-mockq]").forEach(qEl => {
      const qid = qEl.dataset.mockq;
      qEl.querySelectorAll(".q-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          answers[qid] = Number(btn.dataset.oi);
          qEl.querySelectorAll(".q-opt").forEach(b => b.classList.toggle("selected", b === btn));
        });
      });
    });

    function gradeMcqMock() {
      if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
      let right = 0;
      questions.forEach(q => {
        const qEl = arena.querySelector(`[data-mockq="${q.id}"]`);
        const ch = answers[q.id];
        if (ch === q.answer) {
          right += 1;
          removeMistake(q.id);
        } else {
          addMistake(q.id);
        }
        qEl.querySelectorAll(".q-opt").forEach(b => {
          const oi = Number(b.dataset.oi);
          b.classList.remove("selected");
          if (oi === q.answer) b.classList.add("correct");
          else if (oi === ch) b.classList.add("wrong");
        });
        const exp = qEl.querySelector(".q-exp");
        exp.style.display = "block";
        exp.innerHTML = `<strong>詳解：</strong>${q.exp}`;
      });
      const pct = Math.round((right / questions.length) * 100);
      state.mockHistory.push({
        mode: "觀念快篩 (15題)",
        score: right,
        total: questions.length,
        pct,
        date: new Date().toLocaleDateString("zh-TW")
      });
      saveState();
      arena.querySelector("#finishMcqMockBtn").disabled = true;
      arena.querySelector("#mcqMockSummary").innerHTML = `
        <div class="callout ${pct >= 75 ? "success" : "warn"}">
          <strong>模考完成！得分率：${pct}%（答對 ${right} / ${questions.length} 題）</strong>｜答錯題目已自動加入錯題本。
        </div>
      `;
      renderMathInPage(arena);
    }

    arena.querySelector("#finishMcqMockBtn").addEventListener("click", gradeMcqMock);
    startTimerBar(25 * 60, "mockClock", gradeMcqMock);
  }

  function startEssayMock(arena) {
    const picked = shuffle(window.MOEA_ESSAY_BANK).slice(0, 4);
    arena.innerHTML = `
      <div class="card">
        <div class="schedule-toolbar" style="margin-bottom:14px;">
          <strong>🏛️ 國營機械專B 申論全真模考（4 大題 × 25 分 ＝ 100 分）</strong>
          <span class="badge danger" id="mockClock" style="font-size:14px;">⏱️ 剩餘時間 60:00</span>
        </div>
        <div class="callout warn">請在紙上依「系統假設 ➔ 控制方程 ➔ 查表代數 ➔ P-v/T-s 作圖」作答，完成後點擊下方交卷展開標準擬答並勾選自評分數！</div>
        ${picked.map((e, i) => `
          <div class="essay-card" style="background:var(--surface-2);">
            <div class="essay-meta">
              <span class="badge primary">第 ${i + 1} 題（25 分）</span>
              <span class="badge warning">${e.title}</span>
            </div>
            ${window.ProblemVisuals.formatEssayPromptHTML(e.prompt)}
            <div class="mock-essay-sol" style="display:none;margin-top:12px;">
              <div data-mock-vis="${e.id}"></div>
              ${renderEssayStepsAndRubricHTML(e)}
            </div>
          </div>
        `).join("")}
        <button class="btn primary" id="finishEssayMockBtn" style="width:100%;">交卷並展開全部擬答進行配分自評</button>
        <div id="essayMockSummary" style="margin-top:14px;"></div>
      </div>
    `;
    renderMathInPage(arena);

    function revealEssayGrading() {
      if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
      arena.querySelectorAll(".mock-essay-sol").forEach(el => { el.style.display = "block"; });
      arena.querySelectorAll("[data-mock-vis]").forEach(el => {
        window.ProblemVisuals.mountEssayVisualizer(el, el.dataset.mockVis);
      });
      bindRubricCheckboxes(arena);
      arena.querySelector("#finishEssayMockBtn").style.display = "none";
      arena.querySelector("#essayMockSummary").innerHTML = `
        <div class="callout success">
          <strong>請於上方 4 題勾選您寫對的給分點，然後點擊下方按鈕登錄本次專B申論模考總分（滿分 100 分）：</strong>
          <div style="margin-top:10px;">
            <button class="btn success" id="recordEssayMockScoreBtn">💾 結算並儲存本次專B申論模考成績</button>
          </div>
        </div>
      `;
      arena.querySelector("#recordEssayMockScoreBtn").addEventListener("click", (ev) => {
        const totalScore = picked.reduce((sum, e) => sum + calcEssayScore(e), 0);
        state.mockHistory.push({
          mode: "國營專B申論全真 (4大題)",
          score: totalScore,
          total: 100,
          pct: totalScore,
          date: new Date().toLocaleDateString("zh-TW")
        });
        saveState();
        ev.currentTarget.disabled = true;
        ev.currentTarget.textContent = `✅ 已登錄成績：${totalScore} / 100 分！`;
      });
      renderMathInPage(arena);
    }

    arena.querySelector("#finishEssayMockBtn").addEventListener("click", revealEssayGrading);
    startTimerBar(60 * 60, "mockClock", revealEssayGrading);
  }

  // =========================================================================
  // GLOBAL LISTENERS (Sidebar, 30-Min Timer, Export/Import, Theme)
  // =========================================================================
  function initGlobalUI() {
    applyTheme();
    updateBadges();

    document.querySelectorAll("#sidebarNav .nav-btn").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    if (mobileBtn) {
      mobileBtn.addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("open");
      });
    }

    const quickTableBtn = document.getElementById("quickTableBtn");
    if (quickTableBtn) {
      quickTableBtn.addEventListener("click", () => {
        if (window.SteamToolkit) window.SteamToolkit.openModal();
      });
    }

    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
    });

    // 30-min (10-15-5) Study Timer
    const timerDisp = document.getElementById("timerDisplay");
    const timerToggle = document.getElementById("timerToggle");
    const timerReset = document.getElementById("timerReset");
    const phaseTxt = document.getElementById("timerPhaseText");

    function updateTimerUI() {
      const m = Math.floor(timerSeconds / 60);
      const s = timerSeconds % 60;
      timerDisp.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      if (m >= 20) phaseTxt.textContent = "🧠 前 10 分鐘：觀念直覺＆模擬器";
      else if (m >= 5) phaseTxt.textContent = "✍️ 中 15 分鐘：隨堂快測＆申論練筆";
      else phaseTxt.textContent = "🛡️ 後 5 分鐘：防呆金句＆錯題訂正";
    }

    timerToggle.addEventListener("click", () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerToggle.textContent = "繼續";
      } else {
        timerToggle.textContent = "暫停";
        timerInterval = setInterval(() => {
          if (timerSeconds > 0) {
            timerSeconds -= 1;
            updateTimerUI();
          } else {
            clearInterval(timerInterval);
            timerInterval = null;
            timerToggle.textContent = "完成！";
            window.ThermoVoice.speak("恭喜完成今天三十分鐘的國營熱力學微學習！記得打卡並喝口水休息一下喔！", "30 分鐘微學習達標");
          }
        }, 1000);
      }
    });

    timerReset.addEventListener("click", () => {
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
      timerSeconds = 30 * 60;
      timerToggle.textContent = "開始";
      updateTimerUI();
      phaseTxt.textContent = "10m 觀念 → 15m 實戰 → 5m 防呆";
    });

    // Export / Import JSON progress
    document.getElementById("exportProgressBtn").addEventListener("click", () => {
      const payload = {
        app: "moea-thermodynamics-trainer",
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `moea-thermo-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    const importInput = document.getElementById("importFileInput");
    document.getElementById("importProgressBtn").addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.data) {
            state = { ...defaultState, ...parsed.data };
            saveState();
            applyTheme();
            navigate(currentView);
            alert("學習進度已成功匯入還原！");
          }
        } catch {
          alert("匯入失敗：JSON 檔案格式不正確。");
        }
      };
      reader.readAsText(file);
    });

    navigate("dashboard");
  }

  document.addEventListener("DOMContentLoaded", initGlobalUI);
})();
