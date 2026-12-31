// 經濟部國營事業聯招（台電／中油／台水／台糖）機械類 專B：熱力學與熱機學題庫
// 包含：1. MCQ_BANK（觀念與快算單選題 56 題） 2. MOEA_ESSAY_BANK（專B 標準四步驟申論計算大題 21 題）

window.MCQ_BANK = [
  // ===== Phase 1: 基本概念、純物質、理想氣體、第一定律 =====
  {
    id: "m01", phase: 1, tag: "系統與狀態公設",
    stem: "分析台電汽力發電廠的「蒸汽渦輪機（Steam Turbine）」穩態發電過程時，最合適的熱力系統選取與主要能量性質為何？",
    options: [
      "封閉系統（控制質量），只看比內能 u",
      "開放系統（控制容積），需計入流功 Pv，故使用比焓 h = u + Pv",
      "孤立系統，無功亦無熱跨越邊界",
      "封閉等溫系統，且入口與出口焓值必相等"
    ],
    answer: 1,
    exp: "有質量持續流進流出的設備屬於「控制容積（開放系統）」，流體跨越邊界自帶流功 $Pv$，因此穩態流動能量方程式（SFEE）一律整併為比焓 $h = u + Pv$。"
  },
  {
    id: "m02", phase: 1, tag: "狀態公設",
    stem: "密閉剛性容器內裝有處於「氣液共存（濕蒸汽區）」的水與水蒸汽混合物。欲唯一確定此混合狀態的比焓 $h$，下列哪一組條件「不足以」決定狀態？",
    options: [
      "已知溫度 $T = 180^\\circ\\text{C}$ 與乾度 $x = 0.75$",
      "已知絕對壓力 $P = 1.0\\text{ MPa}$ 與比容 $v = 0.12\\text{ m}^3/\\text{kg}$",
      "已知溫度 $T = 179.88^\\circ\\text{C}$ 與絕對壓力 $P = 1000\\text{ kPa}$",
      "已知絕對壓力 $P = 500\\text{ kPa}$ 與比熵 $s = 5.2\\text{ kJ/(kg·K)}$"
    ],
    answer: 2,
    exp: "在飽和氣液共存鐘罩區內，飽和溫度與飽和壓力一對一綁死（非獨立性質！），僅給 $(T, P)$ 無法得知乾度 $x$。"
  },
  {
    id: "m03", phase: 1, tag: "壓力與單位防呆",
    stem: "某冷凝器上的真空錶讀數為 $P_{vac} = 91.3\\text{ kPa}$，當地大氣壓力為 $101.3\\text{ kPa}$。查飽和蒸汽表時應使用的壓力為多少？",
    options: ["$91.3\\text{ kPa}$", "$192.6\\text{ kPa}$", "$10.0\\text{ kPa}$", "$-91.3\\text{ kPa}$"],
    answer: 2,
    exp: "真空壓力代表低於大氣壓的差值，絕對壓力 $P_{abs} = P_{atm} - P_{vac} = 101.3 - 91.3 = 10.0\\text{ kPa}$。"
  },
  {
    id: "m04", phase: 1, tag: "SI單位換算",
    stem: "活塞汽缸內氣體在絕對壓力 $P = 8\\text{ bar}$ 定壓下，體積由 $0.15\\text{ m}^3$ 膨脹至 $0.40\\text{ m}^3$，氣體對外所作之邊界功 $W_b$ 為何？",
    options: ["$2.0\\text{ kJ}$", "$20\\text{ kJ}$", "$200\\text{ kJ}$", "$2000\\text{ kJ}$"],
    answer: 2,
    exp: "$8\\text{ bar} = 800\\text{ kPa}$，定壓邊界功 $W_b = P(V_2 - V_1) = 800\\text{ kPa} \\times (0.40 - 0.15)\\text{ m}^3 = 200\\text{ kJ}$（記住 $\\text{kPa}\\cdot\\text{m}^3 = \\text{kJ}$！）。"
  },
  {
    id: "m05", phase: 1, tag: "純物質相態判別",
    stem: "已知 $P = 1.0\\text{ MPa}$ 時水的飽和溫度 $T_{sat} = 179.88^\\circ\\text{C}$，$h_f = 762.5\\text{ kJ/kg}$，$h_g = 2777.1\\text{ kJ/kg}$。若水處於 $1.0\\text{ MPa}$ 且比焓 $h = 2943\\text{ kJ/kg}$，其狀態為：",
    options: ["壓縮（次冷）液體", "乾度 $x = 0.85$ 之濕蒸汽", "飽和蒸汽", "過熱水蒸汽"],
    answer: 3,
    exp: "因 $h = 2943 > h_g = 2777.1\\text{ kJ/kg}$，大於同壓下的飽和氣焓，故必位於鐘罩右側的「過熱水蒸汽區」。"
  },
  {
    id: "m06", phase: 1, tag: "乾度與槓桿法則",
    stem: "承上題（$1.0\\text{ MPa}$ 下 $h_f = 762.5$、$h_{fg} = 2014.6\\text{ kJ/kg}$），若濕蒸汽乾度 $x = 0.90$，其比焓 $h$ 約為多少？",
    options: ["$2575.6\\text{ kJ/kg}$", "$2499.4\\text{ kJ/kg}$", "$1813.1\\text{ kJ/kg}$", "$2777.1\\text{ kJ/kg}$"],
    answer: 0,
    exp: "$h = h_f + x h_{fg} = 762.5 + 0.90 \\times 2014.6 = 762.5 + 1813.14 = 2575.64\\text{ kJ/kg}$。"
  },
  {
    id: "m07", phase: 1, tag: "線性內插法",
    stem: "過熱蒸汽表在 $1\\text{ MPa}$ 下：$300^\\circ\\text{C}$ 時 $h=3051.6\\text{ kJ/kg}$，$400^\\circ\\text{C}$ 時 $h=3264.5\\text{ kJ/kg}$。則 $340^\\circ\\text{C}$ 時的比焓約為何？",
    options: ["$3115.5\\text{ kJ/kg}$", "$3136.8\\text{ kJ/kg}$", "$3158.1\\text{ kJ/kg}$", "$3179.3\\text{ kJ/kg}$"],
    answer: 1,
    exp: "比例因子 $r = (340-300)/(400-300) = 0.4$，$h = 3051.6 + 0.4 \\times (3264.5 - 3051.6) = 3136.76\\text{ kJ/kg}$。"
  },
  {
    id: "m08", phase: 1, tag: "理想氣體常數",
    stem: "通用氣體常數 $R_u = 8.314\\text{ kJ/(kmol·K)}$，氦氣（He）分子量 $M = 4.0\\text{ kg/kmol}$。在 $P = 200\\text{ kPa}, T = 127^\\circ\\text{C}$ 下，氦氣的比容 $v$ 約為多少？",
    options: ["$1.32\\text{ m}^3/\\text{kg}$", "$4.16\\text{ m}^3/\\text{kg}$", "$0.53\\text{ m}^3/\\text{kg}$", "$8.31\\text{ m}^3/\\text{kg}$"],
    answer: 1,
    exp: "$R_{He} = 8.314 / 4 = 2.0785\\text{ kJ/(kg·K)}$，$T = 127 + 273 = 400\\text{ K}$（必換絕對溫度！），$v = RT/P = (2.0785 \\times 400)/200 = 4.157\\text{ m}^3/\\text{kg}$。"
  },
  {
    id: "m09", phase: 1, tag: "等溫邊界功",
    stem: "$2\\text{ kg}$ 空氣（$R = 0.287\\text{ kJ/kg·K}$）在 $300\\text{ K}$ 下進行可逆等溫壓縮，體積由 $0.8\\text{ m}^3$ 壓縮至 $0.2\\text{ m}^3$，邊界功 $W_b$ 為何？（$\\ln 4 \\approx 1.3863$）",
    options: ["$+238.7\\text{ kJ}$", "$-238.7\\text{ kJ}$", "$-172.2\\text{ kJ}$", "$0\\text{ kJ}$"],
    answer: 1,
    exp: "理想氣體等溫過程 $PV = mRT = \\text{const}$，故 $W_b = mRT \\ln(V_2/V_1) = 2 \\times 0.287 \\times 300 \\times \\ln(0.2/0.8) = 172.2 \\times (-1.3863) = -238.7\\text{ kJ}$。"
  },
  {
    id: "m10", phase: 1, tag: "多變過程功",
    stem: "理想氣體經歷多變過程 $P V^n = C$（$n \\neq 1$），由 $(P_1, V_1)$ 變化至 $(P_2, V_2)$，其邊界功 $W_b = \\int_1^2 P\\,dV$ 公式為何？",
    options: [
      "$\\frac{P_2 V_2 - P_1 V_1}{1 - n}$",
      "$\\frac{P_2 V_2 - P_1 V_1}{n - 1}$",
      "$P_1 V_1 \\ln(V_2 / V_1)$",
      "$\\frac{n(P_2 V_2 - P_1 V_1)}{1 - n}$"
    ],
    answer: 0,
    exp: "$\\int P_1 V_1^n V^{-n} dV = \\frac{P_1 V_1^n (V_2^{1-n} - V_1^{1-n})}{1-n} = \\frac{P_2 V_2 - P_1 V_1}{1 - n} = \\frac{mR(T_2 - T_1)}{1 - n}$。注意分母是 $(1-n)$；若寫成 $(P_1 V_1 - P_2 V_2)$ 分母才是 $(n-1)$！"
  },
  {
    id: "m11", phase: 1, tag: "定壓活塞汽缸第一定律",
    stem: "無摩擦自由浮動活塞汽缸內氣體在定壓下由外部電熱絲輸入電功 $W_{e,in}$，同時散失熱量 $Q_{out}$。整理封閉系統第一定律後，下列關係何者正確？",
    options: [
      "$W_{e,in} - Q_{out} = \\Delta U$",
      "$W_{e,in} - Q_{out} = \\Delta H$",
      "$W_{e,in} + Q_{out} = P\\Delta V$",
      "$\\Delta H = 0$"
    ],
    answer: 1,
    exp: "第一定律：$Q_{net} - W_{net} = \\Delta U \\implies -Q_{out} - (W_b - W_{e,in}) = U_2 - U_1$。因定壓 $W_b = P(V_2 - V_1)$，移項得 $W_{e,in} - Q_{out} = (U_2 + PV_2) - (U_1 + PV_1) = \\Delta H$！這是國營超常考化簡技巧。"
  },
  {
    id: "m12", phase: 1, tag: "比熱關係式",
    stem: "對任何理想氣體而言，定壓比熱 $c_p$、定容比熱 $c_v$、氣體常數 $R$ 與比熱比 $k = c_p / c_v$ 之間的恆等關係為何？",
    options: [
      "$c_p + c_v = R$ 且 $c_p = \\frac{R}{k-1}$",
      "$c_p - c_v = R$ 且 $c_v = \\frac{R}{k-1}$，$c_p = \\frac{kR}{k-1}$",
      "$c_v - c_p = R$ 且 $c_p = \\frac{R}{k+1}$",
      "僅在等溫過程才成立 $c_p - c_v = R$"
    ],
    answer: 1,
    exp: "由 $h = u + RT$ 微分得 $dh = du + R\\,dT \\implies c_p - c_v = R$，結合 $k = c_p/c_v$ 可得 $c_v = \\frac{R}{k-1}$、$c_p = \\frac{kR}{k-1}$，無論任何過程對理想氣體皆恆成立！"
  },
  {
    id: "m13", phase: 1, tag: "噴嘴動能單位陷阱",
    stem: "絕熱蒸汽噴嘴入口流速可忽略（$V_1 \\approx 0$），入口比焓 $h_1 = 3100\\text{ kJ/kg}$，出口比焓 $h_2 = 2920\\text{ kJ/kg}$。則出口蒸汽流速 $V_2$ 為何？",
    options: ["$18.97\\text{ m/s}$", "$180\\text{ m/s}$", "$360\\text{ m/s}$", "$600\\text{ m/s}$"],
    answer: 3,
    exp: "絕熱噴嘴 SFEE：$h_1 = h_2 + \\frac{V_2^2}{2000} \\implies V_2 = \\sqrt{2000 \\times (3100 - 2920)} = \\sqrt{360,000} = 600\\text{ m/s}$！千萬別漏乘 1000！"
  },
  {
    id: "m14", phase: 1, tag: "節流過程特性",
    stem: "理想氣體（例如高壓空氣）通過絕熱節流閥（Throttling valve）降壓後，其出口溫度 $T_2$ 與比熵 $s_2$ 相較於入口有何變化？",
    options: [
      "$T_2 < T_1$ 且 $s_2 = s_1$",
      "$T_2 = T_1$ 且 $s_2 > s_1$",
      "$T_2 = T_1$ 且 $s_2 = s_1$",
      "$T_2 > T_1$ 且 $s_2 < s_1$"
    ],
    answer: 1,
    exp: "節流閥為等焓過程 $h_2 = h_1$。因理想氣體之焓僅為溫度函數 $h(T)$，故 $T_2 = T_1$（Joule-Thomson 係數 $\\mu_{JT} = 0$）；但壓力下降且強烈不可逆，$\\Delta s = -R\\ln(P_2/P_1) > 0$，故熵必增加！"
  },
  {
    id: "m15", phase: 1, tag: "非穩態充氣問題",
    stem: "一絕熱真空剛性鋼瓶連接至溫度恆為 $T_L$ 之高壓空氣主管路（比熱比 $k = 1.4$）。打開閥門緩慢充氣直到瓶內壓力達管路壓力後關閥，此時瓶內空氣最終絕對溫度 $T_2$ 為：",
    options: ["$T_2 = T_L$", "$T_2 = 1.4\\,T_L$", "$T_2 = \\frac{T_L}{1.4}$", "$T_2 = 2.0\\,T_L$"],
    answer: 1,
    exp: "國營專B超經典非穩態控制容積秒殺結論！絕熱真空瓶充氣：$m_{in} h_L = m_2 u_2$，因 $m_{in} = m_2$，故 $h_L = u_2 \\implies c_p T_L = c_v T_2 \\implies T_2 = k T_L = 1.4 T_L$（管路流功轉換成瓶內氣體內能！）。"
  },

  // ===== Phase 2: 第二定律、卡諾、熵、等熵效率、可用能、一般關係式 =====
  {
    id: "m16", phase: 2, tag: "第二定律敘述",
    stem: "「不可能製造一種循環運作的裝置，其唯一效果是從單一熱源吸熱並將其百分之百轉換為淨功輸出」，此為何種熱力學第二定律敘述？",
    options: ["Clausius 敘述", "Kelvin-Planck 敘述", "Carnot 定理", "第零定律"],
    answer: 1,
    exp: "單一熱源無法循環作淨功（熱機必有排熱 $Q_L > 0$）為 Kelvin-Planck 敘述；熱無法自發由低溫傳向高溫而不付代價為 Clausius 敘述，兩者完全等價。"
  },
  {
    id: "m17", phase: 2, tag: "卡諾熱機防呆",
    stem: "某發明家宣稱設計出一台在 $527^\\circ\\text{C}$ 熱源與 $27^\\circ\\text{C}$ 冷源間運作的熱機，每吸收 $1000\\text{ kJ}$ 熱量可輸出 $680\\text{ kJ}$ 淨功。此熱機屬於：",
    options: [
      "可逆卡諾熱機",
      "實際可行之不可逆熱機",
      "不可能實現之熱機（違反熱力學第二定律）",
      "違反熱力學第一定律之永動機"
    ],
    answer: 2,
    exp: "必換絕對溫度！$T_H = 527 + 273 = 800\\text{ K}$，$T_L = 27 + 273 = 300\\text{ K}$。最高卡諾效率 $\\eta_{max} = 1 - 300/800 = 62.5\\%$，宣稱效率 $68\\% > 62.5\\%$，違反第二定律，不可能存在！"
  },
  {
    id: "m18", phase: 2, tag: "冷凍機與熱泵 COP",
    stem: "同一台可逆卡諾循環工作於相同的高低溫熱源 $(T_H, T_L)$ 間，其當作熱泵的性能係數 $COP_{HP}$ 與當作冷凍機的 $COP_R$ 恆滿足：",
    options: [
      "$COP_{HP} = COP_R - 1$",
      "$COP_{HP} = COP_R + 1$",
      "$COP_{HP} \\times COP_R = 1$",
      "$COP_{HP} = COP_R$"
    ],
    answer: 1,
    exp: "不論可逆或不可逆循環，只要由 $Q_H = Q_L + W_{in}$ 同除以 $W_{in}$，即得 $\\frac{Q_H}{W_{in}} = \\frac{Q_L}{W_{in}} + 1 \\implies COP_{HP} = COP_R + 1$！"
  },
  {
    id: "m19", phase: 2, tag: "Clausius 不等式",
    stem: "任何熱力循環（包含可逆與不可逆循環）皆必須滿足的克勞修斯不等式（Clausius Inequality）為何？",
    options: [
      "$\\oint \\frac{\\delta Q}{T} \\ge 0$",
      "$\\oint \\frac{\\delta Q}{T} \\le 0$",
      "$\\oint \\delta Q \\le 0$",
      "$\\Delta S_{sys} \\ge 0$"
    ],
    answer: 1,
    exp: "克勞修斯不等式為 $\\oint \\frac{\\delta Q}{T_b} \\le 0$（等號為內部及外部完全可逆，小於零為不可逆！）。注意：孤立系統才是 $\\Delta S_{isol} = S_{gen} \\ge 0$，封閉系統若向外放熱 $\\Delta S_{sys}$ 可以小於零！"
  },
  {
    id: "m20", phase: 2, tag: "理想氣體熵變",
    stem: "定比熱理想氣體由 $(T_1, P_1)$ 變化至 $(T_2, P_2)$，其單位質量熵變化 $s_2 - s_1$ 的正確計算式為何？",
    options: [
      "$c_p \\ln\\frac{T_2}{T_1} + R \\ln\\frac{P_2}{P_1}$",
      "$c_p \\ln\\frac{T_2}{T_1} - R \\ln\\frac{P_2}{P_1}$",
      "$c_v \\ln\\frac{T_2}{T_1} - R \\ln\\frac{v_2}{v_1}$",
      "$c_p (T_2 - T_1) - R(P_2 - P_1)$"
    ],
    answer: 1,
    exp: "第二 $Tds$ 方程式：$ds = \\frac{dh}{T} - \\frac{v\\,dP}{T} = c_p \\frac{dT}{T} - R \\frac{dP}{P}$，積分得 $\\Delta s = c_p \\ln(T_2/T_1) - R \\ln(P_2/P_1)$；若用第一 $Tds$ 式則為 $c_v \\ln(T_2/T_1) + R \\ln(v_2/v_1)$（正負號務必記清！）。"
  },
  {
    id: "m21", phase: 2, tag: "等熵過程與多變關係",
    stem: "理想氣體（比熱比 $k$）經歷絕熱且內部可逆過程（即等熵過程 $\\Delta s = 0$），溫度比與壓力比之關係為何？",
    options: [
      "$\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{k-1}$",
      "$\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}}$",
      "$\\frac{T_2}{T_1} = \\left(\\frac{P_1}{P_2}\\right)^{\\frac{k-1}{k}}$",
      "$\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k}{k-1}}$"
    ],
    answer: 1,
    exp: "令 $c_p \\ln(T_2/T_1) - R \\ln(P_2/P_1) = 0$，因 $R/c_p = (k-1)/k$，故 $\\frac{T_2}{T_1} = (P_2/P_1)^{(k-1)/k} = (v_1/v_2)^{k-1}$。"
  },
  {
    id: "m22", phase: 2, tag: "渦輪與壓縮機等熵效率",
    stem: "關於絕熱渦輪機等熵效率 $\\eta_T$ 與絕熱壓縮機等熵效率 $\\eta_C$ 的定義，下列何者正確？（下標 $a$ 為實際出口，$s$ 為等熵出口）",
    options: [
      "$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}$，且 $\\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}$",
      "$\\eta_T = \\frac{h_1 - h_{2s}}{h_1 - h_{2a}}$，且 $\\eta_C = \\frac{h_{2a} - h_1}{h_{2s} - h_1}$",
      "兩者皆為實際功除以等熵功",
      "實際出口比熵 $s_{2a}$ 小於等熵出口比熵 $s_{2s}$"
    ],
    answer: 0,
    exp: "口訣：效率永遠小於 1！渦輪機是產功元件（實際作功較少），故 $\\eta_T = w_a / w_s = (h_1 - h_{2a})/(h_1 - h_{2s})$；壓縮機／泵是耗功元件（實際耗功較多），故 $\\eta_C = w_s / w_a = (h_{2s} - h_1)/(h_{2a} - h_1)$！"
  },
  {
    id: "m23", phase: 2, tag: "穩態可逆功 ∫vdP",
    stem: "開放系統（控制容積）經歷內部可逆穩態流動且忽略動位能變化時，單位質量可逆軸功 $w_{rev}$ 的積分式為何？",
    options: [
      "$w_{rev} = \\int_1^2 P\\,dv$",
      "$w_{rev} = -\\int_1^2 v\\,dP$",
      "$w_{rev} = \\int_1^2 T\\,ds$",
      "$w_{rev} = u_1 - u_2$"
    ],
    answer: 1,
    exp: "由 $Tds = dh - v\\,dP$ 與可逆熱傳 $\\delta q_{rev} = Tds$ 代入 SFEE $\\delta q_{rev} - \\delta w_{rev} = dh$，消去 $dh$ 立得 $\\delta w_{rev} = -v\\,dP$！這也是「比容越小（液體泵 vs 氣體壓縮機），增壓耗功越省」及「多段壓縮中間冷卻省功」的根本原因！"
  },
  {
    id: "m24", phase: 2, tag: "可用能 Exergy 與損失功",
    stem: "已知環境死態溫度為 $T_0$，某絕熱過程產生了總熵增（Entropy Generation）$S_{gen}$。根據 Gouy-Stodola 定理，該過程損失的可用能（不可逆性 $I$ 或損失功 $W_{lost}$）為：",
    options: ["$T_0 / S_{gen}$", "$T_0 \\cdot S_{gen}$", "$(T_H - T_0) S_{gen}$", "$0$"],
    answer: 1,
    exp: "Gouy-Stodola 定理：$I = X_{destroyed} = W_{rev} - W_{act} = T_0 S_{gen}$（其中 $T_0$ 必代絕對溫度 $\\text{K}$）。"
  },
  {
    id: "m25", phase: 2, tag: "Maxwell 與 Clapeyron 關係式",
    stem: "利用純物質相變化時的克勞佩龍方程式（Clapeyron Equation），可由飽和壓力隨溫度變化斜率 $(dP/dT)_{sat}$ 推算汽化潛熱 $h_{fg}$ 為：",
    options: [
      "$h_{fg} = T \\, v_{fg} \\left(\\frac{dP}{dT}\\right)_{sat}$",
      "$h_{fg} = \\frac{v_{fg}}{T} \\left(\\frac{dP}{dT}\\right)_{sat}$",
      "$h_{fg} = T \\left(\\frac{dP}{dT}\\right)_{sat} / v_{fg}$",
      "$h_{fg} = P \\, v_{fg}$"
    ],
    answer: 0,
    exp: "由 Maxwell 關係式可證相變化期間 $(dP/dT)_{sat} = \\frac{s_{fg}}{v_{fg}} = \\frac{h_{fg}}{T \\cdot v_{fg}}$，移項即得 $h_{fg} = T v_{fg} (dP/dT)_{sat}$（國營專B證明常客！）。"
  },

  // ===== Phase 3: 熱機學各大動力循環、冷凍循環、濕空氣、燃燒 =====
  {
    id: "m26", phase: 3, tag: "Otto 循環效率",
    stem: "空氣標準奧圖循環（Otto Cycle，汽油引擎理想模型）壓縮比 $r = V_1/V_2 = 8$，空氣比熱比 $k = 1.4$，其理想熱效率 $\\eta_{th,Otto}$ 約為多少？",
    options: ["$47.5\\%$", "$56.5\\%$", "$64.2\\%$", "$71.0\\%$"],
    answer: 1,
    exp: "$\\eta_{th,Otto} = 1 - \\frac{1}{r^{k-1}} = 1 - \\frac{1}{8^{0.4}} = 1 - \\frac{1}{2.2974} \\approx 56.47\\%$。"
  },
  {
    id: "m27", phase: 3, tag: "Otto vs Diesel 比較",
    stem: "在「相同的壓縮比 $r$」與相同的空氣比熱比 $k$ 條件下，Otto 循環、Dual（雙循環）與 Diesel 循環之熱效率高低順序為何？",
    options: [
      "$\\eta_{Diesel} > \\eta_{Dual} > \\eta_{Otto}$",
      "$\\eta_{Otto} > \\eta_{Dual} > \\eta_{Diesel}$",
      "三者完全相等",
      "視排氣溫度而定，無法比較"
    ],
    answer: 1,
    exp: "在相同壓縮比 $r$ 下，由 $T\\text{-}s$ 圖可看出定容吸熱平均吸熱溫度最高，且 Diesel 公式多乘了恆大於 1 的截斷比因子 $\\frac{r_c^k - 1}{k(r_c - 1)} > 1$，故 $\\eta_{Otto} > \\eta_{Dual} > \\eta_{Diesel}$！（但若改考「相同最高壓力 $P_{max}$」，順序則反過來為 $\\eta_{Diesel} > \\eta_{Dual} > \\eta_{Otto}$！）"
  },
  {
    id: "m28", phase: 3, tag: "平均有效壓力 MEP",
    stem: "往復式內燃機循環之「平均有效壓力（Mean Effective Pressure, MEP）」定義為何？",
    options: [
      "循環最高壓力與最低壓力之算術平均",
      "$\\text{MEP} = \\frac{W_{net}}{V_{max} - V_{min}} = \\frac{w_{net}}{v_1 - v_2}$",
      "$\\text{MEP} = \\frac{Q_{in}}{V_1}$",
      "壓縮行程終點之壓力"
    ],
    answer: 1,
    exp: "$\\text{MEP}$ 定義為若在整個排氣量行程 $(V_{max} - V_{min})$ 中作用一假想恆定壓力所能產生的功恰好等於循環淨功 $W_{net}$，單位為 $\\text{kPa}$（$\\text{kJ/m}^3 = \\text{kPa}$）。"
  },
  {
    id: "m29", phase: 3, tag: "Brayton 最佳壓比",
    stem: "台電燃氣渦輪機理想布雷頓循環（Brayton Cycle）固定壓縮機入口最低溫 $T_1 = 300\\text{ K}$ 與渦輪葉片耐溫上限 $T_3 = 1470\\text{ K}$（$k = 1.4$）。欲使「單位質量淨功 $w_{net}$ 最大」，其最佳等熵溫度比 $T_2/T_1$ 應為多少？",
    options: ["$1.40$", "$2.21$", "$4.90$", "$3.50$"],
    answer: 1,
    exp: "Brayton 最大淨功條件為 $T_2 = T_4 = \\sqrt{T_1 T_3}$！因此最佳等熵壓縮溫比 $\\frac{T_2}{T_1} = \\sqrt{\\frac{T_3}{T_1}} = \\sqrt{\\frac{1470}{300}} = \\sqrt{4.9} \\approx 2.2136$（對應最佳壓比 $r_{p,opt} = 2.2136^{3.5} \\approx 16.1$）！"
  },
  {
    id: "m30", phase: 3, tag: "Brayton 再生器限制",
    stem: "在燃氣渦輪布雷頓循環加裝「再生器（Regenerator，以渦輪排氣預熱壓縮機出口空氣）」時，在何種條件下加裝再生器反而會降低熱效率？",
    options: [
      "當壓比極高，導致壓縮機出口溫度高於渦輪排氣溫度（$T_2 > T_4$）時",
      "當壓比很低（$T_2 < T_4$）時",
      "任何壓比下再生器都能提升熱效率",
      "當渦輪入口溫度 $T_3$ 提高時"
    ],
    answer: 0,
    exp: "再生器利用 $T_4$ 加熱 $T_2$；若壓比過高使 $T_2 > T_4$，熱量反而從壓縮空氣流向排氣丟掉！故高壓比航空發動機不裝再生器。"
  },
  {
    id: "m31", phase: 3, tag: "Stirling 與 Ericsson 循環",
    stem: "理想史特靈循環（Stirling Cycle）與艾瑞克森循環（Ericsson Cycle）皆包含內部完全再生（Regeneration），其理想熱效率與同高低溫熱源之卡諾循環相比：",
    options: [
      "低於卡諾效率",
      "高於卡諾效率",
      "完全等於卡諾效率 $\\eta_{th} = 1 - T_L / T_H$",
      "與高低溫無關，僅取決於比熱比 $k$"
    ],
    answer: 2,
    exp: "兩者內部再生過程無外部溫差傳熱，所有與外界交換的熱皆發生在恆溫 $T_H$（等溫膨脹吸熱）與恆溫 $T_L$（等溫壓縮排熱），故理想熱效率皆等於卡諾效率 $1 - T_L/T_H$！"
  },
  {
    id: "m32", phase: 3, tag: "朗肯循環調參影響",
    stem: "在台電汽力廠理想朗肯循環（Rankine Cycle）中，下列哪一項措施既能「提升循環熱效率」，又能同時「提高渦輪末級排汽乾度 $x_4$（減輕水滴侵蝕葉片）」？",
    options: [
      "單獨提高鍋爐壓力 $P_{boiler}$（維持最高溫 $T_3$ 不變）",
      "單獨降低冷凝器壓力 $P_{cond}$",
      "提高鍋爐過熱蒸汽溫度 $T_3$ 或增設中間再熱器（Reheat）",
      "在渦輪入口前加裝節流閥降壓"
    ],
    answer: 2,
    exp: "提高鍋爐壓力或降低冷凝壓力雖然都會提升效率，但都會讓膨脹線往鐘罩左側偏移而使排汽更濕（$x_4$ 下降）！唯有「提高過熱溫度 $T_3$」與「再熱（Reheat）」能同時提高效率並讓排汽更乾！"
  },
  {
    id: "m33", phase: 3, tag: "再生朗肯 FWH",
    stem: "再生朗肯循環採用「開放式飼水加熱器（Open Feedwater Heater / 除氧器）」時，由渦輪機抽出質量分率為 $y$（比焓 $h_6$）的蒸汽與冷凝水泵出口給水（分率 $1-y$，比焓 $h_2$）直接混合成出口飽和液（比焓 $h_3$）。其抽汽分率 $y$ 為：",
    options: [
      "$y = \\frac{h_3 - h_2}{h_6 - h_2}$",
      "$y = \\frac{h_6 - h_3}{h_6 - h_2}$",
      "$y = \\frac{h_3}{h_6 + h_2}$",
      "$y = \\frac{h_2}{h_3}$"
    ],
    answer: 0,
    exp: "絕熱混合能量平衡：$y h_6 + (1 - y) h_2 = 1 \\cdot h_3 \\implies y(h_6 - h_2) = h_3 - h_2 \\implies y = \\frac{h_3 - h_2}{h_6 - h_2}$。"
  },
  {
    id: "m34", phase: 3, tag: "蒸汽壓縮冷凍循環",
    stem: "標準蒸汽壓縮冷凍循環（1 蒸發器出口 ➔ 2 壓縮機出口 ➔ 3 冷凝器出口 ➔ 4 膨脹閥出口）中，以膨脹閥（節流閥）取代等熵膨脹渦輪機的主要工程原因與結果為：",
    options: [
      "節流閥可產生額外軸功並使 $s_4 < s_3$",
      "構造簡單便宜且藉等焓降壓（$h_4 = h_3$）直接產生低溫濕冷媒，雖有不可逆熵增但液體膨脹可回收功極小",
      "節流過程為等溫過程 $T_4 = T_3$",
      "可使冷凍能力 $q_L = h_1 - h_4$ 比等熵膨脹更大"
    ],
    answer: 1,
    exp: "液態冷媒比容小，裝膨脹機回收的功微乎其微卻極昂貴，且節流閥 $h_4 = h_3$ 簡單可靠（注意若改等熵膨脹 $h_{4s} < h_3$，冷凍能力其實會略增，但工程上不划算）。"
  },
  {
    id: "m35", phase: 3, tag: "冷凍噸與 COP",
    stem: "某冰水機組冷凍能力為 $10\\text{ USRT}$（$1\\text{ USRT} \\approx 3.517\\text{ kW}$），壓縮機耗電功率為 $7.034\\text{ kW}$。則該冷凍機之性能係數 $COP_R$ 為：",
    options: ["$1.42$", "$3.52$", "$5.00$", "$6.00$"],
    answer: 2,
    exp: "$\\dot{Q}_L = 10 \\times 3.517 = 35.17\\text{ kW}$，$COP_R = \\dot{Q}_L / \\dot{W}_{in} = 35.17 / 7.034 = 5.00$。"
  },
  {
    id: "m36", phase: 3, tag: "理想氣體混合物",
    stem: "密閉容器內含有 $2\\text{ kmol}$ 氧氣（$O_2$）與 $3\\text{ kmol}$ 氮氣（$N_2$）混合理想氣體，總壓力為 $500\\text{ kPa}$。根據道耳頓分壓定律（Dalton's Law），氧氣的分壓 $P_{O_2}$ 為：",
    options: ["$100\\text{ kPa}$", "$200\\text{ kPa}$", "$250\\text{ kPa}$", "$300\\text{ kPa}$"],
    answer: 1,
    exp: "莫耳分率 $y_{O_2} = \\frac{N_{O_2}}{N_{total}} = \\frac{2}{2+3} = 0.4$，分壓 $P_{O_2} = y_{O_2} P_{total} = 0.4 \\times 500 = 200\\text{ kPa}$。"
  },
  {
    id: "m37", phase: 3, tag: "濕空氣與相對濕度",
    stem: "空調與冷卻水塔計算中，濕空氣的「比濕度（絕對濕度 $\\omega$）」與「相對濕度 $\\phi$」公式關係為何？（$P$ 為總壓，$P_v$ 為水氣分壓，$P_g$ 為同溫下飽和蒸汽壓）",
    options: [
      "$\\phi = \\frac{P_v}{P_g}$ 且 $\\omega = 0.622 \\frac{P_v}{P - P_v}$",
      "$\\phi = \\frac{P_v}{P}$ 且 $\\omega = \\frac{P_v}{P_g}$",
      "$\\phi = 0.622 \\frac{P_v}{P_g}$ 且 $\\omega = \\frac{P_g}{P}$",
      "$\\omega$ 的單位為 $\\text{kg 水氣 / kg 濕空氣}$"
    ],
    answer: 0,
    exp: "$\\phi = P_v / P_g(T)$；而比濕度定義為每公斤「乾空氣」所含水氣質量：$\\omega = \\frac{m_v}{m_a} = \\frac{R_a P_v}{R_v P_a} = \\frac{18.015}{28.97} \\frac{P_v}{P - P_v} = 0.622 \\frac{P_v}{P - P_v}\\text{ (kg}_v/\\text{kg}_{da}\\text{)}$！"
  },
  {
    id: "m38", phase: 3, tag: "露點與濕球溫度",
    stem: "當未飽和濕空氣（相對濕度 $\\phi < 100\\%$）處於穩定狀態時，乾球溫度 $T_{db}$、濕球溫度 $T_{wb}$ 與露點溫度 $T_{dp}$ 的大小順序為何？",
    options: [
      "$T_{db} > T_{wb} > T_{dp}$",
      "$T_{db} > T_{dp} > T_{wb}$",
      "$T_{wb} > T_{db} > T_{dp}$",
      "三者恆相等"
    ],
    answer: 0,
    exp: "未飽和濕空氣必有 $T_{db} > T_{wb} > T_{dp}$；唯有當達到 $100\\%$ 飽和濕空氣時，三者才會相等 $T_{db} = T_{wb} = T_{dp}$！"
  },
  {
    id: "m39", phase: 3, tag: "燃燒理論空氣燃料比",
    stem: "甲烷（$\\text{CH}_4$，分子量 $16$）在理論空氣（$1\\text{ kmol } \\text{O}_2$ 伴隨 $3.76\\text{ kmol } \\text{N}_2$，空氣分子量 $28.97$）下完全燃燒：$\\text{CH}_4 + 2(\\text{O}_2 + 3.76\\text{N}_2) \\to \\text{CO}_2 + 2\\text{H}_2\\text{O} + 7.52\\text{N}_2$。其理論質量空燃比 $AF$ 約為多少？",
    options: ["$9.52\\text{ kg}_{air}/\\text{kg}_{fuel}$", "$14.7\\text{ kg}_{air}/\\text{kg}_{fuel}$", "$17.2\\text{ kg}_{air}/\\text{kg}_{fuel}$", "$2.0\\text{ kg}_{air}/\\text{kg}_{fuel}$"],
    answer: 2,
    exp: "$m_{air} = 2 \\times (1 + 3.76) \\times 28.97 = 9.52 \\times 28.97 = 275.8\\text{ kg}$，$m_{fuel} = 1 \\times 16 = 16\\text{ kg}$，故 $AF = 275.8 / 16 \\approx 17.24\\text{ kg}_{air}/\\text{kg}_{fuel}$！"
  },
  {
    id: "m40", phase: 3, tag: "複循環 Combined Cycle",
    stem: "台電大潭與通霄電廠採用的「燃氣渦輪複循環機組（Combined Gas-Vapor Power Cycle）」，熱效率可突破 $60\\%$ 的核心熱力原理為何？",
    options: [
      "將 Brayton 循環高溫排氣（約 $550\\sim 600^\\circ\\text{C}$）導入廢熱鍋爐（HRSG）作為底部 Rankine 汽力循環的熱源，拉高吸熱溫並壓低排熱溫",
      "把水直接噴入壓縮機進行等溫燃燒",
      "同時違反卡諾效率上限",
      "取消冷凝器不排熱"
    ],
    answer: 0,
    exp: "頂部 Brayton 循環具備極高平均吸熱溫度（$1400^\\circ\\text{C}$ 以上），底部 Rankine 循環具備極低排熱溫度（約 $35\\sim 45^\\circ\\text{C}$），透過廢熱回收鍋爐（HRSG）串聯，兼取兩者優點！"
  },

  // ===== Phase 4: 跨章節綜合判讀與申論防呆 =====
  {
    id: "m41", phase: 4, tag: "噴嘴等熵效率",
    stem: "絕熱噴嘴入口流速極小（$V_1 \\approx 0$），等熵出口流速為 $V_{2s} = 500\\text{ m/s}$，若噴嘴等熵效率 $\\eta_N = \\frac{V_{2a}^2 / 2}{V_{2s}^2 / 2} = 0.81$，則實際出口流速 $V_{2a}$ 為：",
    options: ["$405\\text{ m/s}$", "$450\\text{ m/s}$", "$490\\text{ m/s}$", "$324\\text{ m/s}$"],
    answer: 1,
    exp: "噴嘴效率定義為出口實際動能與等熵動能之比：$\\eta_N = \\frac{V_{2a}^2}{V_{2s}^2} = 0.81 \\implies V_{2a} = \\sqrt{0.81} \\times 500 = 0.9 \\times 500 = 450\\text{ m/s}$（別忘了開根號！）。"
  },
  {
    id: "m42", phase: 4, tag: "多段壓縮中間冷卻",
    stem: "兩段式空氣壓縮機由 $P_1 = 100\\text{ kPa}$ 壓縮至 $P_4 = 900\\text{ kPa}$，中間冷卻器將空氣冷卻回初始溫度 $T_1$。欲使總壓縮輸入功最小，最佳中間冷卻壓力 $P_x$ 應設為：",
    options: ["$500\\text{ kPa}$", "$300\\text{ kPa}$", "$450\\text{ kPa}$", "$200\\text{ kPa}$"],
    answer: 1,
    exp: "兩段壓縮中間冷卻回初溫時，最小耗功條件為各段壓比相等，即幾何平均數 $P_x = \\sqrt{P_1 P_4} = \\sqrt{100 \\times 900} = 300\\text{ kPa}$（算術平均 $500$ 是最常見誘答陷阱！）。"
  },
  {
    id: "m43", phase: 4, tag: "孤立系統混合熵增",
    stem: "將 $10\\text{ kg}$ 的 $80^\\circ\\text{C}$ 熱水與 $10\\text{ kg}$ 的 $20^\\circ\\text{C}$ 冷水（液態水比熱 $c = 4.18\\text{ kJ/kg·K}$）在絕熱容器內定壓混合達熱平衡 $50^\\circ\\text{C}$，此過程總熵增 $S_{gen}$ 為：",
    options: [
      "$0\\text{ kJ/K}$（因吸熱等於放熱）",
      "$10\\times 4.18 \\times [\\ln\\frac{50}{80} + \\ln\\frac{50}{20}]\\text{ kJ/K}$",
      "$10\\times 4.18 \\times [\\ln\\frac{323.15}{353.15} + \\ln\\frac{323.15}{293.15}] \\approx +0.361\\text{ kJ/K}$",
      "$-0.361\\text{ kJ/K}$"
    ],
    answer: 2,
    exp: "不可逆溫差混合必產生正熵增！且對數內必代絕對溫度 $\\text{K}$：$S_{gen} = 41.8 \\ln\\frac{323.15^2}{353.15 \\times 293.15} = 41.8 \\ln(1.00868) = +0.361\\text{ kJ/K} > 0$。"
  },
  {
    id: "m44", phase: 4, tag: "彈簧活塞邊界功",
    stem: "無摩擦活塞汽缸截面積為 $A$，上方連接一線性彈簧（彈簧常數 $k_s$）。當氣體受熱使體積由 $V_1$ 線性膨脹至 $V_2$，壓力由 $P_1$ 線性升至 $P_2$ 時，氣體所作總邊界功 $W_b$ 為：",
    options: [
      "$P_1 (V_2 - V_1)$",
      "$P_2 (V_2 - V_1)$",
      "$\\frac{P_1 + P_2}{2} (V_2 - V_1)$",
      "$P_1 V_1 \\ln(V_2/V_1)$"
    ],
    answer: 2,
    exp: "線性彈簧使 $P$ 與 $V$ 在 $P\\text{-}v$ 圖上呈斜直線關係，曲線下梯形面積即為 $W_b = \\frac{P_1 + P_2}{2}(V_2 - V_1)$！"
  },
  {
    id: "m45", phase: 4, tag: "自由膨脹 Free Expansion",
    stem: "絕熱剛性容器中間以隔板分成兩室：左室裝有理想氣體（初溫 $T_1$），右室為完全真空。抽去隔板讓氣體自由膨脹充滿整個容器達平衡後，下列何者正確？",
    options: [
      "$W = 0, Q = 0, \\Delta U = 0, T_2 = T_1$，且 $\\Delta S > 0$",
      "$W > 0, T_2 < T_1$，且 $\\Delta S = 0$",
      "$W = 0, T_2 = T_1$，且 $\\Delta S = 0$",
      "$W > 0, Q = 0, \\Delta U < 0$"
    ],
    answer: 0,
    exp: "把整個剛性雙室取為系統：邊界不動 $W = 0$，絕熱 $Q = 0 \\implies \\Delta U = 0$，理想氣體 $T_2 = T_1$；但向真空自由膨脹高度不可逆，$\\Delta S = mR\\ln(V_2/V_1) > 0$！注意千萬不能對不可逆自由膨脹代 $W = \\int P\\,dV$！"
  },
  {
    id: "m46", phase: 4, tag: "音速與比熱比",
    stem: "空氣（$k=1.4, R=0.287\\text{ kJ/kg·K}$）在溫度 $T = 27^\\circ\\text{C}$（$300\\text{ K}$）時的音速 $c = \\sqrt{k R T}$ 約為多少？",
    options: ["$11.0\\text{ m/s}$", "$347.2\\text{ m/s}$", "$19.7\\text{ m/s}$", "$500.0\\text{ m/s}$"],
    answer: 1,
    exp: "單位陷阱！音速公式裡 $R$ 必須用 $\\text{J/(kg·K)}$（即 $287$，不能代 $0.287$！）：$c = \\sqrt{1.4 \\times 287 \\times 300} = \\sqrt{120,540} \\approx 347.2\\text{ m/s}$。"
  },
  {
    id: "m47", phase: 4, tag: "卡諾串聯熱機",
    stem: "兩台可逆卡諾熱機 A 與 B 串聯運作於最高溫 $T_H = 900\\text{ K}$ 與最低溫 $T_L = 400\\text{ K}$ 之間（A 的排熱全部作為 B 的吸熱）。若規定「兩台熱機熱效率相等（$\\eta_A = \\eta_B$）」，則中間熱源溫度 $T_m$ 應為：",
    options: ["$650\\text{ K}$", "$600\\text{ K}$", "$500\\text{ K}$", "$625\\text{ K}$"],
    answer: 1,
    exp: "國營秒殺結論：若兩卡諾機「效率相等」：$1 - T_m/T_H = 1 - T_L/T_m \\implies T_m = \\sqrt{T_H T_L} = \\sqrt{900 \\times 400} = 600\\text{ K}$（幾何平均）；若題目改規定「兩台輸出淨功相等 $W_A = W_B$」，則 $T_m = (T_H + T_L)/2 = 650\\text{ K}$（算術平均）！"
  },
  {
    id: "m48", phase: 4, tag: "焦耳湯姆森係數",
    stem: "焦耳—湯姆森係數（Joule-Thomson Coefficient）定義為 $\\mu_{JT} = (\\partial T / \\partial P)_h$。在節流降壓過程（$dP < 0$）中，欲使氣體經節流後「降溫液化（$dT < 0$）」，$\\mu_{JT}$ 必須：",
    options: ["$\\mu_{JT} > 0$", "$\\mu_{JT} = 0$", "$\\mu_{JT} < 0$", "與 $\\mu_{JT}$ 正負無關"],
    answer: 0,
    exp: "因節流降壓 $dP < 0$，欲使 $dT = \\mu_{JT} dP < 0$（溫度下降），必須處於反轉曲線內使 $\\mu_{JT} > 0$！"
  },
  {
    id: "m49", phase: 1, tag: "剛性容器鐘罩軌跡",
    stem: "一剛性密閉容器內裝有氣液共存之濕水蒸汽，其整體平均比容為 $v_1 = 0.20\\text{ m}^3/\\text{kg}$（已知水之臨界比容 $v_{cr} = 0.003106\\text{ m}^3/\\text{kg}$）。今對容器持續加熱，則在穿出飽和鐘罩前，容器內現象與 $P\\text{-}v$ 軌跡為何？",
    options: [
      "沿水平線向右移動，液位逐漸下降直到全部變成飽和蒸汽",
      "沿鉛垂線向上移動，液態水持續蒸發使液位下降，最終由右側飽和蒸汽線（$x=1$）穿出",
      "沿鉛垂線向上移動，液體膨脹使液位上升，最終由左側飽和液體線（$x=0$）穿出",
      "壓力與溫度維持定值不變，直到液態水全部蒸發完畢才開始升壓"
    ],
    answer: 1,
    exp: "剛性密閉容器質量與體積皆不變，$v_2 = v_1 = \\text{const}$，故在 $P\\text{-}v$ 圖上必沿「鉛垂線向上」升壓升溫（絕非定壓水平線！）；又因 $v_1(0.20) > v_{cr}(0.003106)$，鉛垂線位於臨界點右側，加熱會由右方飽和蒸汽線（$x=1$）穿出，液態水全部蒸發乾涸。"
  },
  {
    id: "m50", phase: 1, tag: "底部止擋塊兩段功",
    stem: "垂直活塞汽缸內裝有 $m = 1.0\\text{ kg}$ 的水，初態活塞停在底部止擋塊上，此時 $P_1 = 200\\text{ kPa}、v_1 = 0.15\\text{ m}^3/\\text{kg}$。已知缸內壓力須達 $P_{lift} = 1000\\text{ kPa}$ 活塞才會浮起，今加熱至末態 $P_3 = 1000\\text{ kPa}、T_3 = 400^\\circ\\text{C}$（$v_3 = 0.3066\\text{ m}^3/\\text{kg}$），則全程水對外作功 $W_{13}$ 為：",
    options: ["$31.32\\text{ kJ}$", "$156.6\\text{ kJ}$", "$306.6\\text{ kJ}$", "$93.96\\text{ kJ}$"],
    answer: 1,
    exp: "兩段拆解防呆：(1→2) 壓力由 $200$ 升至 $1000\\text{ kPa}$ 期間活塞卡在止擋塊上定容不作功（$W_{12} = 0, v_2 = v_1 = 0.15\\text{ m}^3/\\text{kg}$）；(2→3) 浮起後於漂浮壓力 $P_{lift} = 1000\\text{ kPa}$ 定壓膨脹，$W_{13} = 1.0 \\times 1000 \\times (0.3066 - 0.15) = 156.6\\text{ kJ}$（注意不可誤代初壓 $200\\text{ kPa}$！）。"
  },
  {
    id: "m51", phase: 1, tag: "雙室隔板抽除守恆",
    stem: "一絕熱剛性密閉容器內部以薄隔板分成 A、B 兩室，分別裝有不同壓力與溫度的水蒸汽（已知 $m_A, V_A, U_A$ 與 $m_B, V_B, U_B$）。今將隔板迅速抽除並等待達熱力平衡（態 2），下列關係式何者正確？",
    options: [
      "$H_2 = H_A + H_B$ 且 $V_2 = V_A + V_B$",
      "$U_2 = U_A + U_B$ 且 $V_2 = V_A + V_B$",
      "$T_2 = (m_A T_A + m_B T_B)/(m_A + m_B)$ 且 $P_2 = P_A + P_B$",
      "$U_2 = U_A + U_B - P_A V_B$"
    ],
    answer: 1,
    exp: "取整座絕熱剛性容器（A+B）為封閉系統：外牆剛性不變形故邊界功 $W_b = 0$，絕熱故 $Q = 0$，因此嚴格滿足「$m, V, U$ 三守恆」：$m_2 = m_A + m_B$、$V_2 = V_A + V_B$、$U_2 = U_A + U_B$（絕非焓 $H$ 守恆，也不可對水蒸汽直接加權平均溫度！）。"
  },
  {
    id: "m52", phase: 1, tag: "線性彈簧活塞邊界功",
    stem: "一無摩擦活塞汽缸（截面積 $A = 0.25\\text{ m}^2$）上方頂著剛接觸之線性彈簧（彈簧常數 $k_s = 100\\text{ kN/m}$）。氣體受熱膨脹使壓力由 $P_1 = 200\\text{ kPa}$ 線性升至 $P_2 = 600\\text{ kPa}$，則此過程氣體對外作之總邊界功 $W_{12}$ 為：",
    options: ["$50.0\\text{ kJ}$", "$100.0\\text{ kJ}$", "$150.0\\text{ kJ}$", "$200.0\\text{ kJ}$"],
    answer: 1,
    exp: "先求 $P\\text{-}V$ 斜率：$k_s/A^2 = 100/(0.25)^2 = 1600\\text{ kPa/m}^3$，故體積增加 $\\Delta V = (600 - 200)/1600 = 0.25\\text{ m}^3$。線性彈簧軌跡下方為梯形面積：$W_{12} = \\frac{P_1 + P_2}{2}\\Delta V = \\frac{200 + 600}{2} \\times 0.25 = 100.0\\text{ kJ}$！"
  },
  {
    id: "m53", phase: 1, tag: "止擋塊冷卻作功正負號",
    stem: "垂直無摩擦活塞汽缸內含過熱水蒸汽，活塞自由浮動且缸壁下方設有底部止擋塊。今將水蒸汽持續冷卻，直到活塞落座於止擋塊後壓力再進一步下降進入濕蒸汽區。關於整個冷卻過程（$1\\to 2\\to 3$）系統「對外作功 $W_{13}$」與「熱傳量 $Q_{13}$」的正負號判別，下列何者正確？",
    options: [
      "$W_{13} > 0$ 且 $Q_{13} < 0$，因為壓縮功可視為系統對外輸出功",
      "$W_{13} = 0$ 且 $Q_{13} < 0$，因為最終停在止擋塊上",
      "$W_{13} < 0$ 且 $Q_{13} < 0$，因定壓冷卻時體積縮小（外界作壓縮功），落座後定容 $W_{23}=0$ 且全程放熱",
      "$W_{13} < 0$ 且 $Q_{13} > 0$，因為壓縮過程必產生溫升吸熱"
    ],
    answer: 2,
    exp: "標準熱力學慣例「系統對外膨脹作功為正、吸熱為正」。冷卻落座前（$1\\to 2$）為定壓縮小，故 $W_{12} = P_1(V_2 - V_1) < 0$；落座後（$2\\to 3$）定容不作功 $W_{23}=0$，總功 $W_{13} < 0$。全程內能劇降且 $W_{13}<0$，故 $Q_{13} = \\Delta U + W_{13} < 0$（向外放熱）。"
  },
  {
    id: "m54", phase: 1, tag: "理想氣體四過程總表",
    stem: "針對常比熱理想氣體在封閉系統中所經歷之各類準靜態過程，下列敘述何者完全正確？",
    options: [
      "絕熱過程（$Q = 0$）必然為等溫過程（$\\Delta T = 0$），故 $\\Delta U = 0$",
      "對任意過程（含定壓、等溫、絕熱與多變），皆嚴格滿足 $\\Delta U = m c_v \\Delta T$ 與 $\\Delta H = m c_p \\Delta T$",
      "定壓膨脹過程中，熱傳量 $Q$ 等於邊界功 $W_b$",
      "等溫膨脹過程中，外界輸入熱量全部用來增加內能，故 $W_b = 0$"
    ],
    answer: 1,
    exp: "理想氣體的 $u$ 與 $h$ 僅為溫度函數，因此 $\\Delta U = m c_v \\Delta T$ 與 $\\Delta H = m c_p \\Delta T$ 適用於「任何過程」（僅 $Q = m c_v \\Delta T$ 限定於定容過程！）。等溫過程才是 $\\Delta T = 0 \\implies \\Delta U = 0, Q = W_b$；絕熱過程 $Q = 0 \\implies W_b = -\\Delta U$。"
  },
  {
    id: "m55", phase: 1, tag: "多變比熱正負號陷阱",
    stem: "空氣（比熱比 $k = 1.4$）在具冷卻水套之活塞空壓機中進行多變壓縮過程（$P v^{1.25} = C$，即 $n = 1.25$）。已知多變比熱 $c_n = c_v \\frac{k - n}{1 - n}$，則此過程之 $c_n$ 正負號與物理意義為何？",
    options: [
      "$c_n > 0$，表示氣體一邊吸熱、溫度一邊上升",
      "$c_n = 0$，表示過程無任何熱傳發生（絕熱）",
      "$c_n < 0$，表示壓縮過程雖然向外放熱（$Q < 0$），但因壓縮功輸入更大，氣體溫度仍上升（$\\Delta T > 0$）",
      "$c_n < 0$，違反熱力學第一定律，故 $n$ 不可能介於 $1$ 與 $k$ 之間"
    ],
    answer: 2,
    exp: "代入 $k = 1.4, n = 1.25$：$c_n = c_v \\frac{1.4 - 1.25}{1 - 1.25} = -0.6 c_v < 0$！真實壓縮機冷卻水套使 $1 < n < k$，壓縮時外界作功大於散熱量，故 $Q < 0$（放熱）同時 $\\Delta T > 0$（升溫），$Q = m c_n \\Delta T$ 完全符合第一定律！"
  },
  {
    id: "m56", phase: 1, tag: "封閉循環表格法檢核",
    stem: "某理想氣體在封閉系統內歷經三過程組成的順時針熱力循環（$1\\to 2\\to 3\\to 1$），各段熱傳量經計算分別為：$Q_{12} = +200\\text{ kJ}$、$Q_{23} = +150\\text{ kJ}$、$Q_{31} = -280\\text{ kJ}$。則此循環之淨功 $W_{net}$ 與熱效率 $\\eta_{th}$ 為：",
    options: [
      "$W_{net} = +70\\text{ kJ}$、$\\eta_{th} = 20.0\\%$",
      "$W_{net} = +70\\text{ kJ}$、$\\eta_{th} = 25.0\\%$",
      "$W_{net} = +70\\text{ kJ}$、$\\eta_{th} = 35.0\\%$",
      "$W_{net} = +350\\text{ kJ}$、$\\eta_{th} = 100.0\\%$"
    ],
    answer: 0,
    exp: "由循環第一定律：$W_{net} = \\oint \\delta Q = 200 + 150 - 280 = +70\\text{ kJ}$。熱效率分母 $Q_{in}$ 只加總「正值吸熱段」：$Q_{in} = 200 + 150 = 350\\text{ kJ}$，故 $\\eta_{th} = 70 / 350 = 20.0\\%$（切勿誤除 $280$ 或 $200$！）。"
  }
];

