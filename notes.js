/* Article pages: language + theme toggles; content is static HTML with .zh / .en blocks. */
(() => {
 const root = document.documentElement, $ = id => document.getElementById(id);
 const set = () => { const e = root.dataset.lang === 'en'; root.lang = e ? 'en' : 'zh-CN'; $('lang').textContent = e ? '中' : 'EN'; $('backLink').textContent = e ? '← Sheng Cheng · Portfolio' : '← 盛成 · 作品集'; document.title = document.querySelector(e ? 'h1 .en' : 'h1 .zh').textContent + (e ? ' · Sheng Cheng' : ' · 盛成'); };
 if (!root.dataset.lang) root.dataset.lang = 'zh';
 $('lang').onclick = () => { root.dataset.lang = root.dataset.lang === 'en' ? 'zh' : 'en'; try { localStorage.setItem('sc-lang', root.dataset.lang); } catch (e) {} set(); };
 $('theme').onclick = () => { const d = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = d; try { localStorage.setItem('sc-theme', d); } catch (e) {} };
 addEventListener('scroll', () => $('hdr').classList.toggle('sc', scrollY > 10), { passive: true });
 set();
})();
