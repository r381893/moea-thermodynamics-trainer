// 九大類熱力學物性表中心、智慧自動查表內插器、乾度快算、SI 防呆與全站「隨身查表」彈出視窗
(function () {
  function renderToolkit(container, uid = "main") {
    const T = window.THERMO_TABLES;
    container.innerHTML = `
      <div class="tabs" id="tkTabs_${uid}">
        <button class="tab-btn active" data-tab="auto">🔍 智慧自動查表＆內插器</button>
        <button class="tab-btn" data-tab="waterSat">💧 水飽和表 (A-4/A-5)</button>
        <button class="tab-btn" data-tab="waterSuper">🔥 過熱水＆壓縮液 (A-6/A-7)</button>
        <button class="tab-btn" data-tab="air">🌬️ 空氣理想氣體表 (A-17)</button>
        <button class="tab-btn" data-tab="r134a">❄️ 冷媒 R-134a 表 (A-12/13)</button>
        <button class="tab-btn" data-tab="constants">🧪 氣體常數／比熱／燃燒表</button>
        <button class="tab-btn" data-tab="si">🛡️ SI 單位防呆台</button>
      </div>
      <div id="tkPanel_${uid}"></div>
    `;

    const panel = container.querySelector(`#tkPanel_${uid}`);
    const btns = container.querySelectorAll(`#tkTabs_${uid} .tab-btn`);

    function switchTab(tab) {
      btns.forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
      if (tab === "auto") renderAutoAndManualInterp(panel, T, uid);
      else if (tab === "waterSat") renderWaterSat(panel, T, uid);
      else if (tab === "waterSuper") renderWaterSuperAndComp(panel, T, uid);
      else if (tab === "air") renderAirTable(panel, T);
      else if (tab === "r134a") renderR134a(panel, T);
      else if (tab === "constants") renderConstantsAndCombustion(panel, T);
      else if (tab === "si") renderSISafeguard(panel, uid);
      if (window.renderMathInPage) window.renderMathInPage(panel);
    }

    btns.forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    switchTab("auto");
  }

  // 自動在排序陣列中尋找上下界並線性內插所有數值欄位
  function autoInterpolateRows(rows, keyField, targetVal) {
    if (!rows || !rows.length || Number.isNaN(targetVal)) return null;
    if (targetVal < rows[0][keyField] || targetVal > rows[rows.length - 1][keyField]) {
      return { outOfRange: true, min: rows[0][keyField], max: rows[rows.length - 1][keyField] };
    }
    for (let i = 0; i < rows.length; i++) {
      if (Math.abs(rows[i][keyField] - targetVal) < 1e-6) {
        return { exact: true, r: 0, low: rows[i], high: rows[i], res: { ...rows[i] } };
      }
      if (i < rows.length - 1 && targetVal > rows[i][keyField] && targetVal < rows[i + 1][keyField]) {
        const low = rows[i], high = rows[i + 1];
        const r = (targetVal - low[keyField]) / (high[keyField] - low[keyField]);
        const res = {};
        Object.keys(low).forEach(k => {
          res[k] = typeof low[k] === "number" ? low[k] + r * (high[k] - low[k]) : low[k];
        });
        return { exact: false, r, low, high, res };
      }
    }
    return null;
  }

  function renderAutoAndManualInterp(panel, T, uid) {
    panel.innerHTML = `
      <!-- Top Card: One-click Smart Auto-Lookup & Auto-Interpolator -->
      <div class="card" style="margin-bottom:16px;">
        <h3>🔍 一鍵智慧查表＆全欄位自動線性內插器</h3>
        <p style="font-size:13px;color:var(--muted);margin-top:0;">
          輸入任意不在表上的中間溫度或壓力（例如水 $T=46.9^\\circ\\text{C}$、水 $P=650\\text{ kPa}$、空氣 $T=722.5\\text{ K}$、冷媒 $P=350\\text{ kPa}$），自動抓出上下兩列原始數據並完成線性內插驗算！
        </p>
        <div class="sim-controls" style="grid-template-columns: 1.4fr 1fr;">
          <div class="ctrl-group">
            <label>選擇要查詢的熱力物性表</label>
            <select class="select-field" id="auto_tbl_${uid}">
              <option value="w_sat_t">💧 表 A-4：飽和水—依溫度查 (0.01 ~ 373.95 °C)</option>
              <option value="w_sat_p">💧 表 A-5：飽和水—依壓力查 (1 ~ 22064 kPa)</option>
              <option value="air_a17">🌬️ 表 A-17：空氣理想氣體表—依絕對溫度查 (200 ~ 2200 K)</option>
              <option value="r134_p">❄️ 表 A-12：冷媒 R-134a 飽和表—依壓力查 (100 ~ 1400 kPa)</option>
            </select>
          </div>
          <div class="ctrl-group">
            <label id="auto_val_lbl_${uid}">輸入查詢數值 (°C)</label>
            <input class="input-field" type="number" step="any" id="auto_val_${uid}" value="46.9" />
          </div>
        </div>
        <div id="auto_out_${uid}" style="margin-top:12px;"></div>
      </div>

      <div class="grid-2">
        <!-- Manual Linear Interpolation Keystroke Trainer -->
        <div class="card">
          <h3>📐 國考簡易計算機「任意兩點線性內插」按鍵拆解器</h3>
          <div class="sim-controls" style="grid-template-columns:1fr 1fr;">
            <div class="ctrl-group"><label>下界 $x_0$</label><input class="input-field" type="number" step="any" id="ip_x0_${uid}" value="300" /></div>
            <div class="ctrl-group"><label>對應值 $y_0$</label><input class="input-field" type="number" step="any" id="ip_y0_${uid}" value="3051.6" /></div>
            <div class="ctrl-group"><label>上界 $x_1$</label><input class="input-field" type="number" step="any" id="ip_x1_${uid}" value="350" /></div>
            <div class="ctrl-group"><label>對應值 $y_1$</label><input class="input-field" type="number" step="any" id="ip_y1_${uid}" value="3158.2" /></div>
            <div class="ctrl-group" style="grid-column:1/-1;"><label>目標位置 $x$</label><input class="input-field" type="number" step="any" id="ip_x_${uid}" value="340" /></div>
          </div>
          <div class="callout success" id="ip_res_${uid}" style="margin-top:12px;"></div>
        </div>

        <!-- Quality x Calculator -->
        <div class="card">
          <h3>☁️ 濕蒸汽／濕冷媒「乾度 $x$」槓桿公式快算器</h3>
          <div class="sim-controls" style="grid-template-columns:1fr 1fr;">
            <div class="ctrl-group" style="grid-column:1/-1;">
              <label>快速帶入常用飽和壓力之 $h_f, h_g$</label>
              <select class="select-field" id="qx_pre_${uid}">
                ${T.WATER_SAT_PRESS.filter(r => [10, 20, 50, 100, 200, 500, 1000, 3000, 8000].includes(r.P)).map(r =>
                  `<option value="${r.hf},${r.hg}" ${r.P === 10 ? "selected" : ""}>水 P = ${r.P} kPa (Tsat=${r.T}°C, hf=${r.hf}, hg=${r.hg})</option>`
                ).join("")}
                ${T.R134A_SAT_PRESS.filter(r => [140, 200, 800].includes(r.P)).map(r =>
                  `<option value="${r.hf},${r.hg}">R-134a P = ${r.P} kPa (Tsat=${r.T}°C, hf=${r.hf}, hg=${r.hg})</option>`
                ).join("")}
              </select>
            </div>
            <div class="ctrl-group"><label>飽和液 $y_f$</label><input class="input-field" type="number" step="any" id="qx_yf_${uid}" value="191.81" /></div>
            <div class="ctrl-group"><label>飽和氣 $y_g$</label><input class="input-field" type="number" step="any" id="qx_yg_${uid}" value="2583.9" /></div>
            <div class="ctrl-group"><label>乾度 $x$ (0~1) 求 $y$</label><input class="input-field" type="number" step="0.01" id="qx_x_${uid}" value="0.90" /></div>
            <div class="ctrl-group"><label>已知 $y$ 反求乾度 $x$</label><input class="input-field" type="number" step="any" id="qx_y_${uid}" value="2344.69" /></div>
          </div>
          <div class="callout" id="qx_res_${uid}" style="margin-top:12px;"></div>
        </div>
      </div>
    `;

    const tblSel = panel.querySelector(`#auto_tbl_${uid}`);
    const valIn = panel.querySelector(`#auto_val_${uid}`);
    const valLbl = panel.querySelector(`#auto_val_lbl_${uid}`);
    const autoOut = panel.querySelector(`#auto_out_${uid}`);

    function runAutoLookup() {
      const mode = tblSel.value;
      const v = parseFloat(valIn.value);
      let rows, key, unit;
      if (mode === "w_sat_t") { rows = T.WATER_SAT_TEMP; key = "T"; unit = "°C"; }
      else if (mode === "w_sat_p") { rows = T.WATER_SAT_PRESS; key = "P"; unit = "kPa"; }
      else if (mode === "air_a17") { rows = T.AIR_IDEAL_GAS; key = "T"; unit = "K"; }
      else { rows = T.R134A_SAT_PRESS; key = "P"; unit = "kPa"; }
      valLbl.textContent = `輸入查詢 ${key} (${unit})`;

      const out = autoInterpolateRows(rows, key, v);
      if (!out) { autoOut.innerHTML = ""; return; }
      if (out.outOfRange) {
        autoOut.innerHTML = `<div class="callout danger">輸入值超出本表範圍（請輸入 ${out.min} ~ ${out.max} ${unit}）。</div>`;
        return;
      }
      const res = out.res;
      const keys = Object.keys(res);
      autoOut.innerHTML = `
        <div class="callout ${out.exact ? "success" : ""}" style="margin:0;">
          <div style="font-weight:800;margin-bottom:6px;">
            ${out.exact
              ? `✅ 表上精確命中（免內插）：${key} = ${v} ${unit}`
              : `📐 自動線性內插完成：位於下界 ${key}₀ = ${out.low[key]} 與上界 ${key}₁ = ${out.high[key]} ${unit} 之間（比例因子 r = ${out.r.toFixed(4)}）`}
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>狀態列</th>${keys.map(k => `<th>${k}</th>`).join("")}</tr></thead>
              <tbody>
                ${!out.exact ? `<tr style="opacity:0.75;"><td>下界列</td>${keys.map(k => `<td>${Number(out.low[k]).toFixed(k==="vf"?6:k.startsWith("s")?4:2)}</td>`).join("")}</tr>` : ""}
                <tr style="background:color-mix(in srgb, var(--success) 16%, transparent);font-weight:800;">
                  <td style="color:var(--success);">★ 查詢結果</td>
                  ${keys.map(k => `<td>${Number(res[k]).toFixed(k==="vf"?6:k.startsWith("s")?4:2)}</td>`).join("")}
                </tr>
                ${!out.exact ? `<tr style="opacity:0.75;"><td>上界列</td>${keys.map(k => `<td>${Number(out.high[k]).toFixed(k==="vf"?6:k.startsWith("s")?4:2)}</td>`).join("")}</tr>` : ""}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    tblSel.addEventListener("change", () => {
      if (tblSel.value === "w_sat_t") valIn.value = "46.9";
      else if (tblSel.value === "w_sat_p") valIn.value = "650";
      else if (tblSel.value === "air_a17") valIn.value = "722.5";
      else valIn.value = "350";
      runAutoLookup();
    });
    valIn.addEventListener("input", runAutoLookup);
    runAutoLookup();

    // Manual Interp
    function calcManual() {
      const x0 = parseFloat(panel.querySelector(`#ip_x0_${uid}`).value);
      const y0 = parseFloat(panel.querySelector(`#ip_y0_${uid}`).value);
      const x1 = parseFloat(panel.querySelector(`#ip_x1_${uid}`).value);
      const y1 = parseFloat(panel.querySelector(`#ip_y1_${uid}`).value);
      const x = parseFloat(panel.querySelector(`#ip_x_${uid}`).value);
      const box = panel.querySelector(`#ip_res_${uid}`);
      if ([x0, y0, x1, y1, x].some(Number.isNaN) || x1 === x0) return;
      const r = (x - x0) / (x1 - x0);
      const dy = y1 - y0;
      const y = y0 + r * dy;
      box.innerHTML = `
        <strong>內插結果：$y = ${y.toFixed(4)}$</strong><br/>
        <span style="font-size:12px;">比例 $r = ${r.toFixed(4)}$ ｜ 簡易計算機按法：<code>${r.toFixed(4)} × (${dy.toFixed(4)}) + ${y0} = ${y.toFixed(4)}</code></span>
      `;
      if (window.renderMathInPage) window.renderMathInPage(box);
    }
    ["x0", "y0", "x1", "y1", "x"].forEach(k => panel.querySelector(`#ip_${k}_${uid}`).addEventListener("input", calcManual));
    calcManual();

    // Quality x
    function calcQx(mode) {
      const yf = parseFloat(panel.querySelector(`#qx_yf_${uid}`).value);
      const yg = parseFloat(panel.querySelector(`#qx_yg_${uid}`).value);
      const xIn = panel.querySelector(`#qx_x_${uid}`);
      const yIn = panel.querySelector(`#qx_y_${uid}`);
      const box = panel.querySelector(`#qx_res_${uid}`);
      if ([yf, yg].some(Number.isNaN) || yg === yf) return;
      const yfg = yg - yf;
      let x = parseFloat(xIn.value), y = parseFloat(yIn.value);
      if (mode === "fromY") { x = (y - yf) / yfg; xIn.value = x.toFixed(4); }
      else { y = yf + x * yfg; yIn.value = y.toFixed(2); }
      box.innerHTML = `<strong>乾度 $x = ${(x * 100).toFixed(2)}\\%$ ｜ 混合性質 $y = ${y.toFixed(2)}$</strong>（潛差 $y_{fg} = ${yfg.toFixed(2)}$）`;
      if (window.renderMathInPage) window.renderMathInPage(box);
    }
    panel.querySelector(`#qx_pre_${uid}`).addEventListener("change", e => {
      const [hf, hg] = e.target.value.split(",").map(Number);
      panel.querySelector(`#qx_yf_${uid}`).value = hf;
      panel.querySelector(`#qx_yg_${uid}`).value = hg;
      calcQx("fromX");
    });
    panel.querySelector(`#qx_yf_${uid}`).addEventListener("input", () => calcQx("fromX"));
    panel.querySelector(`#qx_yg_${uid}`).addEventListener("input", () => calcQx("fromX"));
    panel.querySelector(`#qx_x_${uid}`).addEventListener("input", () => calcQx("fromX"));
    panel.querySelector(`#qx_y_${uid}`).addEventListener("input", () => calcQx("fromY"));
    calcQx("fromX");
  }

  function renderWaterSat(panel, T, uid) {
    panel.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <h3>💧 表 A-5：飽和水與水蒸汽—壓力表（1 kPa ~ 22,064 kPa，共 ${T.WATER_SAT_PRESS.length} 列）</h3>
        <div class="data-table-wrap" style="max-height:360px;overflow-y:auto;">
          <table class="data-table">
            <thead><tr><th>P (kPa)</th><th>Tsat (°C)</th><th>vf</th><th>vg</th><th>uf</th><th>ug</th><th>hf</th><th>hfg</th><th>hg</th><th>sf</th><th>sfg</th><th>sg</th></tr></thead>
            <tbody>
              ${T.WATER_SAT_PRESS.map(r => `<tr><td>${r.P}</td><td>${r.T.toFixed(2)}</td><td>${r.vf.toFixed(6)}</td><td>${r.vg}</td><td>${r.uf.toFixed(1)}</td><td>${r.ug.toFixed(1)}</td><td>${r.hf.toFixed(1)}</td><td>${r.hfg.toFixed(1)}</td><td>${r.hg.toFixed(1)}</td><td>${r.sf.toFixed(4)}</td><td>${r.sfg.toFixed(4)}</td><td>${r.sg.toFixed(4)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>🌡️ 表 A-4：飽和水與水蒸汽—溫度表（0.01°C ~ 373.95°C，共 ${T.WATER_SAT_TEMP.length} 列）</h3>
        <div class="data-table-wrap" style="max-height:360px;overflow-y:auto;">
          <table class="data-table">
            <thead><tr><th>T (°C)</th><th>Psat (kPa)</th><th>vf</th><th>vg</th><th>uf</th><th>ug</th><th>hf</th><th>hfg</th><th>hg</th><th>sf</th><th>sfg</th><th>sg</th></tr></thead>
            <tbody>
              ${T.WATER_SAT_TEMP.map(r => `<tr><td>${r.T}</td><td>${r.P}</td><td>${r.vf.toFixed(6)}</td><td>${r.vg}</td><td>${r.uf.toFixed(1)}</td><td>${r.ug.toFixed(1)}</td><td>${r.hf.toFixed(1)}</td><td>${r.hfg.toFixed(1)}</td><td>${r.hg.toFixed(1)}</td><td>${r.sf.toFixed(4)}</td><td>${r.sfg.toFixed(4)}</td><td>${r.sg.toFixed(4)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderWaterSuperAndComp(panel, T, uid) {
    panel.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">🔥 表 A-6：過熱水蒸汽表（0.01 MPa ~ 15.0 MPa，共 ${T.WATER_SUPERHEATED.length} 組壓力）</h3>
          <select class="select-field" id="sh_filter_${uid}">
            <option value="all">顯示全部壓力區塊</option>
            ${T.WATER_SUPERHEATED.map((b, i) => `<option value="${i}">只看 P = ${b.P_MPa} MPa (${b.P_MPa*1000} kPa, Tsat=${b.Tsat}°C)</option>`).join("")}
          </select>
        </div>
        <div class="grid-2" id="sh_grid_${uid}"></div>
      </div>

      <div class="card">
        <h3>💦 表 A-7：壓縮（次冷）液態水表（高壓鍋爐給水 5 / 10 / 15 MPa）</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-top:0;">若考題未附壓縮液表，可用不可壓縮液體近似公式：$h(T, P) \\approx h_f(T) + v_f(T)[P - P_{sat}(T)]$。</p>
        <div class="grid-3">
          ${T.WATER_COMPRESSED.map(b => `
            <div class="card" style="background:var(--surface-2);padding:12px;">
              <strong style="color:var(--primary);font-size:13px;">P = ${b.P_MPa} MPa (Tsat = ${b.Tsat}°C)</strong>
              <div class="data-table-wrap" style="margin-top:8px;">
                <table class="data-table">
                  <thead><tr><th>T(°C)</th><th>v</th><th>u</th><th>h</th><th>s</th></tr></thead>
                  <tbody>${b.rows.map(r => `<tr><td>${r.T}</td><td>${r.v.toFixed(6)}</td><td>${r.u.toFixed(1)}</td><td>${r.h.toFixed(1)}</td><td>${r.s.toFixed(4)}</td></tr>`).join("")}</tbody>
                </table>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    function drawSH(val) {
      const list = val === "all" ? T.WATER_SUPERHEATED : [T.WATER_SUPERHEATED[Number(val)]];
      panel.querySelector(`#sh_grid_${uid}`).innerHTML = list.map(b => `
        <div class="card" style="background:var(--surface-2);padding:12px;">
          <div style="font-weight:800;color:var(--primary);margin-bottom:6px;">
            P = ${b.P_MPa} MPa（${b.P_MPa * 1000} kPa, Tsat = ${b.Tsat}°C）
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>T (°C)</th><th>v (m³/kg)</th><th>u (kJ/kg)</th><th>h (kJ/kg)</th><th>s (kJ/kg·K)</th></tr></thead>
              <tbody>${b.rows.map(r => `<tr><td>${r.T}</td><td>${r.v}</td><td>${r.u.toFixed(1)}</td><td>${r.h.toFixed(1)}</td><td>${r.s.toFixed(4)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
      `).join("");
    }
    panel.querySelector(`#sh_filter_${uid}`).addEventListener("change", e => drawSH(e.target.value));
    drawSH("all");
  }

  function renderAirTable(panel, T) {
    panel.innerHTML = `
      <div class="card">
        <h3>🌬️ 表 A-17：空氣之理想氣體性質表（200 K ~ 2200 K，變比熱精確查表）</h3>
        <div class="callout warn" style="margin-top:0;">
          <strong>🎯 查表防呆提示：</strong>
          ① 任意過程熵變：$s_2 - s_1 = s^\\circ(T_2) - s^\\circ(T_1) - R\\ln(P_2/P_1)$；
          ② <strong>僅限等熵過程（$s_2 = s_1$）</strong>可用相對壓力與相對比容：$\\frac{P_2}{P_1} = \\frac{P_{r2}}{P_{r1}}$（如 Brayton 循環），$\\frac{v_2}{v_1} = \\frac{v_{r2}}{v_{r1}}$（如 Otto / Diesel 壓縮比 $r$）！
        </div>
        <div class="data-table-wrap" style="max-height:460px;overflow-y:auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>T (K)</th>
                <th>h (kJ/kg)</th>
                <th>相對壓力 Pr</th>
                <th>u (kJ/kg)</th>
                <th>相對比容 vr</th>
                <th>標準熵 s° (kJ/kg·K)</th>
              </tr>
            </thead>
            <tbody>
              ${T.AIR_IDEAL_GAS.map(r => `
                <tr>
                  <td>${r.T}</td>
                  <td>${r.h.toFixed(2)}</td>
                  <td>${r.Pr}</td>
                  <td>${r.u.toFixed(2)}</td>
                  <td>${r.vr}</td>
                  <td>${r.s0.toFixed(5)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderR134a(panel, T) {
    panel.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <h3>❄️ 表 A-12：飽和冷媒 R-134a — 壓力表（100 kPa ~ 1400 kPa）</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>P (kPa)</th><th>Tsat (°C)</th><th>vf (m³/kg)</th><th>vg (m³/kg)</th><th>hf (kJ/kg)</th><th>hfg (kJ/kg)</th><th>hg (kJ/kg)</th><th>sf</th><th>sg</th></tr></thead>
            <tbody>
              ${T.R134A_SAT_PRESS.map(r => `<tr><td>${r.P}</td><td>${r.T.toFixed(2)}</td><td>${r.vf.toFixed(7)}</td><td>${r.vg.toFixed(5)}</td><td>${r.hf.toFixed(2)}</td><td>${r.hfg.toFixed(2)}</td><td>${r.hg.toFixed(2)}</td><td>${r.sf.toFixed(5)}</td><td>${r.sg.toFixed(4)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>🔥 表 A-13：過熱冷媒 R-134a 表（壓縮機出口查表專用）</h3>
        <div class="grid-2">
          ${T.R134A_SUPERHEATED.map(b => `
            <div class="card" style="background:var(--surface-2);padding:12px;">
              <strong style="color:var(--primary);">P = ${b.P_MPa} MPa (${b.P_MPa*1000} kPa, Tsat = ${b.Tsat}°C)</strong>
              <div class="data-table-wrap" style="margin-top:8px;">
                <table class="data-table">
                  <thead><tr><th>T (°C)</th><th>v (m³/kg)</th><th>h (kJ/kg)</th><th>s (kJ/kg·K)</th></tr></thead>
                  <tbody>${b.rows.map(r => `<tr><td>${r.T}</td><td>${r.v.toFixed(5)}</td><td>${r.h.toFixed(2)}</td><td>${r.s.toFixed(4)}</td></tr>`).join("")}</tbody>
                </table>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderConstantsAndCombustion(panel, T) {
    panel.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <h3>🧪 表 A-1 & A-2：常見氣體之莫耳質量 $M$、氣體常數 $R$、300K 比熱 $(c_p, c_v, k)$ 與臨界點 $(T_{cr}, P_{cr})$</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-top:0;">通用氣體常數 $R_u = 8.31447\\text{ kJ/(kmol·K)}$；對比壓力 $P_R = P / P_{cr}$、對比溫度 $T_R = T / T_{cr}$（用於查壓縮因子 $Z$ 圖）。</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>化學式</th><th>氣體名稱</th><th>M (kg/kmol)</th><th>R (kJ/kg·K)</th><th>cp (kJ/kg·K)</th><th>cv (kJ/kg·K)</th><th>比熱比 k</th><th>T_cr (K)</th><th>P_cr (MPa)</th></tr></thead>
            <tbody>
              ${T.GAS_PROPS.map(g => `<tr><td>${g.formula}</td><td style="text-align:left;">${g.name}</td><td>${g.M}</td><td>${g.R.toFixed(4)}</td><td>${g.cp}</td><td>${g.cv}</td><td><strong>${g.k.toFixed(3)}</strong></td><td>${g.Tcr_K}</td><td>${g.Pcr_MPa}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>🧱 表 A-3：常見液體與固體密度＆比熱表</h3>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>物質</th><th>密度 ρ (kg/m³)</th><th>比熱 c (kJ/kg·K)</th><th>考題應用</th></tr></thead>
              <tbody>
                ${T.SOLIDS_LIQUIDS.map(s => `<tr><td>${s.name}</td><td>${s.rho}</td><td><strong>${s.cp.toFixed(3)}</strong></td><td style="text-align:left;font-size:11.5px;color:var(--muted);">${s.note}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3>🔥 表 A-26 & A-27：標準生成焓 $\\bar{h}_f^\\circ$ 與燃料高低熱值 (HHV / LHV)</h3>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>物質</th><th>M</th><th>h̄_f° (kJ/kmol)</th><th>HHV (kJ/kg)</th><th>LHV (kJ/kg)</th></tr></thead>
              <tbody>
                ${T.COMBUSTION_PROPS.map(c => `<tr><td>${c.species}</td><td>${c.M}</td><td>${c.hf_mol}</td><td>${c.HHV}</td><td>${c.LHV}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderSISafeguard(panel, uid) {
    panel.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3>🛡️ 考場一號殺手：噴嘴動能與壓力功單位防呆計算台</h3>
          <div class="sim-controls" style="grid-template-columns:1fr 1fr;">
            <div class="ctrl-group"><label>流速 $V$ (m/s)</label><input class="input-field" type="number" id="si_vel_${uid}" value="400" /></div>
            <div class="ctrl-group"><label>表壓力 $P_{gage}$ (bar)</label><input class="input-field" type="number" step="0.1" id="si_pg_${uid}" value="9.0" /></div>
            <div class="ctrl-group"><label>大氣壓力 $P_{atm}$ (kPa)</label><input class="input-field" type="number" step="0.1" id="si_pa_${uid}" value="101.3" /></div>
            <div class="ctrl-group"><label>體積變化 $\\Delta V$ (m³)</label><input class="input-field" type="number" step="0.01" id="si_dv_${uid}" value="0.25" /></div>
          </div>
          <div class="callout warn" id="si_out_${uid}" style="margin-top:12px;"></div>
        </div>

        <div class="card">
          <h3>📌 國營機械專B「考卷會不會附表？」實戰須知</h3>
          <ul class="lesson-list">
            <li><strong>蒸汽表／冷媒表不用背！</strong>國營專B題目若考朗肯循環或冷凍循環，題幹下方或試卷末頁一定會附上該壓力／溫度的摘錄表（但你必須自己判斷該查飽和表還是過熱表，並按簡易計算機做線性內插！）。</li>
            <li><strong>這 4 個黃金數字建議直接背起來</strong>（偶爾題目不給）：① 通用氣體常數 $R_u = 8.314\\text{ kJ/(kmol·K)}$；② 空氣 $R = 0.287, c_p = 1.005, c_v = 0.718\\text{ kJ/(kg·K)}, k = 1.4$；③ 液態水比熱 $c = 4.18\\text{ kJ/(kg·K)}$、比容 $v_f \\approx 0.001\\text{ m}^3/\\text{kg}$；④ $1\\text{ bar} = 100\\text{ kPa}, 1\\text{ atm} = 101.325\\text{ kPa}$。</li>
            <li><strong>動能與音速兩大 1000 倍陷阱</strong>：SFEE 動能項 $\\frac{V^2}{2000}\\text{ kJ/kg}$（要除 1000）；音速 $c = \\sqrt{k R T}$ 裡面的 $R$ 要代 $287\\text{ J/(kg·K)}$（要乘 1000）！</li>
          </ul>
        </div>
      </div>
    `;

    function upd() {
      const V = parseFloat(panel.querySelector(`#si_vel_${uid}`).value) || 0;
      const pBar = parseFloat(panel.querySelector(`#si_pg_${uid}`).value) || 0;
      const patm = parseFloat(panel.querySelector(`#si_pa_${uid}`).value) || 101.3;
      const dV = parseFloat(panel.querySelector(`#si_dv_${uid}`).value) || 0;
      const pAbs = patm + pBar * 100;
      const box = panel.querySelector(`#si_out_${uid}`);
      box.innerHTML = `
        🚀 <strong>動能項</strong>：$\\frac{V^2}{2000} =$ <strong>${(V * V / 2000).toFixed(2)} kJ/kg</strong><br/>
        🔧 <strong>絕對壓力</strong>：$P_{abs} =$ <strong>${pAbs.toFixed(1)} kPa</strong>（$= ${(pAbs / 1000).toFixed(3)}\\text{ MPa}$）<br/>
        ⚡ <strong>定壓功</strong>：$W_b = P_{abs}\\Delta V =$ <strong>${(pAbs * dV).toFixed(2)} kJ</strong>
      `;
      if (window.renderMathInPage) window.renderMathInPage(box);
    }
    ["vel", "pg", "pa", "dv"].forEach(k => panel.querySelector(`#si_${k}_${uid}`).addEventListener("input", upd));
    upd();
  }

  // 全站隨身查表彈出視窗（寫題目／模擬考時免離開頁面直接查全套九大表！）
  function openModal() {
    let modal = document.getElementById("quickTableModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "quickTableModal";
      modal.className = "table-modal-backdrop";
      modal.innerHTML = `
        <div class="table-modal-dialog">
          <div class="table-modal-header">
            <h3 style="margin:0;">📘 隨身熱力學物性表＆自動內插中心（A-1 ~ A-27 全套）</h3>
            <button class="btn sm danger" id="closeTableModalBtn">✕ 關閉視窗</button>
          </div>
          <div class="table-modal-body" id="tableModalMount"></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector("#closeTableModalBtn").addEventListener("click", () => {
        modal.style.display = "none";
      });
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
      });
      renderToolkit(modal.querySelector("#tableModalMount"), "modal");
    }
    modal.style.display = "flex";
    if (window.renderMathInPage) window.renderMathInPage(modal);
  }

  window.SteamToolkit = {
    renderToolkit,
    openModal
  };
})();
