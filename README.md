# AI創業知識庫 (AI Startup Knowledge Hub)

專為自己與團隊成員打造的 **AI 創業知識庫**，採用「麥肯錫顧問金字塔架構」整理書籍與實戰研究，具備可無限擴充的多書框架、跨書即時關鍵字檢索、15 分鐘結構化簡報、原創重繪 SVG 圖解，以及 Supabase RLS 團隊雲端筆記與書籤同步。

## 線上網址
- **GitHub Pages**：`https://davidyeh51.github.io/ai-startup-knowledge-hub/`

## 核心特色
1. **以每本書籍為獨立單位的可擴充架構**：首頁透過 `data/catalog.js` 驅動，已上架 **BOOK 01《造浪者：AI創業實戰拆解》**，並預留 **BOOK 02《用AI玩轉一人公司》** 與後續槽位。
2. **全域即時關鍵字搜尋（`/` 或 `Ctrl+K`）**：跨書檢索所有投影片標題與講稿、20 章 31 家 AI 企業實戰案例、23 張決策工具卡（W1–W23）與 27 張陷阱警訊卡（T1–T27），點擊一鍵跳轉至對應投影片頁碼。
3. **麥肯錫 15 分鐘完整簡報播放器（`presenter.html`）**：
   - 18 頁行動結論標題（Action Title）＋ MECE 結構卡片
   - 10 張原創與重繪書籍圖解 SVG（含表 E-1/E-2、W2/W13、W9、W11、W18、W23、第 20 章三層等待週期）
   - 逐頁三段式講稿（`① 本頁結論 / ② 補充說明 / ③ 下一頁轉場`）、15 分鐘倒數計時器、總覽視圖與列印 PDF 支援
4. **Supabase 團隊協作整合（RLS 安全架構）**：
   - 僅於前端使用公開 `SUPABASE_URL` 與 `anon key`，絕不暴露 `service_role key`
   - 完整啟用 PostgreSQL RLS（`ai_startup_decks`、`ai_startup_notes`、`ai_startup_bookmarks`），支援未登入本機草稿與登入後雲端同步

## 目錄結構
```text
ai-startup-knowledge-hub/
├── index.html                  # 知識庫首頁、全域檢索與羅盤速查庫
├── presenter.html              # 通用 15 分鐘麥肯錫簡報播放器
├── assets/css/theme.css        # 麥肯錫顧問視覺設計系統
├── data/
│   ├── catalog.js              # 書籍擴充登錄表
│   └── supabase-config.js      # Supabase Auth / 筆記 / 書籤整合
├── decks/
│   └── wave-maker/
│       ├── svgs.js             # 10 張原創與重繪 SVG 圖解
│       └── deck.js             # 18 頁簡報、31 家案例、23 工具、27 陷阱資料
└── supabase/schema.sql         # PostgreSQL 資料表與 RLS 權限規則
```
