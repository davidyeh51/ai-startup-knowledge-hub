/**
 * 《造浪者：AI創業實戰拆解》10 張麥肯錫風格原創與重繪書籍圖解 SVG
 * 所有數據與結構嚴格忠於原書內文與附錄圖表（含表E-1、表E-2、W9、W11、W18、W23、第20章三層等待週期）。
 */
window.WAVE_MAKER_SVGS = {
  // SVG 01: 封面視覺重繪（造浪者波浪與決策座標系）
  cover_wave: `
<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="造浪者封面重繪：AI創業決策座標系">
  <defs>
    <linearGradient id="wmBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#061326"/>
      <stop offset="55%" stop-color="#0B2545"/>
      <stop offset="100%" stop-color="#0E4F5C"/>
    </linearGradient>
    <linearGradient id="wmWave1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#14B8A6" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.85"/>
    </linearGradient>
    <linearGradient id="wmWave2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.45"/>
    </linearGradient>
  </defs>
  <rect width="640" height="360" rx="14" fill="url(#wmBg)"/>
  <!-- Subtle Decision Grid -->
  <g stroke="#94A3B8" stroke-opacity="0.12" stroke-width="1">
    <line x1="80" y1="40" x2="80" y2="320"/><line x1="180" y1="40" x2="180" y2="320"/>
    <line x1="280" y1="40" x2="280" y2="320"/><line x1="380" y1="40" x2="380" y2="320"/>
    <line x1="480" y1="40" x2="480" y2="320"/><line x1="580" y1="40" x2="580" y2="320"/>
    <line x1="40" y1="90" x2="600" y2="90"/><line x1="40" y1="160" x2="600" y2="160"/>
    <line x1="40" y1="230" x2="600" y2="230"/><line x1="40" y1="300" x2="600" y2="300"/>
  </g>
  <!-- Stylized Cresting Wave -->
  <path d="M0,295 C120,275 190,210 295,180 C400,150 470,95 545,115 C590,127 615,155 640,145 L640,360 L0,360 Z" fill="url(#wmWave2)"/>
  <path d="M0,320 C140,295 230,235 340,185 C430,144 495,62 565,78 C605,87 625,118 640,112 L640,360 L0,360 Z" fill="url(#wmWave1)"/>
  <!-- Decision Nodes on Wave -->
  <g font-family="Noto Sans TC, sans-serif">
    <circle cx="115" cy="272" r="7" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
    <text x="115" y="256" fill="#E2E8F0" font-size="11" text-anchor="middle" font-weight="700">1. 判斷地形</text>
    <circle cx="240" cy="224" r="7" fill="#2DD4BF" stroke="#FFFFFF" stroke-width="2"/>
    <text x="240" y="208" fill="#E2E8F0" font-size="11" text-anchor="middle" font-weight="700">2. 產品驗證</text>
    <circle cx="365" cy="172" r="7" fill="#60A5FA" stroke="#FFFFFF" stroke-width="2"/>
    <text x="365" y="156" fill="#E2E8F0" font-size="11" text-anchor="middle" font-weight="700">3. 增長定價</text>
    <circle cx="475" cy="112" r="7" fill="#FBBF24" stroke="#FFFFFF" stroke-width="2"/>
    <text x="475" y="96" fill="#FEF3C7" font-size="11" text-anchor="middle" font-weight="700">4. 壁壘防禦</text>
    <circle cx="565" cy="78" r="9" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="565" y="58" fill="#FDE68A" font-size="12" text-anchor="middle" font-weight="800">5. 終局決斷</text>
  </g>
  <!-- Title Overlay -->
  <text x="36" y="54" fill="#93C5FD" font-size="11" font-weight="700" letter-spacing="2" font-family="Noto Sans TC, sans-serif">重繪書籍主視覺｜AI 創業決策模擬器</text>
  <text x="36" y="98" fill="#FFFFFF" font-size="30" font-weight="800" font-family="Noto Sans TC, sans-serif">造浪者：AI創業實戰拆解</text>
  <text x="36" y="128" fill="#CBD5E1" font-size="13" font-family="Noto Sans TC, sans-serif">做 AI 時代的造浪者，而非追浪者｜判斷比熱情重要，訓練比天賦重要</text>
  <!-- Bottom Stats Strip -->
  <g transform="translate(36, 312)" font-family="Noto Sans TC, sans-serif">
    <rect x="0" y="0" width="128" height="32" rx="6" fill="#061326" fill-opacity="0.72" stroke="#38BDF8" stroke-opacity="0.4"/>
    <text x="64" y="21" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">31 家 AI 企業</text>
    <rect x="140" y="0" width="128" height="32" rx="6" fill="#061326" fill-opacity="0.72" stroke="#2DD4BF" stroke-opacity="0.4"/>
    <text x="204" y="21" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">20 章實戰訓練</text>
    <rect x="280" y="0" width="136" height="32" rx="6" fill="#061326" fill-opacity="0.72" stroke="#FBBF24" stroke-opacity="0.4"/>
    <text x="348" y="21" fill="#FDE68A" font-size="12" font-weight="700" text-anchor="middle">23 個決策工具</text>
    <rect x="428" y="0" width="140" height="32" rx="6" fill="#061326" fill-opacity="0.72" stroke="#F87171" stroke-opacity="0.45"/>
    <text x="498" y="21" fill="#FECACA" font-size="12" font-weight="700" text-anchor="middle">27 個陷阱警示</text>
  </g>
</svg>`,

  // SVG 02: 全書架構骨架圖（五大部分 × 決策羅盤閉環）
  book_skeleton: `
<svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全書邏輯架構圖">
  <rect width="880" height="340" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="32" fill="#0B1F3A" font-size="14" font-weight="800" font-family="Noto Sans TC, sans-serif">全書五大實戰模組 ✕ 「原理（地圖）—實訓（拆解）」決策閉環</text>
  <!-- 5 Pillars -->
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Part 1 -->
    <rect x="24" y="54" width="156" height="196" rx="10" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.5"/>
    <rect x="24" y="54" width="156" height="38" rx="10" fill="#0B1F3A"/>
    <text x="102" y="78" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Part 1 地形與約束</text>
    <text x="102" y="110" fill="#1D4ED8" font-size="11" font-weight="700" text-anchor="middle">Ch 1–3（判斷階段）</text>
    <text x="36" y="134" fill="#334155" font-size="11">• 智譜：產學研與550x P/S</text>
    <text x="36" y="154" fill="#334155" font-size="11">• DeepSeek：557萬美元重寫</text>
    <text x="36" y="174" fill="#334155" font-size="11">• 寒武紀：政策窗口與稀缺</text>
    <rect x="34" y="196" width="136" height="42" rx="6" fill="#EFF6FF"/>
    <text x="102" y="213" fill="#1E40AF" font-size="10" font-weight="700" text-anchor="middle">核心工具：W1 / W2 / W6</text>
    <text x="102" y="229" fill="#B91C1C" font-size="10" text-anchor="middle">警訊：T2 / T19 / T20</text>

    <!-- Arrow 1->2 -->
    <polygon points="184,150 194,156 184,162" fill="#94A3B8"/>

    <!-- Part 2 -->
    <rect x="196" y="54" width="156" height="196" rx="10" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.5"/>
    <rect x="196" y="54" width="156" height="38" rx="10" fill="#13315C"/>
    <text x="274" y="78" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Part 2 產品邊界</text>
    <text x="274" y="110" fill="#1D4ED8" font-size="11" font-weight="700" text-anchor="middle">Ch 4–8（驗證階段）</text>
    <text x="208" y="134" fill="#334155" font-size="11">• 小馬 vs 文遠：聚焦/分散</text>
    <text x="208" y="154" fill="#334155" font-size="11">• Humane vs Cursor 對決</text>
    <text x="208" y="174" fill="#334155" font-size="11">• Replit / C.AI：安全底線</text>
    <rect x="206" y="196" width="136" height="42" rx="6" fill="#EFF6FF"/>
    <text x="274" y="213" fill="#1E40AF" font-size="10" font-weight="700" text-anchor="middle">核心工具：W4 / W8 / W9</text>
    <text x="274" y="229" fill="#B91C1C" font-size="10" text-anchor="middle">警訊：T1 / T6 / T14 / T18</text>

    <polygon points="356,150 366,156 356,162" fill="#94A3B8"/>

    <!-- Part 3 -->
    <rect x="368" y="54" width="156" height="196" rx="10" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.5"/>
    <rect x="368" y="54" width="156" height="38" rx="10" fill="#1E447A"/>
    <text x="446" y="78" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Part 3 增長與合規</text>
    <text x="446" y="110" fill="#1D4ED8" font-size="11" font-weight="700" text-anchor="middle">Ch 9–14（增長階段）</text>
    <text x="380" y="134" fill="#334155" font-size="11">• Perplexity / ElevenLabs</text>
    <text x="380" y="154" fill="#334155" font-size="11">• MiniMax vs 美圖 74%毛利</text>
    <text x="380" y="174" fill="#334155" font-size="11">• 第四範式 / 訊飛 ToB關卡</text>
    <rect x="378" y="196" width="136" height="42" rx="6" fill="#EFF6FF"/>
    <text x="446" y="213" fill="#1E40AF" font-size="10" font-weight="700" text-anchor="middle">核心工具：W10 / W18 / W23</text>
    <text x="446" y="229" fill="#B91C1C" font-size="10" text-anchor="middle">警訊：T10 / T15 / T23 / T26</text>

    <polygon points="528,150 538,156 528,162" fill="#94A3B8"/>

    <!-- Part 4 -->
    <rect x="540" y="54" width="156" height="196" rx="10" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.5"/>
    <rect x="540" y="54" width="156" height="38" rx="10" fill="#0F4C81"/>
    <text x="618" y="78" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Part 4 終局與資本</text>
    <text x="618" y="110" fill="#1D4ED8" font-size="11" font-weight="700" text-anchor="middle">Ch 15–17（防禦/決斷）</text>
    <text x="552" y="134" fill="#334155" font-size="11">• Inflection→微軟 6.5億許可</text>
    <text x="552" y="154" fill="#334155" font-size="11">• Stability AI 治理危機</text>
    <text x="552" y="174" fill="#334155" font-size="11">• 港股18C/科創板上市潮</text>
    <rect x="550" y="196" width="136" height="42" rx="6" fill="#EFF6FF"/>
    <text x="618" y="213" fill="#1E40AF" font-size="10" font-weight="700" text-anchor="middle">核心工具：W11 / W16 / W22</text>
    <text x="618" y="229" fill="#B91C1C" font-size="10" text-anchor="middle">警訊：T22 / T25 / T27</text>

    <polygon points="700,150 710,156 700,162" fill="#94A3B8"/>

    <!-- Part 5 -->
    <rect x="712" y="54" width="144" height="196" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8"/>
    <rect x="712" y="54" width="144" height="38" rx="10" fill="#D97706"/>
    <text x="784" y="78" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Part 5 賽道群像</text>
    <text x="784" y="110" fill="#B45309" font-size="11" font-weight="700" text-anchor="middle">Ch 18–20（同起點分化）</text>
    <text x="724" y="134" fill="#334155" font-size="11">• 國產 GPU 四小龍</text>
    <text x="724" y="154" fill="#334155" font-size="11">• 大模型六小虎分化</text>
    <text x="724" y="174" fill="#334155" font-size="11">• AI 製藥長跑四路徑</text>
    <rect x="722" y="196" width="124" height="42" rx="6" fill="#FFFBEB"/>
    <text x="784" y="213" fill="#92400E" font-size="10" font-weight="700" text-anchor="middle">工具：W3 / W19 / W22</text>
    <text x="784" y="229" fill="#B91C1C" font-size="10" text-anchor="middle">警訊：T3 / T4 / T21</text>

    <!-- Bottom Foundation Bar -->
    <rect x="24" y="268" width="832" height="52" rx="8" fill="#0B1F3A"/>
    <text x="440" y="290" fill="#FDE68A" font-size="12" font-weight="700" text-anchor="middle">五種可被訓練的核心判斷力（全書終極產出）</text>
    <text x="440" y="309" fill="#E2E8F0" font-size="11" text-anchor="middle">① 識別偽需求　｜　② 看穿偽護城河　｜　③ 預警過早規模化　｜　④ 拆解三明治擠壓　｜　⑤ 設計退出時機</text>
  </g>
</svg>`,

  // SVG 03: 重繪原書 表E-1 & 表E-2（傳統創業三大假設失效 × 七大AI特有失敗機理）
  failure_mechanisms: `
<svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書表E-1與表E-2：傳統創業三大假設失效與七大AI特有失敗機理">
  <rect width="880" height="340" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="20" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書表 E-1 &amp; E-2｜精益創業三大隱含假設失效 → 系統性衍生七大 AI 特有失敗機理</text>

  <!-- Left Column: 3 Broken Assumptions -->
  <g font-family="Noto Sans TC, sans-serif">
    <rect x="20" y="46" width="286" height="274" rx="10" fill="#FEF2F2" stroke="#FECACA"/>
    <text x="163" y="70" fill="#991B1B" font-size="12" font-weight="800" text-anchor="middle">傳統創業三大假設在 AI 時代同時失效</text>

    <rect x="34" y="84" width="258" height="66" rx="7" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="44" y="103" fill="#B91C1C" font-size="11" font-weight="800">假設 1 失效：驗證成本足夠低</text>
    <text x="44" y="121" fill="#475569" font-size="10.5">單次模型訓練達數百萬美元，大規模</text>
    <text x="44" y="137" fill="#475569" font-size="10.5">數據標註耗時數月，「快速試錯」受阻</text>

    <rect x="34" y="162" width="258" height="66" rx="7" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="44" y="181" fill="#B91C1C" font-size="11" font-weight="800">假設 2 失效：用戶反饋足夠清晰</text>
    <text x="44" y="199" fill="#475569" font-size="10.5">反饋混合「不好用 / 不信任AI / 不會用</text>
    <text x="44" y="215" fill="#475569" font-size="10.5">/ 無法融入流程」等不可區分信號</text>

    <rect x="34" y="240" width="258" height="66" rx="7" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="44" y="259" fill="#B91C1C" font-size="11" font-weight="800">假設 3 失效：對核心資源有控制權</text>
    <text x="44" y="277" fill="#475569" font-size="10.5">模型、算力、訓練數據大量掌握在</text>
    <text x="44" y="293" fill="#475569" font-size="10.5">上游大廠手中，創業者受制於人</text>

    <!-- Connector -->
    <path d="M312,182 L348,182" stroke="#D97706" stroke-width="3"/>
    <polygon points="346,175 358,182 346,189" fill="#D97706"/>
    <text x="334" y="168" fill="#B45309" font-size="10" font-weight="700" text-anchor="middle">正反饋</text>
    <text x="334" y="204" fill="#B45309" font-size="10" font-weight="700" text-anchor="middle">放大</text>

    <!-- Right Column: 7 Failure Mechanisms -->
    <rect x="364" y="46" width="496" height="274" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="612" y="70" fill="#0B1F3A" font-size="12" font-weight="800" text-anchor="middle">七種 AI 特有失敗機理 ✕ 對應陷阱與訓練章節</text>

    <!-- 7 rows -->
    <g font-size="10.5">
      <rect x="378" y="82" width="468" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="388" y="101" fill="#0B1F3A" font-weight="800">1. Demo–Production 斷層</text>
      <text x="538" y="101" fill="#475569">試點受控 vs 生產髒數據</text>
      <text x="722" y="101" fill="#DC2626" font-weight="700">T1/T5/T23｜Ch5,7,12</text>

      <rect x="378" y="116" width="468" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="388" y="135" fill="#0B1F3A" font-weight="800">2. 數據就緒性危機</text>
      <text x="538" y="135" fill="#475569">缺乏可持續高質原料</text>
      <text x="722" y="135" fill="#DC2626" font-weight="700">T7/T23｜Ch12,20</text>

      <rect x="378" y="150" width="468" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="388" y="169" fill="#0B1F3A" font-weight="800">3. 反向規模經濟</text>
      <text x="538" y="169" fill="#475569">推理隨用量線性增成本</text>
      <text x="722" y="169" fill="#DC2626" font-weight="700">T17/T19｜Ch6,10</text>

      <rect x="378" y="184" width="468" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="388" y="203" fill="#0B1F3A" font-weight="800">4. 反饋信號系統失真</text>
      <text x="538" y="203" fill="#475569">好奇心泡沫污染留存</text>
      <text x="722" y="203" fill="#DC2626" font-weight="700">T10/11/13/15｜Ch8,10</text>

      <rect x="378" y="218" width="468" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="388" y="237" fill="#0B1F3A" font-weight="800">5. 護城河結構性短暫</text>
      <text x="538" y="237" fill="#475569">模型更新覆蓋80%應用</text>
      <text x="722" y="237" fill="#DC2626" font-weight="700">T20/T21｜Ch6,9,16,18</text>

      <rect x="378" y="252" width="468" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="388" y="271" fill="#0B1F3A" font-weight="800">6. 上游三重角色重疊</text>
      <text x="538" y="271" fill="#475569">供應商=競品=潛在收購方</text>
      <text x="722" y="271" fill="#DC2626" font-weight="700">T21｜Ch15,18</text>

      <rect x="378" y="286" width="468" height="28" rx="5" fill="#FFFBEB" stroke="#FCD34D"/>
      <text x="388" y="304" fill="#92400E" font-weight="800">7. 成本假設快速失效</text>
      <text x="538" y="304" fill="#92400E">6–12個月數量級劇變</text>
      <text x="722" y="304" fill="#B45309" font-weight="700">T19｜Ch2,6</text>
    </g>
  </g>
</svg>`,

  // SVG 04: 第一部分 地形變化與底層約束（智譜 vs DeepSeek vs 寒武紀）
  terrain_triad: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="第一部分：智譜、DeepSeek、寒武紀三種路徑對比">
  <rect width="880" height="320" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">基礎層與模型層三條極端路徑：資本強度 ✕ 商業驗證 ✕ 核心風險（截至 2026/08/01）</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Card 1: Zhipu -->
    <rect x="24" y="46" width="268" height="254" rx="10" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.6"/>
    <rect x="24" y="46" width="268" height="44" rx="10" fill="#0B1F3A"/>
    <text x="38" y="66" fill="#FFFFFF" font-size="14" font-weight="800">智譜華章（02513.HK）</text>
    <text x="38" y="82" fill="#93C5FD" font-size="10.5">產學研重融資 ✕ 自研 GLM 基座</text>
    <text x="38" y="114" fill="#64748B" font-size="10.5">2026/05 市值峰值 / 市銷率</text>
    <text x="38" y="138" fill="#1D4ED8" font-size="20" font-weight="800">4,347億港元｜550x P/S</text>
    <line x1="38" y1="150" x2="278" y2="150" stroke="#E2E8F0"/>
    <text x="38" y="170" fill="#334155" font-size="11">• 累計研發投入 60 億｜淨虧 47 億</text>
    <text x="38" y="190" fill="#334155" font-size="11">• 每賺 1 元仍需投入 4.4 元研發</text>
    <text x="38" y="210" fill="#334155" font-size="11">• MaaS ARR 僅約 Anthropic 2.8%</text>
    <rect x="38" y="232" width="240" height="54" rx="6" fill="#EFF6FF"/>
    <text x="48" y="250" fill="#1E3A8A" font-size="10.5" font-weight="800">關鍵啟示（W1 / T2）</text>
    <text x="48" y="266" fill="#334155" font-size="10">聚焦編程等現金流單點（GLM-4.7），</text>
    <text x="48" y="280" fill="#334155" font-size="10">高估值期最怕「所有人都看好你」。</text>

    <!-- Card 2: DeepSeek -->
    <rect x="306" y="46" width="268" height="254" rx="10" fill="#FFFFFF" stroke="#059669" stroke-width="1.6"/>
    <rect x="306" y="46" width="268" height="44" rx="10" fill="#065F46"/>
    <text x="320" y="66" fill="#FFFFFF" font-size="14" font-weight="800">DeepSeek（深度求索）</text>
    <text x="320" y="82" fill="#A7F3D0" font-size="10.5">算力受限逼出極致工程效率</text>
    <text x="320" y="114" fill="#64748B" font-size="10.5">V3 訓練算力成本 / 首輪後估值</text>
    <text x="320" y="138" fill="#059669" font-size="20" font-weight="800">$557.6萬｜逾500億美元</text>
    <line x1="320" y1="150" x2="560" y2="150" stroke="#E2E8F0"/>
    <text x="320" y="170" fill="#334155" font-size="11">• 1/27 震盪致輝達單日蒸發 $5,890億</text>
    <text x="320" y="190" fill="#334155" font-size="11">• 開放模型與方法→啞鈴型護城河 17/30</text>
    <text x="320" y="210" fill="#334155" font-size="11">• 模型領先半衰期約 6 個月被同行追平</text>
    <rect x="320" y="232" width="240" height="54" rx="6" fill="#ECFDF5"/>
    <text x="330" y="250" fill="#065F46" font-size="10.5" font-weight="800">關鍵啟示（W2 / T19 / T25）</text>
    <text x="330" y="266" fill="#334155" font-size="10">推理成本屬高波動變量（每6–12月重算），</text>
    <text x="330" y="280" fill="#334155" font-size="10">200人團隊需防關鍵人才慢性流失。</text>

    <!-- Card 3: Cambricon -->
    <rect x="588" y="46" width="268" height="254" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="1.6"/>
    <rect x="588" y="46" width="268" height="44" rx="10" fill="#92400E"/>
    <text x="602" y="66" fill="#FFFFFF" font-size="14" font-weight="800">寒武紀（688256.SH）</text>
    <text x="602" y="82" fill="#FDE68A" font-size="10.5">連虧7年後迎政策窗口首盈</text>
    <text x="602" y="114" fill="#64748B" font-size="10.5">2025 首盈 / 市值峰值與 PE</text>
    <text x="602" y="138" fill="#D97706" font-size="20" font-weight="800">盈20.59億｜6,637億(322x)</text>
    <line x1="602" y1="150" x2="842" y2="150" stroke="#E2E8F0"/>
    <text x="602" y="170" fill="#334155" font-size="11">• 連虧 7 年累計 62 億｜全球份額約 1%</text>
    <text x="602" y="190" fill="#334155" font-size="11">• 營收+453%，但存貨亦增 178.67%</text>
    <text x="602" y="210" fill="#334155" font-size="11">• 客戶主因是晶片管制而非軟體生態</text>
    <rect x="602" y="232" width="240" height="54" rx="6" fill="#FFFBEB"/>
    <text x="612" y="250" fill="#92400E" font-size="10.5" font-weight="800">關鍵啟示（W6 / T20 / T22）</text>
    <text x="612" y="266" fill="#334155" font-size="10">政策紅利只是「借來的時間」，須轉化</text>
    <text x="612" y="280" fill="#334155" font-size="10">為產品深度與生態，警惕存貨預警線。</text>
  </g>
</svg>`,

  // SVG 05: 第二部分 Humane Ai Pin vs Cursor 對比圖
  humane_vs_cursor: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Humane Ai Pin 與 Cursor 決策對比">
  <rect width="880" height="320" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">同一 AI 浪潮的極端分岔：Humane Ai Pin（偽需求硬體）vs Cursor（工作流嵌入）</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left: Humane -->
    <rect x="24" y="46" width="400" height="254" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
    <text x="42" y="74" fill="#991B1B" font-size="16" font-weight="800">Humane Ai Pin｜$2.3億融資的終局教訓</text>
    <text x="42" y="94" fill="#7F1D1D" font-size="11">2025/02/28 伺服器關閉，硬體即時淪為發燙金屬</text>
    <!-- Bars -->
    <text x="42" y="124" fill="#475569" font-size="11" font-weight="700">累計融資額：$2.30 億美元</text>
    <rect x="42" y="131" width="340" height="16" rx="4" fill="#DC2626"/>
    <text x="42" y="166" fill="#475569" font-size="11" font-weight="700">最終出售給 HP：$1.16 億美元（不到融資額一半）</text>
    <rect x="42" y="173" width="171" height="16" rx="4" fill="#F87171"/>
    <text x="42" y="208" fill="#475569" font-size="11" font-weight="700">終身產品銷售額：$900 萬美元（僅融資額 3.9%）</text>
    <rect x="42" y="215" width="16" height="16" rx="3" fill="#7F1D1D"/>
    <!-- Scorecard Badges -->
    <rect x="42" y="246" width="112" height="40" rx="6" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="98" y="263" fill="#991B1B" font-size="10" text-anchor="middle">W4 需求七問</text>
    <text x="98" y="279" fill="#DC2626" font-size="13" font-weight="800" text-anchor="middle">僅 7 分</text>
    <rect x="164" y="246" width="112" height="40" rx="6" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="220" y="263" fill="#991B1B" font-size="10" text-anchor="middle">W8 產品21問</text>
    <text x="220" y="279" fill="#DC2626" font-size="13" font-weight="800" text-anchor="middle">僅 1 / 21 分</text>
    <rect x="286" y="246" width="122" height="40" rx="6" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="347" y="263" fill="#991B1B" font-size="10" text-anchor="middle">致命連環陷阱</text>
    <text x="347" y="279" fill="#DC2626" font-size="12" font-weight="800" text-anchor="middle">T6 + T14 + T27</text>

    <!-- VS circle -->
    <circle cx="440" cy="172" r="20" fill="#0B1F3A"/>
    <text x="440" y="177" fill="#FDE68A" font-size="13" font-weight="800" text-anchor="middle">VS</text>

    <!-- Right: Cursor -->
    <rect x="456" y="46" width="400" height="254" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
    <text x="474" y="74" fill="#1E3A8A" font-size="16" font-weight="800">Cursor（Anysphere）｜從 Fork 到 $600億</text>
    <text x="474" y="94" fill="#1E40AF" font-size="11">零成本 Fork VS Code（74%開發者市佔），直擊高頻痛點</text>
    <!-- Milestones -->
    <rect x="474" y="112" width="174" height="54" rx="7" fill="#FFFFFF" stroke="#BFDBFE"/>
    <text x="486" y="131" fill="#64748B" font-size="10">24 個月極速增長</text>
    <text x="486" y="154" fill="#1D4ED8" font-size="16" font-weight="800">ARR $10億→$20億</text>
    <rect x="660" y="112" width="178" height="54" rx="7" fill="#FFFFFF" stroke="#BFDBFE"/>
    <text x="672" y="131" fill="#64748B" font-size="10">PLG 免費→付費轉化</text>
    <text x="672" y="154" fill="#059669" font-size="16" font-weight="800">36%（近零行銷費）</text>

    <rect x="474" y="176" width="364" height="58" rx="7" fill="#FFFFFF" stroke="#FCD34D"/>
    <text x="486" y="196" fill="#92400E" font-size="11" font-weight="800">隱藏風險與戰略終局（T19 / 範式替代）</text>
    <text x="486" y="213" fill="#475569" font-size="10.5">• 推理成本侵蝕毛利；IDE 可能被全自主 Agent 範式替代</text>
    <text x="486" y="227" fill="#475569" font-size="10.5">• 拒絕 OpenAI 後，與 SpaceX 簽署 $600 億待交割收購協議</text>

    <!-- Scorecard Badges -->
    <rect x="474" y="246" width="116" height="40" rx="6" fill="#0B1F3A"/>
    <text x="532" y="263" fill="#93C5FD" font-size="10" text-anchor="middle">W11 護城河評分</text>
    <text x="532" y="279" fill="#FDE68A" font-size="13" font-weight="800" text-anchor="middle">23 / 30（全書最高）</text>
    <rect x="600" y="246" width="114" height="40" rx="6" fill="#FFFFFF" stroke="#93C5FD"/>
    <text x="657" y="263" fill="#1E3A8A" font-size="10" text-anchor="middle">W4 需求四維</text>
    <text x="657" y="279" fill="#059669" font-size="13" font-weight="800" text-anchor="middle">接近滿分</text>
    <rect x="724" y="246" width="114" height="40" rx="6" fill="#FFFFFF" stroke="#93C5FD"/>
    <text x="781" y="263" fill="#1E3A8A" font-size="10" text-anchor="middle">核心策略</text>
    <text x="781" y="279" fill="#1D4ED8" font-size="12" font-weight="800" text-anchor="middle">L3 工作流嵌入</text>
  </g>
</svg>`,

  // SVG 06: 重繪 W9 Agent 執行權分級與 2×2 檢查站矩陣
  agent_safety_matrix: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪W9 Agent執行權分級與2x2檢查站矩陣">
  <rect width="880" height="320" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪羅盤工具 W9｜Agent 執行權四級階梯 ✕ 2×2 檢查站設計矩陣（Replit &amp; Character.AI 教訓）</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left: 4 Autonomy Levels -->
    <rect x="24" y="46" width="380" height="254" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="40" y="70" fill="#0B1F3A" font-size="12" font-weight="800">執行權四級漸進設計（絕不一步到位 L4）</text>

    <rect x="40" y="84" width="348" height="44" rx="6" fill="#ECFDF5" stroke="#6EE7B7"/>
    <text x="52" y="102" fill="#065F46" font-size="11.5" font-weight="800">L1 建議模式</text>
    <text x="148" y="102" fill="#334155" font-size="10.5">只分析與建議，不執行操作（錯誤可刪除）</text>
    <text x="52" y="119" fill="#047857" font-size="10">適用：所有新上線 AI 產品起點</text>

    <rect x="40" y="136" width="348" height="44" rx="6" fill="#EFF6FF" stroke="#93C5FD"/>
    <text x="52" y="154" fill="#1E40AF" font-size="11.5" font-weight="800">L2 草稿執行</text>
    <text x="148" y="154" fill="#334155" font-size="10.5">準備好所有動作不提交，由用戶逐一確認</text>
    <text x="52" y="171" fill="#1D4ED8" font-size="10">適用：報價、發信、表單提交、程式碼 PR</text>

    <rect x="40" y="188" width="348" height="44" rx="6" fill="#FFFBEB" stroke="#FCD34D"/>
    <text x="52" y="206" fill="#92400E" font-size="11.5" font-weight="800">L3 批量+異常上報</text>
    <text x="164" y="206" fill="#334155" font-size="10.5">常規自動跑，遇異常暫停並人工審批</text>
    <text x="52" y="223" fill="#B45309" font-size="10">必備：人類可讀日誌 + 一鍵撤銷按鈕</text>

    <rect x="40" y="240" width="348" height="46" rx="6" fill="#FEF2F2" stroke="#FCA5A5"/>
    <text x="52" y="258" fill="#991B1B" font-size="11.5" font-weight="800">L4 完全自主</text>
    <text x="148" y="258" fill="#7F1D1D" font-size="10.5">自主處理含異常（Replit W9 僅得 2/20分）</text>
    <text x="52" y="275" fill="#DC2626" font-size="10">紅線：必須通過「凌晨3點 (3AM) 最壞後果測試」</text>

    <!-- Right: 2x2 Checkpoint Matrix -->
    <rect x="424" y="46" width="432" height="254" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="640" y="70" fill="#0B1F3A" font-size="12" font-weight="800" text-anchor="middle">操作風險 2×2 檢查站矩陣（可逆性 ✕ 影響程度）</text>

    <!-- Y Axis label -->
    <text x="444" y="142" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">高</text>
    <text x="444" y="156" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">影</text>
    <text x="444" y="170" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">響</text>
    <text x="444" y="228" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">低</text>
    <text x="444" y="242" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">影</text>
    <text x="444" y="256" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">響</text>

    <!-- Quadrants -->
    <rect x="466" y="86" width="184" height="92" rx="7" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
    <text x="558" y="108" fill="#991B1B" font-size="11.5" font-weight="800" text-anchor="middle">強制人工檢查站 / 禁止自動</text>
    <text x="558" y="128" fill="#7F1D1D" font-size="10" text-anchor="middle">不可逆 × 高影響</text>
    <text x="558" y="148" fill="#475569" font-size="10" text-anchor="middle">例：DROP TABLE、資金轉帳、</text>
    <text x="558" y="164" fill="#475569" font-size="10" text-anchor="middle">醫療診斷、未成年情感危機</text>

    <rect x="658" y="86" width="184" height="92" rx="7" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
    <text x="750" y="108" fill="#92400E" font-size="11.5" font-weight="800" text-anchor="middle">確認提示 + 快速回滾</text>
    <text x="750" y="128" fill="#B45309" font-size="10" text-anchor="middle">可逆 × 高影響</text>
    <text x="750" y="148" fill="#475569" font-size="10" text-anchor="middle">例：批量改價、電商上架、</text>
    <text x="750" y="164" fill="#475569" font-size="10" text-anchor="middle">發布公開公告（需一鍵撤銷）</text>

    <rect x="466" y="186" width="184" height="84" rx="7" fill="#EFF6FF" stroke="#3B82F6"/>
    <text x="558" y="208" fill="#1E40AF" font-size="11.5" font-weight="800" text-anchor="middle">事前二次確認</text>
    <text x="558" y="226" fill="#1D4ED8" font-size="10" text-anchor="middle">不可逆 × 低影響</text>
    <text x="558" y="246" fill="#475569" font-size="10" text-anchor="middle">例：發送一般外部郵件、</text>
    <text x="558" y="261" fill="#475569" font-size="10" text-anchor="middle">刪除暫存紀錄</text>

    <rect x="658" y="186" width="184" height="84" rx="7" fill="#ECFDF5" stroke="#10B981"/>
    <text x="750" y="208" fill="#065F46" font-size="11.5" font-weight="800" text-anchor="middle">自動執行 + 留存日誌</text>
    <text x="750" y="226" fill="#059669" font-size="10" text-anchor="middle">可逆 × 低影響</text>
    <text x="750" y="246" fill="#475569" font-size="10" text-anchor="middle">例：草稿生成、標籤分類、</text>
    <text x="750" y="261" fill="#475569" font-size="10" text-anchor="middle">內部摘要整理</text>

    <!-- X Axis labels -->
    <text x="558" y="289" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">← 不可逆（難以撤銷）</text>
    <text x="750" y="289" fill="#475569" font-size="10.5" font-weight="700" text-anchor="middle">可逆（可一鍵回滾） →</text>
  </g>
</svg>`,

  // SVG 07: 重繪 W18 三錨定價模型 + MiniMax vs 美圖 C端變現對比
  pricing_three_anchors: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪W18三錨定價表與C端變現對比">
  <rect width="880" height="320" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪羅盤工具 W18｜AI 產品「三錨定價」區間模型 ✕ C端變現實戰對比</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Top: Three Anchors Bridge -->
    <rect x="24" y="46" width="832" height="130" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <!-- Anchor 2: Cost Floor -->
    <rect x="44" y="64" width="220" height="94" rx="8" fill="#FEF2F2" stroke="#FCA5A5"/>
    <text x="154" y="86" fill="#991B1B" font-size="12" font-weight="800" text-anchor="middle">錨點二：成本錨（定價地板）</text>
    <text x="154" y="106" fill="#7F1D1D" font-size="10.5" text-anchor="middle">最低定價 = 月直接成本 ÷ (1 - 目標毛利)</text>
    <text x="154" y="125" fill="#475569" font-size="10" text-anchor="middle">含推理成本 + 基礎設施 + 客服分攤</text>
    <text x="154" y="144" fill="#DC2626" font-size="10" font-weight="700" text-anchor="middle">低於此線＝每增一戶多虧一筆</text>

    <line x1="268" y1="111" x2="318" y2="111" stroke="#64748B" stroke-width="2.5"/>
    <polygon points="315,105 327,111 315,117" fill="#64748B"/>

    <!-- Anchor 3: Market Range (Sweet Spot) -->
    <rect x="330" y="58" width="220" height="106" rx="8" fill="#0B1F3A" stroke="#F59E0B" stroke-width="2"/>
    <text x="440" y="82" fill="#FDE68A" font-size="12.5" font-weight="800" text-anchor="middle">錨點三：市場錨（最佳落點）</text>
    <text x="440" y="104" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">定在市場參考區間「中上部」</text>
    <text x="440" y="124" fill="#CBD5E1" font-size="10" text-anchor="middle">多數 AI 創始人定價過低</text>
    <text x="440" y="144" fill="#34D399" font-size="10.5" font-weight="700" text-anchor="middle">漲價30%流失10% → 總收入 +17%</text>

    <line x1="554" y1="111" x2="604" y2="111" stroke="#64748B" stroke-width="2.5"/>
    <polygon points="601,105 613,111 601,117" fill="#64748B"/>

    <!-- Anchor 1: Value Ceiling -->
    <rect x="616" y="64" width="220" height="94" rx="8" fill="#ECFDF5" stroke="#6EE7B7"/>
    <text x="726" y="86" fill="#065F46" font-size="12" font-weight="800" text-anchor="middle">錨點一：價值錨（定價天花板）</text>
    <text x="726" y="106" fill="#047857" font-size="10.5" text-anchor="middle">定價 = 客戶月度價值的 10%～30%</text>
    <text x="726" y="125" fill="#475569" font-size="10" text-anchor="middle">高競爭取 10–15%｜強差異取 20–30%</text>
    <text x="726" y="144" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">必須換算成具體金額（避開 T8）</text>

    <!-- Bottom: MiniMax vs Meitu -->
    <rect x="24" y="190" width="406" height="112" rx="10" fill="#FFFBEB" stroke="#FCD34D"/>
    <text x="40" y="214" fill="#92400E" font-size="13" font-weight="800">MiniMax（00100.HK）｜高流量低轉化的單一依賴</text>
    <text x="40" y="236" fill="#334155" font-size="11">• 2.36 億累計用戶 → 僅 177 萬付費（漏斗落差約 1%）</text>
    <text x="40" y="256" fill="#334155" font-size="11">• ARPPU 僅 $2.5/月；Talkie 單一產品撐起七成現金流</text>
    <text x="40" y="276" fill="#B45309" font-size="11" font-weight="700">• 警訊：2,760 萬 MAU 中 88% 為「路過」（T10 好奇心泡沫）</text>

    <rect x="450" y="190" width="406" height="112" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
    <text x="466" y="214" fill="#1E3A8A" font-size="13" font-weight="800">美圖公司（01357.HK）｜舊公司轉型的真盈利典範</text>
    <text x="466" y="236" fill="#334155" font-size="11">• 連續 7 年盈利增長，AI 應用毛利率高達約 74%</text>
    <text x="466" y="256" fill="#334155" font-size="11">• 放棄單一自研執念，轉向「模型容器」多模型動態組合</text>
    <text x="466" y="276" fill="#1D4ED8" font-size="11" font-weight="700">• 18 年審美數據與工作流嵌入，讓應用層不被大模型吞噬</text>
  </g>
</svg>`,

  // SVG 08: 重繪 W23 ToB 規模化五重斷層
  scale_five_gates: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪W23規模化五關：試點到生產五重斷層">
  <rect width="880" height="320" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪羅盤工具 W23｜從試點 (PoC 45%) 到規模化生產 (5%～6%) 的五重斷層檢查</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Funnel Drop Header -->
    <rect x="24" y="46" width="832" height="38" rx="8" fill="#0B1F3A"/>
    <text x="440" y="70" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">全球企業 AI 試點約 45% → 僅約 5%～6% 成功規模化（42% 企業放棄大多數 AI 舉措）｜總分 &lt; 16/25 禁止啟動規模化</text>

    <!-- 5 Gates -->
    <rect x="24" y="98" width="156" height="122" rx="8" fill="#FFFFFF" stroke="#1E40AF" stroke-width="1.5"/>
    <rect x="24" y="98" width="156" height="28" rx="8" fill="#1E40AF"/>
    <text x="102" y="116" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">第一關：工程化就緒</text>
    <text x="34" y="144" fill="#334155" font-size="10.5">試點：批處理 / 單機</text>
    <text x="34" y="162" fill="#DC2626" font-size="10.5" font-weight="700">生產：實時流 / 分佈式</text>
    <text x="34" y="184" fill="#64748B" font-size="10">需與客戶舊系統無縫對接</text>
    <text x="34" y="206" fill="#1E40AF" font-size="10" font-weight="700">滿分 5 分（≤2 須先補）</text>

    <rect x="193" y="98" width="156" height="122" rx="8" fill="#FFFFFF" stroke="#1E40AF" stroke-width="1.5"/>
    <rect x="193" y="98" width="156" height="28" rx="8" fill="#1E40AF"/>
    <text x="271" y="116" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">第二關：可靠性就緒</text>
    <text x="203" y="144" fill="#334155" font-size="10.5">試點：乾淨精選數據</text>
    <text x="203" y="162" fill="#DC2626" font-size="10.5" font-weight="700">生產：髒數據與長尾異常</text>
    <text x="203" y="184" fill="#64748B" font-size="10">需「準生產」連跑 30 天</text>
    <text x="203" y="206" fill="#1E40AF" font-size="10" font-weight="700">防 T18 質量反噬</text>

    <rect x="362" y="98" width="156" height="122" rx="8" fill="#FFFFFF" stroke="#1E40AF" stroke-width="1.5"/>
    <rect x="362" y="98" width="156" height="28" rx="8" fill="#1E40AF"/>
    <text x="440" y="116" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">第三關：合規就緒</text>
    <text x="372" y="144" fill="#334155" font-size="10.5">試點：內部測試規避審查</text>
    <text x="372" y="162" fill="#DC2626" font-size="10.5" font-weight="700">生產：行業資質以月計</text>
    <text x="372" y="184" fill="#64748B" font-size="10">算法備案、版權、隱私</text>
    <text x="372" y="206" fill="#1E40AF" font-size="10" font-weight="700">聯用 W20 合規倫理雙檢</text>

    <rect x="531" y="98" width="156" height="122" rx="8" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8"/>
    <rect x="531" y="98" width="156" height="28" rx="8" fill="#D97706"/>
    <text x="609" y="116" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">第四關：經濟性就緒</text>
    <text x="541" y="144" fill="#334155" font-size="10.5">試點：API 成本看似低</text>
    <text x="541" y="162" fill="#B45309" font-size="10.5" font-weight="700">生產：私有化成本 ×3～5倍</text>
    <text x="541" y="184" fill="#64748B" font-size="10">含安全隔離與 7×24 監控</text>
    <text x="541" y="206" fill="#92400E" font-size="10" font-weight="700">低估成本遠比高估危險</text>

    <rect x="700" y="98" width="156" height="122" rx="8" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.8"/>
    <rect x="700" y="98" width="156" height="28" rx="8" fill="#DC2626"/>
    <text x="778" y="116" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">第五關：組織就緒</text>
    <text x="710" y="144" fill="#334155" font-size="10.5">IT 熱情 vs 業務不改流程</text>
    <text x="710" y="162" fill="#DC2626" font-size="10.5" font-weight="700">管理層不調 KPI＝卡死</text>
    <text x="710" y="184" fill="#64748B" font-size="10">人的慣性是最難跨的關</text>
    <text x="710" y="206" fill="#991B1B" font-size="10" font-weight="700">防 T24 流程惰性</text>

    <!-- Real Case Anchors -->
    <rect x="24" y="234" width="408" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="38" y="256" fill="#0B1F3A" font-size="12" font-weight="800">第四範式（06682.HK）｜企業 AI 天花板樣本</text>
    <text x="38" y="275" fill="#475569" font-size="10.5">營收 71.35 億僅賺 1,784 萬（淨利率 0.25%），軟硬一體機拉低毛利至 42.7%</text>
    <text x="38" y="292" fill="#1D4ED8" font-size="10.5" font-weight="700">港股 P/S 不足 5 倍 vs Palantir 約 70 倍（13 倍估值落差）</text>

    <rect x="448" y="234" width="408" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="462" y="256" fill="#0B1F3A" font-size="12" font-weight="800">科大訊飛（002230.SZ）｜行業深扎與低定價權</text>
    <text x="462" y="275" fill="#475569" font-size="10.5">2025 營收超 270 億，扣非淨利不到 3 億（&lt;1%），三年政府補助約 13 億</text>
    <text x="462" y="292" fill="#B45309" font-size="10.5" font-weight="700">政企客戶議價權極強，大模型中標第一不等於高毛利定價權</text>
  </g>
</svg>`,

  // SVG 09: 重繪 W11 護城河三種形態對比（Cursor vs DeepSeek vs Stability AI）
  moat_three_shapes: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪W11護城河評分卡三種商業模式形態對照">
  <rect width="880" height="320" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪羅盤工具 W11｜六大真護城河在不同商業模式下的三種真實形態（滿分 30 分）</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left Chart: Horizontal Score Comparison -->
    <rect x="24" y="46" width="510" height="254" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="42" y="72" fill="#0B1F3A" font-size="12" font-weight="800">W11 護城河總分對照（原書第 2 / 6 / 16 章交叉驗證）</text>

    <!-- Bar 1: Cursor -->
    <text x="42" y="106" fill="#1E3A8A" font-size="12" font-weight="800">Cursor｜工作流嵌入型</text>
    <rect x="42" y="114" width="350" height="24" rx="5" fill="#1D4ED8"/>
    <text x="402" y="131" fill="#1E3A8A" font-size="14" font-weight="800">23 / 30 分</text>
    <text x="42" y="153" fill="#475569" font-size="10.5">強項：L3 開發工作流嵌入 + 數據飛輪 + 開發者口碑（全書最高）</text>

    <!-- Bar 2: DeepSeek -->
    <text x="42" y="186" fill="#065F46" font-size="12" font-weight="800">DeepSeek｜啞鈴型</text>
    <rect x="42" y="194" width="258" height="24" rx="5" fill="#059669"/>
    <text x="310" y="211" fill="#065F46" font-size="14" font-weight="800">17 / 30 分</text>
    <text x="42" y="233" fill="#475569" font-size="10.5">特徵：數據飛輪與工作流嵌入弱；靠工程深度 + 品牌信任 + 迭代速度</text>

    <!-- Bar 3: Stability AI -->
    <text x="42" y="264" fill="#991B1B" font-size="12" font-weight="800">Stability AI｜開源失效型</text>
    <rect x="42" y="272" width="122" height="20" rx="5" fill="#DC2626"/>
    <text x="174" y="287" fill="#991B1B" font-size="14" font-weight="800">8 / 30 分（全書最低）</text>

    <!-- Right: 6 True Moats vs 5 Fake Moats -->
    <rect x="550" y="46" width="306" height="126" rx="10" fill="#ECFDF5" stroke="#6EE7B7"/>
    <text x="566" y="70" fill="#065F46" font-size="12" font-weight="800">六種真護城河（組合拳最強）</text>
    <text x="566" y="92" fill="#334155" font-size="11">1. 獨有數據資產　　　4. 行業知識深度</text>
    <text x="566" y="112" fill="#334155" font-size="11">2. 數據飛輪效應　　　5. 品牌信任口碑</text>
    <text x="566" y="132" fill="#334155" font-size="11">3. 工作流嵌入(L1→L4) 6. 生態與網絡效應</text>
    <text x="566" y="156" fill="#047857" font-size="10.5" font-weight="700">★ 最佳組合：工作流嵌入 + 數據飛輪</text>

    <rect x="550" y="182" width="306" height="118" rx="10" fill="#FEF2F2" stroke="#FCA5A5"/>
    <text x="566" y="204" fill="#991B1B" font-size="12" font-weight="800">五種偽護城河（T20 警訊）</text>
    <text x="566" y="224" fill="#7F1D1D" font-size="10.5">✗ 模型更準（領先半衰期僅 3–12 個月）</text>
    <text x="566" y="242" fill="#7F1D1D" font-size="10.5">✗ 先發優勢（AI 領域衰減極快）</text>
    <text x="566" y="260" fill="#7F1D1D" font-size="10.5">✗ 提示詞工程 / 單純大客戶 / 方法專利</text>
    <text x="566" y="284" fill="#DC2626" font-size="10.5" font-weight="800">自檢：拿1000萬從零做，18個月能追上嗎？</text>
  </g>
</svg>`,

  // SVG 10: 重繪原書第20章（page482 & page483）AI製藥三層等待週期 & 三大賽道群像分化
  track_divergence_timeline: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書第18至20章三大賽道群像分化與AI製藥時間錯配">
  <rect width="880" height="320" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書第 18–20 章｜三大擁擠賽道的路徑分化 ✕ AI 製藥「三層等待週期」時間錯配</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Top Row: GPU 4 Dragons & LLM 6 Tigers -->
    <rect x="24" y="44" width="408" height="104" rx="9" fill="#FFFFFF" stroke="#1E40AF" stroke-width="1.4"/>
    <text x="38" y="66" fill="#1E3A8A" font-size="12" font-weight="800">Ch18 國產 GPU 四小龍｜35天齊上市，累虧超 200 億</text>
    <text x="38" y="86" fill="#334155" font-size="10.5">• 摩爾線程 / 沐曦（科創板）｜壁仞 / 天數智芯（港交所）</text>
    <text x="38" y="105" fill="#334155" font-size="10.5">• 四家爭搶 11% 市場份額，直面華為昇騰＋CUDA 500萬開發者壁壘</text>
    <text x="38" y="126" fill="#DC2626" font-size="10.5" font-weight="700">教訓（T21）：時代窗口同時對所有人開放，同質化即內卷起點</text>

    <rect x="448" y="44" width="408" height="104" rx="9" fill="#FFFFFF" stroke="#059669" stroke-width="1.4"/>
    <text x="462" y="66" fill="#065F46" font-size="12" font-weight="800">Ch19 大模型六小虎｜同一起點，三年分出四條路</text>
    <text x="462" y="86" fill="#334155" font-size="10.5">• 資本突圍：智譜、MiniMax 率先登陸港股 IPO</text>
    <text x="462" y="105" fill="#334155" font-size="10.5">• 轉向分化：百川轉醫療｜零一萬物接阿里｜月之暗面押技術突破</text>
    <text x="462" y="126" fill="#047857" font-size="10.5" font-weight="700">教訓（T4/W19）：放棄「全棧執念」，格局劇變時果斷選邊站位</text>

    <!-- Bottom: Redrawn Page 483 (3 Waiting Layers) + Page 482 (4 Business Models) -->
    <rect x="24" y="160" width="832" height="142" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="1.6"/>
    <text x="40" y="182" fill="#92400E" font-size="12" font-weight="800">Ch20 AI 製藥時間錯配（重繪原書 p.482–483）｜融資跑道 18–24 月 vs 新藥上市 10–15 年</text>

    <!-- Timeline bars -->
    <text x="40" y="206" fill="#475569" font-size="10.5" font-weight="700">創企融資跑道（1.5–2年）</text>
    <rect x="198" y="195" width="76" height="14" rx="4" fill="#DC2626"/>
    <text x="282" y="206" fill="#DC2626" font-size="10" font-weight="700">必須先造血！</text>

    <text x="40" y="230" fill="#475569" font-size="10.5" font-weight="700">第一層 AI 迭代（約 3 年）</text>
    <rect x="198" y="219" width="128" height="14" rx="4" fill="#2563EB"/>
    <text x="334" y="230" fill="#1D4ED8" font-size="10">AlphaFold 2 → 3（無法因單家加速）</text>

    <text x="40" y="254" fill="#475569" font-size="10.5" font-weight="700">第二層 臨床驗證（3–9年）</text>
    <rect x="198" y="243" width="290" height="14" rx="4" fill="#D97706"/>
    <text x="496" y="254" fill="#92400E" font-size="10">Ⅰ/Ⅱ/Ⅲ期各1–3年（法定最短週期）</text>

    <text x="40" y="278" fill="#475569" font-size="10.5" font-weight="700">第三層 監管准入（2–5年）</text>
    <rect x="198" y="267" width="380" height="14" rx="4" fill="#0B1F3A"/>
    <text x="586" y="278" fill="#0B1F3A" font-size="10">FDA/NMPA 1–3年 + 醫保 1–2年</text>

    <!-- 4 Models strip -->
    <text x="40" y="295" fill="#065F46" font-size="10.5" font-weight="700">四種破局模式：技術服務費（晶泰科技）｜自研管線BD（英矽/劑泰）｜合作分成（西湖歐米/星亢原）｜SaaS訂閱（深度智耀）</text>
  </g>
</svg>`,

  // SVG 09 (Cashflow & Model Routing): 重繪 W2 模型路由 + W13 四級現金流預警
  cashflow_routing: `
<svg viewBox="0 0 880 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪W2模型路由策略與W13四級現金流預警">
  <rect width="880" height="310" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪羅盤工具 W2 &amp; W13｜「70/30 模型路由」降本架構 ✕ 四級現金流預警防線</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left: 70/30 Routing -->
    <rect x="24" y="46" width="420" height="244" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="40" y="70" fill="#0B1F3A" font-size="12" font-weight="800">最優成本結構：推理成本佔收入 &lt;10% 健康｜&gt;30% 危險</text>
    <!-- Input Box -->
    <rect x="40" y="96" width="96" height="58" rx="7" fill="#0B1F3A"/>
    <text x="88" y="121" fill="#FFFFFF" font-size="11.5" font-weight="800" text-anchor="middle">用戶請求</text>
    <text x="88" y="139" fill="#93C5FD" font-size="10" text-anchor="middle">100% 流量</text>
    <!-- Router -->
    <line x1="136" y1="125" x2="162" y2="125" stroke="#64748B" stroke-width="2"/>
    <rect x="162" y="96" width="76" height="58" rx="7" fill="#D97706"/>
    <text x="200" y="121" fill="#FFFFFF" font-size="11.5" font-weight="800" text-anchor="middle">路由層</text>
    <text x="200" y="139" fill="#FEF3C7" font-size="9.5" text-anchor="middle">複雜度分流</text>
    <!-- Branch Top 70-80% -->
    <path d="M238,112 L268,94" stroke="#059669" stroke-width="2"/>
    <rect x="268" y="74" width="160" height="52" rx="7" fill="#ECFDF5" stroke="#10B981"/>
    <text x="348" y="95" fill="#065F46" font-size="11" font-weight="800" text-anchor="middle">70%～80% 日常請求</text>
    <text x="348" y="113" fill="#334155" font-size="10" text-anchor="middle">開源模型 / 輕量 API（省50–70%）</text>
    <!-- Branch Bottom 20-30% -->
    <path d="M238,138 L268,156" stroke="#1D4ED8" stroke-width="2"/>
    <rect x="268" y="136" width="160" height="52" rx="7" fill="#EFF6FF" stroke="#3B82F6"/>
    <text x="348" y="157" fill="#1E40AF" font-size="11" font-weight="800" text-anchor="middle">20%～30% 複雜請求</text>
    <text x="348" y="175" fill="#334155" font-size="10" text-anchor="middle">旗艦閉源 API（確保高質量）</text>
    <!-- Extra Levers -->
    <rect x="40" y="204" width="388" height="72" rx="7" fill="#FFFFFF" stroke="#E2E8F0"/>
    <text x="52" y="224" fill="#0B1F3A" font-size="11" font-weight="800">四大疊加降本槓桿（橙色預警即刻啟動）</text>
    <text x="52" y="243" fill="#475569" font-size="10.5">• 響應緩存：省 20%～40%　｜　• 關閒置 GPU：省 20%～50%</text>
    <text x="52" y="262" fill="#475569" font-size="10.5">• 算力補貼：省 30%～100% ｜　• 夜間錯峰折扣：省 25%～75%</text>

    <!-- Right: 4-Level Cashflow Alert -->
    <rect x="460" y="46" width="396" height="244" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="476" y="70" fill="#0B1F3A" font-size="12" font-weight="800">W13 現金流四級預警（每週更新｜正確 LTV 須扣推理成本）</text>

    <rect x="476" y="84" width="364" height="42" rx="6" fill="#ECFDF5" stroke="#6EE7B7"/>
    <text x="488" y="102" fill="#065F46" font-size="11.5" font-weight="800">綠色健康</text>
    <text x="568" y="102" fill="#334155" font-size="10.5">LTV/CAC &gt; 3｜推理成本 &lt; 10%｜跑道充足</text>
    <text x="488" y="118" fill="#047857" font-size="10">動作：持續監控，維持正常迭代與自然增長</text>

    <rect x="476" y="134" width="364" height="42" rx="6" fill="#FEFCE8" stroke="#FDE047"/>
    <text x="488" y="152" fill="#854D0E" font-size="11.5" font-weight="800">黃色警戒</text>
    <text x="568" y="152" fill="#334155" font-size="10.5">推理佔比 10%–30%｜獲客效率開始下滑</text>
    <text x="488" y="168" fill="#A16207" font-size="10">動作：啟動成本審計 → 暫停非核心招聘 → 備融資材料</text>

    <rect x="476" y="184" width="364" height="42" rx="6" fill="#FFF7ED" stroke="#FDBA74"/>
    <text x="488" y="202" fill="#9A3412" font-size="11.5" font-weight="800">橙色危機</text>
    <text x="568" y="202" fill="#334155" font-size="10.5">推理佔比 &gt; 30%｜LTV/CAC 跌破 2</text>
    <text x="488" y="218" fill="#C2410C" font-size="10">動作：全面切入 70/30 模型路由 + 緩存 + 暫停付費投放</text>

    <rect x="476" y="234" width="364" height="44" rx="6" fill="#FEF2F2" stroke="#FCA5A5"/>
    <text x="488" y="252" fill="#991B1B" font-size="11.5" font-weight="800">紅色緊急</text>
    <text x="568" y="252" fill="#7F1D1D" font-size="10.5">現金跑道 &lt; 3 個月｜且無可行變現或融資路徑</text>
    <text x="488" y="268" fill="#DC2626" font-size="10" font-weight="700">動作：48 小時緊急止損，立即啟動 W22 退出檢查表</text>
  </g>
</svg>`,

  // SVG 10 (Cascade Logic): 全書論證脈絡與四條失敗級聯路徑
  cascade_logic: `
<svg viewBox="0 0 880 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全書論證脈絡與四條失敗級聯路徑">
  <rect width="880" height="310" rx="12" fill="#0B1F3A"/>
  <text x="24" y="30" fill="#FDE68A" font-size="13.5" font-weight="800" font-family="Noto Sans TC, sans-serif">全書核心脈絡：四條「失敗級聯路徑」— 前階段一個誤判，如何引發後階段系統性崩盤</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Path 1 -->
    <rect x="24" y="48" width="832" height="54" rx="8" fill="#13315C" stroke="#38BDF8" stroke-opacity="0.4"/>
    <text x="40" y="72" fill="#38BDF8" font-size="12" font-weight="800">級聯路徑 A｜產品虛假驗證鏈</text>
    <text x="40" y="92" fill="#E2E8F0" font-size="11">T1 Demo 幻覺 → T6「能做≠該做」→ T10 好奇心泡沫 → T14 過早規模化 → T27 退出拖延（代表：Humane）</text>

    <!-- Path 2 -->
    <rect x="24" y="112" width="832" height="54" rx="8" fill="#13315C" stroke="#34D399" stroke-opacity="0.4"/>
    <text x="40" y="136" fill="#34D399" font-size="12" font-weight="800">級聯路徑 B｜單位經濟崩塌鏈</text>
    <text x="40" y="156" fill="#E2E8F0" font-size="11">T15 虛榮增長 → T16 留存黑洞 → T17 燒錢獲客 × T19 成本假設過時 → 現金流斷裂（代表：AI寫作/編程工具）</text>

    <!-- Path 3 -->
    <rect x="24" y="176" width="832" height="54" rx="8" fill="#13315C" stroke="#FBBF24" stroke-opacity="0.4"/>
    <text x="40" y="200" fill="#FBBF24" font-size="12" font-weight="800">級聯路徑 C｜壁壘蒸發與夾殺鏈</text>
    <text x="40" y="220" fill="#E2E8F0" font-size="11">T2 技術迷戀 / T4 全棧執念 → T20 偽護城河 → T21 三明治擠壓 → T25 關鍵人流失（代表：Stability AI / 早期套殼）</text>

    <!-- Path 4 -->
    <rect x="24" y="240" width="832" height="54" rx="8" fill="#13315C" stroke="#F87171" stroke-opacity="0.45"/>
    <text x="40" y="264" fill="#FCA5A5" font-size="12" font-weight="800">級聯路徑 D｜ToB 交付與合規反噬鏈</text>
    <text x="40" y="284" fill="#E2E8F0" font-size="11">T5 忽視最後一公里 → T23 試點幻覺 → T24 流程惰性 × T26 合規滯後 → 規模化停滯或下架（代表：企業AI試點/Replit/C.AI）</text>
  </g>
</svg>`
};
