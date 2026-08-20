/* ═══════════════════════════════════════════
   لایه‌ی دسترسی به داده (API Layer)
   -------------------------------------------
   فعلاً: داده‌ی نمونه‌ی محلی از data.js
   بعداً: فقط بدنه‌ی همین توابع را با فراخوانی Supabase جایگزین کنید؛
   امضای توابع ثابت است و UI هیچ وابستگی‌ای به منبع داده ندارد.

   نمونه‌ی اتصال آینده:
     import { createClient } from '@supabase/supabase-js'
     const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

     async listPlugins() {
       const { data } = await supabase.from('plugins').select('*').order('created_at')
       return data
     }
   ═══════════════════════════════════════════ */
window.Toolix = window.Toolix || {};

Toolix.api = {
  /** فهرست همه‌ی پلاگین‌ها */
  async listPlugins() {
    return Toolix.DATA.plugins.slice();
  },

  /** یک پلاگین بر اساس slug */
  async getPlugin(slug) {
    return Toolix.DATA.plugins.find(p => p.slug === slug) || null;
  },

  /** پلاگین‌های مرتبط (هم‌دسته در اولویت) */
  async relatedPlugins(slug, n = 3) {
    const all = Toolix.DATA.plugins;
    const cur = all.find(p => p.slug === slug);
    const rest = all.filter(p => p.slug !== slug);
    const same = rest.filter(p => cur && p.category === cur.category);
    const others = rest.filter(p => !cur || p.category !== cur.category);
    return [...same, ...others].slice(0, n);
  }
};