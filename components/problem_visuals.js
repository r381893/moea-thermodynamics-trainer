// 視覺化問題拆解引擎（components/problem_visuals.js）
// 為全部 20 道國營專B申論大題（e01~e20）與手把手實戰範例（Worked Examples）提供：
// 1. 「左：物理設備動作動畫 ＋ 右：同步 P-v / T-s / P-h / 濕空氣線圖」互動分步播放器
// 2. 手把手範例專屬視覺圖解 SVG
// 3. 將多行文字與數學式自動拆解為「彩色步驟公式卡（Step Formula Cards）」與「子題膠囊卡」

(function () {
  const activeTimers = new Map();

  function clearVisualTimers(root) {
    if (!root) {
      activeTimers.forEach(id => cancelAnimationFrame(id));
      activeTimers.clear();
      return;
    }
    const canvases = root.querySelectorAll("canvas[data-vis-key]");
    canvases.forEach(c => {
      const k = c.dataset.visKey;
      if (activeTimers.has(k)) {
        cancelAnimationFrame(activeTimers.get(k));
        activeTimers.delete(k);
      }
    });
  }

  // 將手把手詳解文字自動轉為視覺化步驟卡片（告別密密麻麻純文字！）
  function formatSolutionAsCards(solutionText) {
    const lines = String(solutionText || "")
      .split(/\n+/)
      .map(s => s.trim())
      .filter(Boolean);

    return `
      <div class="visual-steps-grid">
        ${lines.map((line, idx) => {
          const clean = line.replace(/^[①②③④⑤]\s*|^\(\d+\)\s*/, "").trim();
          const colors = ["var(--primary)", "var(--accent)", "var(--success)", "var(--purple)"];
          const col = colors[idx % colors.length];
          return `
            <div class="vstep-card" style="border-left: 4px solid ${col};">
              <div class="vstep-num" style="background: color-mix(in srgb, ${col} 18%, transparent); color: ${col};">
                STEP ${idx + 1}
              </div>
              <div class="vstep-body">${clean}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // 將長篇申論題目拆成「已知條件敘述 ＋ (一)(二)(三) 清晰子題卡片」
  function formatEssayPromptHTML(promptText) {
    const lines = String(promptText || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
    const intro = [];
    const subs = [];
    lines.forEach(l => {
      if (/^\([一二三四1234]\)/.test(l)) subs.push(l);
      else intro.push(l);
    });
    return `
      <div class="essay-prompt-rich">
        <div class="essay-prompt-intro">${intro.join("<br/>")}</div>
        ${subs.length ? `
          <div class="essay-subq-list">
            ${subs.map(sq => {
              const m = sq.match(/^(\([一二三四1234]\))\s*(.*)$/);
              return m
                ? `<div class="essay-subq-item"><span class="subq-pill">${m[1]}</span><span>${m[2]}</span></div>`
                : `<div class="essay-subq-item"><span>${sq}</span></div>`;
            }).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }

  // =========================================================================
  // 手把手範例專屬視覺圖解 SVG（涵蓋 Day 1~20 代表性物理圖解＋通用解題流程圖）
  // =========================================================================
  function getWorkedExampleDiagramSVG(dayNum) {
    const d = Number(dayNum);
    if (d === 1) {
      return `
        <svg viewBox="0 0 680 185" width="680" height="185">
          <rect width="680" height="185" rx="10" fill="#080d1a"/>
          <rect x="22" y="22" width="305" height="142" rx="8" fill="#111c33" stroke="#38bdf8" stroke-dasharray="6,4" stroke-width="2"/>
          <text x="35" y="43" fill="#38bdf8" font-size="12.5" font-weight="bold">(1) 過熱器管束＝控制容積（有流功 Pv ➔ 用焓 h）</text>
          <rect x="65" y="78" width="215" height="36" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
          <line x1="35" y1="96" x2="105" y2="96" stroke="#38bdf8" stroke-width="4"/>
          <polygon points="102,89 115,96 102,103" fill="#38bdf8"/>
          <line x1="230" y1="96" x2="310" y2="96" stroke="#f59e0b" stroke-width="4"/>
          <polygon points="307,89 320,96 307,103" fill="#f59e0b"/>
          <text x="115" y="101" fill="#f8fafc" font-size="12" font-weight="bold">蒸汽流過 Δh = h₂ − h₁</text>
          <text x="120" y="142" fill="#ef4444" font-size="12" font-weight="bold">🔥🔥 煙氣定壓加熱 Q_in</text>
          <rect x="352" y="22" width="305" height="142" rx="8" fill="#111c33" stroke="#22c55e" stroke-dasharray="6,4" stroke-width="2"/>
          <text x="365" y="43" fill="#22c55e" font-size="12.5" font-weight="bold">(2) 關閥剛性鋼瓶＝封閉定容（W=0 ➔ 用內能 u）</text>
          <rect x="415" y="64" width="135" height="72" rx="14" fill="#1e293b" stroke="#22c55e" stroke-width="2.5"/>
          <text x="438" y="96" fill="#f8fafc" font-size="12" font-weight="bold">無質量進出</text>
          <text x="434" y="116" fill="#fbbf24" font-size="12" font-weight="bold">Q = m(u₂ − u₁)</text>
          <text x="562" y="95" fill="#ef4444" font-size="11.5" font-weight="bold">☀️ 曝曬</text>
          <text x="562" y="115" fill="#94a3b8" font-size="11">(濕區 T,P 綁死!)</text>
        </svg>`;
    }
    if (d === 2) {
      return `
        <svg viewBox="0 0 680 200" width="680" height="200">
          <rect width="680" height="200" rx="10" fill="#080d1a"/>
          <text x="24" y="26" fill="#38bdf8" font-size="13" font-weight="bold">📊 視覺化壓力基準圖（查表一律看從最底線算起的絕對壓力 P_abs！）</text>
          <line x1="30" y1="175" x2="430" y2="175" stroke="#ef4444" stroke-width="2.5"/>
          <text x="32" y="192" fill="#ef4444" font-size="11.5" font-weight="bold">絕對真空基準線 P_abs = 0 kPa</text>
          <line x1="30" y1="132" x2="430" y2="132" stroke="#38bdf8" stroke-dasharray="5,4" stroke-width="2"/>
          <text x="285" y="125" fill="#38bdf8" font-size="11.5" font-weight="bold">大氣壓 P_atm = 101.3 kPa</text>
          <rect x="55" y="42" width="88" height="90" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2"/>
          <rect x="55" y="132" width="88" height="43" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>
          <text x="48" y="36" fill="#22c55e" font-size="12" font-weight="bold">鍋爐 P_abs = 8001.3 kPa</text>
          <text x="61" y="88" fill="#fbbf24" font-size="11.5" font-weight="bold">+表壓 7900</text>
          <text x="67" y="158" fill="#38bdf8" font-size="11">+101.3</text>
          <rect x="195" y="132" width="88" height="31" fill="rgba(167,139,250,0.25)" stroke="#a78bfa" stroke-width="2"/>
          <rect x="195" y="163" width="88" height="12" fill="rgba(34,197,94,0.38)" stroke="#22c55e" stroke-width="2"/>
          <text x="200" y="152" fill="#c4b5fd" font-size="11" font-weight="bold">−真空 91.3</text>
          <text x="184" y="114" fill="#22c55e" font-size="12" font-weight="bold">冷凝器 P_abs = 10 kPa</text>
          <rect x="452" y="35" width="208" height="145" rx="10" fill="#111c33" stroke="#334155" stroke-width="2"/>
          <text x="466" y="57" fill="#f59e0b" font-size="12.5" font-weight="bold">(2) 定壓膨脹功 kPa·m³ = kJ</text>
          <rect x="472" y="76" width="142" height="50" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <rect x="526" y="78" width="62" height="46" fill="rgba(34,197,94,0.28)" stroke="#22c55e" stroke-dasharray="3,2"/>
          <rect x="588" y="77" width="12" height="48" fill="#94a3b8"/>
          <text x="530" y="105" fill="#22c55e" font-size="11" font-weight="bold">ΔV=0.05m³</text>
          <text x="468" y="150" fill="#f8fafc" font-size="12" font-weight="bold">8001.3 kPa × 0.05 m³</text>
          <text x="468" y="169" fill="#22c55e" font-size="13" font-weight="bold">＝ 400.07 kJ（秒得千焦耳！）</text>
        </svg>`;
    }
    if (d === 3 || d === 5) {
      return `
        <svg viewBox="0 0 680 185" width="680" height="185">
          <rect width="680" height="185" rx="10" fill="#080d1a"/>
          <text x="24" y="25" fill="#38bdf8" font-size="13" font-weight="bold">${d === 3 ? "🌡️ P = 1000 kPa 三個狀態點在 T-v 鐘罩上的落點" : "🧊 剛性容器定容冷卻 (v₂ = v₁)：垂直向下跌入濕蒸汽鐘罩！"}</text>
          <line x1="55" y1="35" x2="55" y2="160" stroke="#64748b" stroke-width="2"/>
          <line x1="55" y1="160" x2="430" y2="160" stroke="#64748b" stroke-width="2"/>
          <path d="M 95 160 Q 170 42 240 42 Q 310 42 385 160" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="2.5"/>
          ${d === 3 ? `
            <polyline points="75,148 145,102 335,102 415,48" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
            <circle cx="108" cy="126" r="6" fill="#38bdf8" stroke="#fff"/><text x="64" y="118" fill="#38bdf8" font-size="12" font-weight="bold">(A) 次冷液</text>
            <circle cx="242" cy="102" r="6" fill="#22c55e" stroke="#fff"/><text x="195" y="90" fill="#22c55e" font-size="12" font-weight="bold">(B) x=0.51 濕蒸汽</text>
            <circle cx="388" cy="66" r="6" fill="#ef4444" stroke="#fff"/><text x="315" y="54" fill="#ef4444" font-size="12" font-weight="bold">(C) 過熱蒸汽</text>
          ` : `
            <line x1="275" y1="62" x2="275" y2="132" stroke="#22c55e" stroke-width="3"/>
            <polygon points="269,124 275,136 281,124" fill="#22c55e"/>
            <circle cx="275" cy="62" r="6" fill="#ef4444" stroke="#fff"/><text x="286" y="65" fill="#ef4444" font-size="12" font-weight="bold">態1 (1MPa, 300°C 過熱)</text>
            <circle cx="275" cy="132" r="6" fill="#38bdf8" stroke="#fff"/><text x="286" y="142" fill="#38bdf8" font-size="12" font-weight="bold">態2 (200kPa, x₂=0.29)</text>
          `}
          <rect x="448" y="38" width="212" height="125" rx="8" fill="#111c33" stroke="#334155"/>
          <text x="462" y="64" fill="#f8fafc" font-size="12" font-weight="bold">考場破題視覺關鍵：</text>
          <text x="462" y="90" fill="#38bdf8" font-size="11.5">• 左邊界 f＝飽和液 (x=0)</text>
          <text x="462" y="114" fill="#22c55e" font-size="11.5">• 鐘罩內＝氣液共存 (0&lt;x&lt;1)</text>
          <text x="462" y="138" fill="#f59e0b" font-size="11.5">• 剛性密閉＝垂直定比容線！</text>
        </svg>`;
    }
    if (d === 4) {
      return `
        <svg viewBox="0 0 680 165" width="680" height="165">
          <rect width="680" height="165" rx="10" fill="#080d1a"/>
          <text x="24" y="28" fill="#38bdf8" font-size="13" font-weight="bold">📐 線性內插「數線比例尺直覺圖」：先算位置比例 r = 65%，一次通殺 h 與 s！</text>
          <line x1="70" y1="88" x2="610" y2="88" stroke="#475569" stroke-width="4"/>
          <line x1="70" y1="88" x2="421" y2="88" stroke="#22c55e" stroke-width="6"/>
          <circle cx="70" cy="88" r="8" fill="#38bdf8"/>
          <circle cx="421" cy="88" r="9" fill="#22c55e" stroke="#fff" stroke-width="2"/>
          <circle cx="610" cy="88" r="8" fill="#f59e0b"/>
          <text x="45" y="65" fill="#38bdf8" font-size="12.5" font-weight="bold">T₀ = 300°C</text>
          <text x="35" y="118" fill="#94a3b8" font-size="12">h₀ = 2994.3</text>
          <text x="35" y="138" fill="#94a3b8" font-size="12">s₀ = 6.5412</text>
          <text x="352" y="62" fill="#22c55e" font-size="13" font-weight="bold">目標 T = 365°C (r = 0.65)</text>
          <text x="352" y="118" fill="#22c55e" font-size="12.5" font-weight="bold">h = 3148.6 kJ/kg</text>
          <text x="352" y="138" fill="#22c55e" font-size="12.5" font-weight="bold">s = 6.7897 kJ/kg·K</text>
          <text x="572" y="65" fill="#f59e0b" font-size="12.5" font-weight="bold">T₁ = 400°C</text>
          <text x="565" y="118" fill="#94a3b8" font-size="12">h₁ = 3231.7</text>
          <text x="565" y="138" fill="#94a3b8" font-size="12">s₁ = 6.9235</text>
        </svg>`;
    }
    if (d >= 8 && d <= 10) {
      return `
        <svg viewBox="0 0 680 175" width="680" height="175">
          <rect width="680" height="175" rx="10" fill="#080d1a"/>
          <text x="24" y="25" fill="#38bdf8" font-size="13" font-weight="bold">📐 P-V 圖曲線下面積＝邊界功 W_b（定壓矩形 vs 等溫雙曲線 vs 定容零面積）</text>
          <line x1="65" y1="35" x2="65" y2="152" stroke="#64748b" stroke-width="2"/>
          <line x1="65" y1="152" x2="395" y2="152" stroke="#64748b" stroke-width="2"/>
          <rect x="120" y="62" width="195" height="90" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.5"/>
          <path d="M 120 62 Q 195 112 315 124 L 315 152 L 120 152 Z" fill="rgba(34,197,94,0.25)"/>
          <path d="M 120 62 Q 195 112 315 124" fill="none" stroke="#22c55e" stroke-width="2.8"/>
          <line x1="315" y1="62" x2="315" y2="145" stroke="#ef4444" stroke-width="3"/>
          <text x="155" y="55" fill="#38bdf8" font-size="12" font-weight="bold">定壓 W = PΔV (面積最大)</text>
          <text x="165" y="135" fill="#22c55e" font-size="12" font-weight="bold">等溫 W = P₁V₁ ln(V₂/V₁)</text>
          <rect x="425" y="38" width="232" height="115" rx="8" fill="#111c33" stroke="#334155"/>
          <text x="440" y="64" fill="#f59e0b" font-size="12.5" font-weight="bold">面積方向口訣：</text>
          <text x="440" y="88" fill="#22c55e" font-size="12">• 往右膨脹 (dV &gt; 0) ➔ 正功 (+)</text>
          <text x="440" y="112" fill="#ef4444" font-size="12">• 往左壓縮 (dV &lt; 0) ➔ 負功 (−)</text>
          <text x="440" y="136" fill="#94a3b8" font-size="12">• 垂直定容 (dV = 0) ➔ 功 ＝ 0！</text>
        </svg>`;
    }
    if (d >= 11 && d <= 15) {
      return `
        <svg viewBox="0 0 680 170" width="680" height="170">
          <rect width="680" height="170" rx="10" fill="#080d1a"/>
          <text x="24" y="26" fill="#38bdf8" font-size="13" font-weight="bold">⚡ 封閉系統能量帳本：進入能量 E_in − 流出能量 E_out ＝ 系統能量變化（定壓自動變 ΔH！）</text>
          <rect x="40" y="48" width="250" height="98" rx="10" fill="#111c33" stroke="#38bdf8" stroke-width="2"/>
          <text x="58" y="75" fill="#38bdf8" font-size="12.5" font-weight="bold">剛性密閉容器 (V = const)</text>
          <text x="58" y="100" fill="#f8fafc" font-size="12">邊界不動 W_b = 0</text>
          <text x="58" y="124" fill="#22c55e" font-size="12.5" font-weight="bold">Q_in + W_電/扇 − Q_out = ΔU</text>
          <rect x="335" y="48" width="310" height="98" rx="10" fill="#111c33" stroke="#f59e0b" stroke-width="2"/>
          <text x="353" y="75" fill="#f59e0b" font-size="12.5" font-weight="bold">自由浮動定壓活塞 (P = const)</text>
          <text x="353" y="100" fill="#f8fafc" font-size="12">ΔU + PΔV 自動整併為焓變 ΔH！</text>
          <text x="353" y="124" fill="#22c55e" font-size="12.5" font-weight="bold">Q_in + W_電/扇 − Q_out = ΔH = m·cp·ΔT</text>
        </svg>`;
    }
    if (d >= 16 && d <= 20) {
      return `
        <svg viewBox="0 0 680 175" width="680" height="175">
          <rect width="680" height="175" rx="10" fill="#080d1a"/>
          <text x="24" y="25" fill="#38bdf8" font-size="13" font-weight="bold">🏭 開放系統穩態設備視覺速查（泵耗功極小 vs 渦輪產功巨大 vs 節流等焓測乾度）</text>
          <rect x="24" y="44" width="198" height="110" rx="8" fill="#111c33" stroke="#38bdf8" stroke-width="2"/>
          <text x="38" y="68" fill="#38bdf8" font-size="12.5" font-weight="bold">💧 給水泵 vs ⚡ 汽輪機</text>
          <rect x="38" y="82" width="18" height="16" fill="#38bdf8"/><text x="64" y="95" fill="#94a3b8" font-size="11.5">泵功 0.2 MW (&lt;1%)</text>
          <rect x="38" y="108" width="168" height="18" fill="#22c55e"/><text x="44" y="121" fill="#080d1a" font-size="11.5" font-weight="bold">渦輪產功 22.5 MW (100%)</text>
          <rect x="238" y="44" width="202" height="110" rx="8" fill="#111c33" stroke="#f59e0b" stroke-width="2"/>
          <text x="252" y="68" fill="#f59e0b" font-size="12.5" font-weight="bold">🚀 噴嘴／擴散器動能轉換</text>
          <text x="252" y="96" fill="#f8fafc" font-size="12">Δh ＝ −(V₂² − V₁²) / 2000</text>
          <text x="252" y="124" fill="#ef4444" font-size="12" font-weight="bold">🚨 分母 2000 防呆必檢查！</text>
          <rect x="456" y="44" width="200" height="110" rx="8" fill="#111c33" stroke="#a78bfa" stroke-width="2"/>
          <text x="470" y="68" fill="#a78bfa" font-size="12.5" font-weight="bold">❄️ 節流熱量計 (h₁ = h₂)</text>
          <text x="470" y="96" fill="#f8fafc" font-size="11.5">高壓濕蒸汽節流至低壓過熱</text>
          <text x="470" y="122" fill="#22c55e" font-size="12" font-weight="bold">查過熱表 h₂ 反推乾度 x₁！</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 680 140" width="680" height="140">
        <rect width="680" height="140" rx="10" fill="#080d1a"/>
        <rect x="24" y="25" width="185" height="90" rx="10" fill="#111c33" stroke="#38bdf8" stroke-width="2"/>
        <text x="42" y="55" fill="#38bdf8" font-size="13" font-weight="bold">① 鎖定系統與絕對單位</text>
        <text x="42" y="80" fill="#94a3b8" font-size="12">壓力換 kPa / 溫度換 K</text>
        <text x="42" y="98" fill="#94a3b8" font-size="12">判別封閉 ΔU 或開放 Δh</text>
        <line x1="212" y1="70" x2="245" y2="70" stroke="#64748b" stroke-width="3"/>
        <polygon points="242,63 255,70 242,77" fill="#64748b"/>
        <rect x="258" y="25" width="185" height="90" rx="10" fill="#111c33" stroke="#f59e0b" stroke-width="2"/>
        <text x="276" y="55" fill="#f59e0b" font-size="13" font-weight="bold">② 列守恆式與查表</text>
        <text x="276" y="80" fill="#94a3b8" font-size="12">kPa·m³ = kJ</text>
        <text x="276" y="98" fill="#94a3b8" font-size="12">動能項記得 ÷ 2000</text>
        <line x1="446" y1="70" x2="479" y2="70" stroke="#64748b" stroke-width="3"/>
        <polygon points="476,63 489,70 476,77" fill="#64748b"/>
        <rect x="492" y="25" width="164" height="90" rx="10" fill="#111c33" stroke="#22c55e" stroke-width="2"/>
        <text x="510" y="55" fill="#22c55e" font-size="13" font-weight="bold">③ 數量級防呆驗算</text>
        <text x="510" y="80" fill="#94a3b8" font-size="12">畫 P-v / T-s 圖標箭頭</text>
        <text x="510" y="98" fill="#22c55e" font-size="12" font-weight="bold">穩拿滿分步驟分！</text>
      </svg>`;
  }

  // =========================================================================
  // 20 道國營專B申論大題（e01 ~ e20）專屬互動動畫播放器！
  // =========================================================================
  const ESSAY_VISUAL_SPECS = {
    e01: {
      title: "🎬 止擋塊活塞兩段加熱動態圖解（左：汽缸浮起過程｜右：P-v 圖穿出蒸汽鐘罩）",
      stages: [
        "初態 1：100 kPa 濕蒸汽 (x=0.25)，活塞壓在止擋塊上",
        "第一段 1→2：定容升壓至 500 kPa（活塞未動 W₁₂=0，穿出鐘罩！）",
        "第二段 2→3：活塞浮起！500 kPa 定壓膨脹至 300°C（作功 98.3 kJ）"
      ],
      voice: "請看動畫！一開始活塞卡在底部止擋塊上，內部只有 100 kPa。開始加熱後，在壓力還沒到 500 kPa 前，活塞根本推不動，所以 1 到 2 是垂直往上的定容過程，體積不變、作功為零，而且在 P-v 圖上直接穿出蒸汽鐘罩進入過熱區！一旦達到 500 kPa，活塞正式浮起，2 到 3 變成水平向右的定壓膨脹，綠色矩形面積就是 98.3 千焦耳的邊界功！"
    },
    e02: {
      title: "🎬 線性彈簧活塞動態圖解（左：彈簧壓縮過程｜右：P-V 梯形面積拆解大氣功與彈簧功）",
      stages: [
        "初態 1：150 kPa, V₁=0.287 m³，活塞剛接觸無變形彈簧",
        "加熱膨脹中：推升活塞並壓縮線性彈簧，壓力隨體積呈斜直線上升",
        "末態 2：450 kPa, V₂=0.574 m³（下矩形＝大氣功 43.05 kJ，上三角形＝彈簧功 43.05 kJ）"
      ],
      voice: "因為彈簧是線性的，壓縮越多反作用力越大，所以在右邊 P-V 圖上會畫出一條漂亮的斜直線！曲線下的總邊界功就是梯形面積 86.1 千焦耳；其中底下藍色長方形是克服大氣與活塞重量的功，上面橘色三角形就是存進彈簧裡的彈性位能！"
    },
    e03: {
      title: "🎬 蒸汽渦輪機穩態流動能量流向圖解（含 V²/2000 動能差與外殼散熱）",
      stages: [
        "入口態 1：8 MPa, 500°C 高焓蒸汽 (h₁=3399.5, V₁=60 m/s) 進入渦輪",
        "膨脹加速與散熱：流速飆升至 180 m/s (Δke=+14.4 kJ/kg)，外殼散熱 120 kW",
        "淨軸功輸出：扣除排汽焓、動能增量與散熱後，實得發電軸功率 7.60 MW！"
      ],
      voice: "看這張渦輪機流向動畫：高壓蒸汽帶進滿滿的焓值 h1，流出時除了排汽帶走 h2 之外，出口流速加速到每秒 180 公尺，記得除以兩千算出動能吃掉 14.4 kJ/kg，再扣掉外殼散熱 120 kW，剩下的全部轉成 7.6 MW 的發電軸功！"
    },
    e04: {
      title: "🎬 非穩態剛性鋼瓶充氣動畫（管路流功 Pv 湧入鋼瓶轉化為內能使溫度飆升至 403.8 K！）",
      stages: [
        "充氣前：鋼瓶內僅有 100 kPa, 300 K 稀薄空氣 (m₁=1.74 kg)",
        "開閥充氣中：1000 kPa, 300 K 管路空氣帶著流功 (h_L = cp·T_L) 湧入絕熱鋼瓶",
        "達 1000 kPa 關閥：流功轉為瓶內內能，瓶內終溫飆升至 403.8 K (130.7°C)！"
      ],
      voice: "為什麼 300 K 的常溫高壓空氣充進 300 K 的鋼瓶裡，關閥時瓶子會燙到 403.8 K？看左邊閥門打開的動畫：後面管路的氣體像活塞一樣用力把前面的氣體推進鋼瓶，這筆流功 P乘v 進了剛性瓶子無處可去，全部轉成瓶內氣體的內能 u，溫度自然大幅飆升！"
    },
    e05: {
      title: "🎬 卡諾熱機串聯驅動卡諾冷凍機「能量流瀑布動畫」",
      stages: [
        "左半部卡諾熱機：自 900 K 吸熱 1.5 kW ➔ 產出軸功 1.0 kW（排熱 0.5 kW 至 300 K）",
        "中央傳動軸耦合：1.0 kW 軸功 100% 輸入右半部卡諾冷凍機 (COP=5.0)",
        "右半部冷凍庫：自 250 K 冷凍庫抽走 5.0 kW 熱量，兩機合計排熱 6.5 kW 至大氣！"
      ],
      voice: "把兩台機器並排畫成能量流圖就一目了然！左邊熱機吃進 1.5 千瓦高溫熱，吐出 0.5 千瓦廢熱，產出 1 千瓦軸功直接灌給右邊冷凍機；冷凍機發揮 5 倍 COP 槓桿，從冷凍庫抽出 5 千瓦冷量，最後兩台機器總共排給大氣 0.5 加 6.0 等於 6.5 千瓦！"
    },
    e06: {
      title: "🎬 絕熱壓縮機等熵效率與不可逆熵增 T-s 動態圖解",
      stages: [
        "理想等熵壓縮 1→2s：垂直向上至 800 kPa 等壓線，T₂s = 543.4 K（最小耗功）",
        "實際不可逆壓縮 1→2a：摩擦生熱使軌跡往右上偏斜至 T₂a = 580 K（η_C = 86.9%）",
        "可用能破壞 I = T₀·S_gen：向右偏移的熵增乘以環境溫 300 K 即損失功率 39.4 kW！"
      ],
      voice: "看右邊 T-s 圖：理想等熵壓縮 1 到 2s 是筆直往上的綠線；但實際壓縮機有氣流摩擦，熵增加往右偏到橘色虛線 2a，溫度更高、耗電更多！底下環境溫度 T0 乘上這段向右偏移的熵增寬度，就是白白浪費掉的 39.4 千瓦可用能！"
    },
    e07: {
      title: "🎬 高溫鍛件冷卻「直接丟油槽不可逆熵增 vs 改接可逆熱機回收最大功 1951 kJ」對照動畫",
      stages: [
        "方案 A（直接投入油槽）：600 K 鍛件與 300 K 油直接傳熱至 320.9 K，作功 0，熵增 +6.15 kJ/K",
        "方案 B（接可逆熱機）：令總熵變 ΔS = 0，可逆平衡終溫降至 314.9 K",
        "能量差即最大功：可逆終溫比直接混合低了 6.05 K，省下的內能全數轉為 1951 kJ 軸功！"
      ],
      voice: "這題對比超精彩！直接把 600 K 鐵塊丟進冷油裡，溫差白白耗散，一焦耳的功都沒拿到；如果中間夾一台可逆卡諾熱機邊發電邊降溫，總熵變等於零，最後油跟鐵塊的平衡溫度會比直接混合更低，少掉的內能就變成 1951 千焦耳的最大輸出功！"
    },
    e08: {
      title: "🎬 Maxwell 關係式記憶神器：「熱力學魔方陣（Born Square）」互動推導圖解",
      stages: [
        "魔方陣佈局：上邊 U、右邊 H、下邊 G、左邊 A；四個角落依序為 V, S 與 T, P",
        "讀微分式 da：左邊 A 夾在角落 T 與 V 之間，逆對角箭頭帶負號 ➔ da = −s dT − P dv",
        "秒寫 Maxwell：混合偏導數對稱 ➔ (∂s/∂v)_T = (∂P/∂T)_v，代入理想氣體立證 u = u(T)！"
      ],
      voice: "背 Maxwell 關係式不用死記硬背！看螢幕上的熱力學魔方陣：四個角落放 V、S、T、P，對角線箭頭從 V 指向 P、從 S 指向 T。順著箭頭是正號、逆著箭頭是負號，十秒鐘就能寫出 da 等於負 s dT 減 P dv，再取交叉偏微分相等就拿到滿分了！"
    },
    e09: {
      title: "🎬 四行程汽油引擎 Otto 循環動態圖解（P-v 循環面積 vs MEP 等效矩形）",
      stages: [
        "1→2 等熵壓縮（r=9）：體積縮為 1/9，溫度升至 722.5 K",
        "2→3 定容燃燒吸熱：火星塞點火垂直飆升至最高溫 1837 K、最高壓 5.51 MPa",
        "3→4→1 膨脹作功與排熱：淨功 467.8 kJ/kg 除以行程容積差即得 MEP = 611.3 kPa！"
      ],
      voice: "看 Otto 循環動畫：1 到 2 活塞往上壓縮，2 到 3 在上死點定容點火讓壓力垂直衝上 5.51 MPa，3 到 4 往下膨脹作功。右邊虛線框出來的橘色長方形高度就是平均有效壓力 MEP 611.3 kPa，它的面積跟整個循環包圍的淨功面積一模一樣！"
    },
    e10: {
      title: "🎬 柴油機 Diesel 循環動態圖解（定壓噴油截斷比 r_c=2.10 與膨脹比 r/r_c=8.58）",
      stages: [
        "1→2 高壓縮比等熵壓縮（r=18）：純空氣壓縮至 953.3 K 不爆震",
        "2→3 定壓噴油燃燒：邊噴油邊膨脹至截斷比 r_c = 2.10，達最高溫 2000 K（吸熱用 cp！）",
        "3→4→1 等熵膨脹與定容排熱：剩餘膨脹比僅 18 / 2.1 = 8.58，熱效率 62.7%！"
      ],
      voice: "注意看 Diesel 循環 2 到 3 這一段水平定壓線！柴油機沒有火星塞，壓縮到頂點後噴油定壓燃燒，活塞已經先往下走了一段截斷比 2.1 倍，所以 3 到 4 剩下的等熵膨脹比只剩 18 除以 2.1 等於 8.58 倍，吸熱用 cp、排熱用 cv，千萬別代錯！"
    },
    e11: {
      title: "🎬 台電燃氣渦輪「含再生器 Regenerator 與不可逆效率」回路流向＆T-s 圖解",
      stages: [
        "壓縮與膨脹實際點：考量 η_C=80%, η_T=85%，算得實際出口 T₂a=649 K、T₄a=826 K",
        "再生器廢熱回收：826 K 渦輪排氣回頭把 649 K 壓縮空氣預熱到 T₅ = 782 K！",
        "燃燒室省油大升級：只需從 782 K 加熱至 1400 K，熱效率由 29.9% 躍升至 36.4%！"
      ],
      voice: "因為渦輪排氣 826 K 比壓縮機出口 649 K 還要燙，我們加裝再生器把排氣廢熱拿回來預熱空氣到 782 K！燃燒室少燒一大截燃料，整座燃氣渦輪機的熱效率立刻從百分之 29.9 大幅跳升到百分之 36.4！"
    },
    e12: {
      title: "🎬 Brayton 最大淨功最佳壓比幾何動畫（T-s 圖面積極大化 ➔ T₂ = T₄ = √(T_min·T_max)）",
      stages: [
        "壓比太低時：T-s 圖循環又矮又扁，溫差小導致淨功面積很小",
        "最佳壓比 x_opt = √(T₃/T₁)：壓縮出口溫恰等於渦輪排汽溫 T₂ = T₄，包圍面積達最大值！",
        "壓比過高時：T₂ 逼近 T₃，循環變細長竹竿，燃燒室幾乎無法吸熱，淨功反而趨近零！"
      ],
      voice: "拉高壓比雖然能提高效率，但壓比太高時 T-s 圖會縮成一根細竹竿，淨輸出功反而變零！看動畫中間的黃金比例：當壓縮出口溫度 T2 剛好等於渦輪出口溫度 T4 等於根號 T_min 乘 T_max 時，循環包圍面積最飽滿，單位質量淨功達到最大值！"
    },
    e13: {
      title: "🎬 台電 300 MW 再熱朗肯循環（Reheat Rankine）高低壓雙渦輪＆T-s 雙峰圖解",
      stages: [
        "高壓段 3→4：10 MPa, 500°C 主蒸汽於高壓渦輪膨脹至 1 MPa",
        "鍋爐再熱 4→5：送回鍋爐定壓再熱回 500°C，使熵大幅右移避開濕水滴區！",
        "低壓段 5→6：於低壓渦輪膨脹至 10 kPa，排汽乾度高達 94.9%，總效率達 41.2%！"
      ],
      voice: "看右邊 T-s 圖漂亮的雙峰鋸齒線！如果沒有中間 4 到 5 送回鍋爐再熱這一段，10 MPa 高壓蒸汽一路往下衝會深深刺進鐘罩潮濕區打壞葉片；加了再熱之後往右平移再膨脹，排汽乾度高達百分之 94.9，既保護葉片又把效率推上百分之 41.2！"
    },
    e14: {
      title: "🎬 再生朗肯循環「開放式飼水加熱器 Open FWH 抽汽分流 y 與 (1−y)」彩色管路動畫",
      stages: [
        "渦輪中段分流：主蒸汽 100% 進入高壓段，於 1 MPa 抽出 y = 21.4% 蒸汽進 FWH",
        "低壓段流量 (1−y)：僅剩 78.6% 蒸汽流經低壓渦輪、冷凝器與第一台冷凝水泵 Pump I",
        "FWH 直接混合與 Pump II：y 與 (1−y) 混合成 100% 飽和液經 Pump II 送回鍋爐，效率 41.65%！"
      ],
      voice: "再生朗肯最怕算錯流量比例！請看彩色管路動畫：主蒸汽流量是 1，在半路抽走 y 等於 0.214 進加熱器後，繼續往下走低壓渦輪跟一號水泵的綠色管路流量只剩下 1 減 y 等於 0.786！匯流混合後才又恢復成 1 經過二號泵回鍋爐！"
    },
    e15: {
      title: "🎬 R-134a 蒸汽壓縮冷凍循環「冷媒相態回路 vs P-h 莫里爾圖」雙圖同步動畫",
      stages: [
        "3→4 膨脹閥等焓節流：高壓飽和液垂直降壓閃發成 x₄ = 32.3% 低溫濕冷媒 (h₄ = h₃)",
        "4→1 蒸發器定壓吸熱製冷：乾度由 0.32 吸熱汽化至飽和氣 1.0 (q_L = 143.7 kJ/kg)",
        "1→2a→3 壓縮機耗電與冷凝排熱：除以 η_C=80% 得壓縮機耗電 4.53 kW，COP = 3.17！"
      ],
      voice: "冷凍循環看右邊 P-h 莫里爾圖最直覺！3 到 4 經過膨脹閥是垂直往下的等焓線，瞬間閃發出百分之 32 的氣泡並降溫到零下 18.8 度；接著 4 到 1 水平向右在蒸發器吸收冰水熱量；最後 1 到 2a 壓縮機加壓升溫，記得實際耗功要除以等熵效率 0.8！"
    },
    e16: {
      title: "🎬 兩段壓縮＋中間冷卻器「P-v 圖向左縮回等溫線省功 19.6%」面積對比動畫",
      stages: [
        "第一段壓縮 1→2：由 100 kPa 等熵壓縮至幾何平均最佳中間壓 Px = √(100×1600) = 400 kPa",
        "等壓中間冷卻 2→3：冷卻回 300 K，氣體比容 v 大幅縮小，軌跡水平向左退回等溫線！",
        "第二段壓縮 3→4：比容變小後再壓上 1600 kPa，右上角紅色區塊即省下的 71.2 kJ/kg！"
      ],
      voice: "為什麼分段壓縮加中間冷卻這麼省電？因為開放系統壓縮功是 v 乘 dP 往縱軸投影的面積！在 400 kPa 半路把熱空氣冷卻回 300 K，氣體體積縮小往左退回等溫線上，第二段壓縮就少推了右上角那塊紅色面積，整整省下將近兩成電力！"
    },
    e17: {
      title: "🎬 絕熱剛性雙室「抽除隔板 N₂ 與 He 分子擴散混合」與分壓熵增動態圖解",
      stages: [
        "抽隔板前：左室 2 kg N₂ (400 kPa, 400 K)，右室 0.5 kg He (200 kPa, 300 K)",
        "抽開隔板絕熱自由混合：無外功無熱傳 (ΔU = 0)，平衡終溫 T_f = 348.8 K",
        "分壓與總熵增：兩氣體各自膨脹充滿 2.15 m³ 總容積，總壓 264.6 kPa，S_gen = +1.132 kJ/K！"
      ],
      voice: "抽開隔板瞬間，左邊藍色氮氣跟右邊橘色氦氣互相擴散充滿整個剛性箱子！因為整個箱子絕熱又不作功，總內能不變解出終溫 348.8 K；算熵增時記得每種氣體都是各自膨脹到總容積 2.15 立方公尺，兩者相加得到正的總熵增 1.132！"
    },
    e18: {
      title: "🎬 空調箱冷卻除濕盤管滴水＆濕空氣線圖（Psychrometric Chart）軌跡動畫",
      stages: [
        "入口外氣態 1：35°C, 相對濕度 60%（比濕度 ω₁ = 21.74 g水/kg乾空氣）",
        "碰觸露點開始結露：水平冷卻碰觸飽和線後，沿 100% 飽和曲線向左下析出凝結水！",
        "出口飽和態 2：15°C, φ=100%（ω₂ = 10.80 g/kg），每小時除濕 43 kg 水、冷卻負載 52.3 kW！"
      ],
      voice: "看右邊濕空氣線圖的軌跡：35 度潮濕外氣進到冰水盤管，先往左冷卻碰到百分之百飽和露點線，接著一邊降溫到 15 度、一邊沿著飽和線往下掉水珠，每公斤乾空氣脫掉將近 11 公克的水，整台空調箱每小時就能除掉 43 公斤的凝結水！"
    },
    e19: {
      title: "🎬 丙烷 150% 過量空氣燃燒產物組成＆排煙水氣結露露點（46.9°C）圖解",
      stages: [
        "反應物配比：1 莫耳 C₃H₈ 搭配 7.5 莫耳 O₂ 與 28.2 莫耳 N₂（空燃比 AF = 23.51）",
        "煙氣總莫耳 37.7：含 3 CO₂ + 4 H₂O + 2.5 剩餘 O₂ + 28.2 N₂ ➔ 水氣佔 y_v = 10.61%",
        "煙道防酸蝕露點：水氣分壓 10.61 kPa 對應飽和溫度 46.9°C，排煙低於此溫即結露腐蝕！"
      ],
      voice: "燃燒露點題看煙氣分壓圖最清楚：燒完產生的 37.7 莫耳煙氣裡，水蒸氣佔了 4 莫耳，也就是百分之 10.61 的分壓，等於 10.61 kPa！查飽和蒸汽表就知道只要煙囪溫度低於 46.9 度，水蒸氣就會凝結成水珠甚至變成硫酸腐蝕鍋爐管壁！"
    },
    e20: {
      title: "🎬 台電燃氣—汽力複循環電廠（Brayton + HRSG + Rankine）能量瀑布動態圖解",
      stages: [
        "頂部燃氣輪機：輸入燃料熱 80 MW ➔ 先發電 28 MW（單獨效率 35%），排氣仍高達 850 K！",
        "廢熱回收鍋爐 HRSG：850 K 排氣降至 450 K，釋出 40.2 MW 廢熱產出 12.56 kg/s 高壓過熱蒸汽",
        "底部汽輪機疊加發電：不需多燒一滴燃料再發 13.97 MW，總功率 41.97 MW、複循環總效率 52.5%！"
      ],
      voice: "這就是台電大潭跟通霄複循環電廠效率破五成甚至六成的秘密！頂部燃氣渦輪機燒 80 MW 天然氣先發 28 MW 的電，排出來 850 K 的高溫廢氣不丟掉，直接進廢熱鍋爐燒開水推動底部汽輪機再多發 14 MW 的電，一魚兩吃讓總熱效率衝上百分之 52.5！"
    }
  };

  function mountEssayVisualizer(container, essayId) {
    const spec = ESSAY_VISUAL_SPECS[essayId] || ESSAY_VISUAL_SPECS.e01;
    const visKey = `vis_${essayId}_${Math.random().toString(36).slice(2, 7)}`;

    container.innerHTML = `
      <div class="problem-vis-box">
        <div class="problem-vis-header">
          <strong>${spec.title}</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn xs primary" data-vis-play>⏸️ 暫停動畫</button>
            <button class="btn xs accent" data-vis-voice>🔊 圖解語音</button>
          </div>
        </div>
        <div class="sim-canvas-wrap" style="padding:8px;">
          <canvas data-vis-key="${visKey}" width="720" height="235"></canvas>
        </div>
        <div class="vis-stage-pills">
          ${spec.stages.map((st, idx) => `
            <button class="vis-stage-btn ${idx === 0 ? "active" : ""}" data-stage="${idx}">
              ${idx + 1}. ${st}
            </button>
          `).join("")}
        </div>
      </div>
    `;

    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const playBtn = container.querySelector("[data-vis-play]");
    const voiceBtn = container.querySelector("[data-vis-voice]");
    const stageBtns = container.querySelectorAll(".vis-stage-btn");

    let playing = true;
    let progress = 0;

    playBtn.addEventListener("click", () => {
      playing = !playing;
      playBtn.textContent = playing ? "⏸️ 暫停動畫" : "▶️ 播放動畫";
    });

    voiceBtn.addEventListener("click", () => {
      if (window.ThermoVoice) window.ThermoVoice.speak(spec.voice, spec.title.replace("🎬 ", ""));
    });

    stageBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        playing = false;
        playBtn.textContent = "▶️ 播放動畫";
        const idx = Number(btn.dataset.stage);
        progress = idx === 0 ? 0.15 : idx === 1 ? 0.52 : 0.90;
        stageBtns.forEach((b, bi) => b.classList.toggle("active", bi === idx));
      });
    });

    function tick() {
      if (!document.body.contains(canvas)) {
        activeTimers.delete(visKey);
        return;
      }
      if (playing) {
        progress += 0.0036;
        if (progress > 1) progress = 0;
        const activeIdx = progress < 0.33 ? 0 : progress < 0.67 ? 1 : 2;
        stageBtns.forEach((b, bi) => b.classList.toggle("active", bi === activeIdx));
      }
      drawEssayCanvas(ctx, canvas.width, canvas.height, essayId, progress);
      activeTimers.set(visKey, requestAnimationFrame(tick));
    }
    tick();
  }

  function drawEssayCanvas(ctx, W, H, id, p) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#080d1a";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(350, 14);
    ctx.lineTo(350, H - 14);
    ctx.stroke();

    if (id === "e01") {
      const lift = p < 0.5 ? 0 : (p - 0.5) * 2;
      const curP = p < 0.5 ? 100 + (p * 2) * 400 : 500;
      const pistonY = 128 - lift * 48;
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：含止擋塊活塞汽缸物理動作", 24, 24);
      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3;
      ctx.strokeRect(95, 42, 140, 150);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(95, 142, 16, 8); ctx.fillRect(219, 142, 16, 8);
      ctx.font = "11px sans-serif"; ctx.fillText("止擋塊 Stops", 240, 150);
      ctx.fillStyle = p < 0.45 ? "rgba(56,189,248,0.35)" : "rgba(245,158,11,0.32)";
      ctx.fillRect(97, pistonY + 14, 136, 190 - (pistonY + 14));
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(97, pistonY, 136, 14);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(`P = ${curP.toFixed(0)} kPa`, 125, 172);
      ctx.fillStyle = "#ef4444"; ctx.fillText("🔥🔥 持續加熱 Q_in", 112, 214);

      ctx.fillStyle = "#94a3b8";
      ctx.fillText("右：P-v 圖軌跡（1→2 垂直穿出鐘罩，2→3 水平定壓）", 368, 24);
      drawAxes(ctx, 390, 200, 295, 155, "v (m³/kg)", "P (kPa)");
      ctx.strokeStyle = "rgba(56,189,248,0.65)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(415, 200); ctx.quadraticCurveTo(475, 62, 515, 62); ctx.quadraticCurveTo(555, 62, 595, 200); ctx.stroke();
      const x1 = 480, y1 = 172, y2 = 105, x3 = 645;
      if (lift > 0) {
        ctx.fillStyle = "rgba(34,197,94,0.25)";
        ctx.fillRect(x1, y2, lift * (x3 - x1), 200 - y2);
      }
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x1, y1);
      if (p < 0.5) {
        const cy = y1 - (p * 2) * (y1 - y2);
        ctx.lineTo(x1, cy); ctx.stroke(); drawDot(ctx, x1, cy, "#22c55e");
      } else {
        const cx = x1 + lift * (x3 - x1);
        ctx.lineTo(x1, y2); ctx.lineTo(cx, y2); ctx.stroke(); drawDot(ctx, cx, y2, "#22c55e");
      }
      drawLabelDot(ctx, x1, y1, "1 (x=0.25)", -55, 14, "#38bdf8");
      drawLabelDot(ctx, x1, y2, "2 (500kPa)", -62, -6, "#f59e0b");
      drawLabelDot(ctx, x3, y2, "3 (300°C)", -22, -10, "#22c55e");
      ctx.fillStyle = "#22c55e"; ctx.fillText("W₂₃ = 98.3 kJ", 530, 160);

    } else if (id === "e02") {
      const pistonY = 140 - p * 55;
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：推動線性彈簧活塞膨脹 (V₂ = 2V₁)", 24, 24);
      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3; ctx.strokeRect(95, 40, 140, 155);
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 7; i++) {
        const sy = 42 + ((pistonY - 42) * i) / 7;
        const sx = i === 0 || i === 7 ? 165 : (i % 2 === 0 ? 148 : 182);
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.fillRect(97, pistonY + 12, 136, 193 - (pistonY + 12));
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(97, pistonY, 136, 12);
      ctx.fillStyle = "#f8fafc"; ctx.fillText(`P = ${(150 + p * 300).toFixed(0)} kPa`, 122, 178);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：P-V 梯形功 ＝ 下矩形(大氣) ＋ 上三角形(彈簧)", 368, 24);
      drawAxes(ctx, 390, 200, 290, 155, "V (m³)", "P (kPa)");
      const x1 = 445, x2 = 625, y1 = 160, y2 = 75;
      const cx = x1 + p * (x2 - x1), cy = y1 + p * (y2 - y1);
      ctx.fillStyle = "rgba(56,189,248,0.25)"; ctx.fillRect(x1, y1, cx - x1, 200 - y1);
      ctx.fillStyle = "rgba(245,158,11,0.32)";
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(cx, y1); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(cx, cy); ctx.stroke();
      drawLabelDot(ctx, x1, y1, "1 (150kPa)", -52, -6, "#38bdf8"); drawDot(ctx, cx, cy, "#22c55e");
      ctx.fillStyle = "#f59e0b"; ctx.fillText("彈簧功 43.05 kJ", 515, 138);
      ctx.fillStyle = "#38bdf8"; ctx.fillText("大氣功 43.05 kJ", 515, 184);

    } else if (id === "e03") {
      // Steam Turbine + Kinetic Energy & Heat Loss Sankey
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：渦輪膨脹加速 (60 ➔ 180 m/s) 與外殼散熱", 22, 24);
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(85, 78); ctx.lineTo(245, 50); ctx.lineTo(245, 175); ctx.lineTo(85, 148); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const sx = 45 + ((p * 250 + i * 42) % 245);
        ctx.fillStyle = sx < 165 ? "#ef4444" : "#38bdf8";
        ctx.beginPath(); ctx.arc(sx, 112 + Math.sin(sx * 0.05) * 14, 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f59e0b"; ctx.fillText("⚡ 軸功 W_out = 7.60 MW", 155, 42);
      ctx.fillStyle = "#ef4444"; ctx.fillText("↓ 散熱 Q_loss = 120 kW", 100, 204);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：單位焓降 (h₁−h₂ = 979.2 kJ/kg) 能量去向拆解", 368, 24);
      const bars = [
        { lbl: "發電軸功 w_out (949.8 kJ/kg)", w: 235, c: "#22c55e", y: 58 },
        { lbl: "出口動能增量 Δke = (180²−60²)/2000 = 14.4", w: 65, c: "#f59e0b", y: 108 },
        { lbl: "外殼散熱損失 q_loss = 120/8 = 15.0", w: 68, c: "#ef4444", y: 158 }
      ];
      bars.forEach(b => {
        ctx.fillStyle = b.c; ctx.fillRect(380, b.y, b.w * (0.4 + 0.6 * p), 22);
        ctx.fillStyle = "#f8fafc"; ctx.font = "11.5px sans-serif"; ctx.fillText(b.lbl, 380, b.y - 6);
      });

    } else if (id === "e04") {
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：1000 kPa, 300 K 管路對絕熱鋼瓶充氣", 24, 24);
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.fillRect(25, 48, 280, 24); ctx.strokeRect(25, 48, 280, 24); ctx.fillRect(152, 72, 20, 32);
      const curT = 300 + p * 103.8, curP = 100 + p * 900;
      ctx.fillStyle = `rgba(245, 158, 11, ${0.12 + p * 0.35})`; ctx.strokeStyle = "#f59e0b";
      ctx.beginPath(); ctx.roundRect(85, 104, 155, 102, 18); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8";
      for (let i = 0; i < 6; i++) {
        const dy = 56 + ((p * 220 + i * 24) % 90);
        ctx.beginPath(); ctx.arc(162, dy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f8fafc"; ctx.fillText(`P = ${curP.toFixed(0)} kPa`, 118, 148);
      ctx.fillStyle = "#fbbf24"; ctx.fillText(`T = ${curT.toFixed(1)} K (流功轉內能!)`, 94, 172);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：為何終溫飆破 300 K？管路帶入流功 h_L = u_L + Pv！", 368, 24);
      drawAxes(ctx, 395, 198, 285, 148, "充氣進度", "T (K)");
      ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(395, 138); ctx.lineTo(675, 138); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#38bdf8"; ctx.fillText("管路恆溫 T_L = 300 K", 545, 154);
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(395, 138);
      const endX = 395 + p * 260, endY = 138 - p * 68;
      ctx.quadraticCurveTo(395 + p * 110, 138 - p * 52, endX, endY); ctx.stroke();
      drawDot(ctx, endX, endY, "#ef4444");
      ctx.fillStyle = "#fbbf24"; ctx.fillText("終溫 T₂ = 403.8 K (m₂ = 12.94 kg)", 435, 62);

    } else if (id === "e05") {
      // Coupled Carnot Heat Engine -> Carnot Refrigerator
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：卡諾熱機 (900K→300K) 驅動冷凍機 (250K→300K)", 20, 24);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(35, 42, 110, 26); ctx.fillStyle = "#fff"; ctx.fillText("熱源 900 K", 55, 60);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(195, 42, 120, 26); ctx.fillStyle = "#080d1a"; ctx.fillText("冷凍庫 250 K", 215, 60);
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(90, 118, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(255, 118, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#f59e0b"; ctx.fillText("HE", 80, 123); ctx.fillText("Ref", 243, 123);
      // Moving shaft power pulse
      const wx = 118 + ((p * 110) % 108);
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(116, 118); ctx.lineTo(229, 118); ctx.stroke();
      drawDot(ctx, wx, 118, "#22c55e");
      ctx.fillStyle = "#22c55e"; ctx.fillText("W = 1.0 kW", 140, 108);
      ctx.fillStyle = "#64748b"; ctx.fillRect(35, 175, 280, 26); ctx.fillStyle = "#fff"; ctx.fillText("大氣環境 300 K（總排熱 0.5 + 6.0 = 6.5 kW）", 52, 193);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：COP = 5.0 能量放大槓桿對照", 368, 24);
      const eBars = [
        { t: "高溫供給 Q_H1 = 1.5 kW", w: 68, c: "#ef4444", y: 58 },
        { t: "傳動軸功 W = 1.0 kW", w: 45, c: "#f59e0b", y: 102 },
        { t: "冷凍庫抽熱 Q_L2 = 5.0 kW", w: 215, c: "#38bdf8", y: 146 },
        { t: "大氣總排熱 Q_0 = 6.5 kW", w: 275, c: "#22c55e", y: 190 }
      ];
      eBars.forEach(b => {
        ctx.fillStyle = b.c; ctx.fillRect(380, b.y, b.w, 16);
        ctx.fillStyle = "#f8fafc"; ctx.font = "11.5px sans-serif"; ctx.fillText(b.t, 380, b.y - 4);
      });

    } else if (id === "e06") {
      // Adiabatic Compressor Isentropic Efficiency & Exergy Destruction I = T0*Sgen
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：絕熱壓縮機（η_C = 86.9%，實際耗功 562.8 kW）", 22, 24);
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(75, 52); ctx.lineTo(245, 78); ctx.lineTo(245, 152); ctx.lineTo(75, 178); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.fillText("100 kPa, 300 K", 35, 198);
      ctx.fillStyle = "#ef4444"; ctx.fillText("出口實際 T₂a = 580 K (> 543.4 K)", 135, 45);
      ctx.fillStyle = "#f59e0b"; ctx.fillText("← 輸入軸功 562.8 kW", 190, 198);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：T-s 圖不可逆右偏虛線與損失可用能 I = T₀S_gen", 368, 24);
      drawAxes(ctx, 395, 200, 285, 155, "s", "T (K)");
      // P1 and P2 isobars
      ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(420, 182); ctx.quadraticCurveTo(530, 150, 650, 108); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(420, 118); ctx.quadraticCurveTo(530, 86, 650, 44); ctx.stroke();
      // 1 -> 2s vertical
      const x1 = 485, y1 = 162, y2s = 98, x2a = 575, y2a = 72;
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1, y2s); ctx.stroke();
      // 1 -> 2a dashed orange
      ctx.setLineDash([5, 4]); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + p * (x2a - x1), y1 + p * (y2a - y1)); ctx.stroke(); ctx.setLineDash([]);
      // Exergy destroyed rectangle at bottom T0 * delta_s
      ctx.fillStyle = "rgba(239,68,68,0.26)";
      ctx.fillRect(x1, 172, p * (x2a - x1), 28);
      drawLabelDot(ctx, x1, y1, "1 (300K)", -52, 12, "#38bdf8");
      drawLabelDot(ctx, x1, y2s, "2s (543K)", -62, -6, "#22c55e");
      drawLabelDot(ctx, x2a, y2a, "2a (580K)", 8, 4, "#f59e0b");
      ctx.fillStyle = "#ef4444"; ctx.fillText("I = T₀S_gen = 39.4 kW", 488, 191);

    } else if (id === "e07") {
      // Hot forging in oil bath vs Reversible Carnot Engine
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：(一) 直接丟絕熱油槽 W=0, T_f=320.9K, S_gen=+6.15", 18, 24);
      ctx.fillStyle = "rgba(56,189,248,0.22)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
      ctx.fillRect(55, 65, 220, 125); ctx.strokeRect(55, 65, 220, 125);
      const ironCol = p < 0.5 ? "#ef4444" : "#f59e0b";
      ctx.fillStyle = ironCol; ctx.fillRect(120, 105, 90, 52);
      ctx.fillStyle = "#fff"; ctx.fillText(`鍛件 ${(600 - p * 279).toFixed(0)} K`, 130, 136);
      ctx.fillStyle = "#38bdf8"; ctx.fillText(`冷卻油 ${(300 + p * 20.9).toFixed(1)} K`, 68, 86);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：(二) 改接可逆熱機 (ΔS=0) ➔ 終溫 314.9K，榨出 1951 kJ！", 362, 24);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(405, 52, 110, 36); ctx.fillStyle = "#fff"; ctx.fillText("鍛件 600→314.9K", 412, 74);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(405, 152, 110, 36); ctx.fillStyle = "#080d1a"; ctx.fillText("油槽 300→314.9K", 412, 174);
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(460, 120, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.lineTo(575, 120); ctx.stroke();
      ctx.fillStyle = "#22c55e"; ctx.font = "bold 13px sans-serif";
      ctx.fillText(`W_max = ${(1951 * p).toFixed(0)} kJ`, 545, 108);
      ctx.font = "11.5px sans-serif"; ctx.fillText("(終溫低 6K = 多拿 1951 kJ!)", 530, 145);

    } else if (id === "e08") {
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：熱力學魔方陣（Born Square 秒推 Maxwell！）", 24, 24);
      const sx = 95, sy = 55, sz = 130;
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.strokeRect(sx, sy, sz, sz);
      ctx.strokeStyle = "rgba(245,158,11,0.75)";
      ctx.beginPath(); ctx.moveTo(sx + 18, sy + 18); ctx.lineTo(sx + sz - 18, sy + sz - 18);
      ctx.moveTo(sx + 18, sy + sz - 18); ctx.lineTo(sx + sz - 18, sy + 18); ctx.stroke();
      ctx.font = "bold 15px sans-serif";
      ctx.fillStyle = "#22c55e"; ctx.fillText("V", sx - 18, sy + 12); ctx.fillText("T", sx - 18, sy + sz + 6);
      ctx.fillStyle = "#f59e0b"; ctx.fillText("S", sx + sz + 8, sy + 12); ctx.fillText("P", sx + sz + 8, sy + sz + 6);
      ctx.fillStyle = "#38bdf8"; ctx.fillText("U", sx + sz / 2 - 6, sy - 8); ctx.fillText("H", sx + sz + 10, sy + sz / 2 + 5); ctx.fillText("G", sx + sz / 2 - 6, sy + sz + 20);
      ctx.fillStyle = p > 0.3 ? "#ef4444" : "#38bdf8"; ctx.fillText("A (左邊)", sx - 68, sy + sz / 2 + 5);

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("右：三步視覺推導鏈（考場 60 秒默寫滿分）", 368, 24);
      const boxes = [
        { y: 42, col: "#38bdf8", t: "① 讀左邊 A 鄰角 (T, V)，逆箭頭帶負號：da = −s dT − P dv" },
        { y: 98, col: "#f59e0b", t: "② 完全微分交叉偏導相等：(∂s/∂v)_T = (∂P/∂T)_v" },
        { y: 154, col: "#22c55e", t: "③ 代入 Pv=RT ➔ (∂u/∂v)_T = T(R/v) − P = 0 ➔ u = u(T)！" }
      ];
      const activeIdx = p < 0.33 ? 0 : p < 0.67 ? 1 : 2;
      boxes.forEach((b, i) => {
        ctx.fillStyle = i <= activeIdx ? "rgba(30,41,59,0.95)" : "rgba(15,23,42,0.5)";
        ctx.strokeStyle = i === activeIdx ? b.col : "#334155";
        ctx.lineWidth = i === activeIdx ? 2.5 : 1;
        ctx.fillRect(370, b.y, 332, 42); ctx.strokeRect(370, b.y, 332, 42);
        ctx.fillStyle = i <= activeIdx ? "#f8fafc" : "#64748b";
        ctx.font = "bold 11.5px sans-serif"; ctx.fillText(b.t, 380, b.y + 25);
      });

    } else if (id === "e09" || id === "e10") {
      const isDiesel = id === "e10";
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(isDiesel ? "左：柴油機高壓縮比 r=18 定壓噴油燃燒" : "左：汽油機 r=9 上死點火星塞定容點火", 22, 24);
      const strokePhase = p < 0.35 ? 1 - p / 0.35 : p < 0.55 ? (isDiesel ? (p - 0.35) * 1.2 : 0) : Math.min(1, (p - 0.55) / 0.45);
      const px = 85 + strokePhase * 145;
      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3; ctx.strokeRect(70, 75, 210, 90);
      ctx.fillStyle = p >= 0.33 && p <= 0.58 ? "rgba(239,68,68,0.45)" : "rgba(56,189,248,0.25)";
      ctx.fillRect(72, 77, px - 72, 86);
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(px, 77, 16, 86); ctx.fillRect(px + 16, 114, 70, 12);
      if (p >= 0.33 && p <= 0.56) {
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(isDiesel ? "🔥 定壓噴油 r_c=2.1" : "⚡ 定容點火 P₃=5.51MPa", 75, 62);
      }
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(isDiesel ? "右：Diesel P-v 圖（2→3 水平定壓吸熱）" : "右：Otto P-v 圖與橘色虛線 MEP 等面積矩形", 368, 24);
      drawAxes(ctx, 395, 200, 285, 155, "v", "P");
      const p1 = { x: 645, y: 182 }, p2 = { x: 430, y: isDiesel ? 64 : 115 }, p3 = isDiesel ? { x: 505, y: 64 } : { x: 430, y: 54 }, p4 = { x: 645, y: 142 };
      ctx.fillStyle = "rgba(34,197,94,0.18)"; ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(500, 170, p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.quadraticCurveTo(555, 125, p4.x, p4.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!isDiesel) {
        ctx.setLineDash([5, 4]); ctx.strokeStyle = "#f59e0b"; ctx.strokeRect(p2.x, 134, p1.x - p2.x, 200 - 134); ctx.setLineDash([]);
        ctx.fillStyle = "#f59e0b"; ctx.fillText("MEP = 611.3 kPa", 495, 128);
      }
      drawLabelDot(ctx, p1.x, p1.y, "1", 6, 12, "#38bdf8"); drawLabelDot(ctx, p2.x, p2.y, "2", -16, -4, "#f59e0b");
      drawLabelDot(ctx, p3.x, p3.y, "3", 6, -6, "#ef4444"); drawLabelDot(ctx, p4.x, p4.y, "4", 6, -4, "#a78bfa");

    } else if (id === "e11") {
      // Regenerative Brayton Cycle
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：再生器廢熱預熱回路 (826K 排氣預熱 649K 空氣至 782K)", 16, 24);
      const boxes = [
        { x: 30, y: 125, w: 82, h: 44, c: "#38bdf8", t: "壓縮機 η80%" },
        { x: 132, y: 48, w: 88, h: 46, c: "#f59e0b", t: "再生器 ε75%" },
        { x: 242, y: 125, w: 82, h: 44, c: "#22c55e", t: "渦輪機 η85%" }
      ];
      boxes.forEach(b => {
        ctx.fillStyle = "#111c33"; ctx.strokeStyle = b.c; ctx.lineWidth = 2;
        ctx.fillRect(b.x, b.y, b.w, b.h); ctx.strokeRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.fillText(b.t, b.x + 7, b.y + 26);
      });
      ctx.fillStyle = "#ef4444"; ctx.fillText("🔥 燃燒室只需加熱 782K ➔ 1400K！", 80, 198);

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("右：Brayton T-s 圖（綠色段 2a→5 為再生器省下的燃料熱）", 365, 24);
      drawAxes(ctx, 395, 200, 285, 155, "s", "T (K)");
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(430, 180); ctx.lineTo(462, 118); ctx.lineTo(615, 48); ctx.lineTo(645, 96); ctx.closePath(); ctx.stroke();
      // Highlight saved heat 2a -> 5
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(462, 118); ctx.lineTo(525, 89); ctx.stroke();
      drawLabelDot(ctx, 462, 118, "2a(649K)", -55, -5, "#f59e0b");
      drawLabelDot(ctx, 525, 89, "5(782K)", -18, -10, "#22c55e");
      drawLabelDot(ctx, 615, 48, "3(1400K)", 6, 4, "#ef4444");
      drawLabelDot(ctx, 645, 96, "4a(826K)", -45, 18, "#a78bfa");

    } else if (id === "e12") {
      // Brayton Optimal Pressure Ratio Morphing T-s Area + Parabolic w_net curve
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：隨壓比變化的 T-s 淨功面積（T₂=T₄ 時最飽滿！）", 20, 24);
      drawAxes(ctx, 45, 200, 275, 152, "s", "T");
      const hRatio = 0.18 + p * 0.72; // 0.18 -> 0.90
      const topY = 55, botY = 185;
      const t2Y = botY - hRatio * (botY - topY);
      const t4Y = topY + hRatio * (botY - topY);
      const wSpan = (1 - Math.abs(hRatio - 0.52) * 1.45) * 155;
      const isOpt = Math.abs(hRatio - 0.5) < 0.12;
      ctx.fillStyle = isOpt ? "rgba(34,197,94,0.32)" : "rgba(56,189,248,0.18)";
      ctx.strokeStyle = isOpt ? "#22c55e" : "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(85, botY); ctx.lineTo(85, t2Y); ctx.lineTo(85 + wSpan, topY); ctx.lineTo(85 + wSpan, t4Y); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (isOpt) { ctx.fillStyle = "#22c55e"; ctx.fillText("★ 最大面積 T₂ = T₄ = √(T₁T₃)！", 78, 44); }

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：單位淨功 w_net 對壓比拋物線峰值圖", 368, 24);
      drawAxes(ctx, 395, 200, 285, 152, "壓比 r_p", "w_net");
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.8; ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const xx = 405 + u * 260;
        const yy = 192 - Math.sin(u * Math.PI) * 125;
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
      const curX = 405 + p * 260, curY = 192 - Math.sin(p * Math.PI) * 125;
      drawDot(ctx, curX, curY, "#22c55e");
      drawLabelDot(ctx, 535, 67, "r_p,opt = (Tmax/Tmin)^{k/[2(k−1)]}", -85, -10, "#22c55e");

    } else if (id === "e15") {
      // Vapor-Compression Refrigeration P-h Mollier Diagram
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：R-134a 冰水機四大元件（膨脹閥閃發 x₄=32.3%）", 20, 24);
      const comps = [
        { x: 115, y: 42, c: "#ef4444", t: "冷凝器 0.8MPa" },
        { x: 30, y: 105, c: "#a78bfa", t: "膨脹閥 h₄=h₃" },
        { x: 115, y: 165, c: "#38bdf8", t: "蒸發器 -18.8°C" },
        { x: 225, y: 105, c: "#f59e0b", t: "壓縮機 4.53kW" }
      ];
      comps.forEach(c => {
        ctx.fillStyle = "#111c33"; ctx.strokeStyle = c.c; ctx.lineWidth = 2;
        ctx.fillRect(c.x, c.y, 102, 36); ctx.strokeRect(c.x, c.y, 102, 36);
        ctx.fillStyle = "#fff"; ctx.font = "bold 10.5px sans-serif"; ctx.fillText(c.t, c.x + 8, c.y + 22);
      });

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("右：冷凍莫里爾 P-h 圖（3→4 垂直等焓節流，4→1 吸熱 q_L）", 362, 24);
      drawAxes(ctx, 395, 200, 285, 155, "比焓 h (kJ/kg)", "P");
      ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(425, 198); ctx.quadraticCurveTo(480, 58, 535, 58); ctx.quadraticCurveTo(595, 58, 635, 198); ctx.stroke();
      // P-h trapezoid: 3(468,90) -> 4(468,168) -> 1(598,168) -> 2a(642,90)
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(468, 90); ctx.lineTo(468, 168); ctx.lineTo(598, 168); ctx.lineTo(642, 90); ctx.closePath(); ctx.stroke();
      drawLabelDot(ctx, 468, 90, "3(飽和液)", -52, -6, "#38bdf8");
      drawLabelDot(ctx, 468, 168, "4(x=0.32)", -54, 15, "#a78bfa");
      drawLabelDot(ctx, 598, 168, "1(飽和氣)", -15, 16, "#22c55e");
      drawLabelDot(ctx, 642, 90, "2a(壓縮出口)", -32, -8, "#f59e0b");

    } else if (id === "e16") {
      // Two-stage compression with intercooling P-v saved work area
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：兩段壓縮＋400 kPa 中間冷卻器回初溫 300 K", 20, 24);
      ctx.fillStyle = "#111c33"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
      ctx.fillRect(35, 105, 82, 46); ctx.strokeRect(35, 105, 82, 46);
      ctx.fillRect(132, 48, 86, 42); ctx.strokeRect(132, 48, 86, 42);
      ctx.fillRect(232, 105, 82, 46); ctx.strokeRect(232, 105, 82, 46);
      ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("一段壓縮 1→2", 42, 132); ctx.fillText("中冷器 400kPa", 138, 73); ctx.fillText("二段壓縮 3→4", 238, 132);
      ctx.fillStyle = "#22c55e"; ctx.fillText("最佳中間壓 Px = √(100×1600) = 400 kPa", 52, 188);

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("右：P-v 圖向左退回等溫線（紅色區塊＝省下 19.6% 軸功！）", 362, 24);
      drawAxes(ctx, 395, 200, 285, 155, "v", "P");
      // Saved work shaded polygon between single-stage and 2nd-stage
      ctx.fillStyle = "rgba(239,68,68,0.32)";
      ctx.beginPath(); ctx.moveTo(555, 125); ctx.lineTo(505, 62); ctx.lineTo(458, 62); ctx.lineTo(498, 125); ctx.closePath(); ctx.fill();
      // Actual 2-stage path 1(625,182) -> 2(555,125) -> 3(498,125) -> 4(458,62)
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(625, 182); ctx.lineTo(555, 125); ctx.lineTo(498, 125); ctx.lineTo(458, 62); ctx.stroke();
      // Single stage dashed extension 2 -> 2'
      ctx.setLineDash([4, 4]); ctx.strokeStyle = "#ef4444";
      ctx.beginPath(); ctx.moveTo(555, 125); ctx.lineTo(505, 62); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ef4444"; ctx.fillText("省功 71.2 kJ/kg", 518, 92);
      drawLabelDot(ctx, 625, 182, "1", 8, 4, "#38bdf8"); drawLabelDot(ctx, 555, 125, "2", 8, 4, "#f59e0b");
      drawLabelDot(ctx, 498, 125, "3(300K)", -52, 14, "#38bdf8"); drawLabelDot(ctx, 458, 62, "4", -16, 4, "#22c55e");

    } else if (id === "e17") {
      // Partition removal N2 + He mixing
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：抽開中央隔板 N₂ (藍) 與 He (橘) 絕熱擴散混合", 20, 24);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3; ctx.strokeRect(42, 58, 260, 125);
      // Lifting partition
      const partH = Math.max(0, (1 - p * 1.6) * 125);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(152, 58, 6, partH);
      for (let i = 0; i < 14; i++) {
        const isN2 = i < 7;
        const spread = Math.min(1, p * 1.4);
        const baseX = isN2 ? 60 + (i * 13) : 175 + ((i - 7) * 16);
        const targetX = 58 + ((i * 39) % 228);
        const mx = baseX + spread * (targetX - baseX) + Math.sin(p * 12 + i) * 5;
        const my = 76 + ((i * 29) % 92);
        ctx.fillStyle = isN2 ? "#38bdf8" : "#f59e0b";
        ctx.beginPath(); ctx.arc(mx, my, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#22c55e"; ctx.fillText("ΔU = 0 ➔ 平衡終溫 T_f = 348.8 K", 68, 206);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：道耳頓分壓疊加 (P_f = 264.6 kPa) 與混合熵增", 368, 24);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(410, 118, 85, 72); ctx.fillText("P_N2 = 96.2 kPa", 402, 208);
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(515, 78, 85, 112); ctx.fillText("P_He = 168.4 kPa", 508, 208);
      ctx.fillStyle = "#22c55e"; ctx.font = "bold 13px sans-serif";
      ctx.fillText("總熵增 S_gen = +1.132 kJ/K > 0", 415, 56);

    } else if (id === "e18") {
      // Dehumidifying coil + Psychrometric chart trajectory
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：空調冷卻除濕盤管（每小時析出 43 kg 凝結水）", 20, 24);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.strokeRect(45, 62, 245, 92);
      // Cooling coil tubes
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.arc(168, 84 + i * 24, 8, 0, Math.PI * 2); ctx.fill();
      }
      // Falling water drops
      ctx.fillStyle = "#38bdf8";
      for (let i = 0; i < 4; i++) {
        const wy = 155 + ((p * 120 + i * 16) % 52);
        ctx.beginPath(); ctx.arc(152 + i * 12, wy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f59e0b"; ctx.fillText("35°C, 60% ➔", 52, 112);
      ctx.fillStyle = "#22c55e"; ctx.fillText("➔ 15°C, 100%", 195, 112);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：濕空氣線圖（水平降溫碰露點 ➔ 沿飽和線下滑除濕）", 362, 24);
      drawAxes(ctx, 395, 200, 265, 152, "乾球溫度 T_db", "ω 比濕度");
      // 100% saturation curve rising left to right
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(415, 172); ctx.quadraticCurveTo(525, 145, 635, 52); ctx.stroke();
      // Process 1(615,105) -> DewPoint(552,105) -> 2(455,158)
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(615, 105); ctx.lineTo(552, 105); ctx.lineTo(455, 158); ctx.stroke();
      drawLabelDot(ctx, 615, 105, "1(35°C,ω=21.7g)", -58, -10, "#f59e0b");
      drawLabelDot(ctx, 552, 105, "露點", -28, -8, "#38bdf8");
      drawLabelDot(ctx, 455, 158, "2(15°C,ω=10.8g)", 8, 14, "#22c55e");

    } else if (id === "e19") {
      // Propane excess air combustion & flue gas dew point 46.9°C
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("左：C₃H₈ + 150% 理論空氣燃燒產物莫耳配比 (共 37.7)", 16, 24);
      const segs = [
        { t: "N₂ (28.2)", w: 185, c: "#64748b" },
        { t: "H₂O (4.0 = 10.6%)", w: 42, c: "#38bdf8" },
        { t: "CO₂(3)", w: 28, c: "#f59e0b" },
        { t: "O₂(2.5)", w: 25, c: "#22c55e" }
      ];
      let curX = 30;
      segs.forEach(s => {
        ctx.fillStyle = s.c; ctx.fillRect(curX, 82, s.w, 42);
        curX += s.w + 3;
      });
      ctx.fillStyle = "#38bdf8"; ctx.fillText("↑ 水蒸氣分壓 P_v = (4 / 37.7) × 100 = 10.61 kPa！", 32, 152);
      ctx.fillStyle = "#ef4444"; ctx.fillText("🚨 煙道溫度 < 46.9°C 即開始結露酸蝕！", 32, 182);

      ctx.fillStyle = "#94a3b8"; ctx.fillText("右：水蒸氣飽和曲線對應露點溫度 T_dp = 46.9°C", 368, 24);
      drawAxes(ctx, 395, 200, 280, 152, "溫度 T (°C)", "P_v (kPa)");
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(410, 188); ctx.quadraticCurveTo(530, 165, 645, 58); ctx.stroke();
      const dpX = 528, dpY = 135;
      ctx.setLineDash([4, 4]); ctx.strokeStyle = "#22c55e";
      ctx.beginPath(); ctx.moveTo(395, dpY); ctx.lineTo(dpX, dpY); ctx.lineTo(dpX, 200); ctx.stroke(); ctx.setLineDash([]);
      drawLabelDot(ctx, dpX, dpY, "露點 (46.9°C, 10.61 kPa)", -55, -12, "#22c55e");

    } else {
      // e13, e14, e20 Power Plant Cycles
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      const leftTitle = id === "e13" ? "左：高壓渦輪 ➔ 再熱器 ➔ 低壓渦輪流向"
        : id === "e14" ? "左：抽汽 y=21.4% 進 Open FWH 與 (1−y) 匯流"
        : "左：燃氣輪機 (28MW) + HRSG + 汽輪機 (14MW)";
      ctx.fillText(leftTitle, 20, 24);

      const blocks = id === "e13"
        ? [{ x: 30, y: 58, w: 78, h: 48, c: "#ef4444", t: "鍋爐+再熱" }, { x: 138, y: 58, w: 75, h: 48, c: "#f59e0b", t: "高壓渦輪" }, { x: 238, y: 58, w: 85, h: 48, c: "#22c55e", t: "低壓渦輪" }, { x: 155, y: 148, w: 115, h: 40, c: "#38bdf8", t: "冷凝器 10kPa" }]
        : id === "e14"
        ? [{ x: 28, y: 58, w: 78, h: 46, c: "#ef4444", t: "鍋爐 8MPa" }, { x: 145, y: 58, w: 145, h: 46, c: "#22c55e", t: "渦輪 (中段抽 y)" }, { x: 135, y: 145, w: 92, h: 42, c: "#f59e0b", t: "Open FWH" }, { x: 248, y: 145, w: 76, h: 42, c: "#38bdf8", t: "冷凝器(1-y)" }]
        : [{ x: 28, y: 50, w: 125, h: 46, c: "#f59e0b", t: "頂部 Brayton 28MW" }, { x: 178, y: 96, w: 135, h: 44, c: "#ef4444", t: "HRSG 廢熱 40.2MW" }, { x: 28, y: 150, w: 125, h: 46, c: "#22c55e", t: "底部 Rankine 14MW" }];

      blocks.forEach(b => {
        ctx.fillStyle = "#111c33"; ctx.strokeStyle = b.c; ctx.lineWidth = 2.2;
        ctx.fillRect(b.x, b.y, b.w, b.h); ctx.strokeRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = "#f8fafc"; ctx.font = "bold 11px sans-serif"; ctx.fillText(b.t, b.x + 7, b.y + 27);
      });
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(40 + ((p * 270) % 265), 124, 5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(id === "e13" ? "右：再熱朗肯 T-s 雙峰鋸齒圖 (x₆ = 94.9%)" : id === "e14" ? "右：再生朗肯 T-s 圖（抽汽預熱減少鍋爐吸熱）" : "右：複循環高低溫疊加（單獨 35% ➔ 複循環 52.5%！）", 368, 24);
      drawAxes(ctx, 395, 200, 285, 155, "s", "T");
      ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(420, 198); ctx.quadraticCurveTo(495, 68, 530, 68); ctx.quadraticCurveTo(575, 68, 640, 198); ctx.stroke();

      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.8; ctx.beginPath();
      if (id === "e13") {
        ctx.moveTo(445, 180); ctx.lineTo(445, 165); ctx.lineTo(505, 102); ctx.lineTo(555, 102);
        ctx.lineTo(585, 56); ctx.lineTo(585, 118); ctx.lineTo(638, 56); ctx.lineTo(638, 180); ctx.closePath();
      } else {
        ctx.moveTo(445, 180); ctx.lineTo(475, 132); ctx.lineTo(510, 102); ctx.lineTo(562, 102);
        ctx.lineTo(605, 56); ctx.lineTo(605, 180); ctx.closePath();
        if (id === "e20") {
          ctx.stroke(); ctx.strokeStyle = "#f59e0b"; ctx.beginPath();
          ctx.moveTo(485, 115); ctx.lineTo(485, 75); ctx.lineTo(635, 38); ctx.lineTo(635, 92); ctx.closePath();
        }
      }
      ctx.stroke();
    }
  }

  function drawAxes(ctx, ox, oy, w, h, xLbl, yLbl) {
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ox, oy - h); ctx.lineTo(ox, oy); ctx.lineTo(ox + w, oy); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.font = "11px sans-serif";
    ctx.fillText(yLbl, ox - 18, oy - h - 4); ctx.fillText(xLbl, ox + w - 58, oy + 16);
  }

  function drawDot(ctx, x, y, col) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.stroke();
  }

  function drawLabelDot(ctx, x, y, txt, dx, dy, col) {
    drawDot(ctx, x, y, col);
    ctx.fillStyle = col; ctx.font = "bold 11px sans-serif"; ctx.fillText(txt, x + dx, y + dy);
  }

  function getPhaseIllustration(dayObj) {
    const sim = dayObj.simId;
    if (sim === "system_pressure") {
      return {
        src: "assets/illustrations/system_pressure.jpg",
        caption: "🎨 彩色工程圖解：封閉活塞系統 vs. 開放渦輪控制容積（流功 Pv）＆ 絕對壓力／表壓／真空壓基準線"
      };
    }
    if (sim === "phase_dome") {
      return {
        src: "assets/illustrations/phase_dome.jpg",
        caption: "🎨 彩色工程圖解：純物質水定壓加熱三階段（次冷液 ➔ 濕蒸汽共存沸騰 ➔ 過熱水蒸汽）與 T-v 蒸汽鐘罩"
      };
    }
    if (sim === "gas_cycles") {
      return {
        src: "assets/illustrations/combined_cycles.jpg",
        caption: "🎨 彩色工程圖解：台電燃氣渦輪—廢熱鍋爐（HRSG）—汽輪機複循環發電系統剖面與能量流向"
      };
    }
    return {
      src: "assets/illustrations/rankine_plant.jpg",
      caption: "🎨 彩色工程圖解：台電汽力發電廠朗肯循環四大核心設備（鍋爐、汽輪機、冷凝器、給水泵）回路圖解"
    };
  }

  window.ProblemVisuals = {
    clearVisualTimers,
    formatSolutionAsCards,
    formatEssayPromptHTML,
    getWorkedExampleDiagramSVG,
    mountEssayVisualizer,
    getPhaseIllustration
  };
})();
