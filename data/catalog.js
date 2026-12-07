/**
 * AI創業知識庫 — 書籍與簡報擴充登錄表 (Extensible Book Registry)
 * 以「每本書籍為一個獨立單位」。未來擴充新書時：
 * 1. 於 decks/<book-id>/ 建立 svgs.js 與 deck.js
 * 2. 於下方 BOOK_CATALOG 新增一筆設定物件
 * 首頁卡片、全域關鍵字搜尋索引、簡報播放器與 Supabase 筆記將自動整合。
 */
window.AI_STARTUP_CATALOG = [
  {
    id: 'wave-maker',
    unitCode: 'BOOK 01',
    status: 'published',
    title: '《造浪者：AI創業實戰拆解》',
    subtitle: '31家AI企業 ✕ 20章決策訓練 ✕ 23決策工具 ✕ 27陷阱警訊',
    author: '梁桂 著｜機械工業出版社（2026年10月）',
    category: 'AI創業決策與實戰復盤',
    durationMinutes: 15,
    slideCount: 18,
    svgCount: 10,
    caseCount: 31,
    toolCount: 23,
    trapCount: 27,
    thesis: 'AI創業拉開差距的不是技術，而是可被訓練的關鍵決策力：透過五階段決策羅盤，學會識別偽需求、看穿偽護城河、預警過早規模化、拆解三明治擠壓並設計退出時機。',
    tags: ['麥肯錫15分鐘簡報', '10張重繪SVG', '23決策工具', '27陷阱卡', '31家AI案例'],
    deckScript: 'decks/wave-maker/deck.js',
    svgScript: 'decks/wave-maker/svgs.js',
    presenterUrl: 'presenter.html?book=wave-maker',
    updatedAt: '2026-12-07'
  },
  {
    id: 'ai-one-person-company',
    unitCode: 'BOOK 02',
    status: 'published',
    title: '《用AI玩轉一人公司》',
    subtitle: '五大黃金賽道 ✕ 五層AI工具棧 ✕ 七天MVP預售 ✕ 十年複利系統',
    author: '張然冉 著｜人民郵電出版社（2026年06月）',
    category: '一人公司與AI槓桿營運',
    durationMinutes: 15,
    slideCount: 18,
    svgCount: 10,
    caseCount: 12,
    toolCount: 15,
    trapCount: 12,
    thesis: 'AI 時代過去拼資源、如今拼「認知」：以五層 AI 工具棧與元內容一魚多吃打造個人數位團隊，透過七天預售 MVP 極速驗證現金流，並以個人品牌與能量管理跑滿十年複利。',
    tags: ['麥肯錫15分鐘簡報', '10張重繪SVG', '15實戰工具', '12避坑卡', '七天MVP'],
    deckScript: 'decks/ai-one-person-company/deck.js',
    svgScript: 'decks/ai-one-person-company/svgs.js',
    presenterUrl: 'presenter.html?book=ai-one-person-company',
    updatedAt: '2026-12-07'
  }
];
