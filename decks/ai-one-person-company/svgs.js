/**
 * 《用AI玩轉一人公司》（張然冉 著）10 張麥肯錫風格原創與重繪書籍圖解 SVG
 * 嚴格對照原書插圖（含 p.1, p.62, p.79, p.82, p.89, p.101, p.124, p.132, p.139, p.151, p.189）重新向量繪製。
 */
window.AI_STARTUP_SVGS = window.AI_STARTUP_SVGS || {};

window.AI_STARTUP_SVGS['ai-one-person-company'] = {
  // SVG 01: 重繪原書封面（一人總指揮 ✕ 五層AI槓桿）
  opc_cover: `
<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="用AI玩轉一人公司封面重繪">
  <defs>
    <linearGradient id="opcBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1F3A"/>
      <stop offset="55%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#7C2D12"/>
    </linearGradient>
    <linearGradient id="opcAccent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
  </defs>
  <rect width="640" height="360" rx="14" fill="url(#opcBg)"/>
  <!-- Subtle Grid -->
  <g stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1">
    <line x1="0" y1="90" x2="640" y2="90"/><line x1="0" y1="180" x2="640" y2="180"/><line x1="0" y1="270" x2="640" y2="270"/>
    <line x1="160" y1="0" x2="160" y2="360"/><line x1="320" y1="0" x2="320" y2="360"/><line x1="480" y1="0" x2="480" y2="360"/>
  </g>
  <!-- Right Visual: 1 Human Commander -> AI Leverage Architecture -->
  <g transform="translate(390, 46)" font-family="Noto Sans TC, sans-serif">
    <circle cx="105" cy="48" r="28" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="105" y="45" fill="#0B1F3A" font-size="13" font-weight="800" text-anchor="middle">1 人</text>
    <text x="105" y="61" fill="#0B1F3A" font-size="10" font-weight="700" text-anchor="middle">總指揮</text>
    <!-- Branches to AI -->
    <path d="M105,76 L105,104 M35,104 L175,104 M35,104 L35,126 M105,104 L105,126 M175,104 L175,126" stroke="#FDE68A" stroke-width="2.2" fill="none"/>
    <rect x="0" y="126" width="68" height="44" rx="8" fill="#1D4ED8" stroke="#93C5FD"/>
    <text x="34" y="146" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle">大腦層</text>
    <text x="34" y="161" fill="#DBEAFE" font-size="9.5" text-anchor="middle">模型思考</text>
    <rect x="72" y="126" width="68" height="44" rx="8" fill="#059669" stroke="#6EE7B7"/>
    <text x="106" y="146" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle">執行層</text>
    <text x="106" y="161" fill="#D1FAE5" font-size="9.5" text-anchor="middle">AI 代理</text>
    <rect x="144" y="126" width="68" height="44" rx="8" fill="#D97706" stroke="#FDE68A"/>
    <text x="178" y="146" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle">內容/數據</text>
    <text x="178" y="161" fill="#FEF3C7" font-size="9.5" text-anchor="middle">複利系統</text>
    <!-- Leverage Badge -->
    <rect x="14" y="188" width="184" height="58" rx="10" fill="#061326" fill-opacity="0.75" stroke="#F59E0B" stroke-opacity="0.6"/>
    <text x="106" y="212" fill="#FDE68A" font-size="13" font-weight="800" text-anchor="middle">1 人 ＝ 5 人團隊產出</text>
    <text x="106" y="232" fill="#CBD5E1" font-size="10.5" text-anchor="middle">過去拼資源 · 如今拼「認知」</text>
  </g>
  <!-- Left Copy -->
  <g font-family="Noto Sans TC, sans-serif">
    <text x="36" y="54" fill="#FDE68A" font-size="11" font-weight="700" letter-spacing="1.8">BOOK 02 重繪主視覺｜輕創業實戰地圖</text>
    <text x="36" y="102" fill="#FFFFFF" font-size="31" font-weight="800">用 AI 玩轉一人公司</text>
    <text x="36" y="134" fill="#E2E8F0" font-size="13.5">張然冉 著｜AI 賦能普通人的輕創業賺錢指南</text>
    <rect x="36" y="152" width="310" height="3" rx="2" fill="url(#opcAccent)"/>
    <text x="36" y="184" fill="#CBD5E1" font-size="12">• 不拼資源、不靠團隊、無需啟動資金與辦公室</text>
    <text x="36" y="208" fill="#CBD5E1" font-size="12">• 拆解五大黃金賽道 × 五層 AI 工具核心架構</text>
    <text x="36" y="232" fill="#CBD5E1" font-size="12">• 打造七天從零變現 MVP × 十年可持續複利</text>
    <!-- Bottom Pills -->
    <rect x="36" y="294" width="126" height="32" rx="6" fill="#FFFFFF" fill-opacity="0.1" stroke="#F59E0B" stroke-opacity="0.45"/>
    <text x="99" y="315" fill="#FDE68A" font-size="11.5" font-weight="700" text-anchor="middle">9 章完整閉環</text>
    <rect x="174" y="294" width="126" height="32" rx="6" fill="#FFFFFF" fill-opacity="0.1" stroke="#38BDF8" stroke-opacity="0.45"/>
    <text x="237" y="315" fill="#BAE6FD" font-size="11.5" font-weight="700" text-anchor="middle">10 張重繪 SVG</text>
    <rect x="312" y="294" width="140" height="32" rx="6" fill="#FFFFFF" fill-opacity="0.1" stroke="#34D399" stroke-opacity="0.45"/>
    <text x="382" y="315" fill="#A7F3D0" font-size="11.5" font-weight="700" text-anchor="middle">15 分鐘麥肯錫簡報</text>
  </g>
</svg>`,

  // SVG 02: 全書 9 章架構骨架圖（0→1→N 輕創業路徑）
  opc_skeleton: `
<svg viewBox="0 0 880 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="用AI玩轉一人公司全書9章邏輯骨架">
  <rect width="880" height="330" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="30" fill="#0B1F3A" font-size="13.5" font-weight="800" font-family="Noto Sans TC, sans-serif">全書 9 章實戰路徑骨架：從「認知定位」→「系統建置」→「7天變現」→「10年複利」</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Stage 1 -->
    <rect x="24" y="50" width="194" height="198" rx="10" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="1.6"/>
    <rect x="24" y="50" width="194" height="36" rx="10" fill="#0B1F3A"/>
    <text x="121" y="73" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">階段一｜定方向（Ch 1–2）</text>
    <text x="36" y="108" fill="#1D4ED8" font-size="11.5" font-weight="800">Ch1 自我評估</text>
    <text x="36" y="126" fill="#475569" font-size="10.5">破 5 誤區・4 種玩法・3 靈魂拷問</text>
    <text x="36" y="156" fill="#1D4ED8" font-size="11.5" font-weight="800">Ch2 五大黃金賽道</text>
    <text x="36" y="174" fill="#475569" font-size="10.5">知識/代運營/獨立開發/跨境/垂直</text>
    <rect x="34" y="196" width="174" height="40" rx="6" fill="#EFF6FF"/>
    <text x="121" y="213" fill="#1E3A8A" font-size="10.5" font-weight="700" text-anchor="middle">核心心法：找「交叉」不追熱點</text>
    <text x="121" y="229" fill="#475569" font-size="10" text-anchor="middle">3–6 個月試驗期，輕裝隨時掉頭</text>

    <polygon points="222,144 233,150 222,156" fill="#94A3B8"/>

    <!-- Stage 2 -->
    <rect x="236" y="50" width="194" height="198" rx="10" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.6"/>
    <rect x="236" y="50" width="194" height="36" rx="10" fill="#1D4ED8"/>
    <text x="333" y="73" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">階段二｜搭引擎（Ch 3–5）</text>
    <text x="248" y="108" fill="#0B1F3A" font-size="11.5" font-weight="800">Ch3 商業模式設計</text>
    <text x="248" y="126" fill="#475569" font-size="10.5">四層變現金字塔 ＋ 私域五域模型</text>
    <text x="248" y="152" fill="#0B1F3A" font-size="11.5" font-weight="800">Ch4 五層 AI 工具棧</text>
    <text x="248" y="170" fill="#475569" font-size="10.5">大腦/執行/視覺/數據/協作五層</text>
    <text x="248" y="194" fill="#0B1F3A" font-size="11.5" font-weight="800">Ch5 AI 內容工廠</text>
    <text x="248" y="212" fill="#475569" font-size="10.5">元內容→母內容→分層一魚多吃</text>
    <text x="248" y="234" fill="#1D4ED8" font-size="10" font-weight="700">產出：從賣時間升級為系統變現</text>

    <polygon points="434,144 445,150 434,156" fill="#94A3B8"/>

    <!-- Stage 3 -->
    <rect x="448" y="50" width="194" height="198" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="1.6"/>
    <rect x="448" y="50" width="194" height="36" rx="10" fill="#D97706"/>
    <text x="545" y="73" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">階段三｜快變現（Ch 6–7）</text>
    <text x="460" y="108" fill="#92400E" font-size="11.5" font-weight="800">Ch6 七天 MVP 計劃</text>
    <text x="460" y="126" fill="#475569" font-size="10.5">先預售收錢驗證，第 6 天才製作</text>
    <text x="460" y="156" fill="#92400E" font-size="11.5" font-weight="800">Ch7 三大增長引擎</text>
    <text x="460" y="174" fill="#475569" font-size="10.5">流量80%長尾・轉化階梯・口碑複利</text>
    <rect x="458" y="196" width="174" height="40" rx="6" fill="#FFFBEB"/>
    <text x="545" y="213" fill="#92400E" font-size="10.5" font-weight="700" text-anchor="middle">實證：1週上線收入為3個月 2.3 倍</text>
    <text x="545" y="229" fill="#475569" font-size="10" text-anchor="middle">低價入門讓高價轉化率提升 3.1 倍</text>

    <polygon points="646,144 657,150 646,156" fill="#94A3B8"/>

    <!-- Stage 4 -->
    <rect x="660" y="50" width="196" height="198" rx="10" fill="#FFFFFF" stroke="#059669" stroke-width="1.6"/>
    <rect x="660" y="50" width="196" height="36" rx="10" fill="#059669"/>
    <text x="758" y="73" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">階段四｜跑十年（Ch 8–9）</text>
    <text x="672" y="108" fill="#065F46" font-size="11.5" font-weight="800">Ch8 個人品牌護城河</text>
    <text x="672" y="126" fill="#475569" font-size="10.5">專業度 × 人格感 × 立場（30篇立品牌）</text>
    <text x="672" y="156" fill="#065F46" font-size="11.5" font-weight="800">Ch9 長期主義四支柱</text>
    <text x="672" y="174" fill="#475569" font-size="10.5">三區能量管理・安全網・不做清單</text>
    <rect x="670" y="196" width="176" height="40" rx="6" fill="#ECFDF5"/>
    <text x="758" y="213" fill="#065F46" font-size="10.5" font-weight="700" text-anchor="middle">終極壁壘：AI 可複製格式，</text>
    <text x="758" y="229" fill="#047857" font-size="10" text-anchor="middle">卻永遠複製不了「真實的你」</text>

    <!-- Bottom Strip -->
    <rect x="24" y="264" width="832" height="48" rx="8" fill="#0B1F3A"/>
    <text x="440" y="285" fill="#FDE68A" font-size="12" font-weight="800" text-anchor="middle">與 BOOK 01《造浪者》互補定位</text>
    <text x="440" y="303" fill="#E2E8F0" font-size="11" text-anchor="middle">《造浪者》教「融資規模化與大局排雷」　✕　《用AI玩轉一人公司》教「零啟動資金、極速預售、高毛利個體系統」</text>
  </g>
</svg>`,

  // SVG 03: 第 2 章 五大黃金賽道 × 適配畫像矩陣
  opc_five_tracks: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一人公司五大黃金賽道對比矩陣">
  <rect width="880" height="320" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">第 2 章核心框架｜一人公司五大黃金賽道對比：找「已有經驗 × 市場付費」交叉點</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- 5 vertical cards -->
    <rect x="20" y="46" width="162" height="252" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
    <rect x="20" y="46" width="162" height="36" rx="9" fill="#1D4ED8"/>
    <text x="101" y="69" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">1. AI＋知識變現</text>
    <text x="30" y="102" fill="#1E3A8A" font-size="10.5" font-weight="800">盈利結構</text>
    <text x="30" y="119" fill="#334155" font-size="10">免費引流→低價模板</text>
    <text x="30" y="135" fill="#334155" font-size="10">→中價社群→高價諮詢</text>
    <text x="30" y="162" fill="#1E3A8A" font-size="10.5" font-weight="800">實戰樣本</text>
    <text x="30" y="179" fill="#475569" font-size="10">外貿跟單員社群 199/年</text>
    <text x="30" y="195" fill="#059669" font-size="10.5" font-weight="700">首月 400 人＝8 萬</text>
    <rect x="28" y="246" width="146" height="42" rx="6" fill="#FFFFFF"/>
    <text x="101" y="263" fill="#1D4ED8" font-size="10" font-weight="700" text-anchor="middle">適配：有專業沉澱者</text>
    <text x="101" y="279" fill="#64748B" font-size="9.5" text-anchor="middle">門檻最低・複利最強</text>

    <rect x="190" y="46" width="162" height="252" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
    <rect x="190" y="46" width="162" height="36" rx="9" fill="#059669"/>
    <text x="271" y="69" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">2. AI 代運營</text>
    <text x="200" y="102" fill="#065F46" font-size="10.5" font-weight="800">三大細分</text>
    <text x="200" y="119" fill="#334155" font-size="10">• AI 內容代運營</text>
    <text x="200" y="135" fill="#334155" font-size="10">• 釦子 AI 客服搭建</text>
    <text x="200" y="151" fill="#334155" font-size="10">• 企業 AI 諮詢＋落地</text>
    <text x="200" y="178" fill="#065F46" font-size="10.5" font-weight="800">實戰定價</text>
    <text x="200" y="195" fill="#059669" font-size="10.5" font-weight="700">月費 5,000–8,000 元</text>
    <text x="200" y="212" fill="#B91C1C" font-size="9.5">忌低價淪為廉價勞動力</text>
    <rect x="198" y="246" width="146" height="42" rx="6" fill="#FFFFFF"/>
    <text x="271" y="263" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">適配：具甲方經驗者</text>
    <text x="271" y="279" fill="#64748B" font-size="9.5" text-anchor="middle">起盤最快・現金流穩</text>

    <rect x="360" y="46" width="162" height="252" rx="9" fill="#FFFBEB" stroke="#FCD34D"/>
    <rect x="360" y="46" width="162" height="36" rx="9" fill="#D97706"/>
    <text x="441" y="69" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">3. 氛圍編程獨立開發</text>
    <text x="370" y="102" fill="#92400E" font-size="10.5" font-weight="800">Vibe Coding 方向</text>
    <text x="370" y="119" fill="#334155" font-size="10">• 垂直效率小工具</text>
    <text x="370" y="135" fill="#334155" font-size="10">• 小程序與瀏覽器插件</text>
    <text x="370" y="151" fill="#334155" font-size="10">• 輕量 AI 原生應用</text>
    <text x="370" y="178" fill="#92400E" font-size="10.5" font-weight="800">標竿案例</text>
    <text x="370" y="195" fill="#B45309" font-size="10.5" font-weight="700">Pieter Levels $300萬+</text>
    <text x="370" y="212" fill="#475569" font-size="9.5">70 個試錯中 4 個大成</text>
    <rect x="368" y="246" width="146" height="42" rx="6" fill="#FFFFFF"/>
    <text x="441" y="263" fill="#B45309" font-size="10" font-weight="700" text-anchor="middle">適配：產品感強/行動快</text>
    <text x="441" y="279" fill="#64748B" font-size="9.5" text-anchor="middle">睡後收入・毛利 &gt;90%</text>

    <rect x="530" y="46" width="162" height="252" rx="9" fill="#F5F3FF" stroke="#C4B5FD"/>
    <rect x="530" y="46" width="162" height="36" rx="9" fill="#6D28D9"/>
    <text x="611" y="69" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">4. AI＋跨境與全球化</text>
    <text x="540" y="102" fill="#5B21B6" font-size="10.5" font-weight="800">三大變現路徑</text>
    <text x="540" y="119" fill="#334155" font-size="10">• 海外平台做內容</text>
    <text x="540" y="135" fill="#334155" font-size="10">• 全球賣數字產品</text>
    <text x="540" y="151" fill="#334155" font-size="10">• 跨境電商與直播服務</text>
    <text x="540" y="178" fill="#5B21B6" font-size="10.5" font-weight="800">實戰樣本</text>
    <text x="540" y="195" fill="#6D28D9" font-size="10.5" font-weight="700">單人跨境直播 4月 500萬</text>
    <text x="540" y="212" fill="#475569" font-size="9.5">AI 打破語言與時區壁壘</text>
    <rect x="538" y="246" width="146" height="42" rx="6" fill="#FFFFFF"/>
    <text x="611" y="263" fill="#6D28D9" font-size="10" font-weight="700" text-anchor="middle">適配：外貿/雙語/出海</text>
    <text x="611" y="279" fill="#64748B" font-size="9.5" text-anchor="middle">賺匯率差與客單價差</text>

    <rect x="700" y="46" width="160" height="252" rx="9" fill="#F8FAFC" stroke="#94A3B8"/>
    <rect x="700" y="46" width="160" height="36" rx="9" fill="#0B1F3A"/>
    <text x="780" y="69" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">5. AI＋垂直行業方案</text>
    <text x="710" y="102" fill="#0B1F3A" font-size="10.5" font-weight="800">核心壁壘</text>
    <text x="710" y="119" fill="#334155" font-size="10">懂AI的人不懂行，</text>
    <text x="710" y="135" fill="#334155" font-size="10">懂行的人不會用AI。</text>
    <text x="710" y="162" fill="#0B1F3A" font-size="10.5" font-weight="800">實戰樣本</text>
    <text x="710" y="179" fill="#475569" font-size="10">10年製造業供應鏈老兵</text>
    <text x="710" y="195" fill="#0B1F3A" font-size="10.5" font-weight="700">首月簽2客・各超1萬/月</text>
    <rect x="708" y="246" width="144" height="42" rx="6" fill="#FFFFFF"/>
    <text x="780" y="263" fill="#0B1F3A" font-size="10" font-weight="700" text-anchor="middle">適配：傳統行業資深者</text>
    <text x="780" y="279" fill="#64748B" font-size="9.5" text-anchor="middle">針眼深耕・競爭最小</text>
  </g>
</svg>`,

  // SVG 04: 重繪原書圖 3-1 (page062) 私域五域模型
  opc_five_domains: `
<svg viewBox="0 0 880 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書圖3-1：私域五域模型完整用戶旅程">
  <rect width="880" height="310" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書圖 3-1｜私域五域模型：從「陌生人」到「自發代言人」的信任複利閉環</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- 5 Domains -->
    <rect x="24" y="50" width="152" height="174" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
    <text x="100" y="76" fill="#0B1F3A" font-size="13" font-weight="800" text-anchor="middle">1. 陌生人</text>
    <text x="100" y="102" fill="#475569" font-size="10.5" text-anchor="middle">看到你的影片/筆記</text>
    <text x="100" y="120" fill="#64748B" font-size="10" text-anchor="middle">（覺得有意思、懂痛點）</text>
    <rect x="34" y="172" width="132" height="38" rx="6" fill="#1E3A8A"/>
    <text x="100" y="196" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">流量域</text>

    <polygon points="180,130 191,137 180,144" fill="#D97706"/>

    <rect x="194" y="50" width="152" height="174" rx="10" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1.5"/>
    <text x="270" y="76" fill="#1E3A8A" font-size="13" font-weight="800" text-anchor="middle">2. 粉絲</text>
    <text x="270" y="102" fill="#334155" font-size="10.5" text-anchor="middle">加上微信 / 領免費資料</text>
    <text x="270" y="120" fill="#1D4ED8" font-size="10" text-anchor="middle">（建立直連、脫離算法）</text>
    <rect x="204" y="172" width="132" height="38" rx="6" fill="#1D4ED8"/>
    <text x="270" y="196" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">沉澱域</text>

    <polygon points="350,130 361,137 350,144" fill="#D97706"/>

    <rect x="364" y="50" width="152" height="174" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="440" y="76" fill="#92400E" font-size="13" font-weight="800" text-anchor="middle">3. 學員</text>
    <text x="440" y="102" fill="#334155" font-size="10.5" text-anchor="middle">看見學員案例與證言</text>
    <text x="440" y="120" fill="#B45309" font-size="10" text-anchor="middle">（心動購買入門/核心課）</text>
    <rect x="374" y="172" width="132" height="38" rx="6" fill="#D97706"/>
    <text x="440" y="196" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">轉化域</text>

    <polygon points="520,130 531,137 520,144" fill="#D97706"/>

    <rect x="534" y="50" width="152" height="174" rx="10" fill="#ECFDF5" stroke="#34D399" stroke-width="1.5"/>
    <text x="610" y="76" fill="#065F46" font-size="13" font-weight="800" text-anchor="middle">4. 社群夥伴</text>
    <text x="610" y="102" fill="#334155" font-size="10.5" text-anchor="middle">加入付費社群持續共學</text>
    <text x="610" y="120" fill="#047857" font-size="10" text-anchor="middle">（滿意續費＋升級高價）</text>
    <rect x="544" y="172" width="132" height="38" rx="6" fill="#059669"/>
    <text x="610" y="196" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">服務域</text>

    <polygon points="690,130 701,137 690,144" fill="#D97706"/>

    <rect x="704" y="50" width="152" height="174" rx="10" fill="#FEF2F2" stroke="#F87171" stroke-width="1.5"/>
    <text x="780" y="76" fill="#991B1B" font-size="13" font-weight="800" text-anchor="middle">5. 代言人</text>
    <text x="780" y="102" fill="#334155" font-size="10.5" text-anchor="middle">主動推薦給 3 位朋友</text>
    <text x="780" y="120" fill="#DC2626" font-size="10" text-anchor="middle">（展示成果＝隱性裂變）</text>
    <rect x="714" y="172" width="132" height="38" rx="6" fill="#DC2626"/>
    <text x="780" y="196" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">裂變域</text>

    <!-- Bottom Progress Arrow -->
    <path d="M24,244 L824,244 L824,234 L856,262 L824,290 L824,280 L24,280 Z" fill="#0B1F3A"/>
    <text x="430" y="267" fill="#FDE68A" font-size="12.5" font-weight="800" text-anchor="middle">用戶價值成長與信任累積（老用戶價值 ＝ 新用戶的 5～10 倍｜私域應 ≥ 最大公域粉絲 10%）</text>
  </g>
</svg>`,

  // SVG 05: 重繪原書圖 4-1 & 4-2 (page079 & page082) AI 代理質變 + 五步閉環
  opc_agent_loop: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書圖4-1與4-2：AI對話與AI代理差異及五步閉環">
  <rect width="880" height="320" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書圖 4-1 &amp; 4-2｜從「AI 對話」到「AI 代理」的質的飛躍 ✕ 五步自動化閉環</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Top Comparison -->
    <rect x="24" y="44" width="380" height="122" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="40" y="68" fill="#475569" font-size="13" font-weight="800">普通 AI 對話（像打電話）</text>
    <text x="40" y="92" fill="#0B1F3A" font-size="11.5" font-weight="700">你問一句，AI 答一句</text>
    <text x="40" y="114" fill="#64748B" font-size="10.5">• 即時問答、資訊孤島、需要人持續盯梢跟進</text>
    <text x="40" y="134" fill="#64748B" font-size="10.5">• 一旦你停下提問，工作就停擺</text>
    <text x="40" y="153" fill="#B91C1C" font-size="10" font-weight="700">瓶頸：只提升單點速度，未釋放人的注意力</text>

    <path d="M410,104 L462,104" stroke="#D97706" stroke-width="3"/>
    <polygon points="458,97 472,104 458,111" fill="#D97706"/>
    <text x="438" y="92" fill="#B45309" font-size="10.5" font-weight="800" text-anchor="middle">質的飛躍</text>

    <rect x="476" y="44" width="380" height="122" rx="10" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.6"/>
    <text x="492" y="68" fill="#1E3A8A" font-size="13" font-weight="800">AI 代理 Agent（智能助理）</text>
    <text x="492" y="92" fill="#1D4ED8" font-size="11.5" font-weight="700">你定目標，AI 自主執行多步驟任務</text>
    <text x="492" y="114" fill="#334155" font-size="10.5">• 自主拆解：搜索分析 → 調用工具 → 數據處理 → 推送反饋</text>
    <text x="492" y="134" fill="#334155" font-size="10.5">• 優先自動化五件事，日省 2–3 小時（月省 60–90 小時）</text>
    <text x="492" y="153" fill="#059669" font-size="10" font-weight="700">治理：低風險自跑 / 中風險審30次放權 / 高風險必人工審核</text>

    <!-- Bottom: 5-step closed loop (Fig 4-2) -->
    <rect x="24" y="180" width="832" height="124" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="40" y="203" fill="#0B1F3A" font-size="12" font-weight="800">工作流搭建五步閉環模型（重繪圖 4-2）</text>

    <rect x="40" y="216" width="142" height="58" rx="8" fill="#0B1F3A"/>
    <text x="111" y="238" fill="#FDE68A" font-size="12" font-weight="800" text-anchor="middle">1. 感知</text>
    <text x="111" y="257" fill="#E2E8F0" font-size="10" text-anchor="middle">收集資訊・識別觸發點</text>

    <polygon points="186,240 196,245 186,250" fill="#D97706"/>

    <rect x="200" y="216" width="142" height="58" rx="8" fill="#13315C"/>
    <text x="271" y="238" fill="#FDE68A" font-size="12" font-weight="800" text-anchor="middle">2. 分析</text>
    <text x="271" y="257" fill="#E2E8F0" font-size="10" text-anchor="middle">處理數據・發現模式需求</text>

    <polygon points="346,240 356,245 346,250" fill="#D97706"/>

    <rect x="360" y="216" width="142" height="58" rx="8" fill="#1D4ED8"/>
    <text x="431" y="238" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">3. 決策</text>
    <text x="431" y="257" fill="#DBEAFE" font-size="10" text-anchor="middle">制定路徑與執行策略</text>

    <polygon points="506,240 516,245 506,250" fill="#D97706"/>

    <rect x="520" y="216" width="142" height="58" rx="8" fill="#059669"/>
    <text x="591" y="238" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">4. 執行</text>
    <text x="591" y="257" fill="#D1FAE5" font-size="10" text-anchor="middle">自動化操作・高效完成</text>

    <polygon points="666,240 676,245 666,250" fill="#D97706"/>

    <rect x="680" y="216" width="156" height="58" rx="8" fill="#D97706"/>
    <text x="758" y="238" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">5. 反饋</text>
    <text x="758" y="257" fill="#FEF3C7" font-size="10" text-anchor="middle">監控結果・持續優化迭代</text>

    <!-- Feedback return arrow -->
    <path d="M758,274 L758,292 L111,292 L111,278" stroke="#D97706" stroke-width="1.8" fill="none"/>
    <polygon points="106,282 111,274 116,282" fill="#D97706"/>
  </g>
</svg>`,

  // SVG 06: 重繪原書圖 4-3 (page089) 五層 AI 工具棧 + 四大知識庫
  opc_five_layers: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五層AI工具棧與重繪圖4-3四大知識庫">
  <rect width="880" height="320" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">第 4 章核心架構｜一人公司五層 AI 工具棧（月費約百元級）✕ 重繪圖 4-3 四大知識庫</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left: 5-Layer Stack -->
    <rect x="24" y="46" width="440" height="254" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="40" y="69" fill="#0B1F3A" font-size="12" font-weight="800">五層數位分身架構（重點投入大腦＋執行，其餘夠用即可）</text>

    <rect x="38" y="82" width="412" height="36" rx="6" fill="#0B1F3A"/>
    <text x="52" y="105" fill="#FDE68A" font-size="11.5" font-weight="800">1. 大腦層（核心）</text>
    <text x="176" y="105" fill="#FFFFFF" font-size="10.5">DeepSeek 推理｜千問寫作｜Kimi 長文｜豆包日常</text>

    <rect x="38" y="124" width="412" height="36" rx="6" fill="#1D4ED8"/>
    <text x="52" y="147" fill="#FFFFFF" font-size="11.5" font-weight="800">2. 執行層（手腳）</text>
    <text x="176" y="147" fill="#DBEAFE" font-size="10.5">釦子 Coze 代理工作流 / Cursor 氛圍編程</text>

    <rect x="38" y="166" width="412" height="36" rx="6" fill="#059669"/>
    <text x="52" y="189" fill="#FFFFFF" font-size="11.5" font-weight="800">3. 視覺層（眼睛）</text>
    <text x="176" y="189" fill="#D1FAE5" font-size="10.5">萬相製圖＋剪映剪輯（維持品牌視覺一致）</text>

    <rect x="38" y="208" width="412" height="36" rx="6" fill="#D97706"/>
    <text x="52" y="231" fill="#FFFFFF" font-size="11.5" font-weight="800">4. 數據層（記憶）</text>
    <text x="176" y="231" fill="#FEF3C7" font-size="10.5">飛書多維表格 / Notion（知識庫＋業務轉化率）</text>

    <rect x="38" y="250" width="412" height="36" rx="6" fill="#475569"/>
    <text x="52" y="273" fill="#FFFFFF" font-size="11.5" font-weight="800">5. 協作層（協調）</text>
    <text x="176" y="273" fill="#E2E8F0" font-size="10.5">任務中樞＋每日清晨 1–3 小時無打擾深度工作</text>

    <!-- Right: 4 Knowledge Vaults (Redrawn Fig 4-3) -->
    <rect x="480" y="46" width="376" height="254" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
    <text x="496" y="69" fill="#1E3A8A" font-size="12" font-weight="800">重繪圖 4-3｜一人公司「第二大腦」四大核心庫</text>

    <rect x="496" y="84" width="166" height="92" rx="8" fill="#FFFFFF" stroke="#BFDBFE"/>
    <text x="579" y="106" fill="#1D4ED8" font-size="12" font-weight="800" text-anchor="middle">① 靈感池</text>
    <text x="506" y="126" fill="#475569" font-size="10">隨時捕捉創意、素材、</text>
    <text x="506" y="142" fill="#475569" font-size="10">用戶提問與潛在選題，</text>
    <text x="506" y="158" fill="#475569" font-size="10">避免一閃即逝的遺忘。</text>

    <rect x="674" y="84" width="166" height="92" rx="8" fill="#FFFFFF" stroke="#BFDBFE"/>
    <text x="757" y="106" fill="#1D4ED8" font-size="12" font-weight="800" text-anchor="middle">② 內容庫</text>
    <text x="684" y="126" fill="#475569" font-size="10">沉澱已發布與製作中</text>
    <text x="684" y="142" fill="#475569" font-size="10">的母內容與爆款數據，</text>
    <text x="684" y="158" fill="#475569" font-size="10">成為複用與升級底座。</text>

    <rect x="496" y="188" width="166" height="96" rx="8" fill="#FFFFFF" stroke="#BFDBFE"/>
    <text x="579" y="210" fill="#059669" font-size="12" font-weight="800" text-anchor="middle">③ 方法論庫</text>
    <text x="506" y="230" fill="#475569" font-size="10">將高頻動作沉澱成 SOP、</text>
    <text x="506" y="246" fill="#475569" font-size="10">提示詞模板與標準框架，</text>
    <text x="506" y="262" fill="#475569" font-size="10">是未來外包與產品化基石。</text>

    <rect x="674" y="188" width="166" height="96" rx="8" fill="#FFFFFF" stroke="#FCD34D"/>
    <text x="757" y="210" fill="#B45309" font-size="12" font-weight="800" text-anchor="middle">④ 客戶庫（CRM）</text>
    <text x="684" y="230" fill="#475569" font-size="10">記錄客戶畫像、溝通歷史、</text>
    <text x="684" y="246" fill="#475569" font-size="10">核心痛點與復購反饋，</text>
    <text x="684" y="262" fill="#475569" font-size="10">堪比 10 萬元企業級 CRM。</text>
  </g>
</svg>`,

  // SVG 07: 重繪原書圖 5-1 (page101) AI 內容工廠「一魚多吃」分層流程
  opc_content_factory: `
<svg viewBox="0 0 880 315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書圖5-1：AI內容工廠一魚多吃分層流程">
  <rect width="880" height="315" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書圖 5-1｜AI 內容工廠：「一魚多吃」不是改格式縮寫，而是按平台深度「改層次」</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Meta Content -->
    <rect x="24" y="76" width="130" height="156" rx="10" fill="#0B1F3A"/>
    <text x="89" y="114" fill="#FDE68A" font-size="14" font-weight="800" text-anchor="middle">元內容</text>
    <text x="89" y="138" fill="#E2E8F0" font-size="10.5" text-anchor="middle">核心認知結構</text>
    <text x="89" y="156" fill="#CBD5E1" font-size="10" text-anchor="middle">讓 AI 反過來</text>
    <text x="89" y="172" fill="#CBD5E1" font-size="10" text-anchor="middle">「採訪」你沉澱</text>
    <text x="89" y="198" fill="#38BDF8" font-size="10" font-weight="700" text-anchor="middle">聲音指紋底座</text>

    <line x1="154" y1="154" x2="184" y2="154" stroke="#64748B" stroke-width="2"/>
    <polygon points="181,148 191,154 181,160" fill="#64748B"/>
    <text x="172" y="142" fill="#475569" font-size="10" text-anchor="middle">選取</text>

    <!-- Core Insight -->
    <circle cx="236" cy="154" r="42" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
    <text x="236" y="149" fill="#92400E" font-size="12" font-weight="800" text-anchor="middle">核心洞察</text>
    <text x="236" y="167" fill="#B45309" font-size="10" text-anchor="middle">本週單一主題</text>

    <line x1="278" y1="154" x2="308" y2="154" stroke="#64748B" stroke-width="2"/>
    <polygon points="305,148 315,154 305,160" fill="#64748B"/>
    <text x="296" y="142" fill="#475569" font-size="10" text-anchor="middle">創作</text>

    <!-- Mother Content -->
    <rect x="318" y="76" width="134" height="156" rx="10" fill="#1D4ED8"/>
    <text x="385" y="114" fill="#FFFFFF" font-size="14" font-weight="800" text-anchor="middle">母內容</text>
    <text x="385" y="138" fill="#DBEAFE" font-size="10.5" text-anchor="middle">最完整・最深度</text>
    <text x="385" y="158" fill="#BFDBFE" font-size="10" text-anchor="middle">融入親身案例與</text>
    <text x="385" y="174" fill="#BFDBFE" font-size="10" text-anchor="middle">反常識洞見（7問）</text>
    <text x="385" y="202" fill="#FDE68A" font-size="10" font-weight="700" text-anchor="middle">2+5 模式核心產出</text>

    <!-- Branching arrows to 3 depth tiers -->
    <path d="M452,154 C480,154 476,82 508,82" stroke="#1E3A8A" stroke-width="2" fill="none"/>
    <path d="M452,154 L508,154" stroke="#059669" stroke-width="2" fill="none"/>
    <path d="M452,154 C480,154 476,226 508,226" stroke="#D97706" stroke-width="2" fill="none"/>
    <text x="482" y="74" fill="#1E3A8A" font-size="10.5" font-weight="800">深</text>
    <text x="482" y="146" fill="#059669" font-size="10.5" font-weight="800">中</text>
    <text x="482" y="218" fill="#D97706" font-size="10.5" font-weight="800">淺</text>

    <!-- 3 Depth Tiers -->
    <rect x="512" y="54" width="190" height="58" rx="8" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.4"/>
    <text x="607" y="76" fill="#1E3A8A" font-size="11.5" font-weight="800" text-anchor="middle">長視頻 / 深度長文</text>
    <text x="607" y="96" fill="#475569" font-size="10" text-anchor="middle">B站・YouTube・公眾號（留人建立權威）</text>

    <rect x="512" y="125" width="190" height="58" rx="8" fill="#FFFFFF" stroke="#059669" stroke-width="1.4"/>
    <text x="607" y="147" fill="#065F46" font-size="11.5" font-weight="800" text-anchor="middle">短視頻 / 真人圖文筆記</text>
    <text x="607" y="167" fill="#475569" font-size="10" text-anchor="middle">小紅書・抖音（寬泛拉新＋真人信任）</text>

    <rect x="512" y="196" width="190" height="58" rx="8" fill="#FFFFFF" stroke="#D97706" stroke-width="1.4"/>
    <text x="607" y="218" fill="#92400E" font-size="11.5" font-weight="800" text-anchor="middle">金句卡片 / 動態短評</text>
    <text x="607" y="238" fill="#475569" font-size="10" text-anchor="middle">朋友圈・社群・即刻（高頻觸達互動）</text>

    <!-- Converge to Publishing -->
    <path d="M702,82 C724,82 720,154 740,154 M702,154 L740,154 M702,226 C724,226 720,154 740,154" stroke="#64748B" stroke-width="1.8" fill="none"/>
    <rect x="744" y="88" width="112" height="132" rx="10" fill="#059669"/>
    <text x="800" y="126" fill="#FFFFFF" font-size="12.5" font-weight="800" text-anchor="middle">排期・發布</text>
    <text x="800" y="146" fill="#FFFFFF" font-size="12.5" font-weight="800" text-anchor="middle">與全網互動</text>
    <text x="800" y="174" fill="#D1FAE5" font-size="10" text-anchor="middle">工作量僅 +20%</text>
    <text x="800" y="192" fill="#FDE68A" font-size="10.5" font-weight="800" text-anchor="middle">觸達擴大 3–4 倍</text>

    <!-- Bottom bar -->
    <rect x="24" y="270" width="832" height="32" rx="6" fill="#EFF6FF"/>
    <text x="440" y="290" fill="#1E3A8A" font-size="11" font-weight="700" text-anchor="middle">三大健康信號（有即奏效）：① 主動私信諮詢　｜　② 評論區「我也遇到過」共鳴　｜　③ 回饋「你說的跟別人不一樣」</text>
  </g>
</svg>`,

  // SVG 08: 重繪原書圖 6-1 & 6-2 (page124 & page132) Gumroad 2.3x + 預售決策樹
  opc_mvp_presale: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書圖6-1與6-2：上線速度收入對比與預售決策樹">
  <rect width="880" height="320" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書圖 6-1 &amp; 6-2｜Gumroad 實證「快就是精準」✕ 七天 MVP 預售結果決策樹</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left: Gumroad 2023 (Fig 6-1) -->
    <rect x="24" y="46" width="320" height="254" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <text x="40" y="70" fill="#0B1F3A" font-size="12" font-weight="800">重繪圖 6-1｜上線速度與平均收入（Gumroad 2023）</text>
    <text x="40" y="96" fill="#065F46" font-size="11.5" font-weight="800">快速上線（1 週內完成）</text>
    <rect x="40" y="104" width="264" height="26" rx="5" fill="#059669"/>
    <text x="172" y="122" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">平均收入 2.3 倍基準（高滿意・快迭代）</text>

    <text x="40" y="156" fill="#64748B" font-size="11.5" font-weight="800">慢速上線（3 個月以上）</text>
    <rect x="40" y="164" width="115" height="26" rx="5" fill="#94A3B8"/>
    <text x="166" y="182" fill="#475569" font-size="11.5" font-weight="700">1.0 倍基準（需求滯後）</text>

    <rect x="40" y="206" width="286" height="80" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
    <text x="52" y="226" fill="#92400E" font-size="11" font-weight="800">真實實戰對照（原書第 6 章）</text>
    <text x="52" y="245" fill="#334155" font-size="10.5">• 12 課時精美課（2.5月 / 399元）→ 月賣 30+ 份</text>
    <text x="52" y="263" fill="#059669" font-size="10.5" font-weight="700">• 8 頁樸素 PDF 清單（2天 / 29.9元）→ 月賣 700+ 份</text>
    <text x="52" y="279" fill="#B45309" font-size="10">結論：精緻無法替代精準，先找買家再做產品！</text>

    <!-- Right: Presale Decision Tree (Fig 6-2) -->
    <rect x="360" y="46" width="496" height="254" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
    <text x="608" y="69" fill="#1E3A8A" font-size="12" font-weight="800" text-anchor="middle">重繪圖 6-2｜Day 3 發布預售結果決策樹（第 6 天才動手製作）</text>

    <rect x="528" y="80" width="160" height="32" rx="7" fill="#0B1F3A"/>
    <text x="608" y="100" fill="#FDE68A" font-size="12" font-weight="800" text-anchor="middle">Day 3 發布預售測試</text>

    <!-- Branches -->
    <path d="M608,112 L608,128 M448,128 L768,128 M448,128 L448,142 M608,128 L608,142 M768,128 L768,142" stroke="#1E40AF" stroke-width="1.8" fill="none"/>

    <rect x="374" y="142" width="148" height="72" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
    <text x="448" y="162" fill="#065F46" font-size="11.5" font-weight="800" text-anchor="middle">A：≥ 20 人付費</text>
    <text x="448" y="180" fill="#047857" font-size="10.5" font-weight="700" text-anchor="middle">強驗證信號</text>
    <text x="448" y="198" fill="#334155" font-size="10" text-anchor="middle">訪談後進 Day 6 製作</text>

    <rect x="534" y="142" width="148" height="72" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="608" y="162" fill="#92400E" font-size="11.5" font-weight="800" text-anchor="middle">B：5～19 人付費</text>
    <text x="608" y="180" fill="#B45309" font-size="10.5" font-weight="700" text-anchor="middle">弱驗證信號</text>
    <text x="608" y="198" fill="#334155" font-size="10" text-anchor="middle">深度訪談→優化再測</text>

    <rect x="694" y="142" width="148" height="72" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
    <text x="768" y="162" fill="#991B1B" font-size="11.5" font-weight="800" text-anchor="middle">C：不足 5 人付費</text>
    <text x="768" y="180" fill="#DC2626" font-size="10.5" font-weight="700" text-anchor="middle">否定信號</text>
    <text x="768" y="198" fill="#334155" font-size="10" text-anchor="middle">退款止損・拆解三因</text>

    <!-- C sub-branches -->
    <path d="M768,214 L768,226 M454,226 L790,226" stroke="#DC2626" stroke-width="1.5" fill="none"/>
    <rect x="374" y="232" width="148" height="54" rx="7" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="448" y="253" fill="#991B1B" font-size="11" font-weight="800" text-anchor="middle">① 文案問題</text>
    <text x="448" y="272" fill="#475569" font-size="10" text-anchor="middle">換痛點角度重新發布</text>

    <rect x="534" y="232" width="148" height="54" rx="7" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="608" y="253" fill="#991B1B" font-size="11" font-weight="800" text-anchor="middle">② 價格問題</text>
    <text x="608" y="272" fill="#475569" font-size="10" text-anchor="middle">降門檻或調整產品形態</text>

    <rect x="694" y="232" width="148" height="54" rx="7" fill="#FFFFFF" stroke="#FCA5A5"/>
    <text x="768" y="253" fill="#991B1B" font-size="11" font-weight="800" text-anchor="middle">③ 痛點不夠痛</text>
    <text x="768" y="272" fill="#475569" font-size="10" text-anchor="middle">果斷換方向（省下3月）</text>
  </g>
</svg>`,

  // SVG 09: 重繪原書圖 7-1 & p.139 (page139 & page151) 四級產品階梯 + 三步演化路徑
  opc_product_ladder: `
<svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書圖7-1產品階梯與三步產品演化">
  <rect width="880" height="320" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書圖 7-1 &amp; p.139｜四級產品階梯（高價轉化率 3.1 倍）✕ 三步提價演化路徑</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Left: 4-Tier Product Value Ladder (Fig 7-1) -->
    <rect x="24" y="46" width="490" height="256" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
    <text x="40" y="69" fill="#0B1F3A" font-size="12" font-weight="800">四級產品階梯（絕不跳步：先跨首次付費心理關口）</text>

    <!-- Tier 4 Top -->
    <rect x="134" y="84" width="270" height="42" rx="7" fill="#0B1F3A"/>
    <text x="269" y="103" fill="#FDE68A" font-size="12" font-weight="800" text-anchor="middle">4. 高端服務（數千～數萬元）</text>
    <text x="269" y="119" fill="#E2E8F0" font-size="10" text-anchor="middle">1對1諮詢/定製方案｜最高利潤率（↑10% 升級）</text>

    <!-- Tier 3 -->
    <rect x="102" y="134" width="334" height="42" rx="7" fill="#1D4ED8"/>
    <text x="269" y="153" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">3. 核心產品（199～699 元）</text>
    <text x="269" y="169" fill="#DBEAFE" font-size="10" text-anchor="middle">系統課/年度社群會員｜深度信任變現（↑15% 升級）</text>

    <!-- Tier 2 -->
    <rect x="70" y="184" width="398" height="42" rx="7" fill="#D97706"/>
    <text x="269" y="203" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">2. 低價入門產品（9.9～99 元）</text>
    <text x="269" y="219" fill="#FEF3C7" font-size="10" text-anchor="middle">深度 PDF / 模板包｜突破首次付費關口（↑30% 轉化）</text>

    <!-- Tier 1 Base -->
    <rect x="38" y="234" width="462" height="44" rx="7" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
    <text x="269" y="254" fill="#065F46" font-size="12" font-weight="800" text-anchor="middle">1. 免費試吃裝資料（0 元）</text>
    <text x="269" y="270" fill="#047857" font-size="10" text-anchor="middle">加微信自動發送｜快速建立「這個人有料」的初步認知</text>

    <!-- Right: 3-Step Product Evolution (Redrawn p.139) -->
    <rect x="530" y="46" width="326" height="256" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
    <text x="546" y="69" fill="#1E3A8A" font-size="12" font-weight="800">重繪 p.139｜每一步都有收入的演化階梯</text>

    <rect x="546" y="216" width="294" height="58" rx="8" fill="#FFFFFF" stroke="#60A5FA"/>
    <text x="560" y="238" fill="#1D4ED8" font-size="12" font-weight="800">Step 1｜優化 MVP，提價 30%～50%</text>
    <text x="560" y="258" fill="#475569" font-size="10.5">前 1–2 月全力推廣，依首批付費反饋打磨</text>

    <rect x="546" y="148" width="294" height="58" rx="8" fill="#FFFFFF" stroke="#3B82F6"/>
    <text x="560" y="170" fill="#1E40AF" font-size="12" font-weight="800">Step 2｜增加升級版（2～3 倍基礎價）</text>
    <text x="560" y="190" fill="#475569" font-size="10.5">第 3–4 月推出進階答疑/實戰營，滿足深化需求</text>

    <rect x="546" y="82" width="294" height="56" rx="8" fill="#0B1F3A"/>
    <text x="560" y="104" fill="#FDE68A" font-size="12" font-weight="800">Step 3｜系統化產品線（5–6 月後）</text>
    <text x="560" y="124" fill="#E2E8F0" font-size="10.5">3 個邏輯銜接的產品 ＞ 10 個零散單品</text>

    <text x="693" y="292" fill="#1E3A8A" font-size="10.5" font-weight="700" text-anchor="middle">用戶數據＋反饋驅動：每一步都在收錢、每一步都在學習</text>
  </g>
</svg>`,

  // SVG 10: 重繪原書 p.189 三區能量管理作息圖 + 長期主義四支柱
  opc_energy_zones: `
<svg viewBox="0 0 880 315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重繪原書p.189三區能量管理作息與長期主義四支柱">
  <rect width="880" height="315" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="28" fill="#0B1F3A" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">重繪原書 p.189｜「能量管理比時間管理更重要」三區作息法 ✕ 跑滿 10 年四大支柱</text>
  <g font-family="Noto Sans TC, sans-serif">
    <!-- Top: 3 Energy Zones Timeline -->
    <rect x="24" y="46" width="832" height="142" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
    <!-- Zone 1 -->
    <rect x="40" y="64" width="254" height="84" rx="8" fill="#0B1F3A" stroke="#F59E0B" stroke-width="2"/>
    <text x="167" y="86" fill="#FDE68A" font-size="12.5" font-weight="800" text-anchor="middle">一區：高能量創造區（保護是一切前提）</text>
    <text x="167" y="108" fill="#FFFFFF" font-size="11.5" font-weight="700" text-anchor="middle">7:00 AM — 11:00 AM</text>
    <text x="167" y="130" fill="#CBD5E1" font-size="10.5" text-anchor="middle">寫母內容・設計產品・戰略思考（絕不看消息）</text>

    <!-- Lunch -->
    <rect x="302" y="64" width="66" height="84" rx="8" fill="#E2E8F0"/>
    <text x="335" y="102" fill="#475569" font-size="11" font-weight="800" text-anchor="middle">中午</text>
    <text x="335" y="120" fill="#475569" font-size="11" font-weight="800" text-anchor="middle">餐休</text>

    <!-- Zone 2 -->
    <rect x="376" y="64" width="230" height="84" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
    <text x="491" y="86" fill="#1E3A8A" font-size="12.5" font-weight="800" text-anchor="middle">二區：中等能量執行區</text>
    <text x="491" y="108" fill="#1D4ED8" font-size="11.5" font-weight="700" text-anchor="middle">1:00 PM — 5:00 PM</text>
    <text x="491" y="130" fill="#475569" font-size="10.5" text-anchor="middle">回覆諮詢・審核 AI 產出・數據分析</text>

    <!-- Zone 3 -->
    <rect x="614" y="64" width="226" height="84" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
    <text x="727" y="86" fill="#065F46" font-size="12.5" font-weight="800" text-anchor="middle">三區：低能量恢復區</text>
    <text x="727" y="108" fill="#059669" font-size="11.5" font-weight="700" text-anchor="middle">5:00 PM — 10:00 PM</text>
    <text x="727" y="130" fill="#475569" font-size="10.5" text-anchor="middle">運動・非商業閱讀・陪家人・晚8點隔離手機</text>

    <!-- Timeline Axis -->
    <line x1="40" y1="168" x2="840" y2="168" stroke="#D97706" stroke-width="2.5"/>
    <polygon points="838,162 848,168 838,174" fill="#D97706"/>
    <text x="40" y="182" fill="#64748B" font-size="10">7 a.m.</text>
    <text x="294" y="182" fill="#64748B" font-size="10">11 a.m.</text>
    <text x="376" y="182" fill="#64748B" font-size="10">1 p.m.</text>
    <text x="614" y="182" fill="#64748B" font-size="10">5 p.m.</text>
    <text x="808" y="182" fill="#64748B" font-size="10">10 p.m.</text>

    <!-- Bottom: 4 Long-term Pillars -->
    <rect x="24" y="202" width="198" height="96" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
    <text x="36" y="224" fill="#92400E" font-size="11.5" font-weight="800">支柱 1｜能量管理</text>
    <text x="36" y="244" fill="#475569" font-size="10">嚴守晚8點與週日不工作，</text>
    <text x="36" y="260" fill="#475569" font-size="10">手機物理隔離放另一房間，</text>
    <text x="36" y="276" fill="#475569" font-size="10">對抗創作者倦怠與過勞。</text>

    <rect x="235" y="202" width="198" height="96" rx="8" fill="#EFF6FF" stroke="#93C5FD"/>
    <text x="247" y="224" fill="#1E3A8A" font-size="11.5" font-weight="800">支柱 2｜收入安全網</text>
    <text x="247" y="244" fill="#475569" font-size="10">預備 6 個月基本生活費，</text>
    <text x="247" y="260" fill="#475569" font-size="10">疊加「訂閱制＋多產品線」，</text>
    <text x="247" y="276" fill="#475569" font-size="10">消除單月波動現金流焦慮。</text>

    <rect x="446" y="202" width="198" height="96" rx="8" fill="#FEF2F2" stroke="#FCA5A5"/>
    <text x="458" y="224" fill="#991B1B" font-size="11.5" font-weight="800">支柱 3｜設立不做清單</text>
    <text x="458" y="244" fill="#475569" font-size="10">拒絕低價耗能客戶、拒絕</text>
    <text x="458" y="260" fill="#475569" font-size="10">無意義追新工具，月入2萬</text>
    <text x="458" y="276" fill="#475569" font-size="10">即外包標準化執行工作。</text>

    <rect x="657" y="202" width="199" height="96" rx="8" fill="#ECFDF5" stroke="#6EE7B7"/>
    <text x="669" y="224" fill="#065F46" font-size="11.5" font-weight="800">支柱 4｜反脆弱結構</text>
    <text x="669" y="244" fill="#475569" font-size="10">至少雙平台＋私域 ≥10%，</text>
    <text x="669" y="260" fill="#475569" font-size="10">加入 6 人創作者互助小組，</text>
    <text x="669" y="276" fill="#475569" font-size="10">讓多元生活經歷反哺創作。</text>
  </g>
</svg>`
};
