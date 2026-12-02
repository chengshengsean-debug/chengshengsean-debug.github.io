(() => {
const S = window.SITE, root = document.documentElement, $ = id => document.getElementById(id);
const GH = S.profile.github + '/';
let lang = root.dataset.lang === 'en' ? 'en' : 'zh';
const en = () => lang === 'en';
const L = (o, k) => o[k + (en() ? 'En' : 'Zh')] ?? o[k + 'Zh'] ?? '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const UI = {
 zh: { brandName: '盛成 · Sheng Cheng', navWork: '精选项目', navIntern: '实习交付', navAtlas: '空间分析', navHonors: '荣誉资质', navAbout: '关于我',
  resume: '一页简历', ctaWork: '浏览精选项目 →', ctaResume: '查看一页简历', name: '盛成 · Sheng Cheng',
  pill: '<i>利兹大学</i> 2027 届硕士（QS 77）· 安徽建筑大学 2025 届本科（前 5% · 省优秀毕业生）· 雅思 6.5',
  cred: 'M.S. 2027 · University of Leeds 城市数据科学与分析 · QS 世界第 77', pcap: '城乡规划 ’25 → 利兹大学城市数据科学 ’27',
  capKicker: 'Core tech stack & capabilities · 核心技术栈与交付能力', capTags: '<b>立即到岗 · 6 个月</b> Agent 运行时 · RAG · 数据分析 · 空间分析',
  legG: '安徽建筑大学（本科 前 5%）2020.09 – 2025.06', legM: '利兹大学（硕士）2026.09 – 2027.09', tlHint: '带下划线的节点可悬停预览、点击跳转',
  workTitle: '从指标定义到 Agent 交付。', workSub: '四个 AI 应用项目（含 2 个仅依赖离线模型即可复现的 Agent 工程）、三个数据分析 / 建模项目和一个空间分析复现项目；每个都有代码仓库与独立详情页，AI 项目附浏览器内可试玩的 Demo。可按方向或技术标签筛选。',
  fAll: '全部', fAi: 'AI 应用', fData: '数据分析', fGeo: '空间分析', tagAll: '全部技术', shown: '显示', detail: '项目详情页 →', navNotes: '技术笔记', notesTitle: '踩过的坑，写成笔记。', notesSub: '三篇短文，各讲一个让结论差点出错的问题：数据泄露、被测试替身掩盖的死循环、以及把 ArcGIS 研究重写成代码后才看到的假设。', read: '阅读全文 →', min: '分钟阅读',
  internTitle: '运营商数据与大模型应用落地。', internSub: '三个项目分别对应存量经营、流失挽留与 AI 培训，从多源业务数据出发，交付业务团队可直接使用的名单、报告与训练数据。',
  atlasTitle: '空间数据分析与规划研究。', atlasSub: '本科阶段的栅格叠加、点模式与空间自相关研究（重庆岸线项目已用 Python 重写复现），以及国家级一等奖规划设计作品。',
  honTitle: '竞赛荣誉、学业资质与领导力。', honSub: '点击证书查看原件；可按类别筛选。', hAll: '全部', hComp: '竞赛', hAcad: '学业', hLead: '领导力',
  aboutTitle: '从城市规划，走向数据与 AI 应用。', meTag: 'ENTJ? · 城乡规划 ’25 → Leeds ’27', skillsT: '技能矩阵', expT: '教育与实习',
  ctTitle: '好问题，是数据与工程落地的起点。', ctSub: '数据分析 / AI 数据分析 / AI 应用开发（Agent · RAG）实习 · 立即到岗 · 可实习 6 个月 · 城市不限', copy: '复制邮箱', copied: '已复制 ✓',
  printPdf: '打印 / 导出 PDF', backTop: '回到顶部 ↑',
  mRole: '项目类型', mStack: '核心技术', mOut: '关键结果', methodTitle: '我怎么做数据与 AI 项目。', methodSub: '四个习惯贯穿上面所有项目：先口径、再数据、方法互证、可测试交付。', design: 'THE DESIGN CHOICE', caseOpen: '查看完整技术复盘 ↗', demo: '在线演示 ↗', tabG: '实机界面与图集', tabA: '架构流水线与指标表', zoom: '放大查看 ↗',
  bg: '业务背景', ch: '技术挑战', steps: '关键实现', arch: '架构 / 流程', shots: '截图', termTab: 'terminal · offline' },
 en: { brandName: 'Sheng Cheng · 盛成', navWork: 'Work', navIntern: 'Internship', navAtlas: 'Spatial', navHonors: 'Honours', navAbout: 'About',
  resume: 'One-page CV', ctaWork: 'Browse selected work →', ctaResume: 'View one-page CV', name: 'Sheng Cheng · 盛成',
  pill: '<i>University of Leeds</i> MSc ’27 (QS 77) · Anhui Jianzhu BEng ’25 (top 5%) · IELTS 6.5',
  cred: 'M.S. 2027 · University of Leeds · Urban Data Science & Analytics · QS #77', pcap: 'Urban Planning ’25 → Leeds Urban Data Science ’27',
  capKicker: 'Core tech stack & capabilities', capTags: '<b>Available now · 6 months</b> Agent runtime · RAG · analytics · spatial',
  legG: 'Anhui Jianzhu University (BEng, top 5%) 2020.09 – 2025.06', legM: 'University of Leeds (MSc) 2026.09 – 2027.09', tlHint: 'Underlined nodes preview on hover and jump on click',
  workTitle: 'From metric definitions to shipped agents.', workSub: 'Four AI applications (two agent systems reproducible with offline models), three analytics / modelling projects and one spatial reproduction — each with a repo and its own page; AI projects include in-browser demos. Filter by area or tech tag.',
  fAll: 'All', fAi: 'AI apps', fData: 'Analytics', fGeo: 'Spatial', tagAll: 'All tech', shown: 'Showing', detail: 'Project page →', navNotes: 'Notes', notesTitle: 'Mistakes worth writing down.', notesSub: 'Three short write-ups, each about a problem that nearly broke a conclusion: a data leak, a loop hidden by a test double, and the assumptions I only saw after rewriting an ArcGIS study as code.', read: 'Read →', min: 'min read',
  internTitle: 'Telecom data and LLM applications in production.', internSub: 'Stock-user growth, churn retention and AI sales coaching — from multi-source business data to lists, reports and training data the business can use.',
  atlasTitle: 'Spatial data analysis and planning research.', atlasSub: 'Undergraduate work on raster overlay, point patterns and spatial autocorrelation (the Chongqing shoreline study is now rebuilt in Python), plus a national first-prize design.',
  honTitle: 'Competitions, academics and leadership.', honSub: 'Click a certificate to view the original; filter by category.', hAll: 'All', hComp: 'Competitions', hAcad: 'Academic', hLead: 'Leadership',
  aboutTitle: 'From urban planning to data and AI applications.', meTag: 'Urban Planning ’25 → Leeds ’27', skillsT: 'Skills matrix', expT: 'Education & internships',
  ctTitle: 'Good questions are where delivery starts.', ctSub: 'Data analytics / AI data / AI application (agent · RAG) internships · available now · 6 months · any city', copy: 'Copy email', copied: 'Copied ✓',
  printPdf: 'Print / PDF', backTop: 'Back to top ↑',
  mRole: 'Type', mStack: 'Core stack', mOut: 'Outcome', methodTitle: 'How I run data and AI work.', methodSub: 'Four habits behind every project above: definitions first, clean data, cross-checked methods, testable delivery.', design: 'THE DESIGN CHOICE', caseOpen: 'Full case study ↗', demo: 'Live demo ↗', tabG: 'Screens & gallery', tabA: 'Pipeline & metrics', zoom: 'Zoom ↗',
  bg: 'Context', ch: 'Challenge', steps: 'What I built', arch: 'Architecture / flow', shots: 'Screenshots', termTab: 'terminal · offline' }
};
UI.zh.meTag = '城乡规划 ’25 → 利兹 城市数据科学 ’27';
const T = k => UI[lang][k] ?? k;

const DIAG = window.DIAG, TERM = window.TERM;
const G = {};
const gal = (key, arr) => (G[key] = arr.map(s => [s[0], en() ? (s[2] || s[1]) : s[1]]));

function renderStatic() {
 root.lang = en() ? 'en' : 'zh-CN';
 document.querySelectorAll('[data-i]').forEach(el => { const k = el.dataset.i; el.textContent = k === 'avail' ? L(S.profile, 'availability') : T(k); });
 $('lang').textContent = en() ? '中' : 'EN';
 $('pill').innerHTML = T('pill');
 $('headline').innerHTML = (en() ? S.profile.headlineEn : S.profile.headlineZh).join('<br>');
 $('lead').textContent = L(S.profile, 'lead');
 $('pcap').textContent = T('pcap');
 $('credLine').textContent = T('cred');
 $('capTags').innerHTML = T('capTags');
 $('contactRow').innerHTML = `<a href="mailto:${S.profile.email}">✉ ${S.profile.email}</a><span>☏ ${S.profile.phone}</span><a href="${S.profile.github}" target="_blank" rel="noopener">⌘ github.com/chengshengsean-debug ↗</a>`;
 document.title = en() ? 'Sheng Cheng · 盛成 | Data Analytics & AI Agent Engineering' : '盛成 · Sheng Cheng | 数据分析与 AI Agent 应用开发';
}
function renderCaps() {
 $('caps').innerHTML = S.caps.map(c => `<div class="cc ${c.c}"><div class="cch"><span class="n">${c.n}</span><div><b>${esc(L(c, ''))}</b><small>${esc(L(c, 'sub'))}</small></div></div><div class="tags">${c.items.map(i => `<span>${esc(i)}</span>`).join('')}</div></div>`).join('');
}
S.caps.forEach(c => { c.Zh = c.zh; c.En = c.en; });
S.timeline.forEach(t => { t.Zh = t.zh; t.En = t.en; });
function renderTimeline() {
 $('timeline').innerHTML = '<div class="rail"></div>' + S.timeline.map(t => `<div class="tn ${t.side}"><span class="dot"></span>
  <div class="tlb"><span class="d">${t.date}</span><b tabindex="0" role="link" data-href="${t.href}">${esc(L(t, ''))}</b><span class="s">${esc(L(t, 'sub'))}</span></div>
  <div class="pv"><img src="${t.img}" alt="" loading="lazy"></div></div>`).join('');
}

const pipe = w => `<ol class="pipe">${w.stages.map((st, i) => `<li><i>${String(i + 1).padStart(2, '0')}</i><b>${esc(en() ? st[1] : st[0])}</b><small>${esc(en() ? '' : st[1])}</small></li>`).join('')}</ol>`;
function renderStats() { $('stats').innerHTML = S.stats.map(x => `<div class="sx"><b class="cnt">${esc(x.v)}</b><span>${esc(en() ? x.en : x.zh)}</span></div>`).join(''); }
function renderMethod() { $('methodGrid').innerHTML = S.method.map((m, i) => `<article class="mc rv" style="--d:${i}"><span class="mn">${m.n}</span><h3>${esc(en() ? m.en : m.zh)}</h3><p>${esc(en() ? m.dEn : m.dZh)}</p></article>`).join(''); }
let wf = 'all', tf = 'all';
const shown = w => (wf === 'all' || wf === w.group) && (tf === 'all' || (S.tags[w.id] || []).includes(tf));
function workCard(w) {
 const k = 'w-' + w.id, g = w.shots ? gal(k, w.shots) : null;
 const gallery = !g ? `<pre class="term">${TERM}</pre>` :
  `<button class="stage${/\.png$/.test(g[0][0]) && !/_ui/.test(g[0][0]) ? ' ct' : ''}" data-open="${k}" data-k="0"><img loading="lazy" src="assets/${g[0][0]}" alt="${esc(g[0][1])}"><span class="ov"><span>${esc(g[0][1])}</span><em>${T('zoom')}</em></span></button>
   ${g.length > 1 ? `<div class="th">${g.map((s, j) => `<button data-t="${j}" aria-current="${j === 0}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt=""><span>${j + 1}/${g.length}</span></button>`).join('')}</div>` : ''}`;
 return `<article class="wk rv" data-grp="${w.group}" data-k="${k}" ${shown(w) ? '' : 'hidden'}>
  <div><div class="meta">${esc(L(w, 'domain'))} · ${w.num}</div><h3>${esc(L(w, 'title'))}</h3><p class="sum">${esc(L(w, 'question'))}</p>
   <div class="ms"><div><span>${T('mRole')}</span><b>${esc(L(w, 'role'))}</b></div><div><span>${T('mStack')}</span><b>${esc(w.chips.slice(0, 3).join(' · '))}</b></div><div><span>${T('mOut')}</span><b>${esc(L(w, 'out'))}</b></div></div>
   <div class="dc"><span>${T('design')}</span><p>${esc(L(w, 'design'))}</p></div>
   <ul class="hls">${w.hl.map(h => `<li>${esc(en() ? h[1] : h[0])}</li>`).join('')}</ul>
   <div class="big">${w.metrics.slice(0, 2).map(m => `<div><b class="cnt">${esc(m[0])}</b><small>${esc(en() ? m[2] : m[1])}</small></div>`).join('')}</div>
   <div class="acts"><button class="ab" data-case="${w.id}">${T('caseOpen')}</button>${w.demo ? `<a class="ab t" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab g" href="${GH + w.repo}" target="_blank" rel="noopener">GitHub ↗</a><a class="ab dt" href="projects/${w.id}.html">${T('detail')}</a></div><div class="wtags">${(S.tags[w.id] || []).map(t => `<button data-tf="${t}" aria-pressed="${tf === t}">#${t}</button>`).join('')}</div></div>
  <div><div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="g">${T('tabG')}</button><button role="tab" aria-selected="false" data-tab="a">${T('tabA')}</button></div>
   <div class="pane" data-pane="g">${gallery}</div>
   <div class="pane" data-pane="a" hidden>${pipe(w)}${w.term ? `<pre class="term" style="margin-top:12px">${TERM}</pre>` : ''}<table class="mtab">${w.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(en() ? m[2] : m[1])}</td></tr>`).join('')}<tr><td>✓</td><td>${esc(L(w, 'status'))}</td></tr></table><div class="chips">${w.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div></div></div>
 </article>`;
}
function renderWork() {
 const n = S.work.filter(shown).length;
 $('workFilter').innerHTML = [['all', 'fAll'], ['ai', 'fAi'], ['data', 'fData'], ['geo', 'fGeo']].map(([v, k]) => `<button data-wf="${v}" aria-pressed="${wf === v}">${T(k)} <i>${v === 'all' ? S.work.length : S.work.filter(w => w.group === v).length}</i></button>`).join('');
 $('tagBar').innerHTML = `<span class="tl0">${T('shown')} <b>${n}</b> / ${S.work.length}</span>` + ['all', ...S.tagOrder].map(t => `<button data-tf="${t}" aria-pressed="${tf === t}">${t === 'all' ? T('tagAll') : '#' + t}<i>${t === 'all' ? '' : S.work.filter(w => (S.tags[w.id] || []).includes(t)).length}</i></button>`).join('');
 $('workList').innerHTML = S.work.map(workCard).join('') + (n ? '' : `<p class="empty">—</p>`);
}
function renderNotes() {
 $('notesGrid').innerHTML = S.notes.map((n, i) => `<a class="card nt rv" style="--d:${i}" href="notes/${n.slug}.html"><div class="ch"><span class="meta">${esc(n.tag)}</span><span class="no">${n.date}</span></div><h3>${esc(L(n, 'title'))}</h3><p>${esc(L(n, 'sum'))}</p><div class="nf"><span>${n.mins} ${T('min')}</span><b>${T('read')}</b></div></a>`).join('');
}
function renderIntern() {
 const I = S.internship; $('orgName').textContent = L(I, 'org'); $('orgDate').textContent = L(I, 'date');
 $('internCases').innerHTML = I.cases.map((c, i) => `<article class="card rv" style="--d:${i}"><div class="ch"><span class="meta">${c.tag}</span><span class="no">0${i + 1}</span></div><h3>${esc(L(c, 'title'))}</h3><p>${esc(L(c, 'one'))}</p><ol>${(en() ? c.ptsEn : c.ptsZh).map(p => `<li>${esc(p)}</li>`).join('')}</ol></article>`).join('');
}
function renderAtlas() {
 $('atlasGrid').innerHTML = S.atlas.map((a, i) => { const k = 'a' + i; gal(k, a.imgs);
  return `<article class="card rv" style="--d:${i % 2}"><div class="ch"><span class="meta">${a.tag}</span><span class="no">0${i + 1}</span></div><h3>${esc(L(a, 'title'))}</h3><p>${esc(L(a, 'body'))}</p>
   <div class="ims${/board/.test(a.imgs[0][0]) ? ' bd' : ''}">${G[k].map((m, j) => `<button data-open="${k}" data-k="${j}" aria-label="${esc(m[1])}"><img loading="lazy" src="assets/${m[0]}" alt="${esc(m[1])}"></button>`).join('')}</div>
   <div class="stl">${a.py ? (en() ? 'ArcGIS 10.8 → Python (GeoPandas · Rasterio) · <a href="projects/gis.html">project page →</a>' : 'ArcGIS 10.8 → Python（GeoPandas · Rasterio）复现 · <a href="projects/gis.html">项目详情 →</a>') : (en() ? 'ArcGIS 10.8 · undergraduate coursework' : 'ArcGIS 10.8 · 本科课程研究')}${i === 3 ? (en() ? ' · national 1st prize' : ' · 国家级一等奖') : ''}</div></article>`; }).join('');
}
let hf = 'all';
function renderHonors() {
 $('honFilter').innerHTML = [['all', 'hAll'], ['comp', 'hComp'], ['acad', 'hAcad'], ['lead', 'hLead']].map(([v, k]) => `<button data-hf="${v}" aria-pressed="${hf === v}">${T(k)}</button>`).join('');
 const certs = S.honors.filter(h => h.img); gal('cert', certs.map(h => [h.img, h.titleZh, h.titleEn]));
 $('honGrid').innerHTML = S.honors.map((h, i) => `<article class="card hc rv in" data-cat="${h.cat}" ${hf !== 'all' && hf !== h.cat ? 'hidden' : ''}>
  ${h.img ? `<button class="im" data-open="cert" data-k="${certs.indexOf(h)}" aria-label="${esc(L(h, 'title'))}"><img loading="lazy" src="assets/${h.img}" alt=""></button>` : ''}
  <div class="tx"><span class="lv${h.cat === 'comp' ? '' : ' t'}">${esc(L(h, 'level'))}</span><h4>${esc(L(h, 'title'))}</h4><small>${esc(L(h, 'meta'))}</small></div></article>`).join('');
}
function renderAbout() {
 const A = S.about;
 $('bio').innerHTML = (en() ? A.bioEn : A.bioZh).map(p => `<p>${esc(p)}</p>`).join('');
 $('skills').innerHTML = A.skills.map(s => `<div class="skr"><dt>${esc(en() ? s[1] : s[0])}</dt><dd>${esc(s[2])}</dd></div>`).join('');
 $('exp').innerHTML = A.exp.map(e => `<li class="${/安徽建筑|池州|安徽省/.test(e.titleZh) ? 'g' : ''}"><span class="d">${esc(L(e, 'date'))}</span><b>${esc(L(e, 'title'))}</b><small>${esc(L(e, 'note'))}</small></li>`).join('');
 $('ctLinks').innerHTML = `<a href="mailto:${S.profile.email}">✉ ${S.profile.email}</a><button id="copyMail">${T('copy')}</button><span>☏ ${S.profile.phone}</span><a href="${S.profile.github}" target="_blank" rel="noopener">GitHub @chengshengsean-debug ↗</a>`;
}
function renderResume() {
 const P = S.profile, E = en(), sec = (t, h) => `<h2>${t}</h2>${h}`;
 const item = (a, b, ul) => `<div class="ri"><b>${esc(a)}</b><span>${esc(b)}</span></div>${ul ? `<ul>${ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
 $('resumeSheet').innerHTML = `<div class="rs"><div class="rh"><div><h1>${E ? 'Sheng Cheng 盛成' : '盛成 Sheng Cheng'}</h1><div>${E ? 'Data Analytics / AI Application Engineering · available now · 6 months · any city' : '求职意向：数据分析 / AI 应用开发 · 立即到岗 · 可实习 6 个月 · 全国可到岗'}</div></div><small>${P.phone} · ${P.email}<br>${P.github.replace('https://', '')}</small></div>
  ${sec(E ? 'Education' : '教育背景', item(E ? 'University of Leeds · MSc Urban Data Science & Analytics (QS #77)' : '利兹大学 · 城市数据科学与分析（硕士，QS 世界第 77）', '2026.09 – 2027.09') + item(E ? 'Anhui Jianzhu University · BEng Urban Planning · top 5% · Provincial Outstanding Graduate' : '安徽建筑大学 · 城乡规划（本科）· GPA 前 5% · 安徽省优秀毕业生', '2020.09 – 2025.06') + `<div>${E ? 'IELTS Academic 6.5' : '雅思 IELTS 6.5'}</div>`)}
  ${sec(E ? 'Internship' : '实习经历', item(L(S.internship, 'org'), L(S.internship, 'date'), S.internship.cases.map(c => `${L(c, 'title')}：${L(c, 'one')}`)) + S.about.exp.slice(2, 4).map(e => item(L(e, 'title'), L(e, 'date'), [L(e, 'note')])).join(''))}
  ${sec(E ? 'Projects' : '项目经历', S.work.slice(0, 6).map(w => item(L(w, 'title'), 'github.com/chengshengsean-debug/' + w.repo, [L(w.case, 'one'), L(w, 'status')])).join(''))}
  ${sec(E ? 'Skills' : '技能', `<ul>${S.about.skills.map(s => `<li><b>${esc(E ? s[1] : s[0])}</b>：${esc(s[2])}</li>`).join('')}</ul>`)}
  ${sec(E ? 'Honours' : '荣誉', `<ul>${S.honors.slice(0, 3).map(h => `<li>${esc(L(h, 'title'))}（${esc(L(h, 'meta'))}）</li>`).join('')}</ul>`)}</div>`;
}

/* ---------- motion ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); t.querySelectorAll?.('.cnt').forEach(count); if (t.classList.contains('cnt')) count(t); io.unobserve(t); }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
function count(el) {
 if (reduce || el.dataset.done) return; el.dataset.done = 1;
 const raw = el.textContent, m = raw.match(/[\d.,]+/); if (!m) return;
 const numStr = m[0], dec = (numStr.split('.')[1] || '').length, target = parseFloat(numStr.replace(/,/g, '')), comma = numStr.includes(',');
 if (!isFinite(target) || target === 0) return;
 const pre = raw.slice(0, m.index), post = raw.slice(m.index + numStr.length), t0 = performance.now(), dur = 1100;
 const fmt = v => { let s = v.toFixed(dec); if (comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); return pre + s + post; };
 const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(target * e); if (p < 1) requestAnimationFrame(step); else el.textContent = raw; };
 requestAnimationFrame(step);
}
function observe() { document.querySelectorAll('.rv:not(.in), .tl').forEach(el => io.observe(el)); }

function renderAll() { renderStatic(); renderStats(); renderMethod(); renderCaps(); renderTimeline(); renderWork(); renderNotes(); renderIntern(); renderAtlas(); renderHonors(); renderAbout(); renderResume(); observe(); }

/* ---------- modals ---------- */
let last = null;
function openM(id) { last = document.activeElement; const m = $(id); m.hidden = false; requestAnimationFrame(() => m.classList.add('open')); document.body.style.overflow = 'hidden'; m.querySelector('[data-close]')?.focus(); }
function closeM(m) { m.classList.remove('open'); setTimeout(() => { m.hidden = true; if (![...document.querySelectorAll('.modal')].some(x => !x.hidden)) document.body.style.overflow = ''; }, 180); last?.focus?.(); }
function openCase(id) {
 const w = S.work.find(x => x.id === id), c = w.case, g = w.shots ? gal('w-' + w.id, w.shots) : null;
 $('caseTag').textContent = `${w.num} · ${L(w, 'domain')}`; $('caseTitle').textContent = L(w, 'title');
 $('caseBody').innerHTML = `<p class="sum">${esc(L(c, 'one'))}</p><div class="cg2"><div class="cb"><h4>${T('bg')}</h4><p>${esc(L(c, 'bg'))}</p></div><div class="cb"><h4>${T('ch')}</h4><p>${esc(L(c, 'ch'))}</p></div></div>
  <div class="dc"><span>${T('design')}</span><p>${esc(L(w, 'design'))}</p></div>
  <h4 class="sub">${T('arch')}</h4>${pipe(w)}<div class="dg" style="margin-top:10px">${DIAG[w.diagram]}</div>
  <h4 class="sub" style="margin-top:18px">${T('steps')}</h4><ol class="steps">${(en() ? c.stepsEn : c.stepsZh).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  <table class="mtab">${w.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(en() ? m[2] : m[1])}</td></tr>`).join('')}</table>
  ${g ? `<h4 class="sub" style="margin-top:18px">${T('shots')}</h4><div class="mshots">${g.map((s, j) => `<button data-open="w-${w.id}" data-k="${j}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt="${esc(s[1])}"></button>`).join('')}</div>` : `<pre class="term" style="margin-top:14px">${TERM}</pre>`}
  <p class="bound">${esc(L(c, 'boundary'))}</p>
  <div class="acts" style="margin-top:16px">${w.demo ? `<a class="ab t" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab g" href="${GH + w.repo}" target="_blank" rel="noopener">github.com/chengshengsean-debug/${w.repo} ↗</a><a class="ab dt" href="projects/${w.id}.html">${T('detail')}</a></div>`;
 openM('caseModal');
}
let cur = null, ci = 0;
function showLb() { const s = G[cur][ci], im = $('lbImg'); im.style.opacity = 0; im.onload = () => im.style.opacity = 1; im.src = 'assets/' + s[0]; im.alt = s[1]; $('lbCap').textContent = (G[cur].length > 1 ? `${ci + 1} / ${G[cur].length} · ` : '') + s[1]; }
const lbStep = d => { ci = (ci + d + G[cur].length) % G[cur].length; showLb(); };
function printResume() { renderResume(); if ($('resumeModal').hidden) openM('resumeModal'); document.body.classList.add('printing'); setTimeout(() => { try { window.print(); } catch (e) {} document.body.classList.remove('printing'); }, 300); }

document.addEventListener('click', e => {
 const t = e.target;
 const th = t.closest('[data-t]'); if (th) { const card = th.closest('.wk'), g = G[card.dataset.k], j = +th.dataset.t, st = card.querySelector('.stage'), im = st.querySelector('img');
  im.style.opacity = .2; setTimeout(() => { im.src = 'assets/' + g[j][0]; im.alt = g[j][1]; im.onload = () => im.style.opacity = 1; }, 120);
  st.dataset.k = j; st.classList.toggle('ct', /\.png$/.test(g[j][0]) && !/_ui/.test(g[j][0])); st.querySelector('.ov span').textContent = g[j][1];
  card.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-current', b === th)); return; }
 const tab = t.closest('[data-tab]'); if (tab) { const card = tab.closest('.wk'); card.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b === tab)); card.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== tab.dataset.tab); return; }
 const op = t.closest('[data-open]'); if (op) { cur = op.dataset.open; ci = +op.dataset.k; showLb(); openM('lb'); return; }
 const cs = t.closest('[data-case]'); if (cs) { openCase(cs.dataset.case); return; }
 const f0 = t.closest('[data-tf]'); if (f0) { tf = tf === f0.dataset.tf && f0.closest('.wtags') ? 'all' : f0.dataset.tf; renderWork(); document.querySelectorAll('#workList .wk').forEach(el => el.classList.add('in')); document.querySelectorAll('#workList .cnt').forEach(el => el.dataset.done = 1); if (f0.closest('.wtags')) $('work').scrollIntoView({ behavior: 'smooth' }); return; }
 const f1 = t.closest('[data-wf]'); if (f1) { wf = f1.dataset.wf; renderWork(); document.querySelectorAll('#workList .wk').forEach(el => el.classList.add('in')); document.querySelectorAll('#workList .cnt').forEach(el => el.dataset.done = 1); return; }
 const f2 = t.closest('[data-hf]'); if (f2) { hf = f2.dataset.hf; renderHonors(); return; }
 const tn = t.closest('.tn b'); if (tn) { document.querySelector(tn.dataset.href)?.scrollIntoView({ behavior: 'smooth' }); return; }
 if (t.closest('[data-close]')) { closeM(t.closest('.modal')); return; }
 if (t.classList?.contains('modal')) { closeM(t); return; }
 if (t.closest('[data-resume]')) { renderResume(); openM('resumeModal'); return; }
 if (t.closest('#printResume,#printBtn')) { printResume(); return; }
 const cm = t.closest('#copyMail'); if (cm) { navigator.clipboard?.writeText(S.profile.email).then(() => cm.textContent = T('copied'), () => cm.textContent = S.profile.email); }
});
document.addEventListener('keydown', e => {
 if (e.key === 'Enter' && e.target.matches?.('.tn b')) e.target.click();
 const open = [...document.querySelectorAll('.modal')].filter(m => !m.hidden).pop(); if (!open) return;
 if (e.key === 'Escape') closeM(open);
 if (open.id === 'lb' && e.key === 'ArrowLeft') lbStep(-1);
 if (open.id === 'lb' && e.key === 'ArrowRight') lbStep(1);
});
$('lbPrev').onclick = () => lbStep(-1); $('lbNext').onclick = () => lbStep(1);
$('lang').onclick = () => { lang = en() ? 'zh' : 'en'; root.dataset.lang = lang; try { localStorage.setItem('sc-lang', lang); } catch (e) {} renderAll(); };
$('theme').onclick = () => { const d = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = d; try { localStorage.setItem('sc-theme', d); } catch (e) {} };
addEventListener('scroll', () => $('hdr').classList.toggle('sc', scrollY > 10), { passive: true });
const links = [...document.querySelectorAll('.nav a')];
const nio = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['work', 'internship', 'notes', 'atlas', 'honors', 'about'].forEach(id => nio.observe($(id)));
renderAll();
})();
