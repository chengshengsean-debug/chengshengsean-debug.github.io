/* Standalone project page: projects/<id>.html sets window.PID and loads ../data.js, ../common.js and this file. */
(() => {
const S = window.SITE, root = document.documentElement, $ = id => document.getElementById(id);
let lang = root.dataset.lang === 'en' ? 'en' : 'zh';
const en = () => lang === 'en';
const L = (o, k) => o[k + (en() ? 'En' : 'Zh')] ?? o[k + 'Zh'] ?? '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const U = {
 zh: { back: '← 盛成 · 作品集', all: '全部项目', ov: '概览', ctx: '背景与挑战', arch: '架构与流程', built: '关键实现', res: '结果', gal: '图集', bound: '事实边界', stack: '技术栈', bg: '业务背景', ch: '技术挑战', design: 'THE DESIGN CHOICE', role: '项目类型', st: '核心技术', out: '关键结果', status: '验证状态', repo: '代码仓库 ↗', demo: '在线演示 ↗', prev: '上一个项目', next: '下一个项目', fig: '图', find: '主要发现', notes: '相关笔记 →' },
 en: { back: '← Sheng Cheng · Portfolio', all: 'All projects', ov: 'Overview', ctx: 'Context & challenge', arch: 'Architecture', built: 'What I built', res: 'Results', gal: 'Gallery', bound: 'Scope', stack: 'Stack', bg: 'Context', ch: 'Challenge', design: 'THE DESIGN CHOICE', role: 'Type', st: 'Core stack', out: 'Outcome', status: 'Verified by', repo: 'Repository ↗', demo: 'Live demo ↗', prev: 'Previous', next: 'Next', fig: 'Fig.', find: 'Findings', notes: 'Related note →' }
};
const T = k => U[lang][k];
const NOTE = { insurance: 'smote-leak', tutor: 'test-double-loop', gis: 'gis-redo' };
const i = S.work.findIndex(w => w.id === window.PID), w = S.work[i], c = w.case;
const prev = S.work[(i - 1 + S.work.length) % S.work.length], next = S.work[(i + 1) % S.work.length];
const GH = S.profile.github + '/';

function render() {
 root.lang = en() ? 'en' : 'zh-CN';
 document.title = `${L(w, 'title')} · ${en() ? 'Sheng Cheng' : '盛成'}`;
 $('lang').textContent = en() ? '中' : 'EN';
 $('backLink').textContent = T('back');
 const shots = w.shots || [];
 const secs = [['ov', T('ov')], ['ctx', T('ctx')], ['arch', T('arch')], ['built', T('built')]];
 if (w.page) secs.push(['res', T('res')]);
 if (shots.length) secs.push(['gal', T('gal')]);
 secs.push(['bound', T('bound')]);
 const links = `${w.demo ? `<a class="ab t" href="../${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab g" href="${GH + w.repo}" target="_blank" rel="noopener">github.com/chengshengsean-debug/${w.repo} ↗</a>${NOTE[w.id] ? `<a class="ab dt" href="../notes/${NOTE[w.id]}.html">${T('notes')}</a>` : ''}`;
 $('page').innerHTML = `
 <header class="ph"><div class="wrap">
  <div class="crumb"><a href="../index.html#work">${T('all')}</a><span>/</span><span>${w.num}</span></div>
  <span class="kick">${esc(L(w, 'domain'))} · ${w.num}</span>
  <h1>${esc(L(w, 'title'))}</h1>
  <p class="q">${esc(L(w, 'question'))}</p>
  <div class="ms"><div><span>${T('role')}</span><b>${esc(L(w, 'role'))}</b></div><div><span>${T('st')}</span><b>${esc(w.chips.slice(0, 3).join(' · '))}</b></div><div><span>${T('out')}</span><b>${esc(L(w, 'out'))}</b></div></div>
  <div class="kpis">${w.metrics.map(m => `<div><b>${esc(m[0])}</b><small>${esc(en() ? m[2] : m[1])}</small></div>`).join('')}</div>
  <div class="acts" style="margin-top:22px">${links}</div>
 </div></header>
 <div class="wrap pbody">
  <nav class="toc" id="toc">${secs.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}<div class="lk"><a href="${GH + w.repo}" target="_blank" rel="noopener">GitHub ↗</a>${w.demo ? `<a href="../${w.demo}" target="_blank" rel="noopener">Demo ↗</a>` : ''}</div></nav>
  <article>
   <section class="psec" id="ov"><h2><span>01</span>${T('ov')}</h2>
    <p>${esc(L(c, 'one'))}</p>
    ${shots.length ? `<figure class="fig" style="margin-top:20px"><button class="cover" data-z="0"><img src="../assets/${shots[0][0]}" alt="${esc(en() ? shots[0][2] : shots[0][1])}"></button><figcaption><b>${T('fig')} 1</b>${esc(en() ? shots[0][2] : shots[0][1])}</figcaption></figure>` : `<pre class="term">${window.TERM}</pre>`}
    <div class="dc"><span>${T('design')}</span><p>${esc(L(w, 'design'))}</p></div>
    <ul class="hls">${w.hl.map(h => `<li>${esc(en() ? h[1] : h[0])}</li>`).join('')}</ul>
   </section>
   <section class="psec" id="ctx"><h2><span>02</span>${T('ctx')}</h2>
    <div class="cg2"><div class="cb"><h4>${T('bg')}</h4><p>${esc(L(c, 'bg'))}</p></div><div class="cb"><h4>${T('ch')}</h4><p>${esc(L(c, 'ch'))}</p></div></div>
   </section>
   <section class="psec" id="arch"><h2><span>03</span>${T('arch')}</h2>
    <ol class="pipe">${w.stages.map((st, j) => `<li><i>${String(j + 1).padStart(2, '0')}</i><b>${esc(en() ? st[1] : st[0])}</b><small>${esc(en() ? '' : st[1])}</small></li>`).join('')}</ol>
    <div class="dg" style="margin-top:12px">${window.DIAG[w.diagram] || ''}</div>
    ${w.id === 'miniclaw' ? `<pre class="term" style="margin-top:12px">${window.TERM}</pre>` : ''}
   </section>
   <section class="psec" id="built"><h2><span>04</span>${T('built')}</h2>
    <ol class="steps">${(en() ? c.stepsEn : c.stepsZh).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <table class="mtab">${w.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(en() ? m[2] : m[1])}</td></tr>`).join('')}<tr><td>✓</td><td>${esc(L(w, 'status'))}</td></tr></table>
   </section>
   ${w.page ? `<section class="psec" id="res"><h2><span>05</span>${T('res')}</h2>
    <div style="overflow-x:auto"><table class="rtab"><tr>${(en() ? w.page.tableEn : w.page.tableZh).map(h => `<th>${esc(h)}</th>`).join('')}</tr>${w.page.rows.map(r => `<tr class="${/Python|方向/.test(r[0]) ? 'hi' : ''}"><td>${esc(en() ? r[1] : r[0])}</td>${r.slice(2).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>
    <h4 class="sub" style="margin-top:20px">${T('find')}</h4><ol class="finds">${(en() ? w.page.findEn : w.page.findZh).map(f => `<li>${esc(f)}</li>`).join('')}</ol>
   </section>` : ''}
   ${shots.length > 1 ? `<section class="psec" id="gal"><h2><span>${w.page ? '06' : '05'}</span>${T('gal')}</h2>
    ${shots.slice(1).map((s, j) => `<figure class="fig"><button data-z="${j + 1}"><img loading="lazy" src="../assets/${s[0]}" alt="${esc(en() ? s[2] : s[1])}"></button><figcaption><b>${T('fig')} ${j + 2}</b>${esc(en() ? s[2] : s[1])}</figcaption></figure>`).join('')}
   </section>` : ''}
   <section class="psec" id="bound"><h2><span>✓</span>${T('bound')}</h2>
    <p class="bound" style="font-size:14px">${esc(L(c, 'boundary'))}</p>
    <h4 class="sub" style="margin-top:18px">${T('stack')}</h4><div class="chips">${w.chips.map(x => `<span>${esc(x)}</span>`).join('')}</div>
    <div class="acts" style="margin-top:20px">${links}</div>
   </section>
   <nav class="pnav"><a href="${prev.id}.html"><small>← ${T('prev')} · ${prev.num}</small><b>${esc(L(prev, 'title'))}</b></a><a href="${next.id}.html"><small>${T('next')} · ${next.num} →</small><b>${esc(L(next, 'title'))}</b></a></nav>
  </article>
 </div>`;
 const toc = [...document.querySelectorAll('#toc > a')];
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) toc.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
 document.querySelectorAll('.psec').forEach(s => io.observe(s));
}
document.addEventListener('click', e => {
 const z = e.target.closest('[data-z]');
 if (z) { const s = w.shots[+z.dataset.z], d = document.createElement('div'); d.className = 'plb'; d.innerHTML = `<div><img src="../assets/${s[0]}" alt=""><p>${esc(en() ? s[2] : s[1])}</p></div>`; d.onclick = () => d.remove(); document.body.appendChild(d); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelector('.plb')?.remove(); });
$('lang').onclick = () => { lang = en() ? 'zh' : 'en'; root.dataset.lang = lang; try { localStorage.setItem('sc-lang', lang); } catch (e) {} render(); };
$('theme').onclick = () => { const d = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = d; try { localStorage.setItem('sc-theme', d); } catch (e) {} };
addEventListener('scroll', () => $('hdr').classList.toggle('sc', scrollY > 10), { passive: true });
render();
})();
