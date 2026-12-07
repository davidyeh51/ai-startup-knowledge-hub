-- AI創業知識庫 (AI Startup Knowledge Hub) Supabase Schema & RLS
-- 嚴格遵守 GitHub Pages 純前端安全守則：全面啟用 Row Level Security (RLS)

CREATE TABLE IF NOT EXISTS public.ai_startup_decks (
  id TEXT PRIMARY KEY,
  unit_code TEXT NOT NULL,
  title TEXT NOT NULL,
  author TEXT,
  category TEXT,
  status TEXT NOT NULL DEFAULT 'published',
  slide_count INTEGER NOT NULL DEFAULT 0,
  svg_count INTEGER NOT NULL DEFAULT 0,
  duration_minutes INTEGER NOT NULL DEFAULT 15,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ai_startup_notes (
  id BIGSERIAL PRIMARY KEY,
  book_id TEXT NOT NULL,
  slide_number INTEGER NOT NULL DEFAULT 0,
  author_email TEXT,
  author_name TEXT NOT NULL DEFAULT '團隊成員',
  content TEXT NOT NULL,
  user_id UUID NOT NULL DEFAULT auth.uid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ai_startup_bookmarks (
  id BIGSERIAL PRIMARY KEY,
  book_id TEXT NOT NULL,
  slide_number INTEGER NOT NULL,
  title TEXT,
  user_id UUID NOT NULL DEFAULT auth.uid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, book_id, slide_number)
);

-- 強制啟用 RLS
ALTER TABLE public.ai_startup_decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_startup_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_startup_bookmarks ENABLE ROW LEVEL SECURITY;

-- Decks: 允許公開讀取書目，僅限登入團隊成員維護
DROP POLICY IF EXISTS "ai_startup_decks_read" ON public.ai_startup_decks;
CREATE POLICY "ai_startup_decks_read" ON public.ai_startup_decks
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "ai_startup_decks_write_auth" ON public.ai_startup_decks;
CREATE POLICY "ai_startup_decks_write_auth" ON public.ai_startup_decks
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Team Notes: 僅限已通過 Auth 登入的團隊成員讀寫（團隊共讀共享讀取，僅能刪除自己建立的筆記）
DROP POLICY IF EXISTS "ai_startup_notes_select_auth" ON public.ai_startup_notes;
CREATE POLICY "ai_startup_notes_select_auth" ON public.ai_startup_notes
  FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "ai_startup_notes_insert_auth" ON public.ai_startup_notes;
CREATE POLICY "ai_startup_notes_insert_auth" ON public.ai_startup_notes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "ai_startup_notes_delete_own" ON public.ai_startup_notes;
CREATE POLICY "ai_startup_notes_delete_own" ON public.ai_startup_notes
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Bookmarks: 僅限已登入使用者讀寫自己的書籤
DROP POLICY IF EXISTS "ai_startup_bookmarks_own" ON public.ai_startup_bookmarks;
CREATE POLICY "ai_startup_bookmarks_own" ON public.ai_startup_bookmarks
  FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 初始書目資料
INSERT INTO public.ai_startup_decks (id, unit_code, title, author, category, status, slide_count, svg_count, duration_minutes)
VALUES
  ('wave-maker', 'BOOK 01', '《造浪者：AI創業實戰拆解》', '梁桂 著', 'AI創業決策與實戰復盤', 'published', 18, 10, 15),
  ('ai-one-person-company', 'BOOK 02', '《用AI玩轉一人公司》', '張然冉 著', '一人公司與AI槓桿營運', 'published', 18, 10, 15)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  status = EXCLUDED.status,
  slide_count = EXCLUDED.slide_count,
  svg_count = EXCLUDED.svg_count,
  updated_at = NOW();