// ============================================================================
// 經濟部國營事業聯招（機械類 專B）21 道經典必考四步驟申論計算大題
// ============================================================================
window.MOEA_ESSAY_BANK = [
  {
    id: "e01",
    phase: 1,
    points: 25,
    yearTag: "國營機械專B經典題型 #01｜封閉系統止擋塊（Stops）兩段過程",
    title: "含止擋塊之活塞汽缸水蒸汽兩段加熱過程與 P-v 圖繪製",
    radar: "看到「活塞原本停在止擋塊（Stops）上」代表：活塞漂浮壓力前是『定容升壓過程（$W_{12}=0$）』，達到漂浮壓力後才是『定壓膨脹過程（$W_{23}=P_2(V_3-V_2)$）』！千萬不能一段算到底！",
    prompt: "一垂直無摩擦活塞汽缸裝置內含 $2\\text{ kg}$ 的水，初始時活塞停在底部止擋塊上，此時內部壓力 $P_1 = 100\\text{ kPa}$、乾度 $x_1 = 0.25$。已知唯有當汽缸內壓力升至 $P_{lift} = 500\\text{ kPa}$ 時活塞才會開始向上浮起。今對水加熱直到最終溫度達 $T_3 = 300^\\circ\\text{C}$（參考蒸汽表：$100\\text{ kPa}$ 下 $v_f=0.00104, v_g=1.694\\text{ m}^3/\\text{kg}, u_f=417.4, u_g=2505.6\\text{ kJ/kg}$；$500\\text{ kPa}, 300^\\circ\\text{C}$ 過熱蒸汽 $v_3=0.5226\\text{ m}^3/\\text{kg}, u_3=2803.3, h_3=3064.6\\text{ kJ/kg}$）。試求：\n(一) 初始總體積 $V_1$ 與最終總體積 $V_3$。（6分）\n(二) 整個過程水對外所作之總邊界功 $W_{13}$。（7分）\n(三) 整個過程所需輸入之總熱量 $Q_{13}$，並繪出標示狀態點 1-2-3 之 $P\\text{-}v$ 示意圖。（12分）",
    steps: [
      { title: "Step 1：系統邊界與過程分段判定", content: "取汽缸內 $m = 2\\text{ kg}$ 水為封閉系統。過程分為兩段：(1→2) 活塞未浮起前為定容加熱（$v_2 = v_1$，$P_2 = 500\\text{ kPa}$，$W_{12} = 0$）；(2→3) 活塞浮起後為 $P = 500\\text{ kPa}$ 定壓膨脹至 $T_3 = 300^\\circ\\text{C}$。" },
      { title: "Step 2：初末態比容與總體積計算", content: "態 1（$100\\text{ kPa}, x_1=0.25$）：$v_1 = v_f + x_1(v_g - v_f) = 0.00104 + 0.25(1.694 - 0.00104) = 0.4243\\text{ m}^3/\\text{kg}$，故 $V_1 = m v_1 = 2 \\times 0.4243 = 0.8486\\text{ m}^3$。\n態 2：$v_2 = v_1 = 0.4243\\text{ m}^3/\\text{kg}$（注意 $500\\text{ kPa}$ 時 $v_g \\approx 0.3748 < 0.4243$，故態 2 已進入過熱區！）。\n態 3（$500\\text{ kPa}, 300^\\circ\\text{C}$）：$V_3 = m v_3 = 2 \\times 0.5226 = 1.0452\\text{ m}^3$。" },
      { title: "Step 3：邊界功與第一定律總熱傳", content: "總邊界功：$W_{13} = W_{12} + W_{23} = 0 + P_2(V_3 - V_2) = 500\\text{ kPa} \\times (1.0452 - 0.8486)\\text{ m}^3 = 98.3\\text{ kJ}$。\n態 1 比內能：$u_1 = 417.4 + 0.25(2505.6 - 417.4) = 939.45\\text{ kJ/kg}$。\n由封閉系統第一定律：$Q_{13} = m(u_3 - u_1) + W_{13} = 2(2803.3 - 939.45) + 98.3 = 3727.7 + 98.3 = 3826.0\\text{ kJ}$。" },
      { title: "Step 4：P-v 圖繪製要點與最終答案", content: "畫出蒸汽鐘罩，點 1 在鐘罩內 $100\\text{ kPa}$ 水平線上偏左（$x=0.25$）；1→2 垂直向上穿出右邊飽和氣線達 $500\\text{ kPa}$ 過熱區；2→3 水平向右定壓延伸至 $300^\\circ\\text{C}$ 等溫線，標出 2→3 下方矩形陰影即為功 $98.3\\text{ kJ}$。" }
    ],
    rubric: [
      { text: "正確算出 V₁ = 0.849 m³ 與 V₃ = 1.045 m³", pts: 6 },
      { text: "判斷 1→2 為定容不作功，正確求得 W₁₃ = 98.3 kJ", pts: 7 },
      { text: "正確計算 u₁ 並由第一定律求得 Q₁₃ = 3826 kJ", pts: 7 },
      { text: "繪出含鐘罩之 P-v 圖（1→2 垂直穿出鐘罩、2→3 水平向右）", pts: 5 }
    ]
  },
  {
    id: "e02",
    phase: 1,
    points: 25,
    yearTag: "國營機械專B經典題型 #02｜線性彈簧活塞多段過程",
    title: "理想氣體推動線性彈簧活塞之邊界功與熱傳分析",
    radar: "線性彈簧壓縮量與體積變化成正比，故 $P\\text{-}V$ 圖為斜直線，邊界功直接用梯形面積公式 $W_b = \\frac{P_1 + P_2}{2}(V_2 - V_1)$ 秒殺，千萬別傻傻拆大氣功跟彈簧功分開算而重複計入！",
    prompt: "活塞汽缸內裝有 $0.5\\text{ kg}$ 空氣（視為理想氣體，$R = 0.287\\text{ kJ/(kg·K)}, c_v = 0.718\\text{ kJ/(kg·K)}$），初態壓力 $P_1 = 150\\text{ kPa}$、溫度 $T_1 = 27^\\circ\\text{C}$，此時活塞剛好接觸上方未變形之線性彈簧。今對空氣加熱使體積膨脹為原來的 $2$ 倍，且末態壓力升至 $P_2 = 450\\text{ kPa}$。試求：\n(一) 空氣初始體積 $V_1$ 與末態溫度 $T_2$（以 $\\text{K}$ 及 $^\\circ\\text{C}$ 表示）。（8分）\n(二) 空氣對活塞所作之總邊界功 $W_b$，以及其中用於壓縮彈簧之彈簧功 $W_{spring}$（設大氣加活塞自重對應壓力恆為 $150\\text{ kPa}$）。（9分）\n(三) 空氣吸收之總熱量 $Q_{12}$。（8分）",
    steps: [
      { title: "Step 1：系統假設與狀態方程式", content: "取 $0.5\\text{ kg}$ 空氣為封閉系統，$T_1 = 27 + 273 = 300\\text{ K}$。由 $P_1 V_1 = m R T_1$ 求 $V_1$。" },
      { title: "Step 2：計算 V₁ 與末溫 T₂", content: "$V_1 = \\frac{0.5 \\times 0.287 \\times 300}{150} = 0.287\\text{ m}^3$，$V_2 = 2 V_1 = 0.574\\text{ m}^3$。\n由理想氣體比例式：$T_2 = T_1 \\frac{P_2 V_2}{P_1 V_1} = 300 \\times \\frac{450}{150} \\times 2 = 1800\\text{ K}$（$= 1527^\\circ\\text{C}$）。" },
      { title: "Step 3：梯形邊界功與彈簧功拆解", content: "總邊界功（梯形面積）：$W_b = \\frac{P_1 + P_2}{2}(V_2 - V_1) = \\frac{150 + 450}{2} \\times (0.574 - 0.287) = 300 \\times 0.287 = 86.1\\text{ kJ}$。\n克服大氣與活塞重作功：$W_{atm+p} = P_1(V_2 - V_1) = 150 \\times 0.287 = 43.05\\text{ kJ}$。\n壓縮彈簧功（上方三角形面積）：$W_{spring} = W_b - W_{atm+p} = 86.1 - 43.05 = 43.05\\text{ kJ}$。" },
      { title: "Step 4：第一定律求總吸熱 Q₁₂", content: "$\\Delta U = m c_v (T_2 - T_1) = 0.5 \\times 0.718 \\times (1800 - 300) = 538.5\\text{ kJ}$。\n$Q_{12} = \\Delta U + W_b = 538.5 + 86.1 = 624.6\\text{ kJ}$。" }
    ],
    rubric: [
      { text: "換算 T₁ = 300 K 並正確求得 V₁ = 0.287 m³、T₂ = 1800 K", pts: 8 },
      { text: "利用梯形面積求得總功 W_b = 86.1 kJ 與彈簧功 43.05 kJ", pts: 9 },
      { text: "由第一定律求得 ΔU = 538.5 kJ 與 Q₁₂ = 624.6 kJ", pts: 8 }
    ]
  },
  {
    id: "e03",
    phase: 1,
    points: 25,
    yearTag: "國營機械專B經典題型 #03｜電廠噴嘴與渦輪機穩態流動（SFEE）",
    title: "蒸汽渦輪機結合出口擴散器之功率與流速綜合計算",
    radar: "同時出現比焓 $h$（$\\text{kJ/kg}$）與流速 $V$（$\\text{m/s}$）時，務必在紙上先把 $\\frac{V^2}{2000}$ 寫大大的！少除 1000 會讓動能被放大 1000 倍而整題崩盤！",
    prompt: "水蒸汽以質量流率 $\\dot{m} = 8\\text{ kg/s}$ 穩態進入一蒸汽渦輪機，入口條件為 $P_1 = 8\\text{ MPa}, T_1 = 500^\\circ\\text{C}$（$h_1 = 3399.5\\text{ kJ/kg}$）、入口流速 $V_1 = 60\\text{ m/s}$；出口排汽壓力 $P_2 = 20\\text{ kPa}$、乾度 $x_2 = 0.92$（$20\\text{ kPa}$ 下 $h_f = 251.4, h_{fg} = 2357.5\\text{ kJ/kg}, v_g = 7.648\\text{ m}^3/\\text{kg}$）、出口流速 $V_2 = 180\\text{ m/s}$。已知渦輪機外殼對環境散熱率為 $\\dot{Q}_{loss} = 120\\text{ kW}$，位能差忽略不計。試求：\n(一) 出口蒸汽之比焓 $h_2$ 與出口管徑截面積 $A_2$。（10分）\n(二) 入口與出口之單位質量動能差 $\\Delta ke$（單位：$\\text{kJ/kg}$）。（6分）\n(三) 此渦輪機實際輸出之軸功率 $\\dot{W}_{out}$（單位：$\\text{kW}$ 及 $\\text{MW}$）。（9分）",
    steps: [
      { title: "Step 1：系統邊界與穩態流動方程式（SFEE）", content: "取渦輪機為穩態控制容積：$-\\dot{Q}_{loss} - \\dot{W}_{out} = \\dot{m}[(h_2 - h_1) + \\frac{V_2^2 - V_1^2}{2000}]$。" },
      { title: "Step 2：出口比焓與出口截面積 A₂", content: "$h_2 = h_f + x_2 h_{fg} = 251.4 + 0.92 \\times 2357.5 = 2420.3\\text{ kJ/kg}$。\n出口比容 $v_2 \\approx x_2 v_g = 0.92 \\times 7.648 = 7.036\\text{ m}^3/\\text{kg}$。\n由質量守恆 $\\dot{m} = \\frac{A_2 V_2}{v_2} \\implies A_2 = \\frac{8 \\times 7.036}{180} = 0.3127\\text{ m}^2$。" },
      { title: "Step 3：動能差（除以 2000 防呆！）", content: "$\\Delta ke = \\frac{V_2^2 - V_1^2}{2000} = \\frac{180^2 - 60^2}{2000} = \\frac{32400 - 3600}{2000} = +14.4\\text{ kJ/kg}$。" },
      { title: "Step 4：輸出軸功率計算", content: "$\\dot{W}_{out} = \\dot{m}[(h_1 - h_2) - \\Delta ke] - \\dot{Q}_{loss} = 8 \\times [(3399.5 - 2420.3) - 14.4] - 120 = 8 \\times 964.8 - 120 = 7718.4 - 120 = 7598.4\\text{ kW} \\approx 7.60\\text{ MW}$。" }
    ],
    rubric: [
      { text: "正確求得出口比焓 h₂ = 2420.3 kJ/kg 與截面積 A₂ = 0.313 m²", pts: 10 },
      { text: "動能差正確除以 2000 得 Δke = +14.4 kJ/kg", pts: 6 },
      { text: "正確處理散熱負號並求得軸功率 7598.4 kW (7.60 MW)", pts: 9 }
    ]
  },
  {
    id: "e04",
    phase: 1,
    points: 25,
    yearTag: "國營機械專B經典題型 #04｜非穩態剛性鋼瓶充氣問題",
    title: "高壓空氣主管路對半真空剛性儲氣槽充氣之終溫與充入質量",
    radar: "非穩態控制容積第一定律通式：$Q - W + \\sum m_{in} h_{in} - \\sum m_{out} h_{out} = m_2 u_2 - m_1 u_1$！切記：流進鋼瓶的能量帶流功用『焓 $h_L$』，留在鋼瓶內的氣體用『內能 $u$』！",
    prompt: "一容積 $V = 1.5\\text{ m}^3$ 之絕熱剛性儲氣鋼瓶，初始內含壓力 $P_1 = 100\\text{ kPa}$、溫度 $T_1 = 300\\text{ K}$ 之空氣。今將鋼瓶閥門打開連接至壓力恆為 $P_L = 1000\\text{ kPa}$、溫度恆為 $T_L = 300\\text{ K}$ 之高壓空氣主管路進行充氣，當瓶內壓力達 $P_2 = 1000\\text{ kPa}$ 時立即關閉閥門（空氣視為定比熱理想氣體：$R=0.287\\text{ kJ/kg·K}, c_v=0.718, c_p=1.005, k=1.4$）。試求：\n(一) 充氣前瓶內原有空氣質量 $m_1$。（5分）\n(二) 關閥瞬間瓶內空氣之最終絕對溫度 $T_2$。（12分）\n(三) 此次充氣共充入之空氣質量 $m_{in}$。（8分）",
    steps: [
      { title: "Step 1：取鋼瓶為非穩態絕熱控制容積", content: "絕熱 $Q=0$、剛性無軸功 $W=0$、無流出 $m_{out}=0$。\n質量守恆：$m_{in} = m_2 - m_1$。\n能量守恆：$m_{in} h_L = m_2 u_2 - m_1 u_1 \\implies (m_2 - m_1) c_p T_L = m_2 c_v T_2 - m_1 c_v T_1$。" },
      { title: "Step 2：計算初始質量 m₁", content: "$m_1 = \\frac{P_1 V}{R T_1} = \\frac{100 \\times 1.5}{0.287 \\times 300} = 1.742\\text{ kg}$。" },
      { title: "Step 3：消去未知數求最終溫度 T₂", content: "將 $m_2 = \\frac{P_2 V}{R T_2}$ 與 $c_p/c_v = k = 1.4$ 代入能量式：\n$(m_2 - m_1) k T_L = m_2 T_2 - m_1 T_1$。注意 $m_2 T_2 = \\frac{P_2 V}{R}$，$m_1 T_1 = \\frac{P_1 V}{R}$！\n先算 $m_2 T_2 - m_1 T_1 = \\frac{(1000 - 100) \\times 1.5}{0.287} = 4703.8\\text{ kg·K}$。\n又 $(m_2 - 1.742) \\times 1.4 \\times 300 = 4703.8 \\implies m_2 - 1.742 = 11.200 \\implies m_2 = 12.942\\text{ kg}$！\n再代回 $T_2 = \\frac{P_2 V}{m_2 R} = \\frac{1000 \\times 1.5}{12.942 \\times 0.287} = 403.8\\text{ K}$（$= 130.7^\\circ\\text{C}$）。" },
      { title: "Step 4：充入質量 m_in 與物理檢核", content: "$m_{in} = m_2 - m_1 = 12.942 - 1.742 = 11.20\\text{ kg}$。（檢核：$300\\text{ K} < T_2 = 403.8\\text{ K} < 1.4\\times 300 = 420\\text{ K}$，因為原本瓶內有低溫殘留氣體稀釋，終溫合理介於 $T_L$ 與 $k T_L$ 之間！）" }
    ],
    rubric: [
      { text: "正確列出非穩態能量守恆 m_in · h_L = m₂u₂ − m₁u₁（區分 h 與 u）", pts: 7 },
      { text: "正確算出初始質量 m₁ = 1.742 kg", pts: 5 },
      { text: "利用 m₂T₂ = P₂V/R 技巧解出 m₂ = 12.94 kg 與終溫 T₂ = 403.8 K", pts: 9 },
      { text: "求得充入質量 m_in = 11.20 kg", pts: 4 }
    ]
  },
  {
    id: "e05",
    phase: 2,
    points: 25,
    yearTag: "國營機械專B經典題型 #05｜卡諾熱機驅動卡諾冷凍機複合系統",
    title: "可逆熱機直接驅動可逆冷凍機之熱量分配與極限性能推導",
    radar: "複合循環題先把能量流方塊圖畫出來！熱機輸出功 $W = \\eta_{HE} Q_{H1}$ 直接等於冷凍機輸入功 $W_{in}$，再乘以 $COP_R$ 就得到製冷量 $Q_{L2}$，全過程溫度一律先加 $273$！",
    prompt: "一可逆卡諾熱機由高溫熱源 $T_{H1} = 627^\\circ\\text{C}$ 吸收熱量 $Q_{H1}$，並將廢熱排至大氣環境 $T_0 = 27^\\circ\\text{C}$；此熱機所產生之軸功 $W$ 全部用來驅動另一台工作於冷凍庫 $T_{L2} = -23^\\circ\\text{C}$ 與同一大氣環境 $T_0 = 27^\\circ\\text{C}$ 之間的可逆卡諾冷凍機。若要求冷凍庫每小時移除熱量 $\\dot{Q}_{L2} = 18,000\\text{ kJ/h}$，試求：\n(一) 卡諾熱機之熱效率 $\\eta_{th}$ 與卡諾冷凍機之性能係數 $COP_R$。（8分）\n(二) 所需連接軸功率 $\\dot{W}$（$\\text{kW}$）及高溫熱源供給熱率 $\\dot{Q}_{H1}$（$\\text{kW}$）。（9分）\n(三) 兩台機器合計排向 $27^\\circ\\text{C}$ 大氣環境之總排熱率 $\\dot{Q}_{0,total}$（$\\text{kW}$）。（8分）",
    steps: [
      { title: "Step 1：全數換算絕對溫度", content: "$T_{H1} = 627 + 273 = 900\\text{ K}$，$T_0 = 27 + 273 = 300\\text{ K}$，$T_{L2} = -23 + 273 = 250\\text{ K}$。\n製冷率換 $\\text{kW}$：$\\dot{Q}_{L2} = 18,000 / 3600 = 5.0\\text{ kW}$。" },
      { title: "Step 2：計算卡諾效率與 COP_R", content: "$\\eta_{th} = 1 - \\frac{T_0}{T_{H1}} = 1 - \\frac{300}{900} = \\frac{2}{3} \\approx 66.67\\%$。\n$COP_R = \\frac{T_{L2}}{T_0 - T_{L2}} = \\frac{250}{300 - 250} = 5.0$。" },
      { title: "Step 3：求軸功率與高溫供給熱率", content: "$\\dot{W} = \\frac{\\dot{Q}_{L2}}{COP_R} = \\frac{5.0}{5.0} = 1.0\\text{ kW}$。\n$\\dot{Q}_{H1} = \\frac{\\dot{W}}{\\eta_{th}} = \\frac{1.0}{2/3} = 1.5\\text{ kW}$。" },
      { title: "Step 4：排向大氣環境之總排熱率（整體第一定律檢核！）", content: "熱機排熱 $\\dot{Q}_{0,HE} = \\dot{Q}_{H1} - \\dot{W} = 1.5 - 1.0 = 0.5\\text{ kW}$。\n冷凍機排熱 $\\dot{Q}_{0,R} = \\dot{Q}_{L2} + \\dot{W} = 5.0 + 1.0 = 6.0\\text{ kW}$。\n總排熱率 $\\dot{Q}_{0,total} = 0.5 + 6.0 = 6.5\\text{ kW}$（檢核：$\\dot{Q}_{H1} + \\dot{Q}_{L2} = 1.5 + 5.0 = 6.5\\text{ kW}$，能量完全守恆！）。" }
    ],
    rubric: [
      { text: "所有溫度換算絕對溫標 K，且 18000 kJ/h 正確換算為 5.0 kW", pts: 5 },
      { text: "求得 η_th = 66.67% 與 COP_R = 5.0", pts: 8 },
      { text: "求得軸功率 1.0 kW 與高溫吸熱率 1.5 kW", pts: 6 },
      { text: "包含熱機與冷凍機兩股排熱，正確求得總排熱率 6.5 kW", pts: 6 }
    ]
  },
  {
    id: "e06",
    phase: 2,
    points: 25,
    yearTag: "國營機械專B經典題型 #06｜絕熱壓縮機等熵效率與不可逆可用能損失",
    title: "空氣壓縮機之等熵效率、熵增率與損失功（Gouy-Stodola）分析",
    radar: "壓縮機是耗功元件：等熵出口溫 $T_{2s} = T_1(P_2/P_1)^{(k-1)/k}$ 比實際出口溫 $T_{2a}$ 低！算熵增 $\\dot{S}_{gen}$ 時，因為絕熱無熱傳，$\\dot{S}_{gen} = \\dot{m}(s_{2a} - s_1)$，別漏掉減去 $R\\ln(P_2/P_1)$ 項！",
    prompt: "空氣（$c_p = 1.005\\text{ kJ/kg·K}, R = 0.287\\text{ kJ/kg·K}, k = 1.4$）以 $\\dot{m} = 2\\text{ kg/s}$、$P_1 = 100\\text{ kPa}$、$T_1 = 300\\text{ K}$ 進入一絕熱壓縮機，出口壓力為 $P_2 = 800\\text{ kPa}$，實測出口溫度為 $T_{2a} = 580\\text{ K}$。環境死態溫度 $T_0 = 300\\text{ K}$。試求：\n(一) 等熵壓縮出口溫度 $T_{2s}$ 與此壓縮機之等熵效率 $\\eta_C$。（10分）\n(二) 實際所需輸入軸功率 $\\dot{W}_{in}$。（6分）\n(三) 壓縮過程之熵增率 $\\dot{S}_{gen}$ 與可用能破壞率（不可逆性 $\\dot{I}$），並繪出 $T\\text{-}s$ 圖。（9分）",
    steps: [
      { title: "Step 1：求等熵出口溫度 T₂s", content: "$T_{2s} = T_1 \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = 300 \\times (8)^{0.2857} = 300 \\times 1.8114 = 543.4\\text{ K}$。" },
      { title: "Step 2：壓縮機等熵效率與實際輸入功率", content: "定比熱下 $\\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1} = \\frac{T_{2s} - T_1}{T_{2a} - T_1} = \\frac{543.4 - 300}{580 - 300} = \\frac{243.4}{280} = 86.93\\%$。\n實際功率 $\\dot{W}_{in} = \\dot{m} c_p (T_{2a} - T_1) = 2 \\times 1.005 \\times (580 - 300) = 562.8\\text{ kW}$。" },
      { title: "Step 3：熵增率與可用能破壞率", content: "$\\Delta s = c_p \\ln\\frac{T_{2a}}{T_1} - R \\ln\\frac{P_2}{P_1} = 1.005 \\ln\\frac{580}{300} - 0.287 \\ln(8) = 0.6626 - 0.5968 = +0.0658\\text{ kJ/(kg·K)}$。\n（速算妙招：因為 $s_{2s} = s_1$ 且 2s 與 2a 同在 $P_2$ 等壓線上，直接用 $\\Delta s = c_p \\ln(T_{2a}/T_{2s}) = 1.005 \\ln(580/543.4) = 0.0655\\text{ kJ/kg·K}$，省去算壓力項又不易按錯！）\n$\\dot{S}_{gen} = \\dot{m} \\Delta s = 2 \\times 0.0656 = 0.1312\\text{ kW/K}$。\n不可逆損失率 $\\dot{I} = T_0 \\dot{S}_{gen} = 300 \\times 0.1312 = 39.4\\text{ kW}$。" },
      { title: "Step 4：T-s 圖繪製要點", content: "畫出兩條向右上傾斜的等壓線 $P_1=100\\text{ kPa}$ 與 $P_2=800\\text{ kPa}$；1→2s 垂直向上至 $P_2$ 線，1→2a 虛線向右上偏斜至 $P_2$ 線更高溫處（$s_{2a} > s_{2s}$）。" }
    ],
    rubric: [
      { text: "正確求得 T₂s = 543.4 K 與壓縮機效率 η_C = 86.9%", pts: 10 },
      { text: "求得實際耗功功率 562.8 kW", pts: 6 },
      { text: "正確求得 Δs = 0.0656 kJ/kg·K、S_gen = 0.131 kW/K 與不可逆損失 39.4 kW（含 T-s 圖）", pts: 9 }
    ]
  },
  {
    id: "e07",
    phase: 2,
    points: 25,
    yearTag: "國營機械專B經典題型 #07｜孤立系統熱平衡與最大可回收功（Exergy）",
    title: "高溫鍛件投入冷卻油槽之熵增與若改接可逆熱機之最大可作功",
    radar: "考場雙子題：第(一)小題直接接觸冷卻無作功（$Q_{iron} + Q_{oil} = 0$）產生不可逆熵增；第(二)小題若在兩有限熱容量物體間接卡諾熱機直到兩者達共同終溫 $T_f'$，秘訣是『令總熵變 $\\Delta S_{total} = 0$』先解出幾何平均終溫 $T_f'$，再用 $-\\Delta U_{total}$ 求最大功！",
    prompt: "一質量 $m_1 = 50\\text{ kg}$、比熱 $c_1 = 0.45\\text{ kJ/(kg·K)}$、初溫 $T_{1i} = 600\\text{ K}$ 之鋼鐵鍛件，投入裝有 $m_2 = 150\\text{ kg}$、比熱 $c_2 = 2.0\\text{ kJ/(kg·K)}$、初溫 $T_{2i} = 300\\text{ K}$ 冷卻油之絕熱油槽中達熱平衡。試求：\n(一) 直接混合達平衡後之最終共同溫度 $T_f$ 與整個過程產生之總熵增 $S_{gen}$。（13分）\n(二) 若不直接接觸，改以一可逆熱機在鍛件與冷卻油之間操作直到兩者溫度相等為止，理論上最多可輸出多少功 $W_{max}$？（12分）",
    steps: [
      { title: "Step 1：熱容量計算與直接混合平衡終溫 T_f", content: "鋼鐵熱容 $C_1 = m_1 c_1 = 50 \\times 0.45 = 22.5\\text{ kJ/K}$；冷卻油熱容 $C_2 = m_2 c_2 = 150 \\times 2.0 = 300\\text{ kJ/K}$。\n絕熱無功第一定律：$C_1(T_f - 600) + C_2(T_f - 300) = 0 \\implies T_f = \\frac{22.5\\times 600 + 300\\times 300}{22.5 + 300} = \\frac{103,500}{322.5} = 320.93\\text{ K}$。" },
      { title: "Step 2：直接混合之總熵增 S_gen", content: "$S_{gen} = C_1 \\ln\\frac{T_f}{T_{1i}} + C_2 \\ln\\frac{T_f}{T_{2i}} = 22.5 \\ln\\frac{320.93}{600} + 300 \\ln\\frac{320.93}{300} = 22.5(-0.6257) + 300(0.06744) = -14.078 + 20.232 = +6.154\\text{ kJ/K} > 0$。" },
      { title: "Step 3：可逆熱機操作（令總熵增為零求可逆終溫 T_f'）", content: "可逆過程 $\\Delta S_{total} = C_1 \\ln\\frac{T_f'}{600} + C_2 \\ln\\frac{T_f'}{300} = 0 \\implies \\ln T_f' = \\frac{22.5 \\ln 600 + 300 \\ln 300}{322.5} = 5.7522 \\implies T_f' = e^{5.7522} = 314.88\\text{ K}$。" },
      { title: "Step 4：由第一定律求最大可輸出功 W_max", content: "$W_{max} = -\\Delta U_{total} = C_1(600 - T_f') + C_2(300 - T_f') = 103,500 - 322.5 \\times 314.88 = 103,500 - 101,549 = 1951\\text{ kJ}$！" }
    ],
    rubric: [
      { text: "求得直接混合平衡溫度 T_f = 320.93 K", pts: 6 },
      { text: "求得直接混合總熵增 S_gen = +6.15 kJ/K", pts: 7 },
      { text: "利用可逆過程 ΔS = 0 解出可逆終溫 T_f' = 314.88 K", pts: 6 },
      { text: "求得最大可回收功 W_max = 1951 kJ", pts: 6 }
    ]
  },
  {
    id: "e08",
    phase: 2,
    points: 25,
    yearTag: "國營機械專B經典題型 #08｜熱力一般關係式與 Maxwell 證明題",
    title: "由 Helmholtz 與 Gibbs 自由能推導 Maxwell 關係式並證明理想氣體內能僅為溫度函數",
    radar: "國營專B每兩三年就會突襲一題熱力微分關係式證明！只要背熟兩句話：1. $du = Tds - Pdv$；2. 對完全微分二階混合偏導數相等 $\\frac{\\partial^2}{\\partial x \\partial y} = \\frac{\\partial^2}{\\partial y \\partial x}$，就能現場推導所有 Maxwell 式，一字不漏拿滿 25 分！",
    prompt: "熱力學一般關係式為推導真實氣體物性表的數學基石。試完整推導證明：\n(一) 由內能基本微分式 $du = T\\,ds - P\\,dv$ 出發，定義亥姆霍茲函數（Helmholtz function）$a = u - Ts$，推導出對應之 Maxwell 關係式 $\\left(\\frac{\\partial s}{\\partial v}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_v$。（12分）\n(二) 利用上述關係式與第一 $Tds$ 方程式，證明一般純物質滿足 $\\left(\\frac{\\partial u}{\\partial v}\\right)_T = T\\left(\\frac{\\partial P}{\\partial T}\\right)_v - P$，並據此證明遵循 $Pv = RT$ 之理想氣體其內能僅為溫度之函數 $u = u(T)$。（13分）",
    steps: [
      { title: "Step 1：對 Helmholtz 函數 a = u − Ts 全微分", content: "$da = du - T\\,ds - s\\,dT = (T\\,ds - P\\,dv) - T\\,ds - s\\,dT = -s\\,dT - P\\,dv$。" },
      { title: "Step 2：利用完全微分性質得 Maxwell 關係式", content: "因 $a(T, v)$ 為狀態性質，$da$ 為完全微分，故二階混合偏導數相等：\n$\\left[\\frac{\\partial (-s)}{\\partial v}\\right]_T = \\left[\\frac{\\partial (-P)}{\\partial T}\\right]_v \\implies \\left(\\frac{\\partial s}{\\partial v}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_v$。（得證第(一)小題）" },
      { title: "Step 3：推導 (∂u/∂v)_T 一般式", content: "取 $s = s(T, v)$，則 $ds = \\left(\\frac{\\partial s}{\\partial T}\\right)_v dT + \\left(\\frac{\\partial s}{\\partial v}\\right)_T dv$，代入 $du = T\\,ds - P\\,dv$：\n$du = T\\left(\\frac{\\partial s}{\\partial T}\\right)_v dT + \\left[T\\left(\\frac{\\partial s}{\\partial v}\\right)_T - P\\right] dv$。\n對照 $du = c_v dT + (\\partial u/\\partial v)_T dv$，並將 Maxwell 式代入括號中，立得：\n$\\left(\\frac{\\partial u}{\\partial v}\\right)_T = T\\left(\\frac{\\partial P}{\\partial T}\\right)_v - P$。" },
      { title: "Step 4：代入理想氣體 Pv = RT 完成證明", content: "對理想氣體 $P = \\frac{RT}{v}$，在定比容 $v$ 下對 $T$ 偏微分得 $\\left(\\frac{\\partial P}{\\partial T}\\right)_v = \\frac{R}{v}$。\n代回上式：$\\left(\\frac{\\partial u}{\\partial v}\\right)_T = T\\left(\\frac{R}{v}\\right) - P = P - P = 0$！\n故理想氣體在定溫下內能隨比容變化為零，證得 $u = u(T)$ 僅為溫度之函數。" }
    ],
    rubric: [
      { text: "正確推導出 da = −s dT − P dv", pts: 6 },
      { text: "引用完全微分混合偏導數相等證得 (∂s/∂v)_T = (∂P/∂T)_v", pts: 6 },
      { text: "展開 ds 並證得 (∂u/∂v)_T = T(∂P/∂T)_v − P", pts: 7 },
      { text: "代入 Pv = RT 得 (∂u/∂v)_T = 0 證明 u = u(T)", pts: 6 }
    ]
  },
  {
    id: "e09",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #09｜空氣標準 Otto 循環與 MEP 計算",
    title: "四行程汽油引擎奧圖循環（Otto Cycle）各點狀態、熱效率與平均有效壓力",
    radar: "Otto 循環兩個定容過程（2→3 定容吸熱用 $c_v$，4→1 定容排熱用 $c_v$！千萬別誤代 $c_p$！），且因為 $v_4 = v_1, v_3 = v_2$，壓縮比與膨脹比相同：$T_2/T_1 = T_3/T_4 = r^{k-1}$！",
    prompt: "一理想空氣標準奧圖循環（Otto Cycle）壓縮比 $r = 9$，壓縮開始時空氣狀態為 $P_1 = 100\\text{ kPa}, T_1 = 300\\text{ K}$。已知每一循環定容燃燒輸入熱量為 $q_{in} = 800\\text{ kJ/kg}$（空氣定比熱：$R = 0.287\\text{ kJ/kg·K}, c_v = 0.718\\text{ kJ/kg·K}, k = 1.4$）。試求：\n(一) 循環最高溫度 $T_3$ 與最高壓力 $P_3$。（10分）\n(二) 循環熱效率 $\\eta_{th}$ 與單位質量淨功 $w_{net}$。（8分）\n(三) 此循環之平均有效壓力 $\\text{MEP}$（$\\text{kPa}$），並繪出 $P\\text{-}v$ 與 $T\\text{-}s$ 圖。（7分）",
    steps: [
      { title: "Step 1：等熵壓縮 1→2 求 T₂, P₂", content: "$r^{k-1} = 9^{0.4} = 2.4082$。\n$T_2 = T_1 r^{k-1} = 300 \\times 2.4082 = 722.5\\text{ K}$；\n$P_2 = P_1 r^k = 100 \\times 9^{1.4} = 100 \\times 21.674 = 2167.4\\text{ kPa}$。" },
      { title: "Step 2：定容吸熱 2→3 求最高溫 T₃ 與最高壓 P₃", content: "$q_{in} = c_v (T_3 - T_2) \\implies T_3 = 722.5 + \\frac{800}{0.718} = 722.5 + 1114.2 = 1836.7\\text{ K}$。\n定容過程 $v_3 = v_2$：$P_3 = P_2 \\frac{T_3}{T_2} = 2167.4 \\times \\frac{1836.7}{722.5} = 5510\\text{ kPa}$（$= 5.51\\text{ MPa}$）。" },
      { title: "Step 3：熱效率與淨功 w_net", content: "$\\eta_{th} = 1 - \\frac{1}{r^{k-1}} = 1 - \\frac{1}{2.4082} = 58.48\\%$。\n$w_{net} = \\eta_{th} \\cdot q_{in} = 0.5848 \\times 800 = 467.8\\text{ kJ/kg}$。" },
      { title: "Step 4：平均有效壓力 MEP 與循環圖", content: "$v_1 = \\frac{R T_1}{P_1} = \\frac{0.287 \\times 300}{100} = 0.861\\text{ m}^3/\\text{kg}$，$v_2 = v_1 / 9 = 0.0957\\text{ m}^3/\\text{kg}$。\n$\\text{MEP} = \\frac{w_{net}}{v_1 - v_2} = \\frac{467.8}{0.861 - 0.0957} = \\frac{467.8}{0.7653} = 611.3\\text{ kPa}$。" }
    ],
    rubric: [
      { text: "正確求得 T₂ = 722.5 K, T₃ = 1836.7 K 與最高壓 P₃ = 5510 kPa（定容吸熱用 c_v）", pts: 10 },
      { text: "求得熱效率 η_th = 58.48% 與淨功 467.8 kJ/kg", pts: 8 },
      { text: "正確求得 MEP = 611.3 kPa 並繪出 P-v / T-s 圖", pts: 7 }
    ]
  },
  {
    id: "e10",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #10｜空氣標準 Diesel 循環與截斷比",
    title: "柴油引擎迪塞爾循環（Diesel Cycle）截斷比、膨脹比與熱效率分析",
    radar: "Diesel 循環最容易算錯 3→4 的膨脹比！因為 2→3 定壓膨脹了截斷比 $r_c = v_3/v_2$，剩下的等熵膨脹比只有 $v_4/v_3 = \\frac{v_1/v_2}{v_3/v_2} = \\frac{r}{r_c}$，而且 2→3 定壓吸熱要用 $c_p$，4→1 定容排熱卻要用 $c_v$！",
    prompt: "一理想迪塞爾循環（Diesel Cycle）壓縮比 $r = 18$，壓縮起點為 $P_1 = 100\\text{ kPa}, T_1 = 300\\text{ K}$，定壓燃燒終了之最高溫度為 $T_3 = 2000\\text{ K}$（空氣定比熱：$c_p = 1.005, c_v = 0.718\\text{ kJ/kg·K}, k = 1.4$）。試求：\n(一) 壓縮終點溫度 $T_2$ 與截斷比（Cutoff ratio）$r_c = v_3 / v_2$。（8分）\n(二) 膨脹終點溫度 $T_4$。（8分）\n(三) 單位質量吸熱 $q_{in}$、排熱 $q_{out}$ 與循環熱效率 $\\eta_{th}$。（9分）",
    steps: [
      { title: "Step 1：等熵壓縮 1→2 與截斷比 r_c", content: "$T_2 = T_1 r^{k-1} = 300 \\times 18^{0.4} = 300 \\times 3.1777 = 953.3\\text{ K}$。\n因 2→3 為定壓過程（$P_3 = P_2$），由理想氣體定律得截斷比：$r_c = \\frac{v_3}{v_2} = \\frac{T_3}{T_2} = \\frac{2000}{953.3} = 2.098$。" },
      { title: "Step 2：等熵膨脹 3→4 求 T₄（膨脹比為 r / r_c！）", content: "$\\frac{v_4}{v_3} = \\frac{v_1}{v_3} = \\frac{r}{r_c} = \\frac{18}{2.098} = 8.580$。\n$T_4 = T_3 \\left(\\frac{v_3}{v_4}\\right)^{k-1} = 2000 \\times \\left(\\frac{1}{8.580}\\right)^{0.4} = \\frac{2000}{2.3625} = 846.6\\text{ K}$。" },
      { title: "Step 3：定壓吸熱 q_in 與定容排熱 q_out", content: "$q_{in} = c_p (T_3 - T_2) = 1.005 \\times (2000 - 953.3) = 1051.9\\text{ kJ/kg}$（定壓用 $c_p$！）。\n$q_{out} = c_v (T_4 - T_1) = 0.718 \\times (846.6 - 300) = 392.5\\text{ kJ/kg}$（定容用 $c_v$！）。" },
      { title: "Step 4：循環熱效率與公式雙重驗算", content: "$\\eta_{th} = 1 - \\frac{q_{out}}{q_{in}} = 1 - \\frac{392.5}{1051.9} = 62.69\\%$。\n（公式驗算：$1 - \\frac{1}{18^{0.4}} \\frac{2.098^{1.4} - 1}{1.4(2.098 - 1)} = 1 - 0.3147 \\times 1.1856 = 62.69\\%$，完全吻合！）" }
    ],
    rubric: [
      { text: "正確求得 T₂ = 953.3 K 與截斷比 r_c = 2.10", pts: 8 },
      { text: "正確使用膨脹比 r/r_c 求得 T₄ = 846.6 K", pts: 8 },
      { text: "吸熱用 c_p、排熱用 c_v，求得 η_th = 62.7%", pts: 9 }
    ]
  },
  {
    id: "e11",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #11｜含不可逆效率與再生器之 Brayton 燃氣渦輪循環",
    title: "台電燃氣渦輪機含壓縮機／渦輪等熵效率與再生器效能之實際熱效率",
    radar: "台電機械超愛考這題！三大順序千萬別亂：① 先算等熵 $T_{2s}, T_{4s}$；② 立刻用 $\\eta_C, \\eta_T$ 轉出實際溫度 $T_{2a}, T_{4a}$；③ 再生器效能 $\\varepsilon = \\frac{T_5 - T_{2a}}{T_{4a} - T_{2a}}$ 必須用『實際溫度 $T_{2a}, T_{4a}$』代入，最後燃燒室吸熱只剩 $c_p(T_3 - T_5)$！",
    prompt: "一燃氣渦輪發電機組按空氣標準布雷頓再生循環運作：壓縮機入口 $P_1 = 100\\text{ kPa}, T_1 = 300\\text{ K}$，壓比 $r_p = 10$，渦輪機入口最高溫 $T_3 = 1400\\text{ K}$。已知壓縮機等熵效率 $\\eta_C = 80\\%$，渦輪機等熵效率 $\\eta_T = 85\\%$，再生器效能（Effectiveness）$\\varepsilon = 75\\%$（壓降忽略，空氣定比熱 $c_p = 1.005\\text{ kJ/kg·K}, k = 1.4$）。試求：\n(一) 壓縮機實際出口溫度 $T_{2a}$ 與渦輪機實際出口溫度 $T_{4a}$。（10分）\n(二) 回功比（Back Work Ratio, $r_{bw} = w_C / w_T$）與單位質量淨功 $w_{net}$。（7分）\n(三) 經再生器預熱後進入燃燒室之空氣溫度 $T_5$ 與整座機組之熱效率 $\\eta_{th}$。（8分）",
    steps: [
      { title: "Step 1：求等熵與實際出口溫度 T₂a, T₄a", content: "等熵壓比因子：$r_p^{(k-1)/k} = 10^{0.2857} = 1.9307$。\n$T_{2s} = 300 \\times 1.9307 = 579.2\\text{ K} \\implies T_{2a} = T_1 + \\frac{T_{2s} - T_1}{\\eta_C} = 300 + \\frac{279.2}{0.80} = 649.0\\text{ K}$。\n$T_{4s} = \\frac{1400}{1.9307} = 725.1\\text{ K} \\implies T_{4a} = T_3 - \\eta_T(T_3 - T_{4s}) = 1400 - 0.85(1400 - 725.1) = 826.3\\text{ K}$。" },
      { title: "Step 2：計算回功比 r_bw 與淨功 w_net", content: "$w_C = c_p(T_{2a} - T_1) = 1.005(649.0 - 300) = 350.7\\text{ kJ/kg}$。\n$w_T = c_p(T_3 - T_{4a}) = 1.005(1400 - 826.3) = 576.6\\text{ kJ/kg}$。\n回功比 $r_{bw} = \\frac{350.7}{576.6} = 60.82\\%$（燃氣渦輪機壓縮耗功佔渦輪產功一半以上！）。\n淨功 $w_{net} = 576.6 - 350.7 = 225.9\\text{ kJ/kg}$。" },
      { title: "Step 3：再生器出口溫度 T₅（確認 T₄a > T₂a 可再生）", content: "因 $T_{4a} = 826.3 > T_{2a} = 649.0\\text{ K}$，可有效預熱：\n$T_5 = T_{2a} + \\varepsilon(T_{4a} - T_{2a}) = 649.0 + 0.75(826.3 - 649.0) = 782.0\\text{ K}$。" },
      { title: "Step 4：燃燒室吸熱與整體熱效率", content: "$q_{in} = c_p(T_3 - T_5) = 1.005(1400 - 782.0) = 621.1\\text{ kJ/kg}$。\n$\\eta_{th} = \\frac{w_{net}}{q_{in}} = \\frac{225.9}{621.1} = 36.37\\%$（若無再生器則 $q_{in}=754.8$，效率僅 $29.9\\%$！）。" }
    ],
    rubric: [
      { text: "正確求得實際溫度 T₂a = 649.0 K 與 T₄a = 826.3 K（除以 η_C、乘以 η_T 無誤）", pts: 10 },
      { text: "求得回功比 60.8% 與淨功 225.9 kJ/kg", pts: 7 },
      { text: "求得預熱溫度 T₅ = 782.0 K 與整體熱效率 36.37%", pts: 8 }
    ]
  },
  {
    id: "e12",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #12｜Brayton 最大淨功最佳壓比推導證明",
    title: "證明理想布雷頓循環在固定上下限溫度 (T_min, T_max) 下之最大淨功壓比",
    radar: "這題是經濟部聯招與高考機械三年一遇的純推導送分題！把 $w_{net}$ 寫成變數 $x = r_p^{(k-1)/k}$ 的函數，對 $x$ 微分令為 $0$，三行微積分就能拿滿 25 分！",
    prompt: "在燃氣渦輪機設計中，環境進氣溫度 $T_1 = T_{min}$ 與渦輪葉片材料耐受最高溫 $T_3 = T_{max}$ 為固定常數。假設空氣為定比熱理想氣體（比熱比 $k$），試完整推導：\n(一) 證明理想布雷頓循環產生最大單位質量淨功 $w_{net,max}$ 時，壓縮機出口溫度與渦輪機出口溫度相等（$T_2 = T_4 = \\sqrt{T_{min} T_{max}}$）。（13分）\n(二) 推導出對應之最佳壓力比 $r_{p,opt}$ 表達式，以及在此最佳壓比運作時之循環熱效率 $\\eta_{th,opt}$。（12分）",
    steps: [
      { title: "Step 1：令無因次溫比變數 x = r_p^{(k−1)/k}", content: "等熵壓縮 $T_2 = T_1 x$；等熵膨脹 $T_4 = T_3 / x$。\n單位質量淨功：$w_{net} = w_T - w_C = c_p(T_3 - T_4) - c_p(T_2 - T_1) = c_p\\left(T_3 - \\frac{T_3}{x} - T_1 x + T_1\\right)$。" },
      { title: "Step 2：對 x 微分令為零求極大值", content: "$\\frac{d w_{net}}{d x} = c_p\\left(\\frac{T_3}{x^2} - T_1\\right) = 0 \\implies x^2 = \\frac{T_3}{T_1} \\implies x_{opt} = \\sqrt{\\frac{T_{max}}{T_{min}}}$（且二階導數 $-2c_p T_3/x^3 < 0$ 確為極大值）。" },
      { title: "Step 3：證明 T₂ = T₄ 並求最佳壓比 r_p,opt", content: "代回溫度：$T_2 = T_{min} \\sqrt{\\frac{T_{max}}{T_{min}}} = \\sqrt{T_{min} T_{max}}$；$T_4 = \\frac{T_{max}}{\\sqrt{T_{max}/T_{min}}} = \\sqrt{T_{min} T_{max}}$，故證得 $T_2 = T_4 = \\sqrt{T_{min} T_{max}}$！\n由 $r_{p,opt}^{(k-1)/k} = (T_{max}/T_{min})^{1/2}$，兩邊取 $k/(k-1)$ 次方得：\n$$r_{p,opt} = \\left(\\frac{T_{max}}{T_{min}}\\right)^{\\frac{k}{2(k-1)}}$$" },
      { title: "Step 4：求此最佳壓比下之熱效率 η_th,opt", content: "$$\\eta_{th,opt} = 1 - \\frac{1}{r_{p,opt}^{(k-1)/k}} = 1 - \\frac{1}{x_{opt}} = 1 - \\sqrt{\\frac{T_{min}}{T_{max}}}$$\n（有趣洞察：剛好等於同溫限卡諾效率 $1 - T_{min}/T_{max}$ 的平方根關係！）" }
    ],
    rubric: [
      { text: "以壓比參數正確寫出 w_net 函數並微分求極值", pts: 8 },
      { text: "證得 T₂ = T₄ = √(T_min · T_max)", pts: 5 },
      { text: "正確推導出 r_p,opt = (T_max / T_min)^{k / [2(k−1)]}", pts: 7 },
      { text: "推導出 η_th,opt = 1 − √(T_min / T_max)", pts: 5 }
    ]
  },
  {
    id: "e13",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #13｜台電汽力廠「再熱朗肯循環 Reheat Rankine」",
    title: "含高壓與低壓兩段渦輪機之理想再熱朗肯循環效率與蒸汽流率計算",
    radar: "再熱朗肯循環最常漏算『再熱器吸熱量 $(h_5 - h_4)$』與『低壓渦輪功 $(h_5 - h_6)$』！記住鍋爐總吸熱是兩段相加：$q_{in} = (h_3 - h_2) + (h_5 - h_4)$，渦輪總功也是兩段相加：$w_T = (h_3 - h_4) + (h_5 - h_6)$！",
    prompt: "台電某汽力發電機組採用理想再熱朗肯循環（Ideal Reheat Rankine Cycle）：主蒸汽以 $P_3 = 10\\text{ MPa}, T_3 = 500^\\circ\\text{C}$（$h_3 = 3375.1, s_3 = 6.5995$）進入高壓渦輪機等熵膨脹至 $P_4 = 1.0\\text{ MPa}$（高壓排汽經查表等熵恰為 $h_4 = 2793.7\\text{ kJ/kg}$），隨即送回鍋爐再熱器定壓加熱至 $T_5 = 500^\\circ\\text{C}$（$1.0\\text{ MPa}, 500^\\circ\\text{C}$ 下 $h_5 = 3479.1, s_5 = 7.7642$），再進入低壓渦輪機等熵膨脹至冷凝器壓力 $P_6 = 10\\text{ kPa}$（$10\\text{ kPa}$ 飽和表：$v_f=0.00101, h_f=191.8, h_{fg}=2392.1, s_f=0.6492, s_{fg}=7.4996$）。若機組要求淨發電功率 $\\dot{W}_{net} = 300\\text{ MW}$，試求：\n(一) 低壓渦輪出口乾度 $x_6$ 與比焓 $h_6$。（8分）\n(二) 給水泵輸入功 $w_p$、鍋爐總吸熱 $q_{in}$ 與循環熱效率 $\\eta_{th}$。（10分）\n(三) 所需主蒸汽質量流率 $\\dot{m}$（$\\text{kg/s}$），並繪出標示 1~6 點之 $T\\text{-}s$ 圖。（7分）",
    steps: [
      { title: "Step 1：低壓渦輪等熵膨脹 5→6 求乾度 x₆ 與 h₆", content: "$s_6 = s_5 = 7.7642 < s_g(10\\text{ kPa}) = 8.1488$，位於濕蒸汽區：\n$x_6 = \\frac{s_6 - s_f}{s_{fg}} = \\frac{7.7642 - 0.6492}{7.4996} = 0.9487$（乾度高達 $94.9\\%$，完全避免葉片水滴侵蝕！）。\n$h_6 = h_f + x_6 h_{fg} = 191.8 + 0.9487 \\times 2392.1 = 2461.2\\text{ kJ/kg}$。" },
      { title: "Step 2：給水泵功 w_p 與出口焓 h₂", content: "$w_p = v_1(P_2 - P_1) = 0.00101 \\times (10000 - 10) = 10.09\\text{ kJ/kg}$。\n$h_2 = h_1 + w_p = 191.8 + 10.09 = 201.9\\text{ kJ/kg}$。" },
      { title: "Step 3：總渦輪功、總吸熱與熱效率", content: "$w_T = (h_3 - h_4) + (h_5 - h_6) = (3375.1 - 2793.7) + (3479.1 - 2461.2) = 581.4 + 1017.9 = 1599.3\\text{ kJ/kg}$。\n$w_{net} = w_T - w_p = 1599.3 - 10.1 = 1589.2\\text{ kJ/kg}$。\n$q_{in} = (h_3 - h_2) + (h_5 - h_4) = (3375.1 - 201.9) + (3479.1 - 2793.7) = 3173.2 + 685.4 = 3858.6\\text{ kJ/kg}$。\n$\\eta_{th} = \\frac{1589.2}{3858.6} = 41.19\\%$。" },
      { title: "Step 4：求 300 MW 機組蒸汽流率並繪 T-s 圖", content: "$300\\text{ MW} = 300,000\\text{ kW} \\implies \\dot{m} = \\frac{300,000}{1589.2} = 188.8\\text{ kg/s}$。\n$T\\text{-}s$ 圖要點：3→4 垂直下降至 $1\\text{ MPa}$ 線、4→5 沿 $1\\text{ MPa}$ 等壓線向右上再熱回 $500^\\circ\\text{C}$、5→6 垂直下降穿入鐘罩右緣。" }
    ],
    rubric: [
      { text: "正確求得低壓排汽乾度 x₆ = 0.949 與 h₆ = 2461.2 kJ/kg", pts: 8 },
      { text: "泵功 10.1 kJ/kg 及兩段吸熱 q_in = 3858.6 kJ/kg 無遺漏，求得 η_th = 41.2%", pts: 10 },
      { text: "正確換算 300 MW = 300,000 kW 求得流率 188.8 kg/s 並繪出鋸齒狀再熱 T-s 圖", pts: 7 }
    ]
  },
  {
    id: "e14",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #14｜台電汽力廠「再生朗肯循環 Open FWH」",
    title: "含開放式飼水加熱器（除氧器）之再生朗肯循環抽汽分率與效率計算",
    radar: "再生朗肯循環有『兩台給水泵（冷凝水泵 Pump I 與鍋爐給水泵 Pump II）』！而且低壓段（流經低壓渦輪、冷凝器、Pump I）的流量只有 $(1 - y)$，算低壓渦輪功與 Pump I 耗功時千萬別忘了乘上 $(1 - y)$！",
    prompt: "一理想再生朗肯循環設有 1 座開放式飼水加熱器（Open FWH）：鍋爐出口主蒸汽（流量設為 $1$）於 $P_5 = 8\\text{ MPa}, T_5 = 500^\\circ\\text{C}$（$h_5 = 3399.5, s_5 = 6.7266$）進入渦輪機，膨脹至中段壓力 $P_6 = 1.0\\text{ MPa}$ 時抽出質量分率為 $y$ 之蒸汽（等熵查得 $h_6 = 2852.0\\text{ kJ/kg}$）送入 Open FWH；剩餘分率 $(1-y)$ 繼續膨脹至冷凝器壓力 $P_7 = 10\\text{ kPa}$（等熵查得 $h_7 = 2144.1\\text{ kJ/kg}$）。冷凝器出口飽和液（$h_1 = 191.8, v_1 = 0.00101$）經泵 I 升壓至 $1.0\\text{ MPa}$ 進入 FWH 與抽汽混合成 $1.0\\text{ MPa}$ 飽和液（$h_3 = 762.5, v_3 = 0.001127$），再經泵 II 升壓至 $8\\text{ MPa}$ 送回鍋爐。試求：\n(一) 泵 I 出口焓 $h_2$、泵 II 出口焓 $h_4$。（6分）\n(二) 開放式飼水加熱器之抽汽分率 $y$。（8分）\n(三) 單位主蒸汽之總渦輪功 $w_T$、總泵功 $w_P$ 與循環熱效率 $\\eta_{th}$。（11分）",
    steps: [
      { title: "Step 1：兩段給水泵功與出口比焓", content: "泵 I（$10\\to 1000\\text{ kPa}$）：$w_{p1} = 0.00101(1000 - 10) = 1.00\\text{ kJ/kg} \\implies h_2 = 191.8 + 1.0 = 192.8\\text{ kJ/kg}$。\n泵 II（$1000\\to 8000\\text{ kPa}$）：$w_{p2} = 0.001127(8000 - 1000) = 7.89\\text{ kJ/kg} \\implies h_4 = 762.5 + 7.89 = 770.4\\text{ kJ/kg}$。" },
      { title: "Step 2：對 Open FWH 列絕熱能量平衡求抽汽比 y", content: "$y h_6 + (1 - y) h_2 = 1 \\cdot h_3 \\implies y = \\frac{h_3 - h_2}{h_6 - h_2} = \\frac{762.5 - 192.8}{2852.0 - 192.8} = \\frac{569.7}{2659.2} = 0.2142$（抽汽 $21.42\\%$）。" },
      { title: "Step 3：按實際流量比例計算渦輪功與泵功", content: "$w_T = 1 \\cdot (h_5 - h_6) + (1 - y)(h_6 - h_7) = (3399.5 - 2852.0) + (1 - 0.2142)(2852.0 - 2144.1) = 547.5 + 0.7858 \\times 707.9 = 547.5 + 556.3 = 1103.8\\text{ kJ/kg}$。\n$w_P = (1 - y) w_{p1} + 1 \\cdot w_{p2} = 0.7858 \\times 1.00 + 7.89 = 8.68\\text{ kJ/kg}$。\n$w_{net} = 1103.8 - 8.68 = 1095.1\\text{ kJ/kg}$。" },
      { title: "Step 4：鍋爐吸熱與再生循環熱效率", content: "因給水已被預熱至 $h_4 = 770.4\\text{ kJ/kg}$，鍋爐吸熱大幅減少為：$q_{in} = h_5 - h_4 = 3399.5 - 770.4 = 2629.1\\text{ kJ/kg}$。\n$\\eta_{th} = \\frac{1095.1}{2629.1} = 41.65\\%$！" }
    ],
    rubric: [
      { text: "正確算出兩段泵出口焓 h₂ = 192.8 與 h₄ = 770.4 kJ/kg", pts: 6 },
      { text: "由 FWH 能量平衡解出抽汽分率 y = 0.2142", pts: 8 },
      { text: "低壓渦輪功與泵 I 功皆正確乘以 (1−y)，求得 w_net = 1095.1 kJ/kg 與 η_th = 41.65%", pts: 11 }
    ]
  },
  {
    id: "e15",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #15｜蒸汽壓縮冷凍循環與壓縮機耗電計算",
    title: "R-134a 空調冰水機組之冷媒流率、壓縮機功率、節流後乾度與 COP",
    radar: "冷凍循環 4 點查表防呆：態 1（蒸發器出口飽和氣 $h_1=h_g$）、態 3（冷凝器出口飽和液 $h_3=h_f$）、態 4（節流閥出口等焓 $h_4 = h_3$，絕非等熵！），壓縮機若有等熵效率 $\\eta_C$，實際耗功要除以 $\\eta_C$！",
    prompt: "一採用 R-134a 為冷媒之蒸汽壓縮冷凍系統，蒸發器壓力為 $0.14\\text{ MPa}$（飽和溫度 $-18.77^\\circ\\text{C}$，$h_f = 27.08, h_{fg} = 212.08, h_g = 239.16\\text{ kJ/kg}, s_g = 0.9446\\text{ kJ/kg·K}$），冷凝器壓力為 $0.80\\text{ MPa}$（飽和溫度 $31.31^\\circ\\text{C}$，$h_f = 95.47, h_g = 267.29\\text{ kJ/kg}$）。假設蒸發器出口為飽和蒸氣、冷凝器出口為飽和液體，壓縮機在 $0.80\\text{ MPa}$ 下對應等熵出口比焓為 $h_{2s} = 275.4\\text{ kJ/kg}$，壓縮機等熵效率為 $\\eta_C = 80\\%$。若冷凍負載為 $\\dot{Q}_L = 14.37\\text{ kW}$，試求：\n(一) 膨脹閥出口進入蒸發器時之冷媒乾度 $x_4$。（6分）\n(二) 所需冷媒質量流率 $\\dot{m}_r$（$\\text{kg/s}$）。（6分）\n(三) 壓縮機實際出口焓 $h_{2a}$、所需輸入電功率 $\\dot{W}_{in}$ 與實際性能係數 $COP_R$。（13分）",
    steps: [
      { title: "Step 1：各點焓值與節流後乾度 x₄", content: "$h_1 = h_g(0.14\\text{ MPa}) = 239.16\\text{ kJ/kg}$；$h_3 = h_f(0.80\\text{ MPa}) = 95.47\\text{ kJ/kg}$。\n節流等焓：$h_4 = h_3 = 95.47\\text{ kJ/kg}$。\n$x_4 = \\frac{h_4 - h_{f,0.14}}{h_{fg,0.14}} = \\frac{95.47 - 27.08}{212.08} = 0.3225$（即節流後有 $32.25\\%$ 閃發蒸氣）。" },
      { title: "Step 2：求冷媒質量流率", content: "單位冷媒冷凍效應 $q_L = h_1 - h_4 = 239.16 - 95.47 = 143.69\\text{ kJ/kg}$。\n$\\dot{m}_r = \\frac{\\dot{Q}_L}{q_L} = \\frac{14.37}{143.69} = 0.100\\text{ kg/s}$。" },
      { title: "Step 3：壓縮機實際出口焓與耗電功率", content: "$w_{C,s} = h_{2s} - h_1 = 275.4 - 239.16 = 36.24\\text{ kJ/kg}$。\n實際壓縮功 $w_{C,a} = \\frac{w_{C,s}}{\\eta_C} = \\frac{36.24}{0.80} = 45.30\\text{ kJ/kg} \\implies h_{2a} = 239.16 + 45.30 = 284.46\\text{ kJ/kg}$。\n輸入功率 $\\dot{W}_{in} = \\dot{m}_r w_{C,a} = 0.100 \\times 45.30 = 4.53\\text{ kW}$。" },
      { title: "Step 4：實際冷凍性能係數 COP_R", content: "$COP_R = \\frac{\\dot{Q}_L}{\\dot{W}_{in}} = \\frac{14.37}{4.53} = 3.172$。" }
    ],
    rubric: [
      { text: "利用節流 h₄ = h₃ 求得進入蒸發器乾度 x₄ = 0.3225", pts: 6 },
      { text: "求得冷媒質量流率 0.100 kg/s", pts: 6 },
      { text: "正確除以 η_C = 0.8 求得壓縮機功率 4.53 kW 與 COP_R = 3.17", pts: 13 }
    ]
  },
  {
    id: "e16",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #16｜多段壓縮中間冷卻最佳中間壓力證明與省功計算",
    title: "兩段式空氣壓縮機具完全中間冷卻之最小耗功條件推導與計算",
    radar: "寫出單段可逆多變／等熵開放系統壓縮功 $w = \\frac{k R T_1}{k-1}[(P_2/P_1)^{(k-1)/k} - 1]$，兩段相加後對中間壓力 $P_x$ 微分令為零，立刻證出幾何平均 $P_x = \\sqrt{P_1 P_2}$！",
    prompt: "工業廠房需將 $T_1 = 300\\text{ K}, P_1 = 100\\text{ kPa}$ 之空氣壓縮至 $P_4 = 1600\\text{ kPa}$（空氣 $R = 0.287\\text{ kJ/kg·K}, k = 1.4$）。若改採兩段等熵壓縮，並在兩段之間設置等壓中間冷卻器（Intercooler）將空氣冷卻回 $T_3 = T_1 = 300\\text{ K}$。試求：\n(一) 推導證明使總壓縮功最小之最佳中間壓力為 $P_x = \\sqrt{P_1 P_4}$，並算出本題之 $P_x$。（10分）\n(二) 計算採用此最佳兩段壓縮所需之單位質量總壓縮功 $w_{2-stage}$。（8分）\n(三) 比較若不採分段而直接單段等熵壓縮至 $1600\\text{ kPa}$ 所需之功 $w_{1-stage}$，計算省功百分比並於 $P\\text{-}v$ 圖標示省功面積。（7分）",
    steps: [
      { title: "Step 1：推導兩段壓縮功與最佳中間壓力 P_x", content: "因 $T_3 = T_1$，總壓縮功 $w = \\frac{k R T_1}{k-1}\\left[\\left(\\frac{P_x}{P_1}\\right)^{\\frac{k-1}{k}} + \\left(\\frac{P_4}{P_x}\\right)^{\\frac{k-1}{k}} - 2\\right]$。\n對 $P_x$ 微分令為 0：$\\frac{P_x}{P_1} = \\frac{P_4}{P_x} \\implies P_x = \\sqrt{P_1 P_4}$。\n本題 $P_x = \\sqrt{100 \\times 1600} = 400\\text{ kPa}$（每段壓比皆為 $4$）。" },
      { title: "Step 2：計算兩段壓縮總功", content: "係數 $\\frac{k R T_1}{k-1} = \\frac{1.4 \\times 0.287 \\times 300}{0.4} = 301.35\\text{ kJ/kg}$。\n$4^{0.2857} = 1.4860$，兩段功相等：$w_{2-stage} = 2 \\times 301.35 \\times (1.4860 - 1) = 292.9\\text{ kJ/kg}$。" },
      { title: "Step 3：計算單段壓縮功與省功百分比", content: "單段壓比 $16$：$16^{0.2857} = 2.2082 \\implies w_{1-stage} = 301.35 \\times (2.2082 - 1) = 364.1\\text{ kJ/kg}$。\n省功量 $\\Delta w = 364.1 - 292.9 = 71.2\\text{ kJ/kg}$，省功百分比 $= \\frac{71.2}{364.1} = 19.55\\%$！" },
      { title: "Step 4：P-v 圖省功面積說明", content: "在 $P\\text{-}v$ 圖上（開放系統功為向左投影至縱軸之 $\\int v\\,dP$ 面積！），$P_x = 400\\text{ kPa}$ 定壓冷卻使比容向左縮回等溫線，夾在單段等熵線與第二段等熵線之間的四邊形陰影即為省下的 $71.2\\text{ kJ/kg}$！" }
    ],
    rubric: [
      { text: "完整微分證得 P_x = √(P₁P₄) = 400 kPa", pts: 10 },
      { text: "正確求得兩段總壓縮功 292.9 kJ/kg", pts: 8 },
      { text: "求得單段功 364.1 kJ/kg、省功 19.55% 並正確繪出 P-v 省功陰影區", pts: 7 }
    ]
  },
  {
    id: "e17",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #17｜理想氣體隔板抽除絕熱混合與熵增",
    title: "雙室異種理想氣體絕熱自由混合之終溫、終壓與總熵增計算",
    radar: "異種理想氣體在絕熱剛性雙室混合：① 總功 $W=0, Q=0 \\implies \\Delta U_A + \\Delta U_B = 0$ 求終溫 $T_f$；② 算各別氣體熵變時，壓力項必須代各自的『混合後分壓 $P_{i,f} = y_i P_f$』（不能代總壓 $P_f$！），或者改用第一 $Tds$ 式 $\\Delta S_i = m_i[c_{v,i}\\ln(T_f/T_i) + R_i\\ln(V_{total}/V_i)]$ 最不容易出錯！",
    prompt: "一絕熱剛性容器由隔板分為兩室：A 室裝有 $m_A = 2\\text{ kg}$ 氮氣（$\\text{N}_2, M_A = 28, R_A = 0.2968, c_{v,A} = 0.743\\text{ kJ/kg·K}$），初態 $P_A = 400\\text{ kPa}, T_A = 400\\text{ K}$；B 室裝有 $m_B = 0.5\\text{ kg}$ 氦氣（$\\text{He}, M_B = 4, R_B = 2.0785, c_{v,B} = 3.116\\text{ kJ/kg·K}$），初態 $P_B = 200\\text{ kPa}, T_B = 300\\text{ K}$。今抽去隔板使兩氣體充分混合達平衡。試求：\n(一) A、B 兩室原容積 $V_A, V_B$ 與容器總容積 $V_{total}$。（6分）\n(二) 混合平衡後之最終溫度 $T_f$ 與混合物總壓力 $P_f$。（10分）\n(三) 此混合過程產生之總熵增 $S_{gen}$（$\\text{kJ/K}$）。（9分）",
    steps: [
      { title: "Step 1：計算各室容積", content: "$V_A = \\frac{m_A R_A T_A}{P_A} = \\frac{2 \\times 0.2968 \\times 400}{400} = 0.5936\\text{ m}^3$。\n$V_B = \\frac{m_B R_B T_B}{P_B} = \\frac{0.5 \\times 2.0785 \\times 300}{200} = 1.5589\\text{ m}^3$。\n$V_{total} = 0.5936 + 1.5589 = 2.1525\\text{ m}^3$。" },
      { title: "Step 2：由絕熱剛性第一定律 ΔU = 0 求終溫 T_f", content: "$m_A c_{v,A}(T_f - 400) + m_B c_{v,B}(T_f - 300) = 0$\n$C_{v,A} = 2 \\times 0.743 = 1.486\\text{ kJ/K}$；$C_{v,B} = 0.5 \\times 3.116 = 1.558\\text{ kJ/K}$。\n$T_f = \\frac{1.486 \\times 400 + 1.558 \\times 300}{1.486 + 1.558} = \\frac{594.4 + 467.4}{3.044} = 348.8\\text{ K}$。" },
      { title: "Step 3：求混合後分壓與總壓 P_f", content: "各氣體充滿總容積 $V_{total}$：\n$P_{A,f} = \\frac{m_A R_A T_f}{V_{total}} = \\frac{2 \\times 0.2968 \\times 348.8}{2.1525} = 96.2\\text{ kPa}$；\n$P_{B,f} = \\frac{m_B R_B T_f}{V_{total}} = \\frac{0.5 \\times 2.0785 \\times 348.8}{2.1525} = 168.4\\text{ kPa}$。\n道耳頓總壓：$P_f = 96.2 + 168.4 = 264.6\\text{ kPa}$。" },
      { title: "Step 4：用體積式求各氣體熵變與總熵增 S_gen", content: "$\\Delta S_A = m_A[c_{v,A}\\ln\\frac{T_f}{T_A} + R_A\\ln\\frac{V_{total}}{V_A}] = 1.486\\ln\\frac{348.8}{400} + 0.5936\\ln\\frac{2.1525}{0.5936} = -0.2036 + 0.7652 = +0.5616\\text{ kJ/K}$。\n$\\Delta S_B = 1.558\\ln\\frac{348.8}{300} + 1.0393\\ln\\frac{2.1525}{1.5589} = +0.2349 + 0.3356 = +0.5705\\text{ kJ/K}$。\n$S_{gen} = \\Delta S_A + \\Delta S_B = +1.132\\text{ kJ/K}$。" }
    ],
    rubric: [
      { text: "正確求得 V_A = 0.594 m³, V_B = 1.559 m³, V_total = 2.153 m³", pts: 6 },
      { text: "由 ΔU = 0 解出 T_f = 348.8 K 與混合總壓 P_f = 264.6 kPa", pts: 10 },
      { text: "以個別體積膨脹（或分壓）正確求得總熵增 S_gen = +1.132 kJ/K", pts: 9 }
    ]
  },
  {
    id: "e18",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #18｜空調濕空氣冷卻除濕過程分析",
    title: "空調箱冷卻除濕盤管之凝結水量與冷卻負載計算",
    radar: "濕空氣除濕題唯一守恆不變的基準是『乾空氣質量流率 $\\dot{m}_a$』！所有的比濕度 $\\omega_1, \\omega_2$ 跟比焓 $h_1, h_2$ 全部都是『每公斤乾空氣』！冷卻後達露點凝結時，離開盤管的空氣必為 $100\\%$ 飽和濕空氣（$\\phi_2 = 1.0$）！",
    prompt: "大氣壓力 $P = 100\\text{ kPa}$ 下，外氣以乾球溫度 $T_1 = 35^\\circ\\text{C}$、相對濕度 $\\phi_1 = 60\\%$、體積流率 $\\dot{V}_1 = 60\\text{ m}^3/\\text{min}$ 進入空調冷卻除濕盤管，冷卻至出口溫度 $T_2 = 15^\\circ\\text{C}$ 之飽和狀態（$\\phi_2 = 100\\%$），凝結水亦以 $15^\\circ\\text{C}$ 排出（$h_{w2} = 63.0\\text{ kJ/kg}$）。已知飽和蒸汽壓：$35^\\circ\\text{C}$ 時 $P_{g1} = 5.629\\text{ kPa}, h_{g1} = 2564.6\\text{ kJ/kg}$；$15^\\circ\\text{C}$ 時 $P_{g2} = 1.706\\text{ kPa}, h_{g2} = 2528.3\\text{ kJ/kg}$；乾空氣 $R_a = 0.287\\text{ kJ/kg·K}, c_{p,a} = 1.005\\text{ kJ/kg·K}$。試求：\n(一) 入口與出口之比濕度 $\\omega_1, \\omega_2$（$\\text{kg}_v/\\text{kg}_{da}$）。（8分）\n(二) 乾空氣質量流率 $\\dot{m}_a$（$\\text{kg/s}$）與每小時除濕凝結水量 $\\dot{m}_w$（$\\text{kg/h}$）。（8分）\n(三) 冷卻盤管所需移除之熱傳率 $\\dot{Q}_{out}$（$\\text{kW}$）。（9分）",
    steps: [
      { title: "Step 1：進出口水氣分壓與比濕度 ω₁, ω₂", content: "入口：$P_{v1} = \\phi_1 P_{g1} = 0.60 \\times 5.629 = 3.377\\text{ kPa}$，$P_{a1} = 100 - 3.377 = 96.623\\text{ kPa}$。\n$\\omega_1 = 0.622 \\frac{3.377}{96.623} = 0.02174\\text{ kg}_v/\\text{kg}_{da}$。\n出口（$\\phi_2 = 1.0$）：$P_{v2} = 1.706\\text{ kPa}$，$\\omega_2 = 0.622 \\frac{1.706}{100 - 1.706} = 0.01080\\text{ kg}_v/\\text{kg}_{da}$。" },
      { title: "Step 2：乾空氣質量流率與除濕水量", content: "每秒進氣體積 $\\dot{V}_1 = 60 / 60 = 1.0\\text{ m}^3/\\text{s}$。\n乾空氣質量流率 $\\dot{m}_a = \\frac{P_{a1} \\dot{V}_1}{R_a T_1} = \\frac{96.623 \\times 1.0}{0.287 \\times 308.15} = 1.0925\\text{ kg}_{da}/\\text{s}$。\n凝結水率 $\\dot{m}_w = \\dot{m}_a(\\omega_1 - \\omega_2) = 1.0925 \\times (0.02174 - 0.01080) = 0.01195\\text{ kg/s} = 43.03\\text{ kg/h}$。" },
      { title: "Step 3：進出口濕空氣比焓（以乾空氣為基準）", content: "$h_1 = c_{p,a} T_1 + \\omega_1 h_{g1} = 1.005(35) + 0.02174(2564.6) = 35.18 + 55.75 = 90.93\\text{ kJ/kg}_{da}$。\n$h_2 = c_{p,a} T_2 + \\omega_2 h_{g2} = 1.005(15) + 0.01080(2528.3) = 15.08 + 27.31 = 42.39\\text{ kJ/kg}_{da}$。" },
      { title: "Step 4：冷卻盤管能量平衡求 Q_out", content: "$\\dot{Q}_{out} = \\dot{m}_a[(h_1 - h_2) - (\\omega_1 - \\omega_2) h_{w2}] = 1.0925 \\times [(90.93 - 42.39) - 0.01094 \\times 63.0] = 1.0925 \\times (48.54 - 0.69) = 52.28\\text{ kW}$。" }
    ],
    rubric: [
      { text: "正確求得 ω₁ = 0.02174 與 ω₂ = 0.01080 kg_v/kg_da", pts: 8 },
      { text: "以乾空氣分壓 P_a1 求得乾空氣流率 1.093 kg/s 與除濕量 43.0 kg/h", pts: 8 },
      { text: "能量平衡含凝結水帶走之焓，求得冷卻量 52.3 kW", pts: 9 }
    ]
  },
  {
    id: "e19",
    phase: 3,
    points: 25,
    yearTag: "國營機械專B經典題型 #19｜碳氫燃料過量空氣燃燒與煙氣露點溫度",
    title: "丙烷（C₃H₈）過量空氣完全燃燒之空燃比與排煙水氣凝結露點",
    radar: "燃燒露點題考台電鍋爐防酸蝕核心觀念！煙氣露點溫度就是『煙氣中水蒸氣分壓 $P_{v,prod} = y_{\\text{H}_2\\text{O}} P_{total}$ 所對應的飽和溫度 $T_{sat}(P_v)$』！算煙氣總莫耳數時千萬別漏掉隨過量空氣進來的大量氮氣 $\\text{N}_2$ 與剩餘氧氣 $\\text{O}_2$！",
    prompt: "丙烷（$\\text{C}_3\\text{H}_8$，分子量 $44\\text{ kg/kmol}$）使用 $150\\%$ 理論空氣（即 $50\\%$ 過量空氣，空氣分子量 $28.97$，含 $1\\text{ O}_2 + 3.76\\text{ N}_2$）在總壓力 $P = 100\\text{ kPa}$ 下完全燃燒。試求：\n(一) 寫出 $100\\%$ 理論空氣與 $150\\%$ 理論空氣下之平衡化學反應方程式。（8分）\n(二) 實際質量空氣燃料比 $AF_{act}$（$\\text{kg}_{air}/\\text{kg}_{fuel}$）。（8分）\n(三) 燃燒產物（煙氣）中水蒸氣之分壓 $P_v$ 及煙氣開始結露之露點溫度 $T_{dp}$（參考飽和表：$40^\\circ\\text{C}$ 時 $P_{sat}=7.385\\text{ kPa}$，$45.81^\\circ\\text{C}$ 時 $P_{sat}=10.00\\text{ kPa}$）。（9分）",
    steps: [
      { title: "Step 1：理論與 150% 過量空氣燃燒方程式", content: "理論（$100\\%$）：$\\text{C}_3\\text{H}_8 + 5(\\text{O}_2 + 3.76\\text{N}_2) \\to 3\\text{CO}_2 + 4\\text{H}_2\\text{O} + 18.8\\text{N}_2$（理論氧係數 $a_{th} = 3 + 8/4 = 5$）。\n實際（$150\\%$）：$\\text{C}_3\\text{H}_8 + 7.5(\\text{O}_2 + 3.76\\text{N}_2) \\to 3\\text{CO}_2 + 4\\text{H}_2\\text{O} + 2.5\\text{O}_2 + 28.2\\text{N}_2$。" },
      { title: "Step 2：實際質量空燃比 AF_act", content: "$m_{air} = 7.5 \\times 4.76 \\times 28.97 = 35.70 \\times 28.97 = 1034.2\\text{ kg}$；$m_{fuel} = 1 \\times 44 = 44\\text{ kg}$。\n$AF_{act} = \\frac{1034.2}{44} = 23.51\\text{ kg}_{air}/\\text{kg}_{fuel}$。" },
      { title: "Step 3：煙氣總莫耳數與水蒸氣分壓 P_v", content: "產物總莫耳數 $N_{prod} = 3(\\text{CO}_2) + 4(\\text{H}_2\\text{O}) + 2.5(\\text{O}_2) + 28.2(\\text{N}_2) = 37.7\\text{ kmol}$。\n水氣莫耳分率 $y_v = \\frac{4}{37.7} = 0.1061$。\n水氣分壓 $P_v = y_v P = 0.1061 \\times 100 = 10.61\\text{ kPa}$（略高於 $10\\text{ kPa}$；若以題給表內插估算或查表：$10.0\\text{ kPa}$ 對應 $45.81^\\circ\\text{C}$，故 $T_{dp} \\approx 46.9^\\circ\\text{C}$）。" },
      { title: "Step 4：工程意義補充（申論加分亮點）", content: "台電鍋爐煙道排氣溫度必須維持高於露點（且含硫燃料需高於酸露點 $120\\sim 140^\\circ\\text{C}$），以免水氣凝結腐蝕空氣預熱器與煙囪！" }
    ],
    rubric: [
      { text: "正確平衡 150% 理論空氣方程式（含剩餘 2.5 O₂ 與 28.2 N₂）", pts: 8 },
      { text: "正確求得實際空燃比 AF = 23.51 kg_air/kg_fuel", pts: 8 },
      { text: "求得煙氣總莫耳數 37.7、水氣分壓 10.61 kPa 與露點約 46.9°C", pts: 9 }
    ]
  },
  {
    id: "e20",
    phase: 4,
    points: 25,
    yearTag: "國營機械專B經典題型 #20｜台電燃氣—汽力複循環發電廠（Combined Cycle）壓軸綜合題",
    title: "頂部 Brayton 與底部 Rankine 透過廢熱鍋爐（HRSG）耦合之複循環總效率",
    radar: "複循環壓軸題的核心橋樑就是『廢熱回收鍋爐 HRSG 的絕熱能量平衡』：燃氣流率 $\\dot{m}_g \\times (h_4 - h_5)$ 完全等於水蒸汽流率 $\\dot{m}_s \\times (h_c - h_b)$！先由 HRSG 解出氣水流量比，再把頂部燃氣淨功與底部汽輪機淨功相加除以燃燒室唯一一次吸熱 $\\dot{Q}_{in}$！",
    prompt: "台電某複循環發電機組由頂部布雷頓燃氣渦輪循環與底部朗肯汽力循環透過絕熱廢熱回收鍋爐（HRSG）串聯組成：\n• 頂部燃氣側：空氣質量流率 $\\dot{m}_g = 100\\text{ kg/s}$，$c_p = 1.005\\text{ kJ/kg·K}$，燃燒室輸入熱率 $\\dot{Q}_{in} = 80,000\\text{ kW}$，燃氣輪機組本身淨輸出電功率為 $\\dot{W}_{net,gas} = 28,000\\text{ kW}$；燃氣輪機排氣以 $T_4 = 850\\text{ K}$ 進入 HRSG，放熱給水蒸汽後以 $T_5 = 450\\text{ K}$ 排入煙囪。\n• 底部水蒸汽側：給水經泵加壓後以 $h_b = 200\\text{ kJ/kg}$ 進入 HRSG，吸熱變成過熱蒸汽 $h_c = 3400\\text{ kJ/kg}$ 進入汽輪機膨脹發電，排汽至冷凝器時比焓 $h_d = 2280\\text{ kJ/kg}$（給水泵耗功已計入 $h_b$，冷凝水飽和液 $h_a = 192\\text{ kJ/kg}$）。試求：\n(一) 廢熱鍋爐 HRSG 所產出之水蒸汽質量流率 $\\dot{m}_s$（$\\text{kg/s}$）。（9分）\n(二) 底部汽力循環之淨輸出電功率 $\\dot{W}_{net,steam}$（$\\text{kW}$）。（8分）\n(三) 整座複循環發電廠之總淨發電功率（$\\text{MW}$）與整體複循環熱效率 $\\eta_{cc}$（並與單獨燃氣循環效率比較）。（8分）",
    steps: [
      { title: "Step 1：對廢熱鍋爐 HRSG 列絕熱能量平衡求蒸汽流率", content: "燃氣放熱率 $= \\dot{m}_g c_p (T_4 - T_5) = 100 \\times 1.005 \\times (850 - 450) = 40,200\\text{ kW}$。\n水側吸熱平衡：$\\dot{m}_s (h_c - h_b) = 40,200 \\implies \\dot{m}_s = \\frac{40,200}{3400 - 200} = \\frac{40,200}{3200} = 12.5625\\text{ kg/s}$。" },
      { title: "Step 2：計算底部汽力循環淨輸出功率", content: "汽輪機單位功 $w_{T,s} = h_c - h_d = 3400 - 2280 = 1120\\text{ kJ/kg}$；\n泵單位功 $w_{P,s} = h_b - h_a = 200 - 192 = 8\\text{ kJ/kg}$。\n底部淨功率 $\\dot{W}_{net,steam} = \\dot{m}_s (1120 - 8) = 12.5625 \\times 1112 = 13,969.5\\text{ kW} \\approx 13.97\\text{ MW}$。" },
      { title: "Step 3：複循環總淨發電功率與整體熱效率", content: "總淨功率 $\\dot{W}_{total} = \\dot{W}_{net,gas} + \\dot{W}_{net,steam} = 28,000 + 13,969.5 = 41,969.5\\text{ kW} \\approx 41.97\\text{ MW}$。\n注意唯一外部燃料輸入僅在頂部燃燒室 $\\dot{Q}_{in} = 80,000\\text{ kW}$！\n複循環總熱效率 $\\eta_{cc} = \\frac{41,969.5}{80,000} = 52.46\\%$！" },
      { title: "Step 4：與單獨燃氣渦輪機組效率對照", content: "若無底部汽力循環，單獨燃氣循環效率僅 $\\eta_{gas} = \\frac{28,000}{80,000} = 35.0\\%$；加裝 HRSG 與底部汽輪機後不需多燒一滴燃料，效率直接由 $35.0\\%$ 躍升至 $52.46\\%$！" }
    ],
    rubric: [
      { text: "由 HRSG 能量守恆正確求得蒸汽流率 12.56 kg/s", pts: 9 },
      { text: "扣除泵功求得底部汽力循環淨功率 13,970 kW", pts: 8 },
      { text: "唯一熱輸入只計燃燒室 80,000 kW，求得總功率 41.97 MW 與複循環效率 52.46%", pts: 8 }
    ]
  },
  {
    id: "e21",
    phase: 1,
    points: 25,
    yearTag: "國營機械專B經典題型 #21｜底部止擋塊水蒸汽冷卻落座兩段過程",
    title: "含底部止擋塊之過熱水蒸汽冷卻壓縮、凝結入罩與 P-v 圖繪製",
    radar: "本題與 #01 剛好是經典鏡像！「過熱蒸汽冷卻遇到底部止擋塊」代表順序為：先向左『定壓冷卻壓縮（$W_{12} = P_1(V_2 - V_1) < 0$）』直到撞到止擋塊，再垂直向下『定容冷卻降壓（$W_{23} = 0$）』！務必檢查撞擋瞬間 $v_2$ 是否已進入鐘罩內，並牢記 $W_{13}$ 帶負號再代入 $Q_{13} = \\Delta U + W_{13}$！",
    prompt: "一垂直無摩擦活塞汽缸裝置內含 $m = 2.0\\text{ kg}$ 的過熱水蒸汽，初始狀態為 $P_1 = 1.0\\text{ MPa}\\,(1000\\text{ kPa})$、$T_1 = 300^\\circ\\text{C}$（查表：$v_1 = 0.25799\\text{ m}^3/\\text{kg}, u_1 = 2793.7\\text{ kJ/kg}$）。汽缸下方設有底部止擋塊，當內部體積縮小至 $V_{\\text{stops}} = 0.20\\text{ m}^3$ 時活塞便落座停住不再下降。今對汽缸持續冷卻散熱，直到末態壓力降至 $P_3 = 200\\text{ kPa}$（飽和表：$1000\\text{ kPa}$ 下 $T_{sat} = 179.88^\\circ\\text{C}, v_f = 0.001127, v_g = 0.1944\\text{ m}^3/\\text{kg}$；$200\\text{ kPa}$ 下 $v_f = 0.001061, v_g = 0.8858\\text{ m}^3/\\text{kg}, u_f = 504.50, u_g = 2529.1\\text{ kJ/kg}$）。試求：\n(一) 活塞剛落座於底部止擋塊瞬間（態 2）之相態、溫度 $T_2$ 與乾度 $x_2$。（7分）\n(二) 末態 3（$P_3 = 200\\text{ kPa}$）之乾度 $x_3$ 與比內能 $u_3$，以及全程水蒸汽對外之總邊界功 $W_{13}$（須標註正負號物理意義）。（8分）\n(三) 全程總熱傳量 $Q_{13}$（須註明吸熱或放熱），並繪出標示狀態點 1–2–3 與過程方向箭頭之 $P\\text{-}v$ 示意圖。（10分）",
    steps: [
      { title: "Step 1：系統邊界與冷卻兩段過程判別", content: "取缸內 $m = 2.0\\text{ kg}$ 水為封閉系統。初態體積 $V_1 = m v_1 = 2.0 \\times 0.25799 = 0.5160\\text{ m}^3 > V_{\\text{stops}}(0.20\\text{ m}^3)$，故過程分為兩段：(1→2) 活塞自由向下，於 $P_1 = 1000\\text{ kPa}$ 定壓冷卻縮小至 $V_2 = 0.20\\text{ m}^3$；(2→3) 活塞卡在底部止擋塊上，以 $v_3 = v_2 = 0.1000\\text{ m}^3/\\text{kg}$ 定容降壓至 $P_3 = 200\\text{ kPa}$。" },
      { title: "Step 2：折點 2（落座瞬間）相態與乾度 x₂", content: "態 2 條件為 $P_2 = 1000\\text{ kPa}$、$v_2 = V_{\\text{stops}}/m = 0.20/2.0 = 0.1000\\text{ m}^3/\\text{kg}$。\n查 $1000\\text{ kPa}$ 飽和值：因 $v_f(0.001127) < 0.1000 < v_g(0.1944)$，活塞落座時「已進入濕蒸汽鐘罩內」！\n故溫度即飽和溫度 $T_2 = 179.88^\\circ\\text{C}$，乾度 $x_2 = \\frac{0.1000 - 0.001127}{0.1944 - 0.001127} = 0.5116$。" },
      { title: "Step 3：末態 3 物性與總邊界功 W₁₃", content: "態 3（$P_3 = 200\\text{ kPa}, v_3 = 0.1000\\text{ m}^3/\\text{kg}$）：因 $v_f(0.001061) < 0.1000 < v_g(0.8858)$，仍位於濕蒸汽區。\n$x_3 = \\frac{0.1000 - 0.001061}{0.8858 - 0.001061} = 0.1118$；$u_3 = 504.50 + 0.1118(2529.1 - 504.50) = 730.9\\text{ kJ/kg}$。\n總邊界功：$W_{13} = P_1(V_2 - V_1) + 0 = 1000 \\times (0.20 - 0.5160) = -316.0\\text{ kJ}$（負號代表外界對水蒸汽輸入壓縮功 $316.0\\text{ kJ}$）。" },
      { title: "Step 4：第一定律總熱傳 Q₁₃ 與 P-v 圖繪製要點", content: "由封閉系統第一定律（務必保留 $W_{13}$ 負號！）：\n$Q_{13} = m(u_3 - u_1) + W_{13} = 2.0(730.9 - 2793.7) + (-316.0) = -4125.6 - 316.0 = -4441.6\\text{ kJ}$（向外放熱 $4441.6\\text{ kJ}$）。\nP-v 圖畫出鐘罩：點 1 在 $1000\\text{ kPa}$ 過熱區右側；1→2 水平向左穿入鐘罩至點 2（$x_2=0.5116$，下方陰影代表壓縮功 $|W_{12}| = 316\\text{ kJ}$）；2→3 垂直向下至 $200\\text{ kPa}$ 水平線上之點 3（$x_3=0.1118$）。" }
    ],
    rubric: [
      { text: "正確判斷落座態 2 位於濕蒸汽區，求出 T₂ = 179.88°C 與 x₂ = 0.5116", pts: 7 },
      { text: "求得 x₃ = 0.1118、u₃ = 730.9 kJ/kg 與負功 W₁₃ = -316.0 kJ（含物理意義）", pts: 8 },
      { text: "保留功負號求得 Q₁₃ = -4441.6 kJ（放熱）並繪出正確方向之 P-v 鐘罩圖", pts: 10 }
    ]
  }
];
