/**
 * AI創業知識庫 — Supabase BaaS 整合模組
 * 安全守則：純前端靜態託管於 GitHub Pages，僅使用公開 SUPABASE_URL 與 anon public key，
 * 絕不包含 service_role key；所有後端資料表均強制啟用 RLS (Row Level Security)。
 */
(function () {
  const DEFAULT_SUPABASE_URL = 'https://cowljafosekwvxithwjd.supabase.co';
  const DEFAULT_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvd2xqYWZvc2Vrd3Z4aXRod2pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2NTYzODcsImV4cCI6MjA5NDIzMjM4N30.c8YXP7EXDeTOw-mJEmnYZ_DJeZv6Qt6HVDzEf8J2K_I';

  const SUPABASE_URL = window.ENV_SUPABASE_URL || localStorage.getItem('AI_STARTUP_SB_URL') || DEFAULT_SUPABASE_URL;
  const SUPABASE_ANON_KEY = window.ENV_SUPABASE_ANON_KEY || localStorage.getItem('AI_STARTUP_SB_ANON_KEY') || DEFAULT_SUPABASE_ANON_KEY;

  let sbClient = null;
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  const LOCAL_NOTES_KEY = 'ai_startup_kb_notes_v1';
  const LOCAL_BOOKMARKS_KEY = 'ai_startup_kb_bookmarks_v1';

  function readLocal(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch (_) {
      return [];
    }
  }
  function writeLocal(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  window.KBCloud = {
    client: sbClient,
    url: SUPABASE_URL,

    async getUser() {
      if (!sbClient) return null;
      try {
        const { data } = await sbClient.auth.getUser();
        return data?.user || null;
      } catch (_) {
        return null;
      }
    },

    async signIn(email, password) {
      if (!sbClient) throw new Error('Supabase SDK 尚未載入');
      const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.user;
    },

    async signUp(email, password) {
      if (!sbClient) throw new Error('Supabase SDK 尚未載入');
      const { data, error } = await sbClient.auth.signUp({ email, password });
      if (error) throw error;
      return data.user;
    },

    async signOut() {
      if (!sbClient) return;
      await sbClient.auth.signOut();
    },

    async listNotes(bookId = null, slideNumber = null) {
      const user = await this.getUser();
      if (sbClient && user) {
        let q = sbClient
          .from('ai_startup_notes')
          .select('*')
          .order('created_at', { ascending: false });
        if (bookId) q = q.eq('book_id', bookId);
        if (slideNumber !== null) q = q.eq('slide_number', slideNumber);
        const { data, error } = await q;
        if (!error && Array.isArray(data)) return { mode: 'cloud', items: data };
      }
      let local = readLocal(LOCAL_NOTES_KEY);
      if (bookId) local = local.filter((n) => n.book_id === bookId);
      if (slideNumber !== null) local = local.filter((n) => n.slide_number === slideNumber);
      return { mode: 'local', items: local };
    },

    async addNote({ bookId, slideNumber = 0, authorName = '團隊成員', content }) {
      const user = await this.getUser();
      const clean = (content || '').trim();
      if (!clean) throw new Error('筆記內容不可空白');
      if (sbClient && user) {
        const payload = {
          book_id: bookId,
          slide_number: slideNumber,
          author_email: user.email,
          author_name: authorName || user.email.split('@')[0],
          content: clean,
          user_id: user.id
        };
        const { data, error } = await sbClient.from('ai_startup_notes').insert([payload]).select();
        if (!error && data && data[0]) return { mode: 'cloud', item: data[0] };
      }
      const local = readLocal(LOCAL_NOTES_KEY);
      const item = {
        id: 'local-' + Date.now(),
        book_id: bookId,
        slide_number: slideNumber,
        author_name: authorName || '本機草稿',
        content: clean,
        created_at: new Date().toISOString()
      };
      local.unshift(item);
      writeLocal(LOCAL_NOTES_KEY, local);
      return { mode: 'local', item };
    },

    async deleteNote(id) {
      const user = await this.getUser();
      if (sbClient && user && !String(id).startsWith('local-')) {
        await sbClient.from('ai_startup_notes').delete().eq('id', id);
        return;
      }
      const local = readLocal(LOCAL_NOTES_KEY).filter((n) => n.id !== id);
      writeLocal(LOCAL_NOTES_KEY, local);
    },

    async listBookmarks(bookId = null) {
      const user = await this.getUser();
      if (sbClient && user) {
        let q = sbClient
          .from('ai_startup_bookmarks')
          .select('*')
          .order('created_at', { ascending: false });
        if (bookId) q = q.eq('book_id', bookId);
        const { data, error } = await q;
        if (!error && Array.isArray(data)) return { mode: 'cloud', items: data };
      }
      let local = readLocal(LOCAL_BOOKMARKS_KEY);
      if (bookId) local = local.filter((b) => b.book_id === bookId);
      return { mode: 'local', items: local };
    },

    async toggleBookmark({ bookId, slideNumber, title }) {
      const user = await this.getUser();
      if (sbClient && user) {
        const { data: existing } = await sbClient
          .from('ai_startup_bookmarks')
          .select('id')
          .eq('book_id', bookId)
          .eq('slide_number', slideNumber)
          .eq('user_id', user.id);
        if (existing && existing.length > 0) {
          await sbClient.from('ai_startup_bookmarks').delete().eq('id', existing[0].id);
          return { bookmarked: false, mode: 'cloud' };
        }
        await sbClient.from('ai_startup_bookmarks').insert([
          { book_id: bookId, slide_number: slideNumber, title, user_id: user.id }
        ]);
        return { bookmarked: true, mode: 'cloud' };
      }
      const local = readLocal(LOCAL_BOOKMARKS_KEY);
      const idx = local.findIndex((b) => b.book_id === bookId && b.slide_number === slideNumber);
      if (idx >= 0) {
        local.splice(idx, 1);
        writeLocal(LOCAL_BOOKMARKS_KEY, local);
        return { bookmarked: false, mode: 'local' };
      }
      local.unshift({
        id: 'local-bm-' + Date.now(),
        book_id: bookId,
        slide_number: slideNumber,
        title,
        created_at: new Date().toISOString()
      });
      writeLocal(LOCAL_BOOKMARKS_KEY, local);
      return { bookmarked: true, mode: 'local' };
    }
  };
})();
