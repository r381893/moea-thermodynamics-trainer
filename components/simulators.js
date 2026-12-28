// 6 大熱力學與熱機學互動物理模擬器（Canvas / SVG ＋ 台灣中文語音導讀）
(function () {
  const SIM_LIST = [
    { id: "system_pressure", name: "① 系統邊界＆壓力防呆", tag: "Day 1–2, 6" },
    { id: "phase_dome", name: "② 純物質 T-v 蒸汽鐘罩", tag: "Day 3–5, 13" },
    { id: "polytropic_work", name: "③ 多變過程 P-v 邊界功", tag: "Day 7–14" },
    { id: "sfee_devices", name: "④ 電廠開放系統五大設備", tag: "Day 16–20" },
    { id: "rankine_cycle", name: "⑤ 台電朗肯循環 T-s 模擬", tag: "Phase 2 & 3 核心" },
    { id: "gas_cycles", name: "⑥ Otto / Diesel / Brayton 循環", tag: "熱機學核心" }
  ];

  let activeAnimId = null;

  function stopAnimLoop() {
    if (activeAnimId) {
      cancelAnimationFrame(activeAnimId);
      activeAnimId = null;
    }
  }

  function renderLab(container, initialSimId = "rankine_cycle") {
    stopAnimLoop();
    container.innerHTML = `
      <div class="tabs" id="simLabTabs">
        ${SIM_LIST.map(s => `
          <button class="tab-btn ${s.id === initialSimId ? "active" : ""}" data-sim="${s.id}">
            ${s.name}
          </button>
        `).join("")}
      </div>
      <div id="simMount"></div>
    `;
    const mount = container.querySelector("#simMount");
    const btns = container.querySelectorAll("#simLabTabs .tab-btn");
    btns.forEach(b => {
      b.addEventListener("click", () => {
        btns.forEach(x => x.classList.toggle("active", x === b));
        mountSimulator(mount, b.dataset.sim);
      });
    });
    mountSimulator(mount, initialSimId);
  }

  function mountSimulator(mount, simId) {
    stopAnimLoop();
    if (simId === "system_pressure") buildSystemPressureSim(mount);
    else if (simId === "phase_dome") buildPhaseDomeSim(mount);
    else if (simId === "polytropic_work") buildPolytropicSim(mount);
    else if (simId === "sfee_devices") buildSfeeSim(mount);
    else if (simId === "rankine_cycle") buildRankineSim(mount);
    else if (simId === "gas_cycles") buildGasCyclesSim(mount);
    else buildRankineSim(mount);

    if (window.renderMathInPage) window.renderMathInPage(mount);
  }

  // =========================================================================
  // 1. 封閉系統 vs 控制容積 & 絕對壓力防呆儀
  // =========================================================================
  function buildSystemPressureSim(mount) {
    const voiceScript = "歡迎來到系統邊界與壓力防呆實驗台。解熱力學第一件事就是畫出紅色虛線邊界！左邊活塞汽缸沒有質量穿過虛線，叫做封閉系統，能量變化看內能 u。切換到控制容積時，水蒸汽流進流出渦輪機，流體推進邊界要多帶一筆流功 P乘v，所以開放系統一律改用焓 h 等於 u 加 Pv！另外請拉動下方壓力滑桿記住：查蒸汽表與代公式永遠只能用絕對壓力，表壓用加，真空度用減！";
    mount.innerHTML = `
      <div class="sim-card">
        <div class="sim-header">
          <div>
            <h3 style="margin:0;">🔬 封閉系統 vs. 控制容積（流功 $Pv$）＆ 絕對壓力防呆台</h3>
            <div style="font-size:12px;color:var(--muted);">觀察紅色虛線邊界有無質量穿越，以及表壓／真空壓與絕對壓力基準線的關係</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn sm primary" id="sysModeBtn">切換：目前為【控制容積 Turbine】</button>
            <button class="btn sm accent" id="sysVoiceBtn">🔊 語音講解</button>
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="sysCanvas" width="760" height="260"></canvas>
        </div>
        <div class="sim-controls">
          <div class="ctrl-group">
            <label><span>大氣壓力 $P_{atm}$</span><span id="sp_patm_lbl">101.3 kPa</span></label>
            <input type="range" id="sp_patm" min="95" max="105" step="0.1" value="101.3" />
          </div>
          <div class="ctrl-group">
            <label><span>壓力錶讀值（正＝表壓，負＝真空壓）</span><span id="sp_gage_lbl">+250 kPa</span></label>
            <input type="range" id="sp_gage" min="-90" max="500" step="5" value="250" />
          </div>
          <div class="ctrl-group">
            <label><span>攝氏溫度 $T$</span><span id="sp_temp_lbl">180 °C</span></label>
            <input type="range" id="sp_temp" min="20" max="500" step="5" value="180" />
          </div>
        </div>
        <div class="sim-metrics" id="sp_metrics"></div>
      </div>
    `;

    let isCV = true;
    let t = 0;
    const canvas = mount.querySelector("#sysCanvas");
    const ctx = canvas.getContext("2d");
    const particles = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 42) % 340,
      y: 80 + ((i * 29) % 100)
    }));

    mount.querySelector("#sysModeBtn").addEventListener("click", (e) => {
      isCV = !isCV;
      e.currentTarget.textContent = isCV
        ? "切換：目前為【控制容積 Turbine】"
        : "切換：目前為【封閉系統 Piston-Cylinder】";
    });
    mount.querySelector("#sysVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(voiceScript, "系統邊界與壓力防呆講解");
    });

    function getParams() {
      const patm = parseFloat(mount.querySelector("#sp_patm").value);
      const gage = parseFloat(mount.querySelector("#sp_gage").value);
      const tempC = parseFloat(mount.querySelector("#sp_temp").value);
      const pabs = Math.max(1, patm + gage);
      const tempK = tempC + 273.15;
      mount.querySelector("#sp_patm_lbl").textContent = `${patm.toFixed(1)} kPa`;
      mount.querySelector("#sp_gage_lbl").textContent = gage >= 0 ? `表壓 +${gage} kPa` : `真空度 ${Math.abs(gage)} kPa`;
      mount.querySelector("#sp_temp_lbl").textContent = `${tempC} °C`;

      mount.querySelector("#sp_metrics").innerHTML = `
        <div class="metric-pill"><span class="k">絕對壓力 P_abs（查表用！）</span><span class="v">${pabs.toFixed(1)} kPa (${(pabs/100).toFixed(2)} bar)</span></div>
        <div class="metric-pill"><span class="k">絕對溫度 T（理想氣體/熵必用）</span><span class="v">${tempK.toFixed(2)} K</span></div>
        <div class="metric-pill"><span class="k">系統型態與能量項</span><span class="v">${isCV ? "開放系統 ➔ 用焓 h = u + Pv" : "封閉系統 ➔ 用內能 ΔU"}</span></div>
      `;
      return { patm, gage, pabs, tempC, tempK };
    }

    ["sp_patm", "sp_gage", "sp_temp"].forEach(id => {
      mount.querySelector("#" + id).addEventListener("input", getParams);
    });
    getParams();

    function draw() {
      t += 0.035;
      const { patm, gage, pabs } = getParams();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Left half: System diagram
      ctx.save();
      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 13px sans-serif";
      if (isCV) {
        ctx.fillText("開放系統（控制容積 CV）：質量穿越紅虛線 ➔ 必帶流功 Pv（用焓 h）", 20, 26);
        // Turbine trapezoid
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(95, 75);
        ctx.lineTo(275, 48);
        ctx.lineTo(275, 212);
        ctx.lineTo(95, 185);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Control volume dashed boundary
        ctx.setLineDash([6, 5]);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2;
        ctx.strokeRect(75, 40, 218, 180);
        ctx.setLineDash([]);

        // Moving steam particles across boundary
        ctx.fillStyle = "#38bdf8";
        particles.forEach(p => {
          p.x += 2.2;
          if (p.x > 330) p.x = 30;
          const spread = p.x < 95 ? 0 : ((p.x - 95) / 180) * 24;
          const py = 130 + (p.y - 130) * (0.55 + spread / 45);
          ctx.beginPath();
          ctx.arc(p.x, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Shaft output
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(275, 130);
        ctx.lineTo(350, 130);
        ctx.stroke();
        ctx.fillStyle = "#f59e0b";
        ctx.fillText("軸功輸出 W_shaft", 278, 116);
      } else {
        ctx.fillText("封閉系統（控制質量 CM）：無質量穿越紅虛線 ➔ 移動邊界功 ∫PdV", 20, 26);
        const pistonX = 225 + Math.sin(t) * 35;
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2.5;
        ctx.fillRect(70, 65, 250, 130);
        ctx.strokeRect(70, 65, 250, 130);

        // Piston
        ctx.fillStyle = "#64748b";
        ctx.fillRect(pistonX, 68, 18, 124);
        ctx.fillRect(pistonX + 18, 123, 85, 14);

        // Red dashed boundary inside gas
        ctx.setLineDash([6, 5]);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2;
        ctx.strokeRect(76, 71, pistonX - 80, 118);
        ctx.setLineDash([]);

        // Trapped gas particles
        ctx.fillStyle = "#fbbf24";
        particles.forEach((p, idx) => {
          const gx = 86 + ((idx * 37 + Math.sin(t * 1.6 + idx) * 18) % Math.max(30, pistonX - 96));
          const gy = 82 + ((idx * 23 + Math.cos(t * 1.4 + idx) * 14) % 95);
          ctx.beginPath();
          ctx.arc(Math.abs(gx), Math.abs(gy), 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();

      // Right half: Absolute vs Gage vs Vacuum Pressure visual meter
      const baseX = 430;
      const zeroY = 225; // Absolute vacuum P = 0
      const scale = 0.28; // px per kPa
      const atmY = zeroY - patm * scale;
      const absY = zeroY - Math.min(620, pabs) * scale;

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText("壓力基準圖（查表永遠看從底線算起的 P_abs）", baseX, 26);

      // Absolute zero line
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(baseX, zeroY);
      ctx.lineTo(735, zeroY);
      ctx.stroke();
      ctx.fillStyle = "#ef4444";
      ctx.font = "12px sans-serif";
      ctx.fillText("絕對真空基準 P_abs = 0 kPa", baseX, zeroY + 18);

      // Atmospheric line
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(baseX, atmY);
      ctx.lineTo(735, atmY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText(`當地大氣壓 P_atm = ${patm.toFixed(1)} kPa`, baseX + 145, atmY - 6);

      // P_abs bar
      ctx.fillStyle = "rgba(34, 197, 94, 0.28)";
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2;
      ctx.fillRect(baseX + 20, absY, 72, zeroY - absY);
      ctx.strokeRect(baseX + 20, absY, 72, zeroY - absY);
      ctx.fillStyle = "#22c55e";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(`P_abs`, baseX + 36, absY - 20);
      ctx.fillText(`${pabs.toFixed(1)} kPa`, baseX + 24, absY - 5);

      // Gage or Vacuum delta bar
      const topY = Math.min(atmY, absY);
      const hBar = Math.abs(atmY - absY);
      ctx.fillStyle = gage >= 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(167, 139, 250, 0.3)";
      ctx.strokeStyle = gage >= 0 ? "#f59e0b" : "#a78bfa";
      ctx.fillRect(baseX + 115, topY, 75, Math.max(2, hBar));
      ctx.strokeRect(baseX + 115, topY, 75, Math.max(2, hBar));
      ctx.fillStyle = gage >= 0 ? "#f59e0b" : "#a78bfa";
      ctx.fillText(gage >= 0 ? `P_gage (+${gage})` : `P_vac (${Math.abs(gage)})`, baseX + 115, topY - 6);

      activeAnimId = requestAnimationFrame(draw);
    }
    draw();
  }

  // =========================================================================
  // 2. 純物質相變化與 T-v 蒸汽鐘罩模擬器
  // =========================================================================
  function buildPhaseDomeSim(mount) {
    const voiceScript = "這是純物質水在定壓加熱下的 T-v 蒸汽鐘罩圖。請拉動加熱進度滑桿：一開始在鐘罩左邊是次冷液體；碰到左邊飽和液線 f 點時開始沸騰；進入鐘罩內部濕蒸汽區後，溫度與壓力會完全綁死不再上升，吃進去的熱全部拿去把液體變成蒸汽，乾度 x 從 0 升到 1；直到碰到右邊飽和氣線 g 點完全汽化後，溫度才會再度往右上角攀升成為過熱蒸汽！再試著調高壓力滑桿，當壓力衝到 22.06 MPa 臨界點時，飽和液與飽和氣合而為一，沒有相變潛熱區了！";
    mount.innerHTML = `
      <div class="sim-card">
        <div class="sim-header">
          <div>
            <h3 style="margin:0;">💧 純物質定壓加熱相變化 ＆ $T\\text{-}v$ 蒸汽鐘罩互動台</h3>
            <div style="font-size:12px;color:var(--muted);">直覺理解次冷液、飽和液($f$)、濕蒸汽共存區（$T$ 與 $P$ 綁死！）、飽和氣($g$)、過熱蒸汽與臨界點</div>
          </div>
          <button class="btn sm accent" id="domeVoiceBtn">🔊 語音講解</button>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="domeCanvas" width="760" height="290"></canvas>
        </div>
        <div class="sim-controls">
          <div class="ctrl-group">
            <label><span>定壓加熱壓力 $P$</span><span id="dm_p_lbl">1.00 MPa (Tsat ≈ 180°C)</span></label>
            <input type="range" id="dm_p" min="0.1" max="22.06" step="0.1" value="1.0" />
          </div>
          <div class="ctrl-group">
            <label><span>定壓加熱進度（次冷液 ➔ 濕蒸汽 ➔ 過熱氣）</span><span id="dm_prog_lbl">55%</span></label>
            <input type="range" id="dm_prog" min="0" max="100" step="1" value="55" />
          </div>
        </div>
        <div class="sim-metrics" id="dm_metrics"></div>
      </div>
    `;

    mount.querySelector("#domeVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(voiceScript, "純物質蒸汽鐘罩講解");
    });

    const canvas = mount.querySelector("#domeCanvas");
    const ctx = canvas.getContext("2d");

    function approxTsat(P_MPa) {
      // Empirical smooth fit from 0.1 MPa (99.6°C) to 22.06 MPa (374°C)
      return Math.min(373.95, 179.88 * Math.pow(P_MPa, 0.238));
    }

    function drawDome() {
      const P = parseFloat(mount.querySelector("#dm_p").value);
      const prog = parseFloat(mount.querySelector("#dm_prog").value) / 100;
      const Tsat = approxTsat(P);
      const pRatio = Math.min(1, Tsat / 373.95);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Axes on left (x: 55..500, y: 30..255)
      const ox = 60, oy = 250, w = 430, h = 215;
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, 25);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox + w, oy);
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("溫度 T (°C)", ox - 10, 18);
      ctx.fillText("比容 v (對數示意尺度)", ox + w - 135, oy + 22);

      // Vapor dome bell curve centered at cx = ox + 215, peak cy = 48 (T_crit = 374°C)
      const cx = ox + 210;
      const peakY = 48;
      const domeH = oy - peakY;
      ctx.fillStyle = "rgba(56, 189, 248, 0.10)";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(ox + 45, oy);
      ctx.quadraticCurveTo(ox + 85, peakY + 10, cx, peakY);
      ctx.quadraticCurveTo(ox + 345, peakY + 10, ox + 385, oy);
      ctx.fill();
      ctx.stroke();

      // Critical point
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(cx, peakY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "11.5px sans-serif";
      ctx.fillText("臨界點 (374°C, 22.06 MPa)", cx - 65, peakY - 10);

      // Isobar line for selected P
      const ySat = oy - pRatio * domeH;
      const halfSpan = Math.sqrt(Math.max(0, 1 - pRatio)) * 165;
      const xf = cx - halfSpan;
      const xg = cx + halfSpan;

      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const xStart = Math.max(ox + 18, xf - 55);
      const yStart = Math.min(oy - 8, ySat + 52);
      const xEnd = Math.min(ox + w - 15, xg + 90);
      const yEnd = Math.max(24, ySat - 58);
      ctx.moveTo(xStart, yStart);
      ctx.lineTo(xf, ySat);
      ctx.lineTo(xg, ySat);
      ctx.lineTo(xEnd, yEnd);
      ctx.stroke();

      // Compute current state point along isobar
      let curX, curY, curT, regionName, qualityText, indepNote;
      if (prog < 0.25) {
        const u = prog / 0.25;
        curX = xStart + u * (xf - xStart);
        curY = yStart + u * (ySat - yStart);
        curT = 25 + u * (Tsat - 25);
        regionName = "壓縮（次冷）液體區";
        qualityText = "未定義（全液態）";
        indepNote = "T < T_sat，P 與 T 彼此獨立，常近似 h ≈ h_f(T)";
      } else if (prog <= 0.75 && P < 22.0) {
        const x = (prog - 0.25) / 0.5;
        curX = xf + x * (xg - xf);
        curY = ySat;
        curT = Tsat;
        regionName = x === 0 ? "飽和液體 (f)" : x === 1 ? "飽和蒸汽 (g)" : "濕蒸汽氣液共存區";
        qualityText = `x = ${x.toFixed(2)} (${(x * 100).toFixed(0)}% 蒸汽)`;
        indepNote = "🚨 考場陷阱：共存區內 T 與 P 綁死！必須靠乾度 x 或比容 v 才能定出狀態！";
      } else {
        const u = P >= 22.0 ? (prog - 0.25) / 0.75 : (prog - 0.75) / 0.25;
        curX = xg + u * (xEnd - xg);
        curY = ySat + u * (yEnd - ySat);
        curT = Tsat + u * 180;
        regionName = P >= 22.0 ? "超臨界流體區" : "過熱水蒸汽區";
        qualityText = "未定義（全過熱氣態）";
        indepNote = "T > T_sat，P 與 T 為兩個獨立性質，直接查過熱水蒸汽表！";
      }

      // State dot
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.arc(curX, curY, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // f and g labels
      if (P < 21.5) {
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("f", xf - 12, ySat - 6);
        ctx.fillText("g", xg + 6, ySat - 6);
      }

      // Right side: Visual Piston-Cylinder Vessel (x: 545..720)
      const vx = 560, vy = 55, vw = 140, vh = 180;
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(vx, vy, vw, vh);

      const gasFrac = prog < 0.25 ? 0 : prog <= 0.75 ? (prog - 0.25) / 0.5 : 1;
      const pistonHeight = vy + 105 - prog * 70;
      const innerBottom = vy + vh - 2;
      const fluidH = innerBottom - (pistonHeight + 14);

      // Liquid layer
      const liqH = fluidH * (1 - gasFrac * 0.88);
      if (prog <= 0.75) {
        ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
        ctx.fillRect(vx + 2, innerBottom - liqH, vw - 4, liqH);
      }
      // Vapor layer
      if (gasFrac > 0) {
        ctx.fillStyle = prog > 0.75 ? "rgba(245, 158, 11, 0.30)" : "rgba(226, 232, 240, 0.25)";
        ctx.fillRect(vx + 2, pistonHeight + 14, vw - 4, fluidH - (prog <= 0.75 ? liqH : 0));
      }
      // Piston plate + weights
      ctx.fillStyle = "#64748b";
      ctx.fillRect(vx + 2, pistonHeight, vw - 4, 14);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(vx + 42, pistonHeight - 16, 56, 16);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("定壓砝碼", vx + 48, pistonHeight - 4);

      ctx.fillStyle = "#ef4444";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("🔥 定壓加熱 Q_in", vx + 22, oy + 16);

      mount.querySelector("#dm_p_lbl").textContent = `${P.toFixed(2)} MPa (Tsat ≈ ${Tsat.toFixed(1)}°C)`;
      mount.querySelector("#dm_prog_lbl").textContent = `${Math.round(prog * 100)}%`;
      mount.querySelector("#dm_metrics").innerHTML = `
        <div class="metric-pill"><span class="k">目前相態區間</span><span class="v">${regionName}</span></div>
        <div class="metric-pill"><span class="k">系統溫度 T</span><span class="v">${curT.toFixed(1)} °C</span></div>
        <div class="metric-pill"><span class="k">乾度 x</span><span class="v">${qualityText}</span></div>
        <div class="metric-pill" style="grid-column: span 2;"><span class="k">狀態公設與查表判斷</span><span class="v" style="font-size:12.5px;">${indepNote}</span></div>
      `;
    }

    ["dm_p", "dm_prog"].forEach(id => {
      mount.querySelector("#" + id).addEventListener("input", drawDome);
    });
    drawDome();
  }

  // =========================================================================
  // 3. 多變過程 P v^n = C 邊界功面積模擬器
  // =========================================================================
  function buildPolytropicSim(mount) {
    const voiceScript = "邊界功 W_b 的物理直覺非常單純，就是 P-v 圖上過程曲線底下的投影面積！請切換不同的多變指數 n：當 n 等於 0 是水平定壓線，面積就是 P 乘上 Delta V；當 n 等於 1 是理想氣體等溫過程，功等於 P1 V1 乘上 ln(V2/V1)，千萬別誤代 n 不等於 1 的分母公式，否則分母 1 減 n 會變成 0！當 n 等於比熱比 k 等於 1.4 時，就是絕熱可逆等熵過程，曲線最陡峭。膨脹往右走面積為正，代表氣體對外作正功；壓縮往左走面積為負，代表外界對氣體輸入功！";
    mount.innerHTML = `
      <div class="sim-card">
        <div class="sim-header">
          <div>
            <h3 style="margin:0;">📐 理想氣體多變過程 $P V^n = C$ 與邊界功 $W_b = \\int P\\,dV$ 面積實驗</h3>
            <div style="font-size:12px;color:var(--muted);">以空氣（$R=0.287\\text{ kJ/kg·K}, k=1.4$）初態 $P_1=400\\text{ kPa}, V_1=0.20\\text{ m}^3, T_1=400\\text{ K}$ 為例</div>
          </div>
          <button class="btn sm accent" id="polyVoiceBtn">🔊 語音講解</button>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="polyCanvas" width="760" height="275"></canvas>
        </div>
        <div class="sim-controls">
          <div class="ctrl-group">
            <label><span>過程型態（多變指數 $n$）</span><span id="pl_n_lbl">n = 1.00 (等溫)</span></label>
            <select class="select-field" id="pl_n_sel">
              <option value="0">定壓過程 (n = 0, P = C)</option>
              <option value="1" selected>等溫過程 (n = 1, PV = C)</option>
              <option value="1.25">多變過程 (n = 1.25)</option>
              <option value="1.4">絕熱等熵過程 (n = k = 1.4)</option>
              <option value="inf">定容過程 (n → ∞, V = C, Wb = 0)</option>
            </select>
          </div>
          <div class="ctrl-group">
            <label><span>末態體積比 $V_2 / V_1$（&gt;1 膨脹，&lt;1 壓縮）</span><span id="pl_vr_lbl">2.20 倍</span></label>
            <input type="range" id="pl_vr" min="0.45" max="3.0" step="0.05" value="2.2" />
          </div>
        </div>
        <div class="sim-metrics" id="pl_metrics"></div>
      </div>
    `;

    mount.querySelector("#polyVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(voiceScript, "多變過程與邊界功面積講解");
    });

    const canvas = mount.querySelector("#polyCanvas");
    const ctx = canvas.getContext("2d");

    function drawPoly() {
      const nVal = mount.querySelector("#pl_n_sel").value;
      const vrInput = parseFloat(mount.querySelector("#pl_vr").value);
      const isIsochoric = nVal === "inf";
      const n = isIsochoric ? 999 : parseFloat(nVal);
      const P1 = 400; // kPa
      const V1 = 0.20; // m^3
      const T1 = 400; // K
      const R = 0.287, cv = 0.718;
      const m = (P1 * V1) / (R * T1);

      const V2 = isIsochoric ? V1 : V1 * vrInput;
      const P2 = isIsochoric ? P1 * vrInput : P1 * Math.pow(V1 / V2, n);
      const T2 = (P2 * V2) / (m * R);

      let Wb = 0;
      if (isIsochoric) Wb = 0;
      else if (Math.abs(n - 1) < 1e-6) Wb = P1 * V1 * Math.log(V2 / V1);
      else Wb = (P2 * V2 - P1 * V1) / (1 - n);

      const dU = m * cv * (T2 - T1);
      const Q = dU + Wb;

      mount.querySelector("#pl_n_lbl").textContent = isIsochoric ? "定容 V=C" : `n = ${n.toFixed(2)}`;
      mount.querySelector("#pl_vr_lbl").textContent = isIsochoric ? `P2/P1 = ${vrInput.toFixed(2)}` : `V2/V1 = ${vrInput.toFixed(2)}`;

      // Plot P (0..1100 kPa) vs V (0..0.68 m^3)
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ox = 75, oy = 240, w = 620, h = 205;
      const maxV = 0.66, maxP = 1150;
      const mapX = v => ox + (v / maxV) * w;
      const mapY = p => oy - (Math.min(maxP, p) / maxP) * h;

      // Grid
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(ox, oy - (h * i) / 4);
        ctx.lineTo(ox + w, oy - (h * i) / 4);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, 22);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox + w, oy);
      ctx.stroke();
      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("絕對壓力 P (kPa)", ox - 20, 16);
      ctx.fillText("體積 V (m³)", ox + w - 70, oy + 24);

      // Shaded area under curve
      if (!isIsochoric) {
        ctx.fillStyle = Wb >= 0 ? "rgba(34, 197, 94, 0.22)" : "rgba(239, 68, 68, 0.22)";
        ctx.beginPath();
        ctx.moveTo(mapX(V1), oy);
        const steps = 50;
        for (let i = 0; i <= steps; i++) {
          const v = V1 + ((V2 - V1) * i) / steps;
          const p = P1 * Math.pow(V1 / v, n);
          ctx.lineTo(mapX(v), mapY(p));
        }
        ctx.lineTo(mapX(V2), oy);
        ctx.closePath();
        ctx.fill();
      }

      // Reference n=1 isotherm ghost curve
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const v = 0.08 + (0.55 * i) / 50;
        const p = (P1 * V1) / v;
        if (i === 0) ctx.moveTo(mapX(v), mapY(p));
        else ctx.lineTo(mapX(v), mapY(p));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Actual process curve
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (isIsochoric) {
        ctx.moveTo(mapX(V1), mapY(P1));
        ctx.lineTo(mapX(V2), mapY(P2));
      } else {
        for (let i = 0; i <= 50; i++) {
          const v = V1 + ((V2 - V1) * i) / stepsCount();
          const p = P1 * Math.pow(V1 / v, n);
          if (i === 0) ctx.moveTo(mapX(v), mapY(p));
          else ctx.lineTo(mapX(v), mapY(p));
        }
      }
      ctx.stroke();

      function stepsCount() { return 50; }

      // State 1 & 2 points
      const drawPt = (v, p, label, color) => {
        const x = mapX(v), y = mapY(p);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 12px sans-serif";
        ctx.fillText(label, x + 8, y - 8);
      };
      drawPt(V1, P1, `態1 (${V1.toFixed(2)} m³, ${P1} kPa)`, "#f59e0b");
      drawPt(V2, P2, `態2 (${V2.toFixed(2)} m³, ${P2.toFixed(0)} kPa)`, "#22c55e");

      mount.querySelector("#pl_metrics").innerHTML = `
        <div class="metric-pill"><span class="k">邊界功 W_b（曲線下面積）</span><span class="v" style="color:${Wb>=0?"var(--success)":"var(--danger)"}">${Wb.toFixed(2)} kJ ${Wb>=0?"(對外作功)": "(外界輸入功)"}</span></div>
        <div class="metric-pill"><span class="k">內能變化 ΔU = m·cv·ΔT</span><span class="v">${dU.toFixed(2)} kJ</span></div>
        <div class="metric-pill"><span class="k">第一定律熱傳 Q = ΔU + W_b</span><span class="v">${Q.toFixed(2)} kJ ${Math.abs(Q)<0.05?"(絕熱 Q=0)":Q>0?"(吸熱)":"(放熱)"}</span></div>
        <div class="metric-pill"><span class="k">末態溫度 T₂</span><span class="v">${T2.toFixed(1)} K</span></div>
      `;
    }

    mount.querySelector("#pl_n_sel").addEventListener("change", drawPoly);
    mount.querySelector("#pl_vr").addEventListener("input", drawPoly);
    drawPoly();
  }

  // =========================================================================
  // 4. 發電廠開放系統五大設備（SFEE）互動台
  // =========================================================================
  function buildSfeeSim(mount) {
    const DEVICES = {
      turbine: {
        title: "汽輪機／燃氣渦輪機 (Turbine)",
        eq: "$$\\dot{W}_{out} = \\dot{m}(h_1 - h_2)$$",
        assume: "絕熱 $\\dot{Q}\\approx 0$、動位能變化極小 $\\Delta ke \\approx \\Delta pe \\approx 0$",
        trap: "渦輪機靠流體焓降作正功，必有 $h_1 > h_2$；若給等熵效率 $\\eta_T$，實際出口焓 $h_{2a} = h_1 - \\eta_T(h_1 - h_{2s})$！",
        sample: "例：$\\dot{m}=12\\text{ kg/s}, h_1=3375\\text{ kJ/kg}, h_2=2350\\text{ kJ/kg} \\implies \\dot{W}_{out} = 12 \\times 1025 = 12,300\\text{ kW} = 12.3\\text{ MW}$",
        voice: "渦輪機是台電發電廠的心臟！高溫高壓蒸汽衝進渦輪機推動葉片發電，絕熱且進出口流速差極小，穩態流動方程式直接化簡成：輸出功率等於質量流率乘上入口減出口的焓降 h1 減 h2！"
      },
      pump: {
        title: "壓縮機／給水泵 (Compressor / Feedwater Pump)",
        eq: "$$\\dot{W}_{in} = \\dot{m}(h_2 - h_1) \\quad \\text{（液體泵速算：} w_{p,s} \\approx v_1(P_2 - P_1)\\text{）}$$",
        assume: "絕熱 $\\dot{Q}\\approx 0$、外界輸入軸功使流體增壓升焓（$h_2 > h_1$）",
        trap: "不可壓縮液體查不到過冷液表時，必用 $w_{p,s} = v_f(P_2 - P_1)$，$P$ 用 $\\text{kPa}$、$v_f$ 用 $\\text{m}^3/\\text{kg}$，乘出來直接是 $\\text{kJ/kg}$！若給泵效率 $\\eta_P$，實際泵功要「除以 $\\eta_P$」！",
        sample: "例：$v_1=0.00101\\text{ m}^3/\\text{kg}$，由 $10\\text{ kPa}$ 升壓至 $8000\\text{ kPa}$ ➔ $w_{p,s} = 0.00101\\times 7990 = 8.07\\text{ kJ/kg}$",
        voice: "壓縮機和給水泵負責耗電把流體加壓，出口焓 h2 大於入口焓 h1。考朗肯循環時千萬記住：水是不可壓縮液體，等熵泵功直接用比容 vf 乘上壓力差 P2 減 P1，又快又準；而且有等熵效率時，泵是耗功元件，實際泵功要除以效率變更大！"
      },
      nozzle: {
        title: "噴嘴與擴散器 (Nozzle & Diffuser)",
        eq: "$$h_1 + \\frac{V_1^2}{2000} = h_2 + \\frac{V_2^2}{2000} \\implies V_2 = \\sqrt{V_1^2 + 2000(h_1 - h_2)}$$",
        assume: "無軸功 $\\dot{W}=0$、絕熱 $\\dot{Q}\\approx 0$、位能忽略 $\\Delta pe=0$",
        trap: "🚨 國營考場頭號殺手：$h$ 的單位是 $\\text{kJ/kg}$，而 $V^2/2$ 是 $\\text{m}^2/\\text{s}^2 = \\text{J/kg}$，分母一定要寫 $2000$（多除 1000），少除 1000 算出來的流速會差 31.6 倍！",
        sample: "例：$V_1\\approx 0$，蒸汽焓降 $h_1 - h_2 = 180\\text{ kJ/kg} \\implies V_2 = \\sqrt{2000 \\times 180} = 600\\text{ m/s}$",
        voice: "噴嘴沒有轉軸不作功，專門把流體的焓降轉換成超高流速動能！這裡藏著國營考試排名第一的單位陷阱：焓的單位是千焦耳，但二分之一 V 平方算出來是焦耳，所以分母一定要除以兩千！開根號裡記得乘以兩千！"
      },
      throttle: {
        title: "節流閥／毛細管 (Throttling Valve)",
        eq: "$$h_1 \\approx h_2 \\quad (\\text{等焓不可逆過程，但 } s_2 > s_1)$$ ",
        assume: "無功 $\\dot{W}=0$、短距離絕熱 $\\dot{Q}\\approx 0$、動能變化極小",
        trap: "節流前後「焓值不變 $h_1 = h_2$」，並非等溫！理想氣體因為 $h=h(T)$，節流溫度才不變；冷媒或濕蒸汽節流後壓力暴跌，溫度會大幅下降（冷凍循環靠這招降溫）！",
        sample: "例：飽和液冷媒 $h_1 = h_f(P_{high}) = 108\\text{ kJ/kg}$ 節流至低壓區，直接令 $h_2 = 108\\text{ kJ/kg}$ 求進入蒸發器的乾度 $x_2$！",
        voice: "節流閥和冰箱毛細管構造超簡單，既不作功也來不及傳熱，所以入口焓直接等於出口焓 h1 等於 h2！注意喔，理想氣體節流溫度不會變，但飽和液態冷媒節流後會閃發成低溫低壓的濕冷媒，這正是冷氣能製冷的關鍵！"
      },
      hx: {
        title: "熱交換器／冷凝器／開放式飼水加熱器 (Heat Exchanger / FWH)",
        eq: "$$\\sum \\dot{m}_{in} h_{in} = \\sum \\dot{m}_{out} h_{out} \\quad (\\text{整體絕熱無功系統})$$",
        assume: "把冷熱兩股流體一起框進同一個控制容積時，對外 $\\dot{Q}=0, \\dot{W}=0$",
        trap: "台電最愛考「開放式飼水加熱器（Open FWH）」抽汽比例 $y$：設主蒸汽流量為 $1$，抽汽 $y$ 與來自冷凝器的 $(1-y)$ 混合成出口飽和液 $1$，直接列 $y h_6 + (1-y) h_2 = 1 \\cdot h_3$ 秒解 $y$！",
        sample: "例：$y(2950) + (1-y)(195) = 763 \\implies y = \\frac{763 - 195}{2950 - 195} = 0.2062$ (抽汽 20.62%)",
        voice: "熱交換器與台電汽力廠必考的開放式飼水加熱器，秘訣在於把整個混合箱框成一個絕熱控制容積：流進來的總能量流率等於流出去的總能量流率！設抽汽分率為 y，另一股給水就是 1 減 y，一行代數就能解出抽汽比例！"
      }
    };

    mount.innerHTML = `
      <div class="sim-card">
        <div class="sim-header">
          <div>
            <h3 style="margin:0;">🏭 發電廠開放系統五大穩態流動設備（SFEE）化簡實驗台</h3>
            <div style="font-size:12px;color:var(--muted);">通式：$\\dot{Q} - \\dot{W} = \\sum \\dot{m}_{out}(h + \\frac{V^2}{2000} + \\frac{gz}{1000}) - \\sum \\dot{m}_{in}(h + \\frac{V^2}{2000} + \\frac{gz}{1000})$</div>
          </div>
          <button class="btn sm accent" id="sfeeVoiceBtn">🔊 語音講解本設備</button>
        </div>
        <div class="tabs" id="sfeeDevTabs" style="margin-bottom:12px;">
          <button class="tab-btn active" data-dev="turbine">⚡ 渦輪機</button>
          <button class="tab-btn" data-dev="pump">💧 壓縮機／泵</button>
          <button class="tab-btn" data-dev="nozzle">🚀 噴嘴（2000陷阱）</button>
          <button class="tab-btn" data-dev="throttle">❄️ 節流閥</button>
          <button class="tab-btn" data-dev="hx">🔄 冷凝器／飼水加熱器</button>
        </div>
        <div id="sfeeBody"></div>
      </div>
    `;

    let curKey = "turbine";
    const body = mount.querySelector("#sfeeBody");

    function renderDev(key) {
      curKey = key;
      const d = DEVICES[key];
      const svgMap = {
        turbine: `<svg viewBox="0 0 640 170" width="640" height="170"><rect width="640" height="170" rx="10" fill="#080d1a"/><path d="M180 55 L400 28 L400 142 L180 115 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/><line x1="80" y1="85" x2="180" y2="85" stroke="#ef4444" stroke-width="5"/><polygon points="175,78 188,85 175,92" fill="#ef4444"/><text x="55" y="65" fill="#ef4444" font-size="13" font-weight="bold">高壓高溫蒸汽 h₁</text><line x1="400" y1="120" x2="510" y2="120" stroke="#38bdf8" stroke-width="5"/><polygon points="505,113 518,120 505,127" fill="#38bdf8"/><text x="430" y="152" fill="#38bdf8" font-size="13" font-weight="bold">低壓排汽 h₂ (&lt; h₁)</text><line x1="400" y1="75" x2="555" y2="75" stroke="#f59e0b" stroke-width="7"/><text x="435" y="60" fill="#f59e0b" font-size="14" font-weight="bold">發電機軸功 W_out &gt; 0</text></svg>`,
        pump: `<svg viewBox="0 0 640 170" width="640" height="170"><rect width="640" height="170" rx="10" fill="#080d1a"/><circle cx="300" cy="90" r="52" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/><line x1="110" y1="90" x2="248" y2="90" stroke="#38bdf8" stroke-width="5"/><text x="85" y="70" fill="#38bdf8" font-size="13" font-weight="bold">低壓飽和液 P₁, v_f</text><line x1="300" y1="38" x2="490" y2="38" stroke="#22c55e" stroke-width="5"/><text x="360" y="25" fill="#22c55e" font-size="13" font-weight="bold">高壓給水 P₂, h₂ ≈ h₁ + v_f(P₂−P₁)</text><line x1="460" y1="105" x2="352" y2="105" stroke="#f59e0b" stroke-width="6"/><text x="410" y="132" fill="#f59e0b" font-size="13" font-weight="bold">馬達輸入功 W_in</text></svg>`,
        nozzle: `<svg viewBox="0 0 640 170" width="640" height="170"><rect width="640" height="170" rx="10" fill="#080d1a"/><path d="M160 40 L440 68 L440 102 L160 130 Z" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/><text x="70" y="88" fill="#94a3b8" font-size="13" font-weight="bold">高焓低速 h₁, V₁</text><line x1="445" y1="85" x2="575" y2="85" stroke="#22c55e" stroke-width="5"/><polygon points="570,77 586,85 570,93" fill="#22c55e"/><text x="455" y="65" fill="#22c55e" font-size="14" font-weight="bold">高速噴流 V₂ = √[V₁² + 2000(h₁−h₂)]</text></svg>`,
        throttle: `<svg viewBox="0 0 640 170" width="640" height="170"><rect width="640" height="170" rx="10" fill="#080d1a"/><rect x="130" y="65" width="380" height="40" fill="#1e293b" stroke="#64748b" stroke-width="2"/><polygon points="295,65 345,65 320,83" fill="#ef4444"/><polygon points="295,105 345,105 320,87" fill="#ef4444"/><text x="145" y="52" fill="#f59e0b" font-size="13" font-weight="bold">高壓液體 P₁, h₁</text><text x="365" y="52" fill="#38bdf8" font-size="13" font-weight="bold">低壓閃發濕冷媒 P₂ ≪ P₁, h₂ = h₁</text><text x="235" y="138" fill="#a78bfa" font-size="13" font-weight="bold">不可逆等焓過程：Δh = 0，但熵增 Δs &gt; 0</text></svg>`,
        hx: `<svg viewBox="0 0 640 170" width="640" height="170"><rect width="640" height="170" rx="10" fill="#080d1a"/><rect x="210" y="45" width="210" height="85" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/><text x="245" y="93" fill="#f8fafc" font-size="14" font-weight="bold">開放式飼水加熱器 FWH</text><line x1="315" y1="8" x2="315" y2="45" stroke="#ef4444" stroke-width="4"/><text x="326" y="25" fill="#ef4444" font-size="12.5" font-weight="bold">渦輪抽汽 y · h₆</text><line x1="100" y1="88" x2="210" y2="88" stroke="#38bdf8" stroke-width="4"/><text x="70" y="72" fill="#38bdf8" font-size="12.5" font-weight="bold">低溫給水 (1−y) · h₂</text><line x1="420" y1="88" x2="545" y2="88" stroke="#22c55e" stroke-width="4"/><text x="435" y="72" fill="#22c55e" font-size="12.5" font-weight="bold">混合飽和液 1 · h₃</text></svg>`
      };

      body.innerHTML = `
        <div class="sim-canvas-wrap">${svgMap[key]}</div>
        <div class="formula-box">
          <div class="formula-title">${d.title} — 考場秒寫化簡式</div>
          <div>${d.eq}</div>
          <div style="font-size:12.5px;color:var(--muted);margin-top:4px;">標準假設：${d.assume}</div>
        </div>
        <div class="callout warn"><strong>🎯 考場防呆重點：</strong>${d.trap}</div>
        <div class="callout success"><strong>🧮 數值快算示範：</strong>${d.sample}</div>
      `;
      if (window.renderMathInPage) window.renderMathInPage(body);
    }

    mount.querySelectorAll("#sfeeDevTabs .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        mount.querySelectorAll("#sfeeDevTabs .tab-btn").forEach(x => x.classList.toggle("active", x === btn));
        renderDev(btn.dataset.dev);
      });
    });
    mount.querySelector("#sfeeVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(DEVICES[curKey].voice, DEVICES[curKey].title);
    });
    renderDev("turbine");
  }

  // =========================================================================
  // 5. 台電朗肯循環 (Rankine Cycle) T-s 圖與渦輪等熵效率模擬器
  // =========================================================================
  function buildRankineSim(mount) {
    const voiceScript = "這是台電火力與核能汽力發電廠最重要的朗肯循環 T-s 圖模擬器！1 到 2 是給水泵把低壓水壓進鍋爐；2 到 3 是鍋爐定壓加熱成高溫過熱蒸汽；3 到 4 是蒸汽渦輪機膨脹發電；4 到 1 是在冷凝器把排汽冷卻回液態水。請拉動渦輪機等熵效率滑桿：理想等熵膨脹 3 到 4s 是垂直往下的綠線；但實際渦輪機有摩擦不可逆，熵一定會增加，所以實際出口 4a 會往右下角偏斜成橘色虛線！同時請注意右下角的排汽乾度 x4：如果乾度低於百分之 88，高速水滴會打壞渦輪末級葉片，這就是為什麼台電大型機組一定要加裝再熱器 Reheat 的工程原因！";
    mount.innerHTML = `
      <div class="sim-card">
        <div class="sim-header">
          <div>
            <h3 style="margin:0;">⚡ 台電汽力發電廠「朗肯循環 Rankine Cycle」$T\\text{-}s$ 圖＆等熵效率模擬器</h3>
            <div style="font-size:12px;color:var(--muted);">經濟部國營機械專B第一高頻大題：觀察鍋爐壓力、過熱溫度、冷凝壓力與渦輪等熵效率 $\\eta_T$ 對效率與葉片水滴侵蝕的影響</div>
          </div>
          <button class="btn sm accent" id="rkVoiceBtn">🔊 語音講解</button>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="rkCanvas" width="760" height="295"></canvas>
        </div>
        <div class="sim-controls">
          <div class="ctrl-group">
            <label><span>鍋爐壓力 $P_{boiler}$</span><span id="rk_pb_lbl">8.0 MPa</span></label>
            <input type="range" id="rk_pb" min="2" max="15" step="0.5" value="8.0" />
          </div>
          <div class="ctrl-group">
            <label><span>渦輪入口最高溫 $T_3$</span><span id="rk_t3_lbl">500 °C</span></label>
            <input type="range" id="rk_t3" min="360" max="600" step="10" value="500" />
          </div>
          <div class="ctrl-group">
            <label><span>冷凝器壓力 $P_{cond}$</span><span id="rk_pc_lbl">10 kPa</span></label>
            <input type="range" id="rk_pc" min="8" max="80" step="2" value="10" />
          </div>
          <div class="ctrl-group">
            <label><span>渦輪機等熵效率 $\\eta_T$</span><span id="rk_eta_lbl">86%</span></label>
            <input type="range" id="rk_eta" min="65" max="100" step="1" value="86" />
          </div>
        </div>
        <div class="sim-metrics" id="rk_metrics"></div>
      </div>
    `;

    mount.querySelector("#rkVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(voiceScript, "台電朗肯循環 T-s 圖講解");
    });

    const canvas = mount.querySelector("#rkCanvas");
    const ctx = canvas.getContext("2d");

    function calcRankine() {
      const Pb_MPa = parseFloat(mount.querySelector("#rk_pb").value); // MPa
      const T3 = parseFloat(mount.querySelector("#rk_t3").value); // C
      const Pc = parseFloat(mount.querySelector("#rk_pc").value); // kPa
      const etaT = parseFloat(mount.querySelector("#rk_eta").value) / 100;

      // Engineering thermodynamic correlation for water/steam properties
      const Tsat_c = 45.81 * Math.pow(Pc / 10, 0.215);
      const hf1 = 4.18 * Tsat_c;
      const hfg1 = 2501 - 2.38 * Tsat_c;
      const sf1 = 4.18 * Math.log((Tsat_c + 273.15) / 273.15);
      const sfg1 = hfg1 / (Tsat_c + 273.15);
      const sg1 = sf1 + sfg1;

      const wp = 0.00101 * (Pb_MPa * 1000 - Pc); // kJ/kg
      const h2 = hf1 + wp;

      const Tsat_b = 179.88 * Math.pow(Pb_MPa, 0.238);
      const cp_sh = 2.25;
      const hg_b = 2785 - (Pb_MPa - 2) * 3.2;
      const sg_b = 6.58 - 0.38 * Math.log(Pb_MPa);
      const h3 = hg_b + cp_sh * Math.max(0, T3 - Tsat_b);
      const s3 = sg_b + cp_sh * Math.log((T3 + 273.15) / (Tsat_b + 273.15));

      // State 4s: s4s = s3
      const x4s = Math.min(1.05, (s3 - sf1) / sfg1);
      const h4s = x4s <= 1 ? hf1 + x4s * hfg1 : hf1 + hfg1 + 2.0 * (s3 - sg1) * (Tsat_c + 273.15);
      const wt_s = Math.max(50, h3 - h4s);
      const wt_a = etaT * wt_s;
      const h4a = h3 - wt_a;
      const x4a = Math.min(1.05, (h4a - hf1) / hfg1);

      const q_in = h3 - h2;
      const w_net = wt_a - wp;
      const eta_th = (w_net / q_in) * 100;

      mount.querySelector("#rk_pb_lbl").textContent = `${Pb_MPa.toFixed(1)} MPa (Tsat≈${Tsat_b.toFixed(0)}°C)`;
      mount.querySelector("#rk_t3_lbl").textContent = `${T3} °C`;
      mount.querySelector("#rk_pc_lbl").textContent = `${Pc} kPa (Tsat≈${Tsat_c.toFixed(1)}°C)`;
      mount.querySelector("#rk_eta_lbl").textContent = `${Math.round(etaT * 100)}%`;

      // Draw T-s diagram
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ox = 70, oy = 258, w = 610, h = 225;
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, 20);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox + w, oy);
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("溫度 T (°C)", ox - 15, 15);
      ctx.fillText("比熵 s (kJ/kg·K)", ox + w - 105, oy + 22);

      const mapS = s => ox + ((s - 0.2) / 8.8) * w;
      const mapT = T => oy - (Math.min(630, Math.max(0, T)) / 630) * h;

      // Vapor Dome in T-s coordinates
      ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mapS(0.4), mapT(25));
      ctx.quadraticCurveTo(mapS(2.6), mapT(260), mapS(4.41), mapT(374));
      ctx.quadraticCurveTo(mapS(6.4), mapT(260), mapS(8.35), mapT(35));
      ctx.stroke();
      ctx.fill();

      // Points on T-s
      const p1 = { x: mapS(sf1), y: mapT(Tsat_c) };
      const p2 = { x: mapS(sf1), y: mapT(Tsat_c + 12) }; // exaggerated pump jump slightly for visibility
      const p2b = { x: mapS(3.05 + Pb_MPa * 0.045), y: mapT(Tsat_b) };
      const p2g = { x: mapS(sg_b), y: mapT(Tsat_b) };
      const p3 = { x: mapS(s3), y: mapT(T3) };
      const p4s = { x: mapS(s3), y: mapT(Tsat_c) };
      const s4a = sf1 + Math.min(1.03, x4a) * sfg1;
      const p4a = { x: mapS(s4a), y: mapT(Tsat_c) };

      // Shaded net work area
      ctx.fillStyle = "rgba(34, 197, 94, 0.16)";
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p2b.x, p2b.y);
      ctx.lineTo(p2g.x, p2g.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(p4a.x, p4a.y);
      ctx.closePath();
      ctx.fill();

      // Cycle solid path 1->2->3 and 4->1
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p2b.x, p2b.y);
      ctx.lineTo(p2g.x, p2g.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(p4s.x, p4s.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();

      // Actual irreversible turbine expansion 3 -> 4a (dashed orange)
      if (etaT < 0.999) {
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(p3.x, p3.y);
        ctx.lineTo(p4a.x, p4a.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const ptDot = (pt, lbl, dx, dy, col = "#f8fafc") => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 12px sans-serif";
        ctx.fillText(lbl, pt.x + dx, pt.y + dy);
      };
      ptDot(p1, "1 (飽和液)", -58, 15, "#38bdf8");
      ptDot(p2, "2 (泵出口)", -65, -4, "#38bdf8");
      ptDot(p3, `3 (${T3}°C)`, 8, -6, "#ef4444");
      ptDot(p4s, "4s (等熵)", -45, 18, "#22c55e");
      if (etaT < 0.999) ptDot(p4a, "4a (實際不可逆)", 8, 18, "#f59e0b");

      const erosionWarn = x4a < 0.88
        ? `⚠️ ${ (x4a*100).toFixed(1) }% (<88% 需加再熱器防葉片侵蝕！)`
        : `✅ ${ x4a > 1 ? "過熱排汽" : (x4a*100).toFixed(1) + "% (安全)" }`;

      mount.querySelector("#rk_metrics").innerHTML = `
        <div class="metric-pill"><span class="k">循環熱效率 η_th</span><span class="v">${eta_th.toFixed(2)}%</span></div>
        <div class="metric-pill"><span class="k">實際渦輪功 w_T</span><span class="v">${wt_a.toFixed(1)} kJ/kg</span></div>
        <div class="metric-pill"><span class="k">給水泵功 w_P ≈ v₁ΔP</span><span class="v">${wp.toFixed(2)} kJ/kg</span></div>
        <div class="metric-pill"><span class="k">鍋爐吸熱 q_in = h₃ − h₂</span><span class="v">${q_in.toFixed(1)} kJ/kg</span></div>
        <div class="metric-pill" style="grid-column: span 2;"><span class="k">渦輪出口實際乾度 x_4a（考場申論常問工程意義）</span><span class="v" style="color:${x4a<0.88?"var(--danger)":"var(--success)"};font-size:13px;">${erosionWarn}</span></div>
      `;
    }

    ["rk_pb", "rk_t3", "rk_pc", "rk_eta"].forEach(id => {
      mount.querySelector("#" + id).addEventListener("input", calcRankine);
    });
    calcRankine();
  }

  // =========================================================================
  // 6. Otto / Diesel / Brayton 氣體動力循環效率比較器
  // =========================================================================
  function buildGasCyclesSim(mount) {
    const voiceScript = "這是國營熱機學必考的三大氣體動力循環比較器！在相同的壓縮比 r 之下，汽油機奧圖循環是定容吸熱，效率永遠高於定壓吸熱的柴油機迪塞爾循環！為什麼實務上柴油引擎反而比較省油？因為柴油機只壓縮空氣不會爆震，壓縮比可以拉到 16 到 22，遠高於汽油機的 8 到 11！另外右邊的藍線是台電大潭複循環電廠用的布雷頓燃氣渦輪循環，它的效率取決於壓力比 rp，而且存在一個最佳壓比能讓淨輸出功達到最大值，公式是最高溫除以最低溫的 k 除以 2 乘 k 減 1 次方，考前一定要默寫出來！";
    mount.innerHTML = `
      <div class="sim-card">
        <div class="sim-header">
          <div>
            <h3 style="margin:0;">🔥 氣體動力循環比較：Otto 汽油機 vs. Diesel 柴油機 vs. Brayton 燃氣渦輪機</h3>
            <div style="font-size:12px;color:var(--muted);">空氣標準循環（$k = 1.4$）：同壓縮比下 $\\eta_{Otto} > \\eta_{Dual} > \\eta_{Diesel}$，以及 Brayton 最大淨功最佳壓比 $r_{p,opt}$</div>
          </div>
          <button class="btn sm accent" id="gasVoiceBtn">🔊 語音講解</button>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="gasCanvas" width="760" height="275"></canvas>
        </div>
        <div class="sim-controls">
          <div class="ctrl-group">
            <label><span>壓縮比 $r = V_1/V_2$（Otto / Diesel）</span><span id="gc_r_lbl">r = 10.0</span></label>
            <input type="range" id="gc_r" min="4" max="22" step="0.5" value="10.0" />
          </div>
          <div class="ctrl-group">
            <label><span>Diesel 截斷比 $r_c = V_3/V_2$</span><span id="gc_rc_lbl">rc = 2.2</span></label>
            <input type="range" id="gc_rc" min="1.1" max="3.5" step="0.1" value="2.2" />
          </div>
          <div class="ctrl-group">
            <label><span>Brayton 壓比 $r_p = P_2/P_1$</span><span id="gc_rp_lbl">rp = 12</span></label>
            <input type="range" id="gc_rp" min="4" max="28" step="1" value="12" />
          </div>
          <div class="ctrl-group">
            <label><span>Brayton 最高／最低溫比 $T_3/T_1$</span><span id="gc_tr_lbl">5.0 (1500K/300K)</span></label>
            <input type="range" id="gc_tr" min="3.5" max="6.0" step="0.1" value="5.0" />
          </div>
        </div>
        <div class="sim-metrics" id="gc_metrics"></div>
      </div>
    `;

    mount.querySelector("#gasVoiceBtn").addEventListener("click", () => {
      window.ThermoVoice.speak(voiceScript, "Otto、Diesel 與 Brayton 循環比較");
    });

    const canvas = mount.querySelector("#gasCanvas");
    const ctx = canvas.getContext("2d");

    function drawGas() {
      const k = 1.4;
      const r = parseFloat(mount.querySelector("#gc_r").value);
      const rc = parseFloat(mount.querySelector("#gc_rc").value);
      const rp = parseFloat(mount.querySelector("#gc_rp").value);
      const tr = parseFloat(mount.querySelector("#gc_tr").value);

      const etaOtto = (1 - 1 / Math.pow(r, k - 1)) * 100;
      const dieselFactor = (Math.pow(rc, k) - 1) / (k * (rc - 1));
      const etaDiesel = (1 - (1 / Math.pow(r, k - 1)) * dieselFactor) * 100;
      const etaBrayton = (1 - 1 / Math.pow(rp, (k - 1) / k)) * 100;
      const rpOpt = Math.pow(tr, k / (2 * (k - 1)));

      mount.querySelector("#gc_r_lbl").textContent = `r = ${r.toFixed(1)}`;
      mount.querySelector("#gc_rc_lbl").textContent = `r_c = ${rc.toFixed(1)}`;
      mount.querySelector("#gc_rp_lbl").textContent = `r_p = ${rp}`;
      mount.querySelector("#gc_tr_lbl").textContent = `T₃/T₁ = ${tr.toFixed(1)}`;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ox = 70, oy = 240, w = 630, h = 205;
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, 20);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox + w, oy);
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("熱效率 η_th (%)", ox - 18, 15);
      ctx.fillText("壓縮比 r（Otto/Diesel）或 壓比 r_p（Brayton）", ox + w - 270, oy + 23);

      const mapX = x => ox + ((x - 2) / 26) * w;
      const mapY = y => oy - (Math.min(80, Math.max(0, y)) / 80) * h;

      // Otto curve (green)
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let x = 2.5; x <= 26; x += 0.5) {
        const y = (1 - 1 / Math.pow(x, k - 1)) * 100;
        if (x === 2.5) ctx.moveTo(mapX(x), mapY(y));
        else ctx.lineTo(mapX(x), mapY(y));
      }
      ctx.stroke();

      // Diesel curve for current rc (orange)
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let x = 2.5; x <= 26; x += 0.5) {
        const y = (1 - (1 / Math.pow(x, k - 1)) * dieselFactor) * 100;
        if (x === 2.5) ctx.moveTo(mapX(x), mapY(y));
        else ctx.lineTo(mapX(x), mapY(y));
      }
      ctx.stroke();

      // Brayton curve vs rp (cyan dashed)
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = 2.5; x <= 28; x += 0.5) {
        const y = (1 - 1 / Math.pow(x, (k - 1) / k)) * 100;
        if (x === 2.5) ctx.moveTo(mapX(x), mapY(y));
        else ctx.lineTo(mapX(x), mapY(y));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Markers
      const mark = (xv, yv, col, txt, dy) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(mapX(xv), mapY(yv), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 12px sans-serif";
        ctx.fillText(txt, mapX(xv) + 8, mapY(yv) + dy);
      };
      mark(r, etaOtto, "#22c55e", `Otto: ${etaOtto.toFixed(1)}%`, -8);
      mark(r, etaDiesel, "#f59e0b", `Diesel: ${etaDiesel.toFixed(1)}%`, 14);
      mark(rp, etaBrayton, "#38bdf8", `Brayton(rp=${rp}): ${etaBrayton.toFixed(1)}%`, 14);

      mount.querySelector("#gc_metrics").innerHTML = `
        <div class="metric-pill"><span class="k">Otto 效率 (r=${r})</span><span class="v" style="color:var(--success)">${etaOtto.toFixed(2)}%</span></div>
        <div class="metric-pill"><span class="k">Diesel 效率 (r=${r}, rc=${rc})</span><span class="v" style="color:var(--warning)">${etaDiesel.toFixed(2)}%</span></div>
        <div class="metric-pill"><span class="k">Brayton 效率 (rp=${rp})</span><span class="v">${etaBrayton.toFixed(2)}%</span></div>
        <div class="metric-pill"><span class="k">Brayton 最大淨功最佳壓比 r_p,opt</span><span class="v" style="color:var(--purple)">${rpOpt.toFixed(2)}</span></div>
      `;
    }

    ["gc_r", "gc_rc", "gc_rp", "gc_tr"].forEach(id => {
      mount.querySelector("#" + id).addEventListener("input", drawGas);
    });
    drawGas();
  }

  window.ThermoSimulators = {
    SIM_LIST,
    renderLab,
    mountSimulator,
    stopAnimLoop
  };
})();
