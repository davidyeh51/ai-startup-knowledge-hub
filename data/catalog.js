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
    status: 'planned',
    title: '《用AI玩轉一人公司》',
    subtitle: '預留擴充槽位｜個人超級個體與 AI 槓桿組織實戰',
    author: '張然冉 著｜已備妥來源書檔',
    category: '一人公司與AI槓桿營運',
    durationMinutes: 15,
    slideCount: 0,
    svgCount: 0,
    caseCount: 0,
    toolCount: 0,
    trapCount: 0,
    thesis: '預留給團隊下一本共讀書單：探討如何以 AI Agent 團隊放大個人產出、打造高毛利輕資產商業閉環，與《造浪者》形成「小型高槓桿 vs 融資規模化」雙軌對照。',
    tags: ['即將上架', '預留擴充槽位', '一人公司'],
    deckScript: null,
    svgScript: null,
    presenterUrl: null,
    updatedAt: '待建置'
  }
];
