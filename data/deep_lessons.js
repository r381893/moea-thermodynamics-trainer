// 每日排程深度擴充教材庫（window.DEEP_LESSONS）
// 鍵值為 day 編號（例如 1..250），會自動覆蓋並升級 curriculum.js 對應單元的 depthLevel 為 "deep"
window.DEEP_LESSONS = {
  1: {
    depthLevel: "deep",
    workedExample: {
      title: "台電電廠實例判讀：鍋爐過熱器 vs. 密閉剛性儲氣槽",
      problem: "試判斷：(1) 台電台中電廠之蒸汽過熱器管束（穩態運轉）；(2) 關閉進出口閥門後受太陽曝曬升溫的壓縮空氣鋼瓶，兩者分別應取何種系統？能量守恆應使用比內能 $u$ 或比焓 $h$？又若鋼瓶內改裝 $100^\\circ\\text{C}$ 濕水蒸汽，僅測得壓力與溫度能否查出比內能？",
      solution: "(1) 過熱器有蒸汽持續進出虛線邊界，為「控制容積（開放系統）」，流體跨越邊界必伴隨流功 $Pv$，故使用比焓 $h = u + Pv$。\n(2) 關閥鋼瓶無質量進出，為「封閉系統（控制質量）」且剛性定容 $W_b = 0$，第一定律直接為 $Q = m(u_2 - u_1)$，使用比內能 $u$。\n(3) 濕水蒸汽處於氣液共存區，$T$ 與 $P$ 一對一綁死（非獨立性質！），違反狀態公設之「兩個獨立內含性質」，必須再給乾度 $x$ 或比容 $v$ 才能查出 $u$！"
    }
  },
  2: {
    depthLevel: "deep",
    workedExample: {
      title: "考場防呆實戰：鍋爐表壓與冷凝器真空壓換算＋定壓邊界功",
      problem: "某汽力機組鍋爐壓力錶讀數為 $79\\text{ bar}$（表壓），冷凝器真空錶讀數為 $91.3\\text{ kPa}$（真空度），當地大氣壓 $P_{atm} = 101.3\\text{ kPa}$。(1) 求鍋爐與冷凝器查表用之絕對壓力；(2) 若某活塞汽缸在鍋爐絕對壓力下定壓膨脹 $0.05\\text{ m}^3$，作功多少 $\\text{kJ}$？",
      solution: "(1) 鍋爐：$79\\text{ bar} = 7900\\text{ kPa}$，$P_{boiler,abs} = 7900 + 101.3 = 8001.3\\text{ kPa} \\approx 8.0\\text{ MPa}$。\n冷凝器（真空用減！）：$P_{cond,abs} = 101.3 - 91.3 = 10.0\\text{ kPa}$。\n(2) 利用黃金單位恆等式 $\\text{kPa}\\cdot\\text{m}^3 = \\text{kJ}$：$W_b = P_{abs}\\Delta V = 8001.3\\text{ kPa} \\times 0.05\\text{ m}^3 = 400.07\\text{ kJ}$。"
    }
  },
  3: {
    depthLevel: "deep",
    workedExample: {
      title: "純物質相態三秒快判法",
      problem: "利用蒸汽表（$P = 1000\\text{ kPa}$ 時 $T_{sat}=179.88^\\circ\\text{C}, v_f=0.001127, v_g=0.1944\\text{ m}^3/\\text{kg}, h_f=762.5, h_g=2777.1\\text{ kJ/kg}$），判別下列三點相態：(A) $1000\\text{ kPa}, 150^\\circ\\text{C}$；(B) $1000\\text{ kPa}, v = 0.10\\text{ m}^3/\\text{kg}$；(C) $1000\\text{ kPa}, h = 3051.6\\text{ kJ/kg}$。",
      solution: "(A) $T = 150^\\circ\\text{C} < T_{sat}(179.88^\\circ\\text{C})$ ➔ 溫度不到沸點，為「壓縮（次冷）液體」，近似 $h \\approx h_f(150^\\circ\\text{C}) = 632.2\\text{ kJ/kg}$。\n(B) $v_f < 0.10 < v_g$ ➔ 夾在飽和液與飽和氣之間，為「濕蒸汽共存區」，乾度 $x = (0.10 - 0.001127)/(0.1944 - 0.001127) = 0.5116$。\n(C) $h = 3051.6 > h_g(2777.1)$ ➔ 超越飽和蒸汽焓，為「過熱水蒸汽」（查過熱表得 $T = 300^\\circ\\text{C}$）。"
    }
  },
  4: {
    depthLevel: "deep",
    workedExample: {
      title: "國營簡易計算機「線性內插＋乾度」不按錯實戰",
      problem: "已知 $P = 3.0\\text{ MPa}$ 過熱蒸汽表：$300^\\circ\\text{C}$ 時 $h=2994.3, s=6.5412$；$400^\\circ\\text{C}$ 時 $h=3231.7, s=6.9235$。求 $T = 365^\\circ\\text{C}$ 時之比焓 $h$ 與比熵 $s$。",
      solution: "先算溫度位置比例因子（算一次可共用兩次內插！）：\n$r = \\frac{365 - 300}{400 - 300} = 0.65$。\n① 比焓：$h = 2994.3 + 0.65 \\times (3231.7 - 2994.3) = 2994.3 + 154.31 = 3148.6\\text{ kJ/kg}$。\n② 比熵：$s = 6.5412 + 0.65 \\times (6.9235 - 6.5412) = 6.5412 + 0.2485 = 6.7897\\text{ kJ/(kg·K)}$。"
    }
  },
  5: {
    depthLevel: "deep",
    workedExample: {
      title: "週五申論排版示範：剛性容器冷卻降壓穿入蒸汽鐘罩",
      problem: "一 $0.5\\text{ m}^3$ 剛性密閉容器裝有 $P_1 = 1.0\\text{ MPa}, T_1 = 300^\\circ\\text{C}$ 之過熱水蒸汽（$v_1 = 0.2579\\text{ m}^3/\\text{kg}$），今向外散熱冷卻至壓力降至 $P_2 = 200\\text{ kPa}$（$v_f=0.00106, v_g=0.8858\\text{ m}^3/\\text{kg}$）。求容器內水蒸汽質量 $m$ 與末態乾度 $x_2$。",
      solution: "① 剛性密閉容器關鍵條件：質量不變且總體積不變 $\\implies v_2 = v_1 = 0.2579\\text{ m}^3/\\text{kg}$！\n② 蒸汽質量：$m = V / v_1 = 0.5 / 0.2579 = 1.939\\text{ kg}$。\n③ 末態於 $200\\text{ kPa}$：因 $v_f(0.00106) < v_2(0.2579) < v_g(0.8858)$，已掉入濕蒸汽鐘罩內！\n$x_2 = \\frac{0.2579 - 0.00106}{0.8858 - 0.00106} = 0.2903$（即 $70.97\\%$ 的蒸汽已凝結成液態水）。"
    }
  },
  6: {
    depthLevel: "deep",
    workedExample: {
      title: "氣體常數 R 與 Ru 防呆：氮氣鋼瓶質量快算",
      problem: "一容積 $0.4\\text{ m}^3$ 鋼瓶裝有氮氣（$\\text{N}_2, M = 28\\text{ kg/kmol}$），表壓力為 $1400\\text{ kPa}$、溫度 $27^\\circ\\text{C}$（大氣壓 $100\\text{ kPa}$，$R_u = 8.314\\text{ kJ/kmol·K}$）。求瓶內氮氣質量 $m$。",
      solution: "$P_{abs} = 1400 + 100 = 1500\\text{ kPa}$；$T = 27 + 273 = 300\\text{ K}$；$R_{\\text{N}_2} = 8.314 / 28 = 0.2969\\text{ kJ/(kg·K)}$。\n$m = \\frac{P_{abs} V}{R T} = \\frac{1500 \\times 0.4}{0.2969 \\times 300} = 6.736\\text{ kg}$。"
    }
  },
  7: {
    depthLevel: "deep",
    workedExample: {
      title: "高壓水蒸汽理想氣體近似誤差檢驗",
      problem: "在 $P = 10\\text{ MPa}, T = 400^\\circ\\text{C}$（$673.15\\text{ K}$）下，查過熱水蒸汽表真實比容為 $v_{table} = 0.02644\\text{ m}^3/\\text{kg}$。若誤當成理想氣體（$R_{steam} = 8.314/18.015 = 0.4615\\text{ kJ/kg·K}$）計算，壓縮因子 $Z$ 與誤差為多少？",
      solution: "$v_{ideal} = \\frac{R T}{P} = \\frac{0.4615 \\times 673.15}{10000} = 0.03107\\text{ m}^3/\\text{kg}$（誤差高達 $17.5\\%$！）。\n壓縮因子 $Z = \\frac{v_{actual}}{v_{ideal}} = \\frac{0.02644}{0.03107} = 0.851$。結論：水蒸汽在電廠高壓區『絕對必須查蒸汽表』，不可代 $Pv=RT$！"
    }
  },
  8: {
    depthLevel: "deep",
    workedExample: {
      title: "等溫過程 vs 定壓過程邊界功比較",
      problem: "初態 $P_1 = 500\\text{ kPa}, V_1 = 0.1\\text{ m}^3$ 之理想氣體膨脹至末態體積 $V_2 = 0.3\\text{ m}^3$。分別求 (1) 定壓膨脹功；(2) 等溫膨脹功。",
      solution: "(1) 定壓功：$W_{b,P} = P_1(V_2 - V_1) = 500 \\times (0.3 - 0.1) = 100.0\\text{ kJ}$。\n(2) 等溫功：$W_{b,T} = P_1 V_1 \\ln(V_2/V_1) = 500 \\times 0.1 \\times \\ln(3) = 50 \\times 1.0986 = 54.93\\text{ kJ}$（因等溫膨脹時壓力隨體積反比下降，曲線下面積較小）。"
    }
  },
  9: {
    depthLevel: "deep",
    workedExample: {
      title: "多變過程 Pv^n = C 指數反推與邊界功",
      problem: "空氣於活塞汽缸內由 $P_1 = 100\\text{ kPa}, V_1 = 0.5\\text{ m}^3$ 經歷多變壓縮 $PV^{1.3} = C$ 至 $V_2 = 0.1\\text{ m}^3$。求末壓 $P_2$ 與邊界功 $W_b$。",
      solution: "$P_2 = P_1 (V_1 / V_2)^{1.3} = 100 \\times 5^{1.3} = 100 \\times 8.103 = 810.3\\text{ kPa}$。\n$W_b = \\frac{P_2 V_2 - P_1 V_1}{1 - n} = \\frac{810.3\\times 0.1 - 100\\times 0.5}{1 - 1.3} = \\frac{81.03 - 50}{-0.3} = -103.4\\text{ kJ}$（負號代表外界對氣體輸入壓縮功 $103.4\\text{ kJ}$）。"
    }
  },
  11: {
    depthLevel: "deep",
    workedExample: {
      title: "含攪拌扇功與散熱之剛性容器第一定律",
      problem: "密閉剛性絕緣不良容器內氣體初內能 $U_1 = 400\\text{ kJ}$，外部馬達驅動攪拌葉輪對氣體輸入軸功 $120\\text{ kJ}$，期間容器向環境散熱 $45\\text{ kJ}$。求末態內能 $U_2$。",
      solution: "剛性容器邊界功 $W_b = 0$。用直覺能量進出守恆 $E_{in} - E_{out} = \\Delta U$：\n$120\\text{ (軸功輸入)} - 45\\text{ (散熱流出)} = U_2 - 400 \\implies U_2 = 475\\text{ kJ}$！"
    }
  },
  12: {
    depthLevel: "deep",
    workedExample: {
      title: "定壓活塞汽缸電熱絲加熱秒用 ΔH",
      problem: "自由浮動定壓活塞汽缸（$P = 200\\text{ kPa}$）內含 $1.5\\text{ kg}$ 飽和液態水（$h_1 = h_f = 504.7\\text{ kJ/kg}$），打開內部 $2\\text{ kW}$ 電熱絲通電 $15$ 分鐘（期間汽缸散熱 $100\\text{ kJ}$）。求末態水之比焓 $h_2$ 與乾度 $x_2$（$200\\text{ kPa}$ 下 $h_{fg} = 2201.6\\text{ kJ/kg}$）。",
      solution: "電功輸入 $W_{e,in} = 2\\text{ kW} \\times (15 \\times 60\\text{ s}) = 1800\\text{ kJ}$。\n定壓活塞自動整併邊界功：$W_{e,in} - Q_{out} = m(h_2 - h_1) \\implies 1800 - 100 = 1.5(h_2 - 504.7) \\implies h_2 = 1638.0\\text{ kJ/kg}$。\n乾度 $x_2 = (1638.0 - 504.7) / 2201.6 = 0.5148$。"
    }
  },
  13: {
    depthLevel: "deep",
    workedExample: {
      title: "由分子量與比熱比 k 秒推 cp 與 cv",
      problem: "氬氣（Ar，單原子理想氣體）分子量 $M = 40\\text{ kg/kmol}$，比熱比 $k = 1.667$。試求其 $R, c_v, c_p$。",
      solution: "$R = \\frac{8.314}{40} = 0.2079\\text{ kJ/(kg·K)}$。\n$c_v = \\frac{R}{k - 1} = \\frac{0.2079}{0.667} = 0.3117\\text{ kJ/(kg·K)}$；\n$c_p = k c_v = 1.667 \\times 0.3117 = 0.5196\\text{ kJ/(kg·K)}$（檢核 $c_p - c_v = 0.2079 = R$）。"
    }
  },
  16: {
    depthLevel: "deep",
    workedExample: {
      title: "蒸汽管路質量流率與管徑流速計算",
      problem: "過熱水蒸汽於 $P = 3.0\\text{ MPa}, T = 400^\\circ\\text{C}$（查表 $v = 0.09938\\text{ m}^3/\\text{kg}$）以質量流率 $\\dot{m} = 15\\text{ kg/s}$ 流經內徑 $D = 0.20\\text{ m}$ 之圓管，求管內平均流速 $V$。",
      solution: "截面積 $A = \\frac{\\pi}{4}(0.20)^2 = 0.031416\\text{ m}^2$。\n由 $\\dot{m} = \\frac{A V}{v} \\implies V = \\frac{\\dot{m} v}{A} = \\frac{15 \\times 0.09938}{0.031416} = 47.45\\text{ m/s}$。"
    }
  },
  17: {
    depthLevel: "deep",
    workedExample: {
      title: "汽輪機與給水泵功率數量級實戰對比",
      problem: "流量 $\\dot{m} = 20\\text{ kg/s}$ 之水在給水泵由 $10\\text{ kPa}$ 加壓至 $10\\text{ MPa}$（$v_f = 0.00101\\text{ m}^3/\\text{kg}$），在汽輪機由 $h_3 = 3375\\text{ kJ/kg}$ 膨脹至 $h_4 = 2250\\text{ kJ/kg}$。比較泵耗功與渦輪產功！",
      solution: "給水泵功率：$\\dot{W}_P \\approx \\dot{m} v_f (P_2 - P_1) = 20 \\times 0.00101 \\times (10000 - 10) = 201.8\\text{ kW} \\approx 0.20\\text{ MW}$。\n汽輪機功率：$\\dot{W}_T = \\dot{m}(h_3 - h_4) = 20 \\times (3375 - 2250) = 22,500\\text{ kW} = 22.50\\text{ MW}$。\n直覺洞察：汽力電廠回功比僅 $0.20 / 22.5 = 0.89\\%$，因為先凝結成液體比容極小再增壓超級省功！"
    }
  },
  18: {
    depthLevel: "deep",
    workedExample: {
      title: "空氣擴散器（Diffuser）減速增焓計算",
      problem: "噴射機進氣擴散器吸入 $T_1 = 240\\text{ K}$、流速 $V_1 = 300\\text{ m/s}$ 之空氣（$c_p = 1.005\\text{ kJ/kg·K}$），絕熱減速至出口流速 $V_2 = 60\\text{ m/s}$。求出口空氣溫度 $T_2$。",
      solution: "$c_p(T_2 - T_1) = \\frac{V_1^2 - V_2^2}{2000} = \\frac{300^2 - 60^2}{2000} = \\frac{86400}{2000} = 43.2\\text{ kJ/kg}$。\n$T_2 = 240 + \\frac{43.2}{1.005} = 283.0\\text{ K}$（動能轉為焓升溫 $43\\text{ K}$！）。"
    }
  },
  19: {
    depthLevel: "deep",
    workedExample: {
      title: "節流熱量計（Throttling Calorimeter）測主蒸汽乾度",
      problem: "為測量 $P_1 = 2.0\\text{ MPa}$（$h_f = 908.5, h_{fg} = 1889.8\\text{ kJ/kg}$）高壓管內濕蒸汽乾度 $x_1$，取樣經絕熱節流閥降壓至大氣壓 $P_2 = 0.1\\text{ MPa}$，測得出口溫度為 $150^\\circ\\text{C}$（查 $0.1\\text{ MPa}, 150^\\circ\\text{C}$ 過熱表得 $h_2 = 2776.6\\text{ kJ/kg}$）。求管內乾度 $x_1$！",
      solution: "這題是台電電廠儀控經典考題！濕蒸汽本身無法只靠 $(P_1, T_1)$ 測乾度，但節流至低壓進入過熱區後 $(P_2, T_2)$ 即可查出 $h_2$！\n由節流等焓 $h_1 = h_2 = 2776.6\\text{ kJ/kg} \\implies x_1 = \\frac{2776.6 - 908.5}{1889.8} = 0.9885$（乾度 $98.85\\%$）！"
    }
  },
  10: {
    depthLevel: "deep",
    workedExample: {
      title: "週五申論演練：定壓膨脹＋定容降壓兩段過程淨功計算",
      problem: "活塞汽缸內空氣由態 1（$P_1 = 300\\text{ kPa}, V_1 = 0.1\\text{ m}^3$）先定壓膨脹至 $V_2 = 0.25\\text{ m}^3$，再鎖住活塞定容冷卻至 $P_3 = 120\\text{ kPa}$。求總邊界功 $W_{13}$。",
      solution: "第一段定壓功：$W_{12} = P_1(V_2 - V_1) = 300 \\times (0.25 - 0.10) = +45.0\\text{ kJ}$。\n第二段定容功：$W_{23} = 0\\text{ kJ}$（體積不變，P-v 圖垂直線下無面積）。\n總邊界功：$W_{13} = 45.0 + 0 = +45.0\\text{ kJ}$。"
    }
  },
  14: {
    depthLevel: "deep",
    workedExample: {
      title: "不可壓縮固體／液體熱平衡快算",
      problem: "將 $5\\text{ kg}$、$120^\\circ\\text{C}$ 之銅塊（$c_{Cu} = 0.385\\text{ kJ/kg·K}$）投入 $10\\text{ kg}$、$20^\\circ\\text{C}$ 之水中（$c_w = 4.18\\text{ kJ/kg·K}$），絕熱容器內達平衡溫度 $T_f$ 為多少？",
      solution: "$m_{Cu} c_{Cu}(T_f - 120) + m_w c_w(T_f - 20) = 0 \\implies 1.925(T_f - 120) + 41.8(T_f - 20) = 0 \\implies T_f = \\frac{231 + 836}{43.725} = 24.4^\\circ\\text{C}$。"
    }
  },
  15: {
    depthLevel: "deep",
    workedExample: {
      title: "週五申論演練：定壓活塞內電風扇攪拌與加熱複合第一定律",
      problem: "定壓活塞汽缸內裝有 $0.8\\text{ kg}$ 空氣（$c_p = 1.005\\text{ kJ/kg·K}$），初溫 $25^\\circ\\text{C}$。今以 $100\\text{ W}$ 攪拌風扇運轉 $10$ 分鐘，同時由底部輸入熱量 $40\\text{ kJ}$。求末溫 $T_2$。",
      solution: "風扇輸入功 $W_{sh,in} = 0.1\\text{ kW} \\times 600\\text{ s} = 60\\text{ kJ}$。\n定壓活塞邊界功自動與 $\\Delta U$ 合併為 $\\Delta H$：$Q_{in} + W_{sh,in} = m c_p (T_2 - T_1) \\implies 40 + 60 = 0.8 \\times 1.005 \\times (T_2 - 25) \\implies T_2 = 25 + 124.4 = 149.4^\\circ\\text{C}$。"
    }
  },
  20: {
    depthLevel: "deep",
    workedExample: {
      title: "滿月總驗收：汽輪機排汽進入水冷式冷凝器之冷卻水流量計算",
      problem: "汽輪機排汽（$\\dot{m}_s = 10\\text{ kg/s}$，$P = 10\\text{ kPa}$，乾度 $x = 0.90$，$h_{fg} = 2392.1\\text{ kJ/kg}$）進入冷凝器完全凝結為 $10\\text{ kPa}$ 飽和液。若海水冷卻水溫升限制不得超過 $\\Delta T_{cw} = 8^\\circ\\text{C}$（$c_{p,w} = 4.18\\text{ kJ/kg·K}$），求所需冷卻水質量流率 $\\dot{m}_{cw}$。",
      solution: "蒸汽凝結放熱率：$\\dot{Q} = \\dot{m}_s (h_{in} - h_f) = \\dot{m}_s (x \\cdot h_{fg}) = 10 \\times 0.90 \\times 2392.1 = 21,528.9\\text{ kW}$。\n海水吸熱平衡：$\\dot{m}_{cw} c_{p,w} \\Delta T_{cw} = 21,528.9 \\implies \\dot{m}_{cw} = \\frac{21,528.9}{4.18 \\times 8} = 643.8\\text{ kg/s}$！"
    }
  }
};
