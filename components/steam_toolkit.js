// 蒸汽表查表、國營考場線性內插計算器、乾度快算與 SI 單位防呆工具箱
(function () {
  // 飽和蒸汽表（依溫度 °C 排序，精選國營常考溫度點，SI 標準值）
  const SAT_BY_TEMP = [
    { T: 10, P: 1.228, vf: 0.001000, vg: 106.30, hf: 42.02, hfg: 2477.2, hg: 2519.2, sf: 0.1511, sfg: 8.7488, sg: 8.8999 },
    { T: 25, P: 3.170, vf: 0.001003, vg: 43.340, hf: 104.83, hfg: 2441.7, hg: 2546.5, sf: 0.3672, sfg: 8.1895, sg: 8.5567 },
    { T: 40, P: 7.385, vf: 0.001008, vg: 19.515, hf: 167.53, hfg: 2406.0, hg: 2573.5, sf: 0.5724, sfg: 7.6832, sg: 8.2556 },
    { T: 45.81, P: 10.00, vf: 0.001010, vg: 14.670, hf: 191.81, hfg: 2392.1, hg: 2583.9, sf: 0.6492, sfg: 7.4996, sg: 8.1488 },
    { T: 60, P: 19.947, vf: 0.001017, vg: 7.667, hf: 251.18, hfg: 2357.7, hg: 2608.8, sf: 0.8313, sfg: 7.0769, sg: 7.9082 },
    { T: 80, P: 47.416, vf: 0.001029, vg: 3.4053, hf: 334.97, hfg: 2308.0, hg: 2643.0, sf: 1.0756, sfg: 6.5351, sg: 7.6107 },
    { T: 99.61, P: 100.0, vf: 0.001043, vg: 1.6941, hf: 417.51, hfg: 2257.5, hg: 2675.0, sf: 1.3028, sfg: 6.0562, sg: 7.3589 },
    { T: 100, P: 101.42, vf: 0.001043, vg: 1.6720, hf: 419.17, hfg: 2256.4, hg: 2675.6, sf: 1.3072, sfg: 6.0470, sg: 7.3542 },
    { T: 120, P: 198.67, vf: 0.001060, vg: 0.8913, hf: 503.81, hfg: 2202.1, hg: 2706.0, sf: 1.5279, sfg: 5.6013, sg: 7.1292 },
    { T: 150, P: 476.16, vf: 0.001091, vg: 0.3925, hf: 632.18, hfg: 2113.8, hg: 2745.9, sf: 1.8418, sfg: 4.9953, sg: 6.8371 },
    { T: 179.88, P: 1000.0, vf: 0.001127, vg: 0.1944, hf: 762.51, hfg: 2014.6, hg: 2777.1, sf: 2.1381, sfg: 4.4470, sg: 6.5850 },
    { T: 200, P: 1554.9, vf: 0.001157, vg: 0.1272, hf: 852.26, hfg: 1939.8, hg: 2792.0, sf: 2.3305, sfg: 4.1014, sg: 6.4302 },
    { T: 250, P: 3976.2, vf: 0.001252, vg: 0.05008, hf: 1085.7, hfg: 1715.3, hg: 2801.0, sf: 2.7935, sfg: 3.2792, sg: 6.0727 },
    { T: 300, P: 8587.9, vf: 0.001404, vg: 0.02166, hf: 1344.9, hfg: 1404.8, hg: 2749.6, sf: 3.2548, sfg: 2.4509, sg: 5.7057 },
    { T: 350, P: 16529, vf: 0.001741, vg: 0.008806, hf: 1670.9, hfg: 893.7, hg: 2564.6, sf: 3.7788, sfg: 1.4342, sg: 5.2130 },
    { T: 373.95, P: 22064, vf: 0.003106, vg: 0.003106, hf: 2084.3, hfg: 0.0, hg: 2084.3, sf: 4.4070, sfg: 0.0, sg: 4.4070 }
  ];

  // 飽和蒸汽表（依壓力 kPa 排序，國營 Rankine 循環最常查的壓力點）
  const SAT_BY_PRESS = [
    { P: 10, T: 45.81, vf: 0.001010, vg: 14.670, uf: 191.80, ug: 2437.2, hf: 191.81, hfg: 2392.1, hg: 2583.9, sf: 0.6492, sfg: 7.4996, sg: 8.1488 },
    { P: 20, T: 60.06, vf: 0.001017, vg: 7.6481, uf: 251.40, ug: 2456.0, hf: 251.42, hfg: 2357.5, hg: 2609.0, sf: 0.8320, sfg: 7.0752, sg: 7.9073 },
    { P: 50, T: 81.32, vf: 0.001030, vg: 3.2403, uf: 340.49, ug: 2483.2, hf: 340.54, hfg: 2304.7, hg: 2645.2, sf: 1.0912, sfg: 6.5019, sg: 7.5931 },
    { P: 100, T: 99.61, vf: 0.001043, vg: 1.6941, uf: 417.40, ug: 2505.6, hf: 417.51, hfg: 2257.5, hg: 2675.0, sf: 1.3028, sfg: 6.0562, sg: 7.3589 },
    { P: 200, T: 120.21, vf: 0.001061, vg: 0.8858, uf: 504.50, ug: 2529.1, hf: 504.71, hfg: 2201.6, hg: 2706.3, sf: 1.5302, sfg: 5.5968, sg: 7.1270 },
    { P: 500, T: 151.83, vf: 0.001093, vg: 0.3748, uf: 639.54, ug: 2560.7, hf: 640.09, hfg: 2108.0, hg: 2748.1, sf: 1.8604, sfg: 4.9603, sg: 6.8207 },
    { P: 1000, T: 179.88, vf: 0.001127, vg: 0.1944, uf: 761.39, ug: 2582.8, hf: 762.51, hfg: 2014.6, hg: 2777.1, sf: 2.1381, sfg: 4.4470, sg: 6.5850 },
    { P: 2000, T: 212.38, vf: 0.001177, vg: 0.0996, uf: 906.12, ug: 2599.1, hf: 908.47, hfg: 1889.8, hg: 2798.3, sf: 2.4467, sfg: 3.8923, sg: 6.3390 },
    { P: 3000, T: 233.85, vf: 0.001217, vg: 0.0667, uf: 1004.6, ug: 2603.2, hf: 1008.3, hfg: 1794.9, hg: 2803.2, sf: 2.6454, sfg: 3.5402, sg: 6.1856 },
    { P: 5000, T: 263.94, vf: 0.001286, vg: 0.0394, uf: 1148.1, ug: 2597.0, hf: 1154.5, hfg: 1639.7, hg: 2794.2, sf: 2.9207, sfg: 3.0527, sg: 5.9734 },
    { P: 8000, T: 295.01, vf: 0.001385, vg: 0.0235, uf: 1306.0, ug: 2569.8, hf: 1317.1, hfg: 1441.4, hg: 2758.5, sf: 3.2077, sfg: 2.5365, sg: 5.7442 },
    { P: 10000, T: 311.00, vf: 0.001453, vg: 0.0180, uf: 1393.3, ug: 2545.2, hf: 1407.9, hfg: 1317.6, hg: 2725.5, sf: 3.3603, sfg: 2.2555, sg: 5.6159 },
    { P: 15000, T: 342.16, vf: 0.001658, vg: 0.0103, uf: 1585.5, ug: 2455.7, hf: 1610.3, hfg: 1000.5, hg: 2610.8, sf: 3.6848, sfg: 1.6261, sg: 5.3108 }
  ];

  // 過熱蒸汽速查表（常見鍋爐與渦輪中段壓力）
  const SUPERHEATED = [
    { P_MPa: 0.1, Tsat: 99.61, rows: [
      { T: 150, v: 1.9367, u: 2582.9, h: 2776.6, s: 7.6148 },
      { T: 200, v: 2.1724, u: 2658.2, h: 2875.5, s: 7.8356 },
      { T: 300, v: 2.6389, u: 2810.7, h: 3074.5, s: 8.2172 },
      { T: 400, v: 3.1027, u: 2968.2, h: 3278.5, s: 8.5452 }
    ]},
    { P_MPa: 1.0, Tsat: 179.88, rows: [
      { T: 200, v: 0.2060, u: 2622.3, h: 2828.3, s: 6.6956 },
      { T: 250, v: 0.2327, u: 2710.4, h: 2943.1, s: 6.9265 },
      { T: 300, v: 0.2579, u: 2793.7, h: 3051.6, s: 7.1246 },
      { T: 400, v: 0.3066, u: 2957.9, h: 3264.5, s: 7.4670 },
      { T: 500, v: 0.3541, u: 3125.0, h: 3479.1, s: 7.7642 }
    ]},
    { P_MPa: 3.0, Tsat: 233.85, rows: [
      { T: 250, v: 0.07063, u: 2644.7, h: 2856.5, s: 6.2893 },
      { T: 300, v: 0.08118, u: 2750.8, h: 2994.3, s: 6.5412 },
      { T: 400, v: 0.09938, u: 2933.6, h: 3231.7, s: 6.9235 },
      { T: 500, v: 0.11620, u: 3108.6, h: 3457.2, s: 7.2359 },
      { T: 600, v: 0.13245, u: 3285.5, h: 3682.8, s: 7.5103 }
    ]},
    { P_MPa: 8.0, Tsat: 295.01, rows: [
      { T: 350, v: 0.02997, u: 2748.3, h: 2988.1, s: 6.1321 },
      { T: 400, v: 0.03434, u: 2864.6, h: 3139.4, s: 6.3658 },
      { T: 450, v: 0.03819, u: 2967.8, h: 3273.3, s: 6.5579 },
      { T: 500, v: 0.04177, u: 3065.4, h: 3399.5, s: 6.7266 },
      { T: 600, v: 0.04846, u: 3255.4, h: 3643.1, s: 7.0228 }
    ]},
    { P_MPa: 10.0, Tsat: 311.00, rows: [
      { T: 350, v: 0.02244, u: 2699.6, h: 2924.0, s: 5.9460 },
      { T: 400, v: 0.02644, u: 2833.1, h: 3097.5, s: 6.2141 },
      { T: 500, v: 0.03281, u: 3047.0, h: 3375.1, s: 6.5995 },
      { T: 600, v: 0.03838, u: 3242.4, h: 3626.2, s: 6.9045 }
    ]}
  ];

  function renderToolkit(container) {
    container.innerHTML = `
      <div class="tabs" id="toolkitTabs">
        <button class="tab-btn active" data-tab="interp">📐 線性內插＆乾度計算器</button>
        <button class="tab-btn" data-tab="satP">💧 飽和蒸汽表（依壓力）</button>
        <button class="tab-btn" data-tab="satT">🌡️ 飽和蒸汽表（依溫度）</button>
        <button class="tab-btn" data-tab="super">🔥 過熱水蒸汽速查表</button>
        <button class="tab-btn" data-tab="si">🛡️ 國營考場 SI 單位防呆台</button>
      </div>
      <div id="toolkitPanel"></div>
    `;

    const panel = container.querySelector("#toolkitPanel");
    const buttons = container.querySelectorAll("#toolkitTabs .tab-btn");

    function switchTab(tab) {
      buttons.forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
      if (tab === "interp") renderInterpAndQuality(panel);
      else if (tab === "satP") renderSatByPress(panel);
      else if (tab === "satT") renderSatByTemp(panel);
      else if (tab === "super") renderSuperheated(panel);
      else if (tab === "si") renderSISafeguard(panel);
      if (window.renderMathInPage) window.renderMathInPage(panel);
    }

    buttons.forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    switchTab("interp");
  }

  function renderInterpAndQuality(panel) {
    panel.innerHTML = `
      <div class="grid-2">
        <!-- Linear Interpolation -->
        <div class="card">
          <h3>📐 國營考場「線性內插法」按鍵拆解器</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:0;">
            經濟部聯招僅能攜帶「國家考試核定之簡易型計算機（無記憶方程式功能）」。練習先算比例因子 $r = \\frac{x - x_0}{x_1 - x_0}$，再乘以 $(y_1 - y_0)$ 最後加上 $y_0$，最不容易按錯！
          </p>
          <div class="sim-controls" style="grid-template-columns:1fr 1fr;">
            <div class="ctrl-group">
              <label>下界 $x_0$（例如 $T_0=300$）</label>
              <input class="input-field" type="number" step="any" id="ip_x0" value="300" />
            </div>
            <div class="ctrl-group">
              <label>對應值 $y_0$（例如 $h_0=3051.6$）</label>
              <input class="input-field" type="number" step="any" id="ip_y0" value="3051.6" />
            </div>
            <div class="ctrl-group">
              <label>上界 $x_1$（例如 $T_1=400$）</label>
              <input class="input-field" type="number" step="any" id="ip_x1" value="400" />
            </div>
            <div class="ctrl-group">
              <label>對應值 $y_1$（例如 $h_1=3264.5$）</label>
              <input class="input-field" type="number" step="any" id="ip_y1" value="3264.5" />
            </div>
            <div class="ctrl-group" style="grid-column:1 / -1;">
              <label>目標查詢位置 $x$（例如 $T=340^\\circ\\text{C}$）</label>
              <input class="input-field" type="number" step="any" id="ip_x" value="340" />
            </div>
          </div>
          <div class="callout success" id="ip_result" style="margin-top:14px;"></div>
        </div>

        <!-- Quality x Calculator -->
        <div class="card">
          <h3>☁️ 濕蒸汽區「乾度 $x$」雙向快算器</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:0;">
            落入飽和液氣共存鐘罩內（$y_f < y < y_g$）時，所有比性質（$v, u, h, s$）皆遵守槓桿法則：$y = y_f + x(y_g - y_f) = y_f + x\\,y_{fg}$。
          </p>
          <div class="sim-controls" style="grid-template-columns:1fr 1fr;">
            <div class="ctrl-group" style="grid-column:1 / -1;">
              <label>快速載入常用壓力飽和數據</label>
              <select class="select-field" id="qx_preset">
                ${SAT_BY_PRESS.map((r, i) => `<option value="${i}" ${r.P === 10 ? "selected" : ""}>P = ${r.P} kPa (Tsat = ${r.T}°C)</option>`).join("")}
              </select>
            </div>
            <div class="ctrl-group">
              <label>飽和液性質 $y_f$（預設為 $h_f$）</label>
              <input class="input-field" type="number" step="any" id="qx_yf" value="191.81" />
            </div>
            <div class="ctrl-group">
              <label>飽和氣性質 $y_g$（預設為 $h_g$）</label>
              <input class="input-field" type="number" step="any" id="qx_yg" value="2583.9" />
            </div>
            <div class="ctrl-group">
              <label>模式 A：輸入乾度 $x$ (0~1) 求 $y$</label>
              <input class="input-field" type="number" step="0.01" min="0" max="1" id="qx_x" value="0.88" />
            </div>
            <div class="ctrl-group">
              <label>模式 B：輸入實際值 $y$ 反求乾度 $x$</label>
              <input class="input-field" type="number" step="any" id="qx_y" value="2296.85" />
            </div>
          </div>
          <div class="callout" id="qx_result" style="margin-top:14px;"></div>
        </div>
      </div>
    `;

    function calcInterp() {
      const x0 = parseFloat(panel.querySelector("#ip_x0").value);
      const y0 = parseFloat(panel.querySelector("#ip_y0").value);
      const x1 = parseFloat(panel.querySelector("#ip_x1").value);
      const y1 = parseFloat(panel.querySelector("#ip_y1").value);
      const x = parseFloat(panel.querySelector("#ip_x").value);
      const box = panel.querySelector("#ip_result");
      if ([x0, y0, x1, y1, x].some(Number.isNaN) || x1 === x0) {
        box.innerHTML = "請輸入有效的上下界數值（且 $x_1 \\neq x_0$）。";
        return;
      }
      const r = (x - x0) / (x1 - x0);
      const dy = y1 - y0;
      const y = y0 + r * dy;
      box.innerHTML = `
        <div style="font-weight:800;font-size:15px;margin-bottom:6px;">內插結果：$y = ${y.toFixed(4)}$</div>
        <div style="font-size:12.5px;line-height:1.7;">
          ① 位置比例因子：$r = (${x} - ${x0}) \\div (${x1} - ${x0}) = <strong>${r.toFixed(4)}</strong>$<br/>
          ② 上下界差值：$\\Delta y = ${y1} - ${y0} = <strong>${dy.toFixed(4)}</strong>$<br/>
          ③ 考場計算機按法：<code>${r.toFixed(4)} × ${dy.toFixed(4)} + ${y0} = ${y.toFixed(4)}</code>
        </div>
      `;
      if (window.renderMathInPage) window.renderMathInPage(box);
    }

    function calcQuality(mode) {
      const yf = parseFloat(panel.querySelector("#qx_yf").value);
      const yg = parseFloat(panel.querySelector("#qx_yg").value);
      const xIn = panel.querySelector("#qx_x");
      const yIn = panel.querySelector("#qx_y");
      const box = panel.querySelector("#qx_result");
      if ([yf, yg].some(Number.isNaN) || yg === yf) return;
      const yfg = yg - yf;
      let x = parseFloat(xIn.value);
      let y = parseFloat(yIn.value);
      if (mode === "fromY" && !Number.isNaN(y)) {
        x = (y - yf) / yfg;
        xIn.value = x.toFixed(4);
      } else if (!Number.isNaN(x)) {
        y = yf + x * yfg;
        yIn.value = y.toFixed(2);
      }
      let stateTag = "濕蒸汽共存區（Wet Mixture）";
      if (x < 0) stateTag = "⚠️ $y < y_f$：處於「壓縮（次冷）液體區」！";
      else if (x > 1) stateTag = "⚠️ $y > y_g$：處於「過熱蒸汽區」，請改查過熱蒸汽表！";
      box.innerHTML = `
        <div style="font-weight:800;font-size:14.5px;margin-bottom:4px;">
          乾度 $x = ${(x * 100).toFixed(2)}\\%$（$x = ${x.toFixed(4)}$）｜混合性質 $y = ${y.toFixed(3)}$
        </div>
        <div style="font-size:12.5px;">
          相變潛差 $y_{fg} = y_g - y_f = ${yfg.toFixed(3)}$ ｜ 狀態判定：<strong>${stateTag}</strong>
        </div>
      `;
      if (window.renderMathInPage) window.renderMathInPage(box);
    }

    ["ip_x0", "ip_y0", "ip_x1", "ip_y1", "ip_x"].forEach(id => {
      panel.querySelector("#" + id).addEventListener("input", calcInterp);
    });
    panel.querySelector("#qx_preset").addEventListener("change", (e) => {
      const row = SAT_BY_PRESS[Number(e.target.value)];
      if (!row) return;
      panel.querySelector("#qx_yf").value = row.hf;
      panel.querySelector("#qx_yg").value = row.hg;
      calcQuality("fromX");
    });
    panel.querySelector("#qx_yf").addEventListener("input", () => calcQuality("fromX"));
    panel.querySelector("#qx_yg").addEventListener("input", () => calcQuality("fromX"));
    panel.querySelector("#qx_x").addEventListener("input", () => calcQuality("fromX"));
    panel.querySelector("#qx_y").addEventListener("input", () => calcQuality("fromY"));

    calcInterp();
    calcQuality("fromX");
  }

  function renderSatByPress(panel) {
    panel.innerHTML = `
      <div class="card">
        <h3>💧 飽和水與水蒸汽表（依絕對壓力 $P$ 查詢）</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-top:0;">
          單位：$P$ (kPa)、$T_{sat}$ (°C)、比容 $v$ ($\text{m}^3/\text{kg}$)、比內能 $u$ ($\text{kJ/kg}$)、比焓 $h$ ($\text{kJ/kg}$)、比熵 $s$ ($\text{kJ/(kg·K)}$)。
        </p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>P (kPa)</th>
                <th>Tsat (°C)</th>
                <th>vf</th>
                <th>vg</th>
                <th>uf</th>
                <th>ug</th>
                <th>hf</th>
                <th>hfg</th>
                <th>hg</th>
                <th>sf</th>
                <th>sfg</th>
                <th>sg</th>
              </tr>
            </thead>
            <tbody>
              ${SAT_BY_PRESS.map(r => `
                <tr>
                  <td>${r.P}</td>
                  <td>${r.T.toFixed(2)}</td>
                  <td>${r.vf.toFixed(6)}</td>
                  <td>${r.vg.toFixed(4)}</td>
                  <td>${r.uf.toFixed(1)}</td>
                  <td>${r.ug.toFixed(1)}</td>
                  <td>${r.hf.toFixed(1)}</td>
                  <td>${r.hfg.toFixed(1)}</td>
                  <td>${r.hg.toFixed(1)}</td>
                  <td>${r.sf.toFixed(4)}</td>
                  <td>${r.sfg.toFixed(4)}</td>
                  <td>${r.sg.toFixed(4)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSatByTemp(panel) {
    panel.innerHTML = `
      <div class="card">
        <h3>🌡️ 飽和水與水蒸汽表（依溫度 $T$ 查詢）</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>T (°C)</th>
                <th>Psat (kPa)</th>
                <th>vf (m³/kg)</th>
                <th>vg (m³/kg)</th>
                <th>hf (kJ/kg)</th>
                <th>hfg (kJ/kg)</th>
                <th>hg (kJ/kg)</th>
                <th>sf</th>
                <th>sfg</th>
                <th>sg</th>
              </tr>
            </thead>
            <tbody>
              ${SAT_BY_TEMP.map(r => `
                <tr>
                  <td>${r.T}</td>
                  <td>${r.P}</td>
                  <td>${r.vf.toFixed(6)}</td>
                  <td>${r.vg}</td>
                  <td>${r.hf.toFixed(2)}</td>
                  <td>${r.hfg.toFixed(1)}</td>
                  <td>${r.hg.toFixed(1)}</td>
                  <td>${r.sf.toFixed(4)}</td>
                  <td>${r.sfg.toFixed(4)}</td>
                  <td>${r.sg.toFixed(4)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSuperheated(panel) {
    panel.innerHTML = `
      <div class="card">
        <h3>🔥 過熱水蒸汽表（國營朗肯循環／渦輪機高頻壓力點）</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-top:0;">
          判定條件：$T > T_{sat}(P)$ 或 $h > h_g(P)$ 或 $s > s_g(P)$ 時即位於鐘罩右側過熱區，必須同時給定 $(P, T)$ 等兩個獨立性質才能查表！
        </p>
        <div class="grid-2">
          ${SUPERHEATED.map(block => `
            <div class="card" style="background:var(--surface-2);padding:14px;">
              <div style="font-weight:800;color:var(--primary);margin-bottom:8px;">
                $P = ${block.P_MPa}\\text{ MPa}$ （${block.P_MPa * 1000} kPa, $T_{sat} = ${block.Tsat}^\\circ\\text{C}$）
              </div>
              <div class="data-table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>T (°C)</th>
                      <th>v (m³/kg)</th>
                      <th>u (kJ/kg)</th>
                      <th>h (kJ/kg)</th>
                      <th>s (kJ/kg·K)</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${block.rows.map(r => `
                      <tr>
                        <td>${r.T}</td>
                        <td>${r.v}</td>
                        <td>${r.u.toFixed(1)}</td>
                        <td>${r.h.toFixed(1)}</td>
                        <td>${r.s.toFixed(4)}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderSISafeguard(panel) {
    panel.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3>🛡️ 考場一號殺手：噴嘴動能與壓力功單位防呆計算台</h3>
          <div class="sim-controls" style="grid-template-columns:1fr 1fr;">
            <div class="ctrl-group">
              <label>流速 $V$ (m/s)</label>
              <input class="input-field" type="number" id="si_vel" value="400" />
            </div>
            <div class="ctrl-group">
              <label>表壓力 $P_{gage}$ (bar)</label>
              <input class="input-field" type="number" step="0.1" id="si_pgage" value="9.0" />
            </div>
            <div class="ctrl-group">
              <label>大氣壓力 $P_{atm}$ (kPa)</label>
              <input class="input-field" type="number" step="0.1" id="si_patm" value="101.3" />
            </div>
            <div class="ctrl-group">
              <label>體積變化 $\\Delta V$ (m³)</label>
              <input class="input-field" type="number" step="0.01" id="si_dv" value="0.25" />
            </div>
          </div>
          <div class="callout warn" id="si_calc_out" style="margin-top:12px;"></div>
        </div>

        <div class="card">
          <h3>📌 經濟部國營專B 六大必背 SI 防呆鐵律</h3>
          <ul class="lesson-list">
            <li><strong>查表與理想氣體一律用絕對值</strong>：$P_{abs} = P_{atm} + P_{gage} = P_{atm} - P_{vac}$；$T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$。</li>
            <li><strong>壓力乘體積秒變千焦耳</strong>：$\\text{kPa} \\times \\text{m}^3 = \\text{kJ}$！看到 $\\text{bar}$ 先 $\\times 100$ 換 $\\text{kPa}$；看到 $\\text{MPa}$ 先 $\\times 1000$ 換 $\\text{kPa}$。</li>
            <li><strong>噴嘴／擴散器動能除以 2000</strong>：$\\frac{V^2}{2}$ 算出來是 $\\text{J/kg}$，與焓 $h$ ($\\text{kJ/kg}$) 相加減時務必除以 $1000$，即 $\\Delta ke = \\frac{V_2^2 - V_1^2}{2000}\\text{ kJ/kg}$！</li>
            <li><strong>氣體常數 $R$ 別跟 $R_u$ 搞混</strong>：$R_u = 8.314\\text{ kJ/(kmol·K)}$，空氣 $M = 28.97$，故 $R_{air} = 0.287\\text{ kJ/(kg·K)}$，$c_p = 1.005$，$c_v = 0.718$，$k = 1.4$。</li>
            <li><strong>泵功速算公式</strong>：液體幾乎不可壓縮，等熵泵功 $w_{p,s} \\approx v_f (P_2 - P_1)$，其中 $v_f \\approx 0.001\\text{ m}^3/\\text{kg}$，$P$ 代 $\\text{kPa}$，算出直接是 $\\text{kJ/kg}$！</li>
            <li><strong>溫差不加 273，比值必加 273</strong>：$\\Delta h = c_p(T_2 - T_1)$ 用 $^\\circ\\text{C}$ 相減沒問題；但卡諾效率 $1 - T_L/T_H$ 與熵變 $\\ln(T_2/T_1)$ 忘記換 $\\text{K}$ 整題零分！</li>
          </ul>
        </div>
      </div>
    `;

    function updateSI() {
      const V = parseFloat(panel.querySelector("#si_vel").value) || 0;
      const pBar = parseFloat(panel.querySelector("#si_pgage").value) || 0;
      const patm = parseFloat(panel.querySelector("#si_patm").value) || 101.3;
      const dV = parseFloat(panel.querySelector("#si_dv").value) || 0;
      const ke_J = 0.5 * V * V;
      const ke_kJ = ke_J / 1000;
      const pAbs_kPa = patm + pBar * 100;
      const W_kJ = pAbs_kPa * dV;
      const box = panel.querySelector("#si_calc_out");
      box.innerHTML = `
        <div>🚀 <strong>流速動能項</strong>：$\\frac{V^2}{2} = ${ke_J.toFixed(0)}\\text{ J/kg}$ ➔ 代入 SFEE 必須除以 1000 ＝ <strong>${ke_kJ.toFixed(2)} kJ/kg</strong></div>
        <div style="margin-top:6px;">🔧 <strong>絕對壓力</strong>：$P_{abs} = ${patm} + (${pBar}\\times 100) =$ <strong>${pAbs_kPa.toFixed(1)} kPa</strong>（$= ${(pAbs_kPa/1000).toFixed(3)}\\text{ MPa}$）</div>
        <div style="margin-top:6px;">⚡ <strong>定壓邊界功</strong>：$W_b = P_{abs}\\Delta V = ${pAbs_kPa.toFixed(1)}\\text{ kPa} \\times ${dV}\\text{ m}^3 =$ <strong>${W_kJ.toFixed(2)} kJ</strong></div>
      `;
      if (window.renderMathInPage) window.renderMathInPage(box);
    }

    ["si_vel", "si_pgage", "si_patm", "si_dv"].forEach(id => {
      panel.querySelector("#" + id).addEventListener("input", updateSI);
    });
    updateSI();
  }

  window.SteamToolkit = {
    SAT_BY_TEMP,
    SAT_BY_PRESS,
    SUPERHEATED,
    renderToolkit
  };
})();
