// 經濟部國營事業聯招（機械類 專B）熱力學與熱機學：一年期 50 週 × 5 天 ＝ 250 堂完整課綱與教材資料庫
(function () {
  window.CURRICULUM_PHASES = [
    {
      phase: 1,
      title: "Phase 1｜基礎物性、純物質查表與熱力學第一定律",
      weeks: "Week 1–12（Day 1–60）",
      desc: "打通系統邊界、SI 單位防呆、蒸汽表內插、多變邊界功、封閉系統與發電廠開放系統五大設備（含非穩態充洩氣）。"
    },
    {
      phase: 2,
      title: "Phase 2｜熱力學第二定律、熵增原理、等熵效率與一般關係式",
      weeks: "Week 13–24（Day 61–120）",
      desc: "掌握卡諾極限、Clausius 不等式、Tds 方程式、渦輪／壓縮機等熵效率、Exergy 可用能與 Maxwell 證明題。"
    },
    {
      phase: 3,
      title: "Phase 3｜熱機學核心循環（氣體動力、台電朗肯、冷凍、濕空氣與燃燒）",
      weeks: "Week 25–38（Day 121–190）",
      desc: "攻克國營專B配分超過 60% 的 Otto/Diesel/Brayton、Rankine 再熱再生、複循環、冷凍循環、空調除濕與燃燒學。"
    },
    {
      phase: 4,
      title: "Phase 4｜經濟部國營聯招歷屆考古題橫向刷題與全真模考衝刺",
      weeks: "Week 39–50（Day 191–250）",
      desc: "按國營專B十大命題母題橫向拆解歷屆真題、訓練四步驟標準申論排版、P-v/T-s 秒畫技巧與 60 分鐘配速模考。"
    }
  ];

  // 50 週完整主題藍圖（每週 5 堂：Day 1~4 觀念推導與計算，Day 5 週五國營專B申論實戰）
  const WEEK_BLUEPRINTS = [
    // ===== PHASE 1 (Weeks 1 - 12, Days 1 - 60) =====
    {
      week: 1, phase: 1, title: "第 1 週：熱力學語言、單位防呆與純物質蒸汽表",
      focus: "系統邊界、絕對壓力、T-v 鐘罩與線性內插", simId: "phase_dome", essayId: "e01", quizPool: ["m01", "m02", "m03", "m04", "m05", "m06", "m07"],
      formulas: "$$P_{abs} = P_{atm} + P_{gage} = P_{atm} - P_{vac}, \\quad y = y_f + x\\,y_{fg}$$",
      siTrap: "查蒸汽表與代公式一律換「絕對壓力 kPa」與「絕對溫度 K」；氣液共存區內 T 與 P 綁死不算兩個獨立性質！",
      days: [
        "封閉系統 vs. 控制容積（流功 Pv 直覺）＆ 狀態公設",
        "絕對壓力、真空度、溫標與 kPa·m³ = kJ 黃金單位防呆",
        "純物質定壓加熱相變化與 T-v / P-v 蒸汽鐘罩五區判讀",
        "飽和蒸汽表「乾度 x 槓桿法則」與簡易計算機線性內插快算",
        "【週五國營專B實戰】純物質狀態判斷與剛性／定壓查表綜合申論"
      ]
    },
    {
      week: 2, phase: 1, title: "第 2 週：理想氣體方程式與移動邊界功 ∫PdV",
      focus: "R 與 Ru 換算、壓縮因子 Z、多變過程功推導", simId: "polytropic_work", essayId: "e02", quizPool: ["m04", "m08", "m09", "m10", "m44"],
      formulas: "$$P v = R T \\;\\left(R = \\frac{R_u}{M}\\right), \\quad W_b = \\int_1^2 P\\,dV = \\frac{P_2 V_2 - P_1 V_1}{1 - n}\\;(n\\neq 1)$$",
      siTrap: "等溫過程 n=1 時分母 1−n 為零，必改用 W_b = P₁V₁ ln(V₂/V₁)；真實氣體高壓低溫需檢查壓縮因子 Z = Pv/(RT)！",
      days: [
        "理想氣體狀態方程式（通用常數 Ru=8.314 與個別常數 R 換算防呆）",
        "真實氣體壓縮因子 Z 圖判讀與凡得瓦（Van der Waals）修正直覺",
        "移動邊界功 W_b = ∫PdV：定容、定壓、等溫過程 P-v 圖面積直覺",
        "多變過程（Pvⁿ = C）與線性彈簧活塞梯形面積作功推導",
        "【週五國營專B實戰】活塞汽缸含線性彈簧／止擋塊多段作功＋繪 P-v 圖"
      ]
    },
    {
      week: 3, phase: 1, title: "第 3 週：封閉系統熱力學第一定律與比熱關係",
      focus: "Q − W = ΔU、定壓自動整併 ΔH、理想氣體 cp 與 cv", simId: "polytropic_work", essayId: "e01", quizPool: ["m11", "m12", "m05", "m06"],
      formulas: "$$Q_{net} - W_{net} = \\Delta U, \\quad c_p - c_v = R, \\quad c_v = \\frac{R}{k-1}, \\quad c_p = \\frac{kR}{k-1}$$",
      siTrap: "定壓自由活塞中 ΔU + PΔV 會自動合併成 ΔH，千萬別算了 ΔH 又重複加一次邊界功 PΔV！",
      days: [
        "熱與功的路徑函數本質、正負號慣例與封閉系統能量守恆 Q − W = ΔU",
        "內能 u 與焓 h = u + Pv 的物理差異：為何定壓活塞吸熱剛好等於 ΔH？",
        "理想氣體比熱關係式（cp − cv = R、比熱比 k）推導與定比熱近似",
        "固體與不可壓縮液體的內能與焓變計算（c_p = c_v = c）",
        "【週五國營專B實戰】封閉系統含電熱絲／攪拌扇功之第一定律申論大題"
      ]
    },
    {
      week: 4, phase: 1, title: "第 4 週：開放系統（控制容積）與電廠五大穩態設備",
      focus: "質量守恆、SFEE 化簡、噴嘴 2000 倍動能陷阱", simId: "sfee_devices", essayId: "e03", quizPool: ["m01", "m13", "m14"],
      formulas: "$$\\dot{Q} - \\dot{W} = \\sum \\dot{m}_e\\left(h_e + \\frac{V_e^2}{2000} + \\frac{gz_e}{1000}\\right) - \\sum \\dot{m}_i\\left(h_i + \\frac{V_i^2}{2000} + \\frac{gz_i}{1000}\\right)$$",
      siTrap: "流速動能項 V²/2 單位是 J/kg，與比焓 h (kJ/kg) 相加減時分母一定要寫 2000！",
      days: [
        "控制容積質量守恆（ṁ = ρAV = AV/v）與穩態流動能量方程式（SFEE）推導",
        "產功與耗功心臟：蒸汽／燃氣渦輪機（Turbine）與壓縮機／給水泵功率計算",
        "動能與焓的轉換：噴嘴（Nozzle）與擴散器（Diffuser）及 2000 倍單位防呆",
        "節流閥（等焓降壓 h₁=h₂）與混合室／冷凝熱交換器能量平衡",
        "【週五國營專B實戰】台電電廠設備串聯穩態流動（渦輪＋熱交換器）歷屆申論"
      ]
    },
    {
      week: 5, phase: 1, title: "第 5 週：純物質封閉系統多段過程深度特訓",
      focus: "止擋塊 Stops、卡住浮起兩段式加熱／冷卻", simId: "phase_dome", essayId: "e01", quizPool: ["m02", "m05", "m06", "m11"],
      formulas: "$$W_{13} = W_{12,\\text{定容}(=0)} + P_{lift}(V_3 - V_2), \\quad Q_{13} = m(u_3 - u_1) + W_{13}$$",
      siTrap: "遇到止擋塊務必先檢查「碰到／離開止擋瞬間的比容 v₂」究竟在鐘罩內還是已進入過熱區！",
      days: [
        "剛性密閉容器（v = const）加熱升壓與冷卻凝結之鐘罩軌跡判讀",
        "底部止擋塊（先定容升壓、後定壓膨脹）水蒸汽兩段加熱完整拆解",
        "頂部止擋塊（先定壓膨脹、後定容升壓）與雙室隔板抽除水蒸汽平衡",
        "含線性彈簧之水蒸汽活塞汽缸（試誤／查表聯立）解題策略",
        "【週五國營專B實戰】水蒸汽兩段式止擋塊過程計算與標準 P-v 圖繪製"
      ]
    },
    {
      week: 6, phase: 1, title: "第 6 週：理想氣體封閉系統多段循環與氣體定律綜合",
      focus: "三過程封閉小循環、淨功＝淨熱檢核", simId: "polytropic_work", essayId: "e02", quizPool: ["m08", "m09", "m10", "m12"],
      formulas: "$$\\oint \\delta Q = \\oint \\delta W = W_{net}, \\quad Q_{12} = m c_v(T_2 - T_1) + W_{12}$$",
      siTrap: "多變過程熱傳千萬別直接代 Q = m·cv·ΔT！必先算 ΔU 與 W_b 再由 Q = ΔU + W_b 求得！",
      days: [
        "理想氣體定容、定壓、等溫、絕熱四種基本過程之 Q、W、ΔU、ΔH 總表推導",
        "理想氣體多變過程熱傳公式 Q = m·c_n·ΔT 與多變比熱 c_n 物理意義",
        "由定容＋定壓＋等溫組成的封閉三過程熱力循環逐段表格法（Table Method）",
        "雙室理想氣體隔板導熱 vs. 絕熱自由膨脹（Free Expansion W=0）辨析",
        "【週五國營專B實戰】理想氣體三過程封閉循環淨功、吸熱與熱效率計算"
      ]
    },
    {
      week: 7, phase: 1, title: "第 7 週：開放系統進階——管路壓降、多股流混合與電廠熱平衡",
      focus: "除氧器混合、冷凝器冷卻水溫升計算", simId: "sfee_devices", essayId: "e03", quizPool: ["m01", "m13", "m14"],
      formulas: "$$\\dot{m}_{steam}(h_{in} - h_{out}) = \\dot{m}_{cw} c_{p,w}(T_{cw,out} - T_{cw,in})$$",
      siTrap: "列表面式熱交換器能量平衡時，冷熱流體不混合，各自流量不同，務必寫清楚 ṁ_hot Δh_hot = ṁ_cold Δh_cold！",
      days: [
        "表面式熱交換器（冷凝器／油冷卻器）冷熱流體質量流率比與溫升計算",
        "直接接觸式混合室（台電除氧器／開放式飼水加熱器）多股流能量守恆",
        "水泵與風機揚程、容積流率與軸功率換算（液體不可壓縮 Δh ≈ vΔP + cΔT）",
        "管路摩擦損失、閥門節流閃發蒸汽（Flash Chamber）相分離計算",
        "【週五國營專B實戰】電廠冷凝器海水冷卻流量與閃發室蒸汽比例申論題"
      ]
    },
    {
      week: 8, phase: 1, title: "第 8 週：非穩態（暫態）控制容積——剛性鋼瓶充氣與洩氣",
      focus: "Unsteady-Flow Energy Equation、真空瓶充氣 T₂ = k·T_L", simId: "system_pressure", essayId: "e04", quizPool: ["m15", "m08", "m12"],
      formulas: "$$Q - W + m_{in} h_{in} - m_{out} h_{out} = m_2 u_2 - m_1 u_1$$",
      siTrap: "非穩態鋼瓶最致命錯誤：把流進來的管路氣體誤寫成 u_in（正解必為 h_in = cp·T_in），或把瓶內氣體誤寫成 h₂（正解必為 u₂ = cv·T₂）！",
      days: [
        "非穩態控制容積質量與能量守恆（Uniform-Flow Process）嚴格推導",
        "高壓主管路對「絕熱真空鋼瓶」充氣：三行證出秒殺結論 T₂ = k·T_line",
        "高壓主管路對「已有殘氣鋼瓶」充氣與充至定溫之熱傳量計算",
        "高壓鋼瓶絕熱洩氣（Discharging）：留在瓶內氣體經歷等熵膨脹求終溫",
        "【週五國營專B實戰】高壓空氣儲氣槽充氣與壓力鍋排汽非穩態申論大題"
      ]
    },
    {
      week: 9, phase: 1, title: "第 9 週：純物質非穩態充洩氣與壓力鍋問題",
      focus: "蒸汽鋼瓶充氣查表、壓力鍋定壓排汽", simId: "phase_dome", essayId: "e04", quizPool: ["m05", "m06", "m15"],
      formulas: "$$m_{out} h_{g,\\text{排汽}} = m_1 u_1 - m_2 u_2 + Q_{in}$$",
      siTrap: "水蒸汽充入真空瓶絕不能代 T₂ = k·T₁（水蒸汽不是理想氣體！），必須由 u₂ = h_line 搭配 P₂ 查蒸汽表！",
      days: [
        "過熱水蒸汽主管路充入絕熱真空剛性槽：u₂ = h_line 查表實戰",
        "壓力鍋安全閥定壓排汽問題：排出的永遠是頂部飽和蒸汽 h_g！",
        "裝有移動活塞之汽缸連接供氣管路（定壓充氣過程）能量分析",
        "封閉系統 vs. 非穩態開放系統兩種取法在同一充氣題的等價驗證",
        "【週五國營專B實戰】水蒸汽儲槽充氣與壓力鍋排汽查表計算申論題"
      ]
    },
    {
      week: 10, phase: 1, title: "第 10 週：變比熱理想氣體與空氣表（Air Table）查表技巧",
      focus: "u(T) 與 h(T) 積分、相對壓力 Pr 與相對比容 vr 預習", simId: "polytropic_work", essayId: "e02", quizPool: ["m08", "m10", "m12"],
      formulas: "$$\\Delta u = \\int_{T_1}^{T_2} c_v(T)\\,dT, \\quad \\Delta h = \\int_{T_1}^{T_2} c_p(T)\\,dT \\approx c_{p,avg}(T_2 - T_1)$$",
      siTrap: "溫差超過 500 K（例如燃氣輪機燃燒室）時比熱隨溫度上升明顯，題目若附空氣表須優先查 h(T)，否則用平均溫度比熱 c_p,avg！",
      days: [
        "分子自由度與氣體比熱隨溫度變化的微觀物理原因（單原子 vs 雙原子）",
        "多項式比熱 cp(T) = a + bT 的積分作功與熱傳計算",
        "理想氣體空氣表（Ideal-Gas Properties of Air）結構與平均比熱選取",
        "壓縮液體近似公式：h(T, P) ≈ h_f(T) + v_f(T)[P − P_sat(T)] 精確修正",
        "【週五國營專B實戰】高溫氣體多項式比熱積分與精確泵功修正計算題"
      ]
    },
    {
      week: 11, phase: 1, title: "第 11 週：Phase 1 易錯陷阱大掃蕩與單位制轉換特訓",
      focus: "工程制 kgf/cm²、kcal、USRT、馬力 PS/HP 與 SI 制轉換", simId: "system_pressure", essayId: "e03", quizPool: ["m03", "m04", "m13", "m35"],
      formulas: "$$1\\text{ bar}=100\\text{ kPa}, \\; 1\\text{ kgf/cm}^2=98.07\\text{ kPa}, \\; 1\\text{ kcal}=4.184\\text{ kJ}, \\; 1\\text{ USRT}=3.517\\text{ kW}$$",
      siTrap: "老考古題偶爾給 kgf/cm² 或 kcal/kg，第一步先在考卷最上方全數轉成 kPa 與 kJ/kg，後面完全照 SI 公式走絕不出錯！",
      days: [
        "老國營考古題常見公制工程單位（kgf/cm²、kcal、PS、HP）轉 SI 制速查",
        "第一定律正負號防呆：Win/Wout 與 Qin/Qout 直覺能量流向寫法（Ein = Eout）",
        "P-v 圖與 T-v 圖鐘罩手繪特訓：等壓線與等溫線斜率與轉折點規範",
        "Phase 1 四大題型（查表、多變功、SFEE、非穩態充氣）審題關鍵字雷達",
        "【週五國營專B實戰】含舊制單位換算之複合設備穩態流動申論模擬"
      ]
    },
    {
      week: 12, phase: 1, title: "第 12 週：【Phase 1 季考驗收週】熱力學第一定律全範圍總複習",
      focus: "Day 1–60 總檢核與申論四步驟限時演練", simId: "sfee_devices", essayId: "e04", quizPool: ["m02", "m07", "m10", "m11", "m13", "m15"],
      formulas: "$$E_{in} - E_{out} = \\Delta E_{system} \\quad (\\text{封閉、穩態、非穩態萬用母式})$$",
      siTrap: "考場拿到第一定律大題先問自己三個問題：① 封閉還是開放？② 穩態還是充洩氣？③ 純物質查表還是理想氣體 Pv=RT？",
      days: [
        "Phase 1 公式默寫清單（一）：純物質槓桿法則、理想氣體與多變邊界功",
        "Phase 1 公式默寫清單（二）：封閉第一定律、五大穩態設備與非穩態充氣",
        "易混淆觀念對決：ΔU vs ΔH、∫PdV vs −∫vdP、等溫 vs 絕熱",
        "第一季錯題清零與計算機按鍵配速訓練",
        "【Phase 1 滿季大考】限時 50 分鐘完成兩題國營專B第一定律綜合申論"
      ]
    },

    // ===== PHASE 2 (Weeks 13 - 24, Days 61 - 120) =====
    {
      week: 13, phase: 2, title: "第 13 週：熱力學第二定律、熱機、冷凍機與熱泵",
      focus: "Kelvin-Planck 與 Clausius 等價證明、PMM2 永動機判別", simId: "rankine_cycle", essayId: "e05", quizPool: ["m16", "m17", "m18"],
      formulas: "$$\\eta_{th} = \\frac{W_{net}}{Q_H} = 1 - \\frac{Q_L}{Q_H}, \\quad COP_R = \\frac{Q_L}{W_{in}}, \\quad COP_{HP} = \\frac{Q_H}{W_{in}} = COP_R + 1$$",
      siTrap: "熱效率 η 與 COP 定義永遠是「我們想要的收穫 ÷ 我們付出的代價」；且不論可逆與否 COP_HP = COP_R + 1 恆成立！",
      days: [
        "為何第一定律不夠用？自發過程方向性與熱儲（Thermal Energy Reservoir）",
        "熱機（Heat Engine）熱效率定義與 Kelvin-Planck 第二定律敘述",
        "冷凍機與熱泵性能係數（COP_R、COP_HP）及 Clausius 敘述",
        "證明違反 Kelvin-Planck 必同時違反 Clausius（國營觀念申論常客！）",
        "【週五國營專B實戰】第二定律雙敘述等價證明與熱泵供暖耗電計算"
      ]
    },
    {
      week: 14, phase: 2, title: "第 14 週：可逆過程、卡諾循環與卡諾熱力學溫標",
      focus: "四大不可逆來源、卡諾定理、串聯卡諾熱機", simId: "gas_cycles", essayId: "e05", quizPool: ["m17", "m18", "m47"],
      formulas: "$$\\left(\\frac{Q_H}{Q_L}\\right)_{rev} = \\frac{T_H}{T_L}, \\quad \\eta_{th,Carnot} = 1 - \\frac{T_L}{T_H}, \\quad COP_{R,Carnot} = \\frac{T_L}{T_H - T_L}$$",
      siTrap: "代卡諾公式前沒把 °C 加 273.15 換成 K，是閱卷老師一秒劃掉整題的最常見失誤！",
      days: [
        "可逆過程 vs. 四大不可逆因素（摩擦、有限溫差傳熱、自由膨脹、混合）",
        "卡諾循環（兩個等溫＋兩個絕熱可逆過程）與卡諾兩大定理證明",
        "熱力學絕對溫標（Kelvin Scale）定義與卡諾熱機／冷凍機效率極限",
        "卡諾熱機串聯（等效率幾何平均 √(T_H·T_L) vs 等功算術平均）與複合系統",
        "【週五國營專B實戰】卡諾熱機驅動卡諾冷凍機複合系統與專利真偽鑑別題"
      ]
    },
    {
      week: 15, phase: 2, title: "第 15 週：克勞修斯不等式與「熵 Entropy」的誕生",
      focus: "∮ δQ/T ≤ 0、dS = (δQ/T)_int,rev、熵增原理 S_gen ≥ 0", simId: "rankine_cycle", essayId: "e07", quizPool: ["m19", "m43", "m45"],
      formulas: "$$\\oint \\frac{\\delta Q}{T} \\le 0, \\quad dS = \\left(\\frac{\\delta Q}{T}\\right)_{int,rev}, \\quad S_{gen} = \\Delta S_{sys} + \\Delta S_{surr} \\ge 0$$",
      siTrap: "封閉系統向外放熱時 ΔS_sys 可以是負的！只有「孤立系統（系統＋環境總和）」的總熵增 S_gen 才永遠大於等於 0！",
      days: [
        "克勞修斯不等式（Clausius Inequality ∮ δQ/T ≤ 0）嚴格推導與物理意義",
        "熵（Entropy）狀態性質定義與內部可逆等溫傳熱 ΔS = Q / T_b",
        "熵增原理（Increase of Entropy Principle）與孤立系統 S_gen ≥ 0 判準",
        "T-s 圖下面積的物理意義：內部可逆過程 Q_int,rev = ∫ T dS（對照 P-v 圖功面積！）",
        "【週五國營專B實戰】有限溫差熱傳牆與熱機循環之克勞修斯不等式檢驗題"
      ]
    },
    {
      week: 16, phase: 2, title: "第 16 週：純物質、固液體與理想氣體的熵變計算",
      focus: "兩大 Tds 方程式、液體 c·ln(T₂/T₁)、理想氣體雙熵變式", simId: "phase_dome", essayId: "e07", quizPool: ["m20", "m21", "m43"],
      formulas: "$$T\\,ds = du + P\\,dv, \\quad T\\,ds = dh - v\\,dP, \\quad \\Delta s_{IG} = c_p\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}$$",
      siTrap: "記熟理想氣體熵變正負號：搭 cv 是「加 R ln(v₂/v₁)」，搭 cp 是「減 R ln(P₂/P₁)」，正負號寫反直接扣光！",
      days: [
        "純物質蒸汽表查熵 s = s_f + x·s_fg 與等熵膨脹（s₂ = s₁）反求出口乾度 x₂",
        "熱力學最重要的兩條恆等式：第一與第二 Tds（Gibbs）方程式推導",
        "固體與不可壓縮液體熵變 Δs = c·ln(T₂/T₁) 與冷熱流體絕熱混合熵增",
        "理想氣體熵變兩大公式推導與等熵關係式（Tv^{k−1}=C, TP^{(1−k)/k}=C, Pv^k=C）",
        "【週五國營專B實戰】高溫金屬鍛件投入絕熱油槽之平衡終溫與總熵增申論"
      ]
    },
    {
      week: 17, phase: 2, title: "第 17 週：開放系統可逆穩態功 −∫vdP 與多段壓縮中間冷卻",
      focus: "為何壓縮液體比壓縮氣體省功百倍、最佳中間壓 √(P₁P₂)", simId: "sfee_devices", essayId: "e16", quizPool: ["m23", "m42"],
      formulas: "$$w_{rev} = -\\int_1^2 v\\,dP - \\Delta ke - \\Delta pe, \\quad P_{x,opt} = \\sqrt{P_1 P_2}$$",
      siTrap: "封閉系統邊界功是 ∫Pdv（往橫軸投影），開放系統穩態軸功是 −∫vdP（往縱軸投影），考場千萬別混用！",
      days: [
        "由 Tds = dh − vdP 推導穩態可逆軸功 w_rev = −∫vdP 與給水泵功 v(P₂−P₁)",
        "氣體壓縮機三種過程耗功比較：等熵壓縮 > 多變壓縮 > 等溫壓縮（最小耗功！）",
        "兩段壓縮含等壓中間冷卻（Intercooling）：微分證明最佳中間壓 Px = √(P₁P₂)",
        "白努力方程式（Bernoulli Equation）實為不可壓縮無功穩態可逆流特例證明",
        "【週五國營專B實戰】兩段式空氣壓縮機最佳中間壓力證明與省功百分比計算"
      ]
    },
    {
      week: 18, phase: 2, title: "第 18 週：絕熱元件等熵效率（渦輪機、壓縮機、泵、噴嘴）",
      focus: "η_T、η_C、η_P、η_N 定義與 T-s 圖實虛線規範", simId: "rankine_cycle", essayId: "e06", quizPool: ["m22", "m41"],
      formulas: "$$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}, \\quad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}, \\quad \\eta_N = \\frac{V_{2a}^2}{V_{2s}^2}$$",
      siTrap: "在 T-s 圖上，不論是渦輪膨脹還是壓縮機壓縮，絕熱不可逆實際出口點 2a 永遠要往「右邊（熵增加 s_2a > s_2s）」畫虛線！",
      days: [
        "絕熱渦輪機等熵效率 η_T（產功元件：實際功在分子）與蒸汽／空氣雙案例",
        "絕熱壓縮機與給水泵等熵效率 η_C, η_P（耗功元件：等熵功在分子！）",
        "絕熱噴嘴等熵效率 η_N = V₂a² / V₂s² 與實際出口溫度計算",
        "控制容積熵平衡方程式：Ṡ_gen = ∑ṁ_e s_e − ∑ṁ_i s_i − ∑(Q̇_k / T_k) ≥ 0",
        "【週五國營專B實戰】空氣壓縮機等熵效率、實際功率與熵增率綜合申論"
      ]
    },
    {
      week: 19, phase: 2, title: "第 19 週：可用能（Exergy / Availability）與不可逆損失功",
      focus: "環境死態 Dead State、最大可用功、Gouy-Stodola 定理 I = T₀·S_gen", simId: "rankine_cycle", essayId: "e07", quizPool: ["m24", "m43"],
      formulas: "$$W_{rev} - W_u = I = T_0 S_{gen}, \\quad \\psi = (h - h_0) - T_0(s - s_0) + \\frac{V^2}{2000} + \\frac{gz}{1000}$$",
      siTrap: "封閉系統可用能 φ 含大氣排擠功項 (u − u₀) + P₀(v − v₀) − T₀(s − s₀)；開放流動可用能 ψ 則是 (h − h₀) − T₀(s − s₀)！",
      days: [
        "可用能（Exergy）核心直覺、環境死態（T₀, P₀）與可逆功 W_rev vs 有用功 W_u",
        "Gouy-Stodola 定理（不可逆性 I = T₀·S_gen）推導與有限熱容物體最大回收功",
        "封閉系統非流動可用能 φ 與開放系統流動可用能（Flow Exergy ψ）計算",
        "第二定律效率（Exergy Efficiency η_II）：為何電熱水器 η_I=100% 但 η_II 極低？",
        "【週五國營專B實戰】汽輪機或熱交換器之可用能破壞率與第二定律效率申論"
      ]
    },
    {
      week: 20, phase: 2, title: "第 20 週：熱力學一般微分關係式與 Maxwell 四大關係式",
      focus: "u, h, a, g 四大位能與 Maxwell 關係式推導記憶法", simId: "phase_dome", essayId: "e08", quizPool: ["m25", "m48"],
      formulas: "$$du = Tds - Pdv, \\; dh = Tds + vdP, \\; da = -sdT - Pdv, \\; dg = -sdT + vdP$$",
      siTrap: "不用死背四條 Maxwell 正負號！考場花 20 秒寫出 du, dh, da, dg 四行全微分，用混合偏導數相等現場推，準確率 100%！",
      days: [
        "偏微分連鎖律與循環關係式（Cyclic Relation：(∂x/∂y)_z (∂y/∂z)_x (∂z/∂x)_y = −1）",
        "四大熱力位能（內能 u、焓 h、Helmholtz a、Gibbs g）與 Maxwell 四大關係式推導",
        "相變化克勞佩龍方程式（Clapeyron Equation）與 Clausius-Clapeyron 低壓近似式",
        "內能 du 與焓 dh 之一般微分展開式（證明理想氣體 u 與 h 僅為溫度函數！）",
        "【週五國營專B實戰】Maxwell 關係式推導與證明 (∂u/∂v)_T = T(∂P/∂T)_v − P"
      ]
    },
    {
      week: 21, phase: 2, title: "第 21 週：比熱差一般式、焦耳—湯姆森係數與真實氣體焓熵修正",
      focus: "cp − cv = vTβ²/α、Joule-Thomson 反轉曲線 μ_JT", simId: "sfee_devices", essayId: "e08", quizPool: ["m25", "m48", "m14"],
      formulas: "$$c_p - c_v = -T\\left(\\frac{\\partial v}{\\partial T}\\right)_P^2 \\left(\\frac{\\partial P}{\\partial v}\\right)_T = \\frac{v T \\beta^2}{\\kappa_T}, \\quad \\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_h$$",
      siTrap: "因為等溫壓縮率 κ_T > 0 且 β² ≥ 0，所以任何物質 cp 永遠大於或等於 cv（水在 4°C 密度最大 β=0 時 cp = cv）！",
      days: [
        "一般物質比熱差公式 cp − cv = vTβ²/κ_T 推導（體膨脹係數 β 與等溫壓縮率 κ_T）",
        "焦耳—湯姆森係數 μ_JT = (∂T/∂P)_h 推導、反轉溫度與氣體節流液化條件",
        "凡得瓦（Van der Waals）氣體之內能變化 Δu 與比熱差推導",
        "音速一般熱力定義 c² = (∂P/∂ρ)_s 與理想氣體音速 c = √(kRT) 推導（R=287 J/kg·K！）",
        "【週五國營專B實戰】Clapeyron 汽化潛熱推算與焦耳湯姆森係數證明綜合題"
      ]
    },
    {
      week: 22, phase: 2, title: "第 22 週：變比熱空氣表等熵查表法（Pr 與 vr）與多元件熵平衡",
      focus: "s°(T) 標準熵、Pr2/Pr1 = P2/P1、vr2/vr1 = v2/v1", simId: "gas_cycles", essayId: "e06", quizPool: ["m20", "m21", "m22"],
      formulas: "$$s_2 - s_1 = s^\\circ(T_2) - s^\\circ(T_1) - R\\ln\\frac{P_2}{P_1}, \\quad \\left(\\frac{P_2}{P_1}\\right)_{s=c} = \\frac{P_{r2}}{P_{r1}}, \\quad \\left(\\frac{v_2}{v_1}\\right)_{s=c} = \\frac{v_{r2}}{v_{r1}}$$",
      siTrap: "相對壓力 Pr 與相對比容 vr 只能用在「理想氣體等熵過程（s=const）」！非等熵過程千萬不能代 Pr2/Pr1 = P2/P1！",
      days: [
        "變比熱理想氣體標準熵函數 s°(T) 與任意過程精確熵變計算",
        "相對壓力 Pr 與相對比容 vr 的推導與渦輪／內燃機等熵查表實戰",
        "多股流絕熱混合室（冷熱水或蒸汽混合）之熵增率 Ṡ_gen 檢驗（證明過程可行性）",
        "雙室隔板抽除（同種氣體 vs 異種氣體 Gibbs 混合悖論預習）熵增對比",
        "【週五國營專B實戰】變比熱空氣表 Pr 查表求渦輪機等熵效率與不可逆損失"
      ]
    },
    {
      week: 23, phase: 2, title: "第 23 週：Phase 2 證明題與計算題雙軌強化週",
      focus: "國營專B第二定律五大必背證明題默寫", simId: "rankine_cycle", essayId: "e08", quizPool: ["m16", "m19", "m23", "m24", "m25"],
      formulas: "$$S_{gen} = \\Delta S_{sys} - \\sum \\frac{Q_k}{T_k} \\ge 0, \\quad I = T_0 S_{gen}$$",
      siTrap: "寫熱傳熵流 Q_k / T_k 時，分母 T_k 必須是「邊界或熱儲的絕對溫度」：若取包含溫差牆在內的擴大邊界，T_k 就是外圍環境溫度 T₀！",
      days: [
        "必背證明 ①：卡諾第一與第二定理反證法標準四段式寫法",
        "必背證明 ②：由 Tds 推導開放系統可逆功 −∫vdP 與兩段壓縮最佳中間壓",
        "必背證明 ③：四大 Maxwell 關係式與 Clapeyron 相變斜率式",
        "系統邊界選取藝術：內部不可逆 vs 外部熱傳不可逆在 S_gen 中的拆解",
        "【週五國營專B實戰】有限熱容熱源驅動可逆熱機最大功與證明雙合一大題"
      ]
    },
    {
      week: 24, phase: 2, title: "第 24 週：【Phase 2 半年期中考週】第一＋第二定律跨章節總驗收",
      focus: "Day 1–120 半年里程碑模擬考", simId: "rankine_cycle", essayId: "e06", quizPool: ["m17", "m20", "m22", "m24", "m42", "m47"],
      formulas: "$$\\eta_{I}, \\; \\eta_{II}, \\; \\eta_{isentropic} \\text{ 三種效率定義完全辨析}$$",
      siTrap: "考場看清題目問哪一種效率：① 循環熱效率 η_th = W_net/Q_in；② 元件等熵效率 η_T = w_a/w_s；③ 第二定律效率 η_II = W_u/W_rev！",
      days: [
        "熱力學三大效率（第一定律熱效率、元件等熵效率、第二定律可用能效率）總整理",
        "封閉與開放系統「第一定律＋熵平衡」聯立解題標準模板",
        "T-s 圖繪圖特訓：等容線比等壓線更陡峭（斜率 T/cv > T/cp）證明與作圖",
        "上半年錯題本總複習與常數記憶快篩",
        "【半年期中全真模考】限時 60 分鐘挑戰三題國營專B第一、二定律申論題"
      ]
    },

    // ===== PHASE 3 (Weeks 25 - 38, Days 121 - 190) =====
    {
      week: 25, phase: 3, title: "第 25 週：氣體動力循環導論與奧圖循環（Otto Cycle）",
      focus: "空氣標準假設、往復引擎幾何（壓縮比 r、MEP）、Otto 效率推導", simId: "gas_cycles", essayId: "e09", quizPool: ["m26", "m28", "m21"],
      formulas: "$$r = \\frac{V_{max}}{V_{min}} = \\frac{v_1}{v_2}, \\quad \\eta_{th,Otto} = 1 - \\frac{1}{r^{k-1}}, \\quad \\text{MEP} = \\frac{w_{net}}{v_1 - v_2}$$",
      siTrap: "Otto 循環吸熱與排熱皆為「定容過程」，算 q_in 與 q_out 必須乘定容比熱 c_v（0.718），誤乘 c_p（1.005）會差 40%！",
      days: [
        "空氣標準循環（Air-Standard Assumptions）與冷空氣標準假設、行程與餘隙容積",
        "平均有效壓力（MEP）物理意義與引擎排氣量功率換算（二行程 vs 四行程除以 2！）",
        "四行程汽油機奧圖循環（Otto Cycle）P-v / T-s 圖與熱效率 η = 1 − 1/r^{k−1} 推導",
        "汽油機壓縮比上限（抗爆震辛烷值限制）與比熱比 k 對效率的影響",
        "【週五國營專B實戰】Otto 循環四點狀態、最高溫壓、熱效率與 MEP 完整申論"
      ]
    },
    {
      week: 26, phase: 3, title: "第 26 週：迪塞爾循環（Diesel）、雙循環（Dual）與內燃機三大比較",
      focus: "截斷比 r_c、壓力比 r_p、同壓縮比 vs 同最高壓效率比較", simId: "gas_cycles", essayId: "e10", quizPool: ["m27", "m26", "m28"],
      formulas: "$$\\eta_{th,Diesel} = 1 - \\frac{1}{r^{k-1}}\\left[\\frac{r_c^k - 1}{k(r_c - 1)}\\right], \\quad r_c = \\frac{v_3}{v_2}$$",
      siTrap: "Diesel 循環 2→3 是定壓吸熱（用 cp），4→1 是定容排熱（用 cv），且 3→4 等熵膨脹比是 r / r_c 而非 r！",
      days: [
        "柴油引擎迪塞爾循環（Diesel Cycle）定壓噴油燃燒、截斷比 r_c 與熱效率公式推導",
        "現代高速柴油機模型——雙循環（Dual / Sabathe Cycle：部分定容＋部分定壓吸熱）",
        "國營必考觀念作圖題：同壓縮比（Otto > Dual > Diesel）vs 同最高壓力（Diesel > Dual > Otto）T-s 圖證明",
        "四行程引擎輸出制動功率：Ẇ = w_net · ṁ 或 MEP · V_d · (RPM / 120) 轉速除數防呆！",
        "【週五國營專B實戰】Diesel 與 Dual 循環各點溫度、膨脹比與輸出馬力申論題"
      ]
    },
    {
      week: 27, phase: 3, title: "第 27 週：史特靈（Stirling）、艾瑞克森（Ericsson）與布雷頓循環基礎",
      focus: "完全再生達卡諾效率、燃氣渦輪機 Brayton 壓比公式與最佳壓比", simId: "gas_cycles", essayId: "e12", quizPool: ["m29", "m31"],
      formulas: "$$\\eta_{th,Brayton} = 1 - \\frac{1}{r_p^{(k-1)/k}}, \\quad r_{p,opt(w_{max})} = \\left(\\frac{T_{max}}{T_{min}}\\right)^{\\frac{k}{2(k-1)}}$$",
      siTrap: "區分清楚：Otto 效率用的是『體積壓縮比 r = V₁/V₂』次方 (k−1)；Brayton 效率用的是『壓力比 r_p = P₂/P₁』次方 (k−1)/k！",
      days: [
        "外燃機與內部再生概念：Stirling（定容再生）與 Ericsson（定壓再生）達卡諾效率證明",
        "台電燃氣渦輪機心臟——布雷頓循環（Brayton Cycle）開式與閉式模型及 η_th 推導",
        "回功比（Back Work Ratio = w_C / w_T）為何燃氣輪機高達 40~60% 而汽力廠僅 1%？",
        "微積分推導 Brayton 固定 (T_min, T_max) 下最大淨功條件 T₂ = T₄ = √(T_min·T_max)",
        "【週五國營專B實戰】Brayton 最大淨功最佳壓比推導證明與數值計算大題"
      ]
    },
    {
      week: 28, phase: 3, title: "第 28 週：進階布雷頓循環（不可逆效率、再生器、中間冷卻與再熱）",
      focus: "再生器效能 ε、多段壓縮＋多段膨脹趨近 Ericsson 循環", simId: "gas_cycles", essayId: "e11", quizPool: ["m30", "m22", "m42"],
      formulas: "$$\\varepsilon = \\frac{h_5 - h_{2a}}{h_{4a} - h_{2a}} \\approx \\frac{T_5 - T_{2a}}{T_{4a} - T_{2a}}, \\quad \\eta_{th,regen,ideal} = 1 - \\left(\\frac{T_1}{T_3}\\right) r_p^{(k-1)/k}$$",
      siTrap: "單獨加「中間冷卻」或「再熱」會增加淨功，但若不搭配「再生器（Regenerator）」，平均吸熱溫度下降反而會使熱效率降低！",
      days: [
        "含壓縮機 η_C 與渦輪機 η_T 不可逆損失之實際布雷頓循環與壓降影響",
        "再生布雷頓循環（Regenerative Brayton）：再生器效能 ε 與高壓比失效邊界（T₂ > T₄）",
        "具中間冷卻（Intercooling）、再熱（Reheating）與再生三合一之燃氣渦輪機組",
        "航空噴射推進循環（Turbojet Engine）：渦輪功恰等於壓縮機功（w_T = w_C），剩餘焓降全入噴嘴產生推力！",
        "【週五國營專B實戰】含 η_C、η_T 與再生器效能 ε 之台電燃氣渦輪機組申論大題"
      ]
    },
    {
      week: 29, phase: 3, title: "第 29 週：台電汽力發電廠核心——基本朗肯循環（Rankine Cycle）",
      focus: "為何不用卡諾濕蒸汽循環、四大元件能量平衡、參數調校影響", simId: "rankine_cycle", essayId: "e13", quizPool: ["m32", "m22", "m23"],
      formulas: "$$w_p \\approx v_1(P_2 - P_1), \\; q_{in} = h_3 - h_2, \\; w_T = h_3 - h_4, \\; \\eta_{th} = \\frac{w_T - w_p}{q_{in}}$$",
      siTrap: "算朗肯循環千萬別偷懶忽略給水泵功 w_p（高壓鍋爐 10~15 MPa 時 w_p 高達 10~15 kJ/kg，漏算 h₂ = h₁ + w_p 會被扣步驟分）！",
      days: [
        "卡諾蒸汽循環的兩大工程死穴（濕蒸汽壓縮液擊、臨界溫限）與朗肯循環的誕生",
        "理想朗肯循環 1-2-3-4 四點查表標準SOP與熱耗率（Heat Rate = 3600 / η_th kJ/kWh）",
        "三大參數調校（降冷凝壓、升過熱溫、升鍋爐壓）對效率與排汽乾度 x₄ 的影響及超臨界機組",
        "實際朗肯循環：考慮給水泵等熵效率 η_P 與汽輪機等熵效率 η_T 之修正與 T-s 虛線作圖",
        "【週五國營專B實戰】實際蒸汽朗肯循環（含 η_P, η_T）功率、效率與冷卻水流量計算"
      ]
    },
    {
      week: 30, phase: 3, title: "第 30 週：再熱朗肯循環（Reheat）與再生朗肯循環（Regenerative FWH）",
      focus: "高／低壓渦輪再熱、開放式（Open）與封閉式（Closed）飼水加熱器", simId: "rankine_cycle", essayId: "e14", quizPool: ["m32", "m33"],
      formulas: "$$q_{in,reheat} = (h_3 - h_2) + (h_5 - h_4), \\quad y_{open} = \\frac{h_3 - h_2}{h_6 - h_2}$$",
      siTrap: "封閉式飼水加熱器（Closed FWH）冷熱流體不接觸：凝結疏水經疏水閥（Steam Trap 等焓節流 h_d = h_f）排回低壓側，或者由疏水泵打入高壓側，兩種接法流量分率完全不同，務必先畫流程圖！",
      days: [
        "再熱朗肯循環（Reheat Rankine）：解決高壓機組末級葉片水滴侵蝕（x > 88%）與雙段吸熱計算",
        "再生朗肯循環（一）：開放式飼水加熱器（Open FWH / 除氧器）抽汽分率 y 與雙泵配置",
        "再生朗肯循環（二）：封閉式飼水加熱器（Closed FWH）疏水後排節流 vs 疏水前打泵混合",
        "台電大型火力機組「再熱＋多級再生」複合流程圖拆解與各段質量流率標記技巧",
        "【週五國營專B實戰】台電再熱／開放式飼水加熱器再生朗肯循環歷屆王牌申論題"
      ]
    },
    {
      week: 31, phase: 3, title: "第 31 週：汽電共生（Cogeneration）與燃氣—汽力複循環（Combined Cycle）",
      focus: "利用因數 Utilization Factor ε_u、廢熱回收鍋爐 HRSG 耦合", simId: "rankine_cycle", essayId: "e20", quizPool: ["m40", "m33"],
      formulas: "$$\\varepsilon_u = \\frac{\\dot{W}_{net} + \\dot{Q}_p}{\\dot{Q}_{in}}, \\quad \\dot{m}_g(h_4 - h_5) = \\dot{m}_s(h_c - h_b), \\quad \\eta_{cc} = \\frac{\\dot{W}_{gas} + \\dot{W}_{steam}}{\\dot{Q}_{in}}$$",
      siTrap: "複循環（Combined Cycle）的總效率公式：若兩循環熱效率為 η_B 與 η_R，且廢熱全回收時 η_cc = η_B + η_R − η_B·η_R（絕不是直接相加！）",
      days: [
        "汽電共生（Cogeneration）製程供熱 Q̇_p、節流減壓閥並聯與能源利用因數 ε_u",
        "台電大潭／通霄主力：燃氣—汽力複循環（Brayton-Rankine Combined Cycle）架構",
        "廢熱回收鍋爐（HRSG）能量平衡、窄點溫差（Pinch Point）與氣水質量流率比",
        "證明理想耦合複循環效率公式 η_cc = η_Brayton + η_Rankine(1 − η_Brayton)",
        "【週五國營專B實戰】台電燃氣—汽力複循環發電廠 HRSG 流率與總熱效率壓軸大題"
      ]
    },
    {
      week: 32, phase: 3, title: "第 32 週：蒸汽壓縮冷凍循環、熱泵與進階冷凍系統",
      focus: "逆卡諾限制、標準蒸汽壓縮 4 點查表、多段壓縮閃發室與吸收式冷凍", simId: "sfee_devices", essayId: "e15", quizPool: ["m34", "m35", "m18"],
      formulas: "$$q_L = h_1 - h_4\\;(h_4=h_3), \\quad w_C = h_2 - h_1, \\quad COP_R = \\frac{h_1 - h_4}{h_2 - h_1}$$",
      siTrap: "蒸發器出口過熱（防止液擊）與冷凝器出口過冷（Subcooling 降低 h₃=h₄ 提升冷凍能力 q_L）在 P-h 圖（莫里爾圖）與 T-s 圖上的位置務必畫對！",
      days: [
        "逆卡諾冷凍循環 vs 理想／實際蒸汽壓縮冷凍循環（T-s 圖與 P-h 莫里爾圖雙圖對照）",
        "過冷度（Subcooling）與過熱度（Superheating）對冷凍能力 q_L 與 COP 的影響計算",
        "複疊式（Cascade）超低溫冷凍與含閃發室（Flash Chamber）之兩段壓縮冷凍系統",
        "燃氣逆布雷頓空氣冷凍循環（飛機空調）與吸收式冷凍（太陽能／廢熱驅動）原理",
        "【週五國營專B實戰】R-134a 冷凍冰水機組冷媒流率、壓縮機功率與 COP 申論大題"
      ]
    },
    {
      week: 33, phase: 3, title: "第 33 週：理想氣體混合物（Gas Mixtures）",
      focus: "莫耳分率 y_i vs 質量分率 mf_i、Dalton 分壓與 Amagat 分容、混合熵增", simId: "system_pressure", essayId: "e17", quizPool: ["m36", "m20"],
      formulas: "$$M_m = \\sum y_i M_i = \\frac{1}{\\sum (mf_i / M_i)}, \\quad P_i = y_i P_m, \\quad c_{p,m} = \\sum mf_i c_{p,i}$$",
      siTrap: "求混合物等效比熱 c_p,m（單位 kJ/kg·K）必須用「質量分率 mf_i」加權；用莫耳分率 y_i 加權算出來的是莫耳比熱 c̄_p,m（kJ/kmol·K）！",
      days: [
        "混合物組成轉換：莫耳分率 y_i 與質量分率 mf_i 互轉及視分子量 M_m 計算",
        "道耳頓分壓定律（Dalton's Law）與亞馬加分容定律（Amagat's Law）證明理想氣體 y_i = P_i/P = V_i/V",
        "理想氣體混合物之內能、焓、比熱與個別分壓熵變 Δs_i = c_p,i ln(T₂/T₁) − R_i ln(P_i2/P_i1)",
        "雙室異種氣體等溫等壓混合熵增 ΔS_mix = −R_u ∑ N_i ln(y_i) > 0 與同種氣體 Gibbs 悖論",
        "【週五國營專B實戰】雙室氮氣與氦氣絕熱混合之終溫、終壓與總熵增申論大題"
      ]
    },
    {
      week: 34, phase: 3, title: "第 34 週：濕空氣學（Psychrometrics）與電廠冷卻水塔",
      focus: "比濕度 ω、相對濕度 φ、露點、絕熱飽和／濕球溫度、除濕與冷卻水塔補水", simId: "sfee_devices", essayId: "e18", quizPool: ["m37", "m38"],
      formulas: "$$\\phi = \\frac{P_v}{P_g(T)}, \\quad \\omega = 0.622\\frac{P_v}{P - P_v}, \\quad h = c_{p,a}T + \\omega h_g(T)\\;\\text{(kJ/kg}_{da}\\text{)}$$",
      siTrap: "所有濕空氣能量與水氣平衡一律以『乾空氣質量流率 ṁ_a』當分母基準！算 ṁ_a = P_a V̇ / (R_a T) 時，壓力必代乾空氣分壓 P_a = P − P_v！",
      days: [
        "乾空氣與水氣混合物：比濕度（絕對濕度 ω = 0.622 Pv/Pa）、相對濕度 φ 與露點溫度 T_dp",
        "絕熱飽和過程與濕球溫度 T_wb 能量平衡式及濕空氣線圖（Psychrometric Chart）八方向判讀",
        "空調四大基本過程：單純加熱／冷卻、加熱加濕、冷卻除濕（凝結水量計算）、絕熱蒸發冷卻",
        "兩股濕空氣絕熱混合與發電廠「冷卻水塔（Cooling Tower）」空氣流量及補充水量（Makeup Water）計算",
        "【週五國營專B實戰】空調冷卻除濕盤管與電廠冷卻水塔補充水量申論大題"
      ]
    },
    {
      week: 35, phase: 3, title: "第 35 週：燃燒熱力學（一）化學計量、空燃比與煙氣露點",
      focus: "理論空氣、過量空氣 %、當量比 Φ、奧氏煙氣分析與酸露點防蝕", simId: "sfee_devices", essayId: "e19", quizPool: ["m39"],
      formulas: "$$\\text{C}_n\\text{H}_m + \\left(n + \\frac{m}{4}\\right)(\\text{O}_2 + 3.76\\text{N}_2) \\to n\\text{CO}_2 + \\frac{m}{2}\\text{H}_2\\text{O} + 3.76\\left(n + \\frac{m}{4}\\right)\\text{N}_2$$",
      siTrap: "1 kmol 氧氣伴隨 3.76 kmol 氮氣，合計是 4.76 kmol 空氣（乘空氣分子量 28.97 得 137.9 kg 空氣 / 每 kmol O₂），背熟 4.76 × 28.97 快又準！",
      days: [
        "碳氫燃料完全燃燒化學平衡式與理論空氣燃料比（質量 AF vs 莫耳 AF̄）",
        "過量空氣百分比（% Excess Air）、理論空氣百分比與油氣當量比（Equivalence Ratio）",
        "乾基煙氣分析（Orsat Analysis 含 CO 不完全燃燒）反推實際空燃比元素平衡法",
        "燃燒產物水蒸氣分壓計算與鍋爐煙道排氣露點溫度 T_dp 防腐蝕控制",
        "【週五國營專B實戰】碳氫燃料過量空氣燃燒之空燃比與煙氣露點溫度申論題"
      ]
    },
    {
      week: 36, phase: 3, title: "第 36 週：燃燒熱力學（二）生成焓、熱值（HHV/LHV）與絕熱火焰溫度",
      focus: "標準生成焓 h̄_f°、高熱值 vs 低熱值、定壓絕熱火焰溫度", simId: "gas_cycles", essayId: "e19", quizPool: ["m39", "m40"],
      formulas: "$$\\text{HHV} = \\text{LHV} + m_{\\text{H}_2\\text{O}} h_{fg}(25^\\circ\\text{C}), \\quad H_{prod}(T_{ad}) = H_{react}(T_{init})$$",
      siTrap: "穩定單質元素（O₂, N₂, H₂, C_石墨）在 25°C, 1 atm 標準參考態的生成焓 h̄_f° 定義為 0！",
      days: [
        "標準參考態（25°C, 1 atm）、生成焓（Enthalpy of Formation）與燃燒焓定義",
        "燃料高熱值（HHV，產物水為液態）與低熱值（LHV，產物水為氣態）差額 2442 kJ/kg_水 換算",
        "穩態燃燒室第一定律能量平衡：Q − W = ∑ N_p(h̄_f° + Δh̄)_p − ∑ N_r(h̄_f° + Δh̄)_r",
        "絕熱火焰溫度（Adiabatic Flame Temperature）試誤內插求解與過量空氣降溫效應",
        "【週五國營專B實戰】天然氣燃燒室熱傳率與絕熱火焰溫度計算申論題"
      ]
    },
    {
      week: 37, phase: 3, title: "第 37 週：可壓縮流體熱力基礎（滯止性質、馬赫數與漸縮漸擴噴嘴）",
      focus: "滯止焓 h₀ 與滯止溫壓 T₀, P₀、音速馬赫數 Ma、臨界壓力比 0.5283", simId: "sfee_devices", essayId: "e03", quizPool: ["m46", "m13", "m41"],
      formulas: "$$h_0 = h + \\frac{V^2}{2000}, \\; \\frac{T_0}{T} = 1 + \\frac{k-1}{2}\\text{Ma}^2, \\; \\frac{P^*}{P_0} = \\left(\\frac{2}{k+1}\\right)^{\\frac{k}{k-1}} = 0.5283\\;(k=1.4)$$",
      siTrap: "國營專B熱力與流力共用考點！漸縮噴嘴出口最高只能達音速 Ma = 1（喉部阻塞 Choked Flow），想超音速 Ma > 1 一定要接「漸縮—漸擴拉瓦爾噴嘴」！",
      days: [
        "滯止狀態（Stagnation Properties h₀, T₀, P₀）定義與高速氣流壓縮機／渦輪能量式",
        "音速 c = √(kRT)、馬赫數 Ma 與一維等熵可壓縮流面積—速度關係式 dA/A = (Ma² − 1)dV/V",
        "漸縮噴嘴臨界壓力比 P*/P₀ = 0.5283（空氣）與質量流率阻塞（Choking）極大值計算",
        "漸縮—漸擴超音速噴嘴（De Laval Nozzle）與蒸汽渦輪機噴嘴臨界比 0.546 比較",
        "【週五國營專B實戰】高壓儲氣槽經漸縮噴嘴排放之阻塞判別與最大質量流率計算"
      ]
    },
    {
      week: 38, phase: 3, title: "第 38 週：【Phase 3 熱機學總驗收週】動力與冷凍循環大貫通",
      focus: "六大動力循環＋冷凍＋濕空氣＋燃燒橫向對照", simId: "rankine_cycle", essayId: "e20", quizPool: ["m27", "m29", "m32", "m34", "m37", "m40"],
      formulas: "$$\\text{Otto / Diesel / Dual / Brayton / Rankine / Vapor-Compression 六大循環公式總表}$$",
      siTrap: "畫 T-s 圖前先確認工質：空氣循環（Otto/Diesel/Brayton）『沒有蒸汽鐘罩』；水蒸汽與冷媒循環（Rankine/冷凍）『一定要先畫蒸汽鐘罩』！",
      days: [
        "氣體動力循環（Otto、Diesel、Dual、Stirling、Ericsson、Brayton）P-v 與 T-s 圖一頁總表",
        "蒸汽動力與冷凍循環（基本／再熱／再生 Rankine、複循環、蒸汽壓縮冷凍）流程與查表總表",
        "濕空氣除濕／冷卻水塔 vs 燃燒空燃比／露點兩大分壓應用題型對照",
        "Phase 3 錯題本清零與循環效率秒算特訓",
        "【Phase 3 滿季大考】限時 60 分鐘完成三題國營熱機學（Brayton＋Rankine＋冷凍）大題"
      ]
    },

    // ===== PHASE 4 (Weeks 39 - 50, Days 191 - 250): 經濟部國營聯招歷屆母題橫向刷題與衝刺 =====
    {
      week: 39, phase: 4, title: "第 39 週：【國營專題一】封閉系統複雜邊界（止擋塊＋彈簧＋傳熱）歷屆特訓",
      focus: "近十年國營與高考封閉系統高難度變體題拆解", simId: "phase_dome", essayId: "e01", quizPool: ["m02", "m04", "m11", "m44"],
      formulas: "$$Q_{13} = m(u_3 - u_1) + W_{12} + W_{23}$$",
      siTrap: "申論題第一行一定要寫明「取汽缸內 ○○ 為封閉系統（控制質量），忽略動位能變化」，閱卷官看這行就給基本步驟分！",
      days: [
        "歷屆母題拆解：水蒸汽先定容後推動線性彈簧活塞之三段狀態定位",
        "歷屆母題拆解：兩汽缸以細管連通（不等面積活塞力平衡 P₁A₁ + P₂A₂ = const）",
        "歷屆母題拆解：絕熱剛性雙室由導熱活塞隔開達力學與熱平衡",
        "封閉系統申論題 P-v / T-v 圖滿分標註規範（鐘罩、臨界點、等壓折線、箭頭、陰影功）",
        "【週五國營全真練筆】限時 20 分鐘完成封閉系統多段過程歷屆真題"
      ]
    },
    {
      week: 40, phase: 4, title: "第 40 週：【國營專題二】開放系統穩態串聯與非穩態充洩氣歷屆特訓",
      focus: "電廠抽汽閥門＋混合器＋非穩態鋼瓶雙母題", simId: "sfee_devices", essayId: "e04", quizPool: ["m13", "m14", "m15", "m41"],
      formulas: "$$m_2 u_2 - m_1 u_1 = m_{in} h_{in} - m_{out} h_{out} + Q - W$$",
      siTrap: "非穩態洩氣題若問「留在瓶內氣體終溫」，對瓶內殘留氣體取一個假想等熵膨脹氣球：T₂/T₁ = (P₂/P₁)^{(k−1)/k}，一秒破題！",
      days: [
        "歷屆母題拆解：高壓蒸汽經節流閥降壓後進入絕熱渦輪機之功率損失比較",
        "歷屆母題拆解：氣球連接高壓氣瓶充氣（瓶內洩氣＋氣球彈性膨脹複合系統）",
        "歷屆母題拆解：絕熱剛性槽連接管路充氣同時推動槽內渦輪葉輪作功",
        "穩態與非穩態題型「控制容積虛線邊界選取技巧」比較（單一設備 vs 整體黑箱）",
        "【週五國營全真練筆】限時 20 分鐘完成非穩態儲氣槽充洩氣歷屆真題"
      ]
    },
    {
      week: 41, phase: 4, title: "第 41 週：【國營專題三】卡諾複合系統、熵增與 Exergy 可用能歷屆特訓",
      focus: "有限熱源最大功、多熱源卡諾網路、壓縮機／渦輪 Exergy 損耗", simId: "rankine_cycle", essayId: "e07", quizPool: ["m17", "m18", "m24", "m43", "m47"],
      formulas: "$$W_{max} = -\\Delta U_{total}\\big|_{\\Delta S_{total}=0}, \\quad \\dot{I} = T_0 \\dot{S}_{gen}$$",
      siTrap: "看到題目問「最大可能輸出功 W_max」或「最小可能輸入功 W_min」，立刻聯想『完全可逆過程 S_gen = 0』列等熵方程！",
      days: [
        "歷屆母題拆解：三熱源可逆循環（吸收高溫熱驅動冷凍庫）由 ∮δQ/T = 0 秒解熱量比",
        "歷屆母題拆解：兩有限熱容量流體（逆流熱交換器 vs 可逆熱機發電）最大可用功推導",
        "歷屆母題拆解：高壓蒸汽管路漏汽或混合器之 Exergy 破壞率與第二定律效率",
        "歷屆母題拆解：冰塊在室溫空氣中融化之總熵增（固態升溫＋相變潛熱 Q/T_melt＋液態升溫三段式！）",
        "【週五國營全真練筆】限時 20 分鐘完成第二定律最大可用功歷屆真題"
      ]
    },
    {
      week: 42, phase: 4, title: "第 42 週：【國營專題四】熱力一般微分關係式與物性證明題特訓",
      focus: "Maxwell、Clapeyron、Joule-Thomson、比熱差證明題滿分模板", simId: "phase_dome", essayId: "e08", quizPool: ["m25", "m48", "m12"],
      formulas: "$$\\left(\\frac{\\partial h}{\\partial P}\\right)_T = v - T\\left(\\frac{\\partial v}{\\partial T}\\right)_P, \\quad \\mu_{JT} = -\\frac{1}{c_p}\\left(\\frac{\\partial h}{\\partial P}\\right)_T$$",
      siTrap: "證明題切忌跳步！每引用一次「因 ds 為完全微分」或「代入 Maxwell 關係式」都要用中文註明一句，步驟分一分都不會丟！",
      days: [
        "歷屆證明題 ①：證明 (∂h/∂P)_T = v − T(∂v/∂T)_P 並證理想氣體 h = h(T)",
        "歷屆證明題 ②：由相變期間 Gibbs 自由能 g_f = g_g 嚴格推導 Clapeyron 方程式",
        "歷屆證明題 ③：證明焦耳—湯姆森係數 μ_JT = (1/cp)[T(∂v/∂T)_P − v] 並求理想氣體 μ_JT = 0",
        "歷屆證明題 ④：證明等溫壓縮率與絕熱壓縮率之比 κ_T / κ_s = c_p / c_v = k",
        "【週五國營全真練筆】限時 20 分鐘默寫熱力一般微分關係式證明真題"
      ]
    },
    {
      week: 43, phase: 4, title: "第 43 週：【國營專題五】往復式內燃機（Otto / Diesel / Dual）歷屆特訓",
      focus: "含機械增壓／渦輪增壓進氣、四行程排氣量馬力與雙循環推導", simId: "gas_cycles", essayId: "e10", quizPool: ["m26", "m27", "m28"],
      formulas: "$$\\dot{W}_{engine} = \\text{MEP} \\cdot V_d \\cdot \\frac{\\text{RPM}}{60 \\times n_{rev}}, \\quad (\\text{四行程 } n_{rev}=2, \\text{ 二行程 } n_{rev}=1)$$",
      siTrap: "四行程引擎曲軸『每轉 2 圈才完成 1 次動力循環』！給 RPM 算功率時忘記除以 2，答案剛好錯兩倍！",
      days: [
        "歷屆母題拆解：六缸四行程汽油機已知缸徑、衝程、轉速與 Otto 壓縮比求輸出馬力",
        "歷屆母題拆解：Diesel 循環已知吸熱量 q_in 反求截斷比 r_c 與 MEP",
        "歷屆母題拆解：雙循環（Dual Cycle）定容升壓比 α 與定壓截斷比 β 之熱效率完整推導",
        "歷屆母題拆解：Atkinson / Miller 高膨脹比油電混合引擎循環（膨脹比 > 壓縮比）熱效率分析",
        "【週五國營全真練筆】限時 20 分鐘完成內燃機循環與引擎馬力歷屆真題"
      ]
    },
    {
      week: 44, phase: 4, title: "第 44 週：【國營專題六】台電燃氣渦輪機（Brayton 變體）歷屆特訓",
      focus: "雙軸式燃氣輪機、再生＋中冷＋再熱、最佳壓比與空冷葉片", simId: "gas_cycles", essayId: "e11", quizPool: ["m29", "m30", "m42"],
      formulas: "$$w_{net} = w_{T,HP} + w_{T,LP} - w_{C,LP} - w_{C,HP}$$",
      siTrap: "雙軸式（Two-Shaft）燃氣輪機中：高壓渦輪機（燃气發生器）產功『剛好全部用來驅動壓縮機 w_T,HP = w_C』，真正對外發電的是低壓動力渦輪機 w_T,LP！",
      days: [
        "歷屆母題拆解：雙軸式燃氣渦輪機（Gas Generator + Power Turbine）中間壓力與溫度求解",
        "歷屆母題拆解：兩段壓縮中冷＋兩段渦輪再熱＋再生器之完整 10 狀態點速算表",
        "歷屆母題拆解：考慮壓縮機與渦輪不可逆效率 η_C, η_T 時之「實際最大淨功最佳壓比」偏移推導",
        "歷屆母題拆解：閉式氦氣布雷頓循環（第四代氣冷核能機組，$k=1.667$ 單原子氣體！）計算",
        "【週五國營全真練筆】限時 20 分鐘完成台電燃氣渦輪再生再熱歷屆真題"
      ]
    },
    {
      week: 45, phase: 4, title: "第 45 週：【國營專題七】台電汽力發電廠（Rankine 再熱再生＋複循環）歷屆特訓",
      focus: "經濟部聯招台電機械第一大命題熱區！再熱＋除氧器複合循環", simId: "rankine_cycle", essayId: "e14", quizPool: ["m32", "m33", "m40"],
      formulas: "$$\\text{Heat Rate (熱耗率)} = \\frac{3600}{\\eta_{th}}\\text{ (kJ/kWh)}, \\quad \\text{SSC (汽耗率)} = \\frac{3600}{w_{net}}\\text{ (kg/kWh)}$$",
      siTrap: "台電很愛考『汽耗率 SSC（每發一度電 1 kWh = 3600 kJ 需要幾公斤水蒸汽）』：直接用 3600 除以 w_net (kJ/kg) 就搞定！",
      days: [
        "歷屆母題拆解：再熱＋開放式飼水加熱器三合一汽力電廠（中段再熱前抽汽 vs 再熱後抽汽）",
        "歷屆母題拆解：含封閉式飼水加熱器（疏水泵 vs 疏水閥）與熱耗率／汽耗率計算",
        "歷屆母題拆解：汽電共生廠可調抽汽式渦輪機（純發電模式 vs 最大供熱模式負載包絡線）",
        "歷屆母題拆解：雙壓式廢熱鍋爐（HRSG）燃氣—汽力複循環電廠總效率計算",
        "【週五國營全真練筆】限時 25 分鐘完成台電汽力廠再熱再生歷屆王牌大題"
      ]
    },
    {
      week: 46, phase: 4, title: "第 46 週：【國營專題八】冷凍空調、濕空氣與燃燒學歷屆特訓",
      focus: "雙蒸發器冰箱、兩段閃發冷凍、冷卻水塔與鍋爐燃燒效率", simId: "sfee_devices", essayId: "e18", quizPool: ["m34", "m35", "m37", "m38", "m39"],
      formulas: "$$\\dot{m}_{makeup} = \\dot{m}_a(\\omega_{out} - \\omega_{in}), \\quad COP_R = \\frac{\\dot{Q}_L}{\\dot{W}_{in}}$$",
      siTrap: "算冷卻水塔時注意：進塔熱水流量 ṁ_w3 與出塔冷水流量 ṁ_w4 不同！因為被空氣蒸發帶走了 ṁ_a(ω₂ − ω₁)，出塔冷水流量要減掉蒸發量！",
      days: [
        "歷屆母題拆解：含閃發室中間冷卻（Flash Intercooler）之兩段壓縮冷凍系統流量分率計算",
        "歷屆母題拆解：熱泵同時供暖與製冰水（雙效熱泵系統）之總能源性能係數",
        "歷屆母題拆解：發電廠自然通風冷卻水塔進出口濕空氣查表與補水量計算",
        "歷屆母題拆解：燃煤／燃氣鍋爐過量空氣燃燒之理論煙氣量與熱效率評估",
        "【週五國營全真練筆】限時 20 分鐘完成冷凍循環與濕空氣冷卻塔歷屆真題"
      ]
    },
    {
      week: 47, phase: 4, title: "第 47 週：國營專B申論卷面排版與「秒畫 P-v / T-s 圖」得分最大化特訓",
      focus: "閱卷官給分心理學、四步驟標準格式、部分分搶分策略", simId: "rankine_cycle", essayId: "e13", quizPool: ["m22", "m27", "m32", "m42"],
      formulas: "$$\\text{【系統與假設】}\\to\\text{【控制方程】}\\to\\text{【查表與代數】}\\to\\text{【作圖與帶單位答案】}$$",
      siTrap: "國營專B就算最後計算機按錯數字，只要前面『系統假設＋控制方程式＋P-v/T-s 圖』寫對，25 分題至少拿 16~18 分！絕對不能直接跳數字算式！",
      days: [
        "國營機械專B申論卷四段式黃金排版法（如何讓閱卷教授 5 秒看到所有給分關鍵式）",
        "P-v 圖與 T-s 圖手繪十大扣分地雷（等壓線斜率、鐘罩形狀、不可逆虛線、箭頭方向）",
        "簡易型國考計算機高階按鍵技巧（次方 r^0.2857 開兩次根號近似與 M+/M-/MR 零失誤記憶法！）",
        "遇到沒背熟數據或卡關時的「合理工程假設自救搶分法」",
        "【全真模考 Round 1】經濟部國營專B熱力學模擬卷（一）（3 大題 / 60 分鐘）"
      ]
    },
    {
      week: 48, phase: 4, title: "第 48 週：全真限時模擬考衝刺週（一）台電／中油高頻計算卷",
      focus: "60 分鐘高強度配速與數量級合理性驗算（Sanity Check）", simId: "gas_cycles", essayId: "e11", quizPool: ["m04", "m13", "m17", "m29", "m33"],
      formulas: "$$\\text{Sanity Check：}\\eta_{Rankine}\\approx 32\\sim 45\\%, \\; \\eta_{Brayton}\\approx 30\\sim 42\\%, \\; \\eta_{CC}\\approx 50\\sim 62\\%, \\; COP_R\\approx 2.5\\sim 5.5$$",
      siTrap: "寫完答案花 10 秒做工程數量級檢查：若算出汽力廠泵功 800 kJ/kg（正常約 5~15）或噴嘴流速 19 m/s（正常數百 m/s），百分之百是漏乘或漏除 1000！",
      days: [
        "考場 10 秒數量級合理性快篩表（各類電廠效率、泵功、渦輪功、流速、COP 合理範圍）",
        "模考卷（二）精講：封閉彈簧止擋塊 ＋ 壓縮機 Exergy 分析",
        "模考卷（二）精講：Brayton 再生循環 ＋ 濕空氣除濕",
        "個人高頻錯題本第一輪清零重刷",
        "【全真模考 Round 2】經濟部國營專B熱力學模擬卷（二）（3 大題 / 60 分鐘）"
      ]
    },
    {
      week: 49, phase: 4, title: "第 49 週：全真限時模擬考衝刺週（二）跨章節綜合與證明突襲卷",
      focus: "防範冷門證明題與非穩態複合題突襲", simId: "polytropic_work", essayId: "e08", quizPool: ["m15", "m23", "m25", "m45", "m46", "m48"],
      formulas: "$$du = Tds - Pdv \\implies \\text{所有熱力一般式之母}$$",
      siTrap: "考卷發下來先花 90 秒掃描全部題目，先把最穩的循環計算題（Rankine / Brayton / Otto）穩穩拿下，再回頭攻克證明或非穩態題！",
      days: [
        "防突襲特訓：非穩態充洩氣 ＋ 卡諾串聯極值 ＋ 噴嘴阻塞流三合一快刷",
        "防突襲特訓：Maxwell 關係式、Clapeyron 方程式與比熱差證明 15 分鐘默寫",
        "模考卷（三）精講：台電複循環發電廠 ＋ 過量空氣燃燒露點",
        "個人高頻錯題本第二輪清零重刷",
        "【全真模考 Round 3】經濟部國營專B熱力學模擬卷（三）（4 大題 / 60 分鐘高壓配速）"
      ]
    },
    {
      week: 50, phase: 4, title: "第 50 週：【考前終極黃金週】國營機械專B考場必勝總錦囊",
      focus: "全年度 250 堂濃縮精華、必背常數與平靜巔峰心態", simId: "rankine_cycle", essayId: "e20", quizPool: ["m01", "m13", "m22", "m27", "m32", "m40"],
      formulas: "$$\\text{kPa}\\cdot\\text{m}^3 = \\text{kJ}, \\quad \\frac{V^2}{2000}\\text{ kJ/kg}, \\quad T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$$",
      siTrap: "上考場最後三個深呼吸提醒：① 壓力溫標先換絕對值；② 動能記得除以 2000；③ 不可逆過程 T-s 圖虛線永遠往右偏！祝金榜題名台電機械職員！",
      days: [
        "考前必背黃金常數卡（Ru=8.314、空氣 R=0.287/cp=1.005/cv=0.718/k=1.4、水 c=4.18/vf≈0.001、1 USRT=3.517 kW）",
        "熱力學第一與第二定律十大必背核心公式終極巡禮",
        "熱機學各大動力與冷凍循環效率公式與 T-s 圖終極巡禮",
        "考場時間分配策略（專B 120 分鐘配速：熱力學 60 分鐘 ＋ 流體力學 60 分鐘黃金切分）",
        "【Day 250 結業總驗收】經濟部國營聯招機械類專B 終極畢業榮譽模考！"
      ]
    }
  ];

  // 建立 WEEKS 陣列
  window.CURRICULUM_WEEKS = WEEK_BLUEPRINTS.map(wb => {
    const startDay = (wb.week - 1) * 5 + 1;
    const endDay = wb.week * 5;
    return {
      week: wb.week,
      phase: wb.phase,
      title: wb.title,
      range: `Day ${startDay}–${endDay}`,
      focus: wb.focus
    };
  });

  // Month 1 (Day 1–20) 手工精雕詳細重點與語音稿覆蓋表
  const MONTH1_CUSTOM = {
    1: {
      summary: "建立熱力學最重要的分析起點：先畫虛線邊界區分「封閉系統（控制質量）」與「開放系統（控制容積）」，並掌握決定純物質狀態所需的獨立性質數目（狀態公設）。",
      keyPoints: [
        "封閉系統（Closed System）：無質量穿過系統邊界（如活塞汽缸、密閉鋼瓶），能量守恆聚焦於內能變化 $\\Delta U$ 與移動邊界功 $W_b = \\int P\\,dV$。",
        "控制容積（Control Volume / 開放系統）：有質量流進流出虛線邊界（如台電汽輪機、給水泵、噴嘴、鍋爐），流體進出邊界必伴隨「流功 Flow Work $Pv$」，因此開放系統一律整併為比焓 $h = u + Pv$！",
        "內含性質（Intensive：$T, P, \\rho$，與質量無關）vs. 外延性質（Extensive：$m, V, U, H, S$，具加成性）；外延性質除以質量即得「比性質（Specific properties：$v, u, h, s$）」。",
        "狀態公設（State Postulate）：簡單可壓縮系統只需「兩個彼此獨立的內含性質」即可唯一釘死狀態！但切記：在「氣液共存濕蒸汽區」內，$T$ 與 $P$ 綁死不獨立！"
      ],
      voiceScript: "歡迎來到國營熱力學第一堂課！解任何熱力學題目的第一秒，請先拿起筆畫出系統的虛線邊界。如果沒有質量穿過虛線，像是密閉活塞汽缸，就是封閉系統，我們看的是內能 u；如果有水蒸汽流進流出，像是台電發電廠的汽輪機或給水泵，就是開放系統控制容積，因為流體擠進邊界自帶一筆流功 P乘v，所以開放系統永遠用焓 h 等於 u 加 Pv！最後記住考場第一防呆：在氣液共存的濕蒸汽區，溫度跟壓力是一對一綁死的，只給溫度跟壓力不能決定狀態，一定要再找乾度 x 或比容 v！"
    },
    2: {
      summary: "徹底消滅國營考場最冤枉的計算失分：搞懂絕對壓力、表壓力與真空壓力的基準線差異，並將 $\\text{kPa}\\cdot\\text{m}^3 = \\text{kJ}$ 刻進直覺裡。",
      keyPoints: [
        "查蒸汽表與代理想氣體 $Pv=RT$ 永遠只能用「絕對壓力 $P_{abs}$」：$P_{abs} = P_{atm} + P_{gage}$（高於大氣壓）；冷凝器常見真空度則是 $P_{abs} = P_{atm} - P_{vac}$（低於大氣壓，用減的！）。",
        "壓力單位秒換：$1\\text{ MPa} = 10\\text{ bar} = 1000\\text{ kPa}$；$1\\text{ atm} = 101.325\\text{ kPa} = 1.01325\\text{ bar}$；舊制 $1\\text{ kgf/cm}^2 = 98.07\\text{ kPa}$。",
        "黃金能量單位恆等式：$1\\text{ kPa} \\times 1\\text{ m}^3 = 10^3\\text{ N/m}^2 \\times \\text{m}^3 = 10^3\\text{ N·m} = 1\\text{ kJ}$！壓力先換 $\\text{kPa}$、體積換 $\\text{m}^3$，乘出來直接就是 $\\text{kJ}$！",
        "溫標防呆：單點溫度代 $Pv=RT$、卡諾效率 $1 - T_L/T_H$、熵變 $\\ln(T_2/T_1)$ 時，必須加 $273.15$ 換成 $\\text{K}$；唯獨算溫差 $\\Delta T = T_2 - T_1$ 時，$^\\circ\\text{C}$ 與 $\\text{K}$ 差值完全相同可直接相減。"
      ],
      voiceScript: "今天第二堂課我們要鎖死考場最常丟分的單位防呆！請記住三句口訣：第一，壓力錶讀到的是表壓，冷凝器讀到的是真空度，查表前一定要先換算成從絕對真空起算的絕對壓力，表壓用加，真空用減！第二，看到 bar 先乘 100 換成 kPa，因為 kPa 乘上立方公尺，不用任何換算直接等於千焦耳 kJ！第三，只要公式裡出現溫度相除或取 ln 對數，像是卡諾效率跟熵變，一定要加 273.15 換成絕對溫度 K！"
    },
    3: {
      summary: "跟著定壓活塞加熱水的一生，親手畫出純物質 $T\\text{-}v$ 與 $P\\text{-}v$ 蒸汽鐘罩，一眼看穿次冷液、濕蒸汽與過熱蒸汽五大相區。",
      keyPoints: [
        "五階段定壓加熱軌跡：壓縮／次冷液體（Subcooled liquid）➔ 飽和液體（Saturated liquid, $f$ 點，$x=0$）➔ 濕蒸汽氣液共存區（Wet mixture，$T=T_{sat}$ 恆定）➔ 飽和蒸汽（Saturated vapor, $g$ 點，$x=1$）➔ 過熱蒸汽（Superheated vapor）。",
        "蒸汽鐘罩（Vapor Dome）：左邊界為飽和液線（$f$ 線），右邊界為飽和氣線（$g$ 線），兩線交會頂點為「臨界點 Critical Point」（水為 $373.95^\\circ\\text{C}, 22.064\\text{ MPa}$，高於臨界壓即無明顯沸騰相界面）。",
        "$T\\text{-}v$ 圖 vs. $P\\text{-}v$ 圖斜率方向：$T\\text{-}v$ 圖上的等壓線往「右上」爬升；$P\\text{-}v$ 圖上的等溫線則是往「右下」傾斜！這點在申論畫圖題絕不能畫反！",
        "相態三秒判別法：給定 $(P, T)$ 時，若 $T < T_{sat}(P)$ 為次冷液；若 $T > T_{sat}(P)$ 為過熱蒸汽；給定 $(P, v)$ 或 $(P, h)$ 時，若夾在 $y_f$ 與 $y_g$ 之間即在鐘罩內濕蒸汽區！"
      ],
      voiceScript: "第三堂課我們來看台電汽力發電廠最熟悉的工作流體：水與水蒸汽！想像在定壓下對水加熱：還沒到沸點前叫做次冷液體；剛開始冒第一顆氣泡是鐘罩左邊的飽和液 f 點；進入鐘罩內部後，就算一直猛烈加熱，溫度也會死死停在飽和沸點不動，所有熱量都拿去克服汽化潛熱 h_fg；直到最後一滴水也變成蒸汽到達右邊 g 點，繼續加熱溫度才會再度往右上爬升變成過熱水蒸汽，去推動汽輪機發電！"
    },
    4: {
      summary: "練成國營考場翻閱蒸汽表的反射動作：用乾度 $x$ 槓桿公式秒解濕蒸汽性質，並掌握簡易計算機零失誤線性內插法。",
      keyPoints: [
        "乾度（Quality $x$）定義：僅適用於鐘罩內濕蒸汽區，$x = \\frac{m_{vapor}}{m_{total}} \\in [0, 1]$。",
        "萬用槓桿公式：對比容、比內能、比焓、比熵全部適用 $y = y_f + x(y_g - y_f) = y_f + x\\,y_{fg}$；已知 $y$ 反求乾度即 $x = \\frac{y - y_f}{y_{fg}}$。",
        "次冷（壓縮）液體查表近似：因液體幾乎不可壓縮，性質主要只隨溫度變，考場沒給壓縮液表時直接依「溫度 $T$」查飽和液：$u \\approx u_f(T), v \\approx v_f(T), h \\approx h_f(T) + v_f(T)(P - P_{sat})$。",
        "線性內插法防錯秘訣：先算無因次比例因子 $r = \\frac{x - x_0}{x_1 - x_0}$（必介於 $0\\sim 1$ 之間，可立刻肉眼除錯！），再按 $y = y_0 + r(y_1 - y_0)$。"
      ],
      voiceScript: "考國營專B熱力學，題目卷後面一定會附簡明蒸汽表，查表又快又準就是贏家！落在鐘罩裡面時，用乾度 x 乘上汽化差 y_fg 再加上飽和液 y_f；落在過熱表兩個溫度中間時，記得先算出介於 0 到 1 之間的比例因子 r，一眼就能檢查有沒有按錯計算機，再乘上頭尾差值加上起點值，這個小習慣能在考場幫你救回十幾分！"
    }
  };

  // 生成全部 250 堂課（Day 1 ~ Day 250）
  const daysList = [];
  WEEK_BLUEPRINTS.forEach((wb) => {
    wb.days.forEach((dayTitle, idx) => {
      const dayNum = (wb.week - 1) * 5 + idx + 1;
      const isFriday = idx === 4;

      // 為該堂課挑選 3 題觀念快測（循環取自該週 quizPool）
      const pool = wb.quizPool;
      const q1 = pool[idx % pool.length];
      const q2 = pool[(idx + 1) % pool.length];
      const q3 = pool[(idx + 2) % pool.length];
      const quizIds = Array.from(new Set([q1, q2, q3]));

      const custom = MONTH1_CUSTOM[dayNum] || {};
      const deepOverride = (window.DEEP_LESSONS && window.DEEP_LESSONS[dayNum]) || {};
      const isMonth1 = dayNum <= 20;

      const defaultSummary = isFriday
        ? `【第 ${wb.week} 週國營專B驗收日】整合本週「${wb.focus}」核心觀念，進行標準四步驟申論計算與循環繪圖實戰演練。`
        : `掌握「${dayTitle}」之物理模型、推導脈絡與國營專B計算題解題步驟（焦點：${wb.focus}）。`;

      const defaultKeyPoints = isFriday
        ? [
            `本週核心母式複習：${wb.formulas.replace(/\$\$/g, "$")}`,
            "考場申論四步排版：① 明確畫出系統邊界並列出基本假設 ➔ ② 寫出通用控制方程式並化簡 ➔ ③ 查表或代理想氣體公式（標明 SI 單位）➔ ④ 繪製標有狀態編號與過程方向箭頭之 P-v / T-s 圖。",
            `審題防呆檢查：${wb.siTrap}`,
            "完成下方精選國營專B歷屆同型申論大題後，展開擬答對照並勾選「配分自評檢核表」記錄得分！"
          ]
        : [
            `核心主題聚焦：${dayTitle}（所屬單元：${wb.title}）。`,
            `關鍵公式與推導起點：${wb.formulas.replace(/\$\$/g, "$")}。`,
            `物理直覺連結：搭配上方「熱力互動模擬器」觀察參數變動時曲線斜率、面積功與狀態點的即時變化。`,
            `國營考場防呆鐵律：${wb.siTrap}`
          ];

      const defaultVoice = isFriday
        ? `今天是第 ${wb.week} 週的週五國營專B申論實戰日！本週我們攻克了${wb.focus}。請準備好紙筆與計算機，先不看解答挑戰今天的 25 分申論大題，特別注意：${wb.siTrap}寫完後記得展開四步驟標準擬答幫自己批改打分！`
        : `歡迎來到 Day ${dayNum}：${dayTitle}。本單元屬於${wb.title}，核心重點是${wb.focus}。解題時請特別留心考場防呆提醒：${wb.siTrap}現在先花十分鐘操作下方的互動模擬器建立物理直覺，再完成隨堂快測吧！`;

      daysList.push({
        day: dayNum,
        week: wb.week,
        phase: wb.phase,
        isFridayExam: isFriday,
        type: isFriday ? "專B申論實戰" : "10-15-5 微課堂",
        title: dayTitle,
        simId: wb.simId,
        formulas: custom.formulas || deepOverride.formulas || wb.formulas,
        summary: deepOverride.summary || custom.summary || defaultSummary,
        keyPoints: deepOverride.keyPoints || custom.keyPoints || defaultKeyPoints,
        siTrap: deepOverride.siTrap || custom.siTrap || wb.siTrap,
        voiceScript: deepOverride.voiceScript || custom.voiceScript || defaultVoice,
        quizIds: deepOverride.quizIds || quizIds,
        essayId: deepOverride.essayId || wb.essayId,
        workedExample: deepOverride.workedExample || custom.workedExample || null,
        depthLevel: (deepOverride.depthLevel === "deep" || isMonth1) ? "deep" : "standard"
      });
    });
  });

  window.CURRICULUM_DAYS = daysList;
})();
