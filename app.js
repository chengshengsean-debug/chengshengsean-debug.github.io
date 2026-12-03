(() => {
const S = window.SITE, root = document.documentElement, $ = id => document.getElementById(id);
const GH = S.profile.github + '/';
let lang = root.dataset.lang === 'en' ? 'en' : 'zh';
const en = () => lang === 'en';
const L = (o, k) => o[k + (en() ? 'En' : 'Zh')] ?? o[k + 'Zh'] ?? '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const UI = {
 zh: { brandName: '盛成 · Sheng Cheng', navWork: '项目经历', navIntern: '实习经历', navAtlas: '空间分析与设计', navHonors: '荣誉资质', navAbout: '关于我',
  resume: '一页简历', ctaWork: '查看项目经历 →', ctaResume: '查看一页简历', name: '盛成 · Sheng Cheng',
  pill: '<i>利兹大学</i> 2027 届硕士（QS 77）· 安徽建筑大学 2025 届本科（前 5% · 省优秀毕业生）· 雅思 6.5',
  cred: 'M.S. 2027 · University of Leeds 城市数据科学与分析 · QS 世界第 77', pcap: '利兹大学城市数据科学硕士，2027 年 9 月毕业',
  capKicker: 'Core tech stack & capabilities · 核心技术栈与交付能力', capTags: '<b>立即到岗 · 6 个月</b> Agent 运行时 · RAG · 数据分析 · 空间分析',
  legG: '安徽建筑大学（本科 前 5%）2020.09 – 2025.06', legM: '利兹大学（硕士）2026.09 – 2027.09', tlHint: '带下划线的节点可悬停预览、点击跳转',
  workTitle: 'AI 应用开发与数据分析项目', workSub: '4 个 AI 应用开源项目与 3 个数据分析 / 建模项目，均附代码仓库、在线演示与完整技术复盘。',
 
  internTitle: '实习经历', internSub: '三个子项目分别对应存量经营、流失挽留与 AI 培训，从多源业务数据出发，交付业务团队可直接使用的名单、报告与训练数据。',
  atlasTitle: '本科阶段的空间分析与规划设计', atlasSub: '本科期间的空间分析课程研究与规划设计竞赛作品，点击缩略图查看。',
  honTitle: '竞赛荣誉、学业资质与领导力', honSub: '点击证书查看原件；可按类别筛选。', hAll: '全部', hComp: '竞赛', hAcad: '学业', hLead: '领导力',
  aboutTitle: '从城市规划，走向数据与 AI 应用', meTag: '城乡规划 → 利兹 城市数据科学', skillsT: '技能矩阵', expT: '教育与实习',
  ctTitle: '正在寻找数据分析<br>与 AI 应用开发实习机会', ctSub: '立即到岗 · 可实习 6 个月 · 欢迎通过邮箱或电话联系', copy: '复制邮箱', copied: '已复制 ✓',
  printPdf: '打印 / 导出 PDF', backTop: '回到顶部 ↑',
  mRole: '项目类型', mStack: '核心技术', mOut: '关键结果', methodTitle: '我怎么做数据与 AI 项目', methodSub: '四个习惯贯穿上面所有项目：先口径、再数据、方法互证、可测试交付。', design: 'THE DESIGN CHOICE', caseOpen: '查看完整技术复盘 ↗', demo: '在线演示 ↗', tabG: '实机界面与图集', tabA: '架构流水线与指标表', zoom: '放大查看 ↗',
  bg: '业务背景', ch: '技术挑战', steps: '关键实现', arch: '架构 / 流程', shots: '截图', termTab: 'terminal · offline' },
 en: { brandName: 'Sheng Cheng · 盛成', navWork: 'Projects', navIntern: 'Internship', navAtlas: 'Spatial', navHonors: 'Honours', navAbout: 'About',
  resume: 'One-page CV', ctaWork: 'See projects →', ctaResume: 'View one-page CV', name: 'Sheng Cheng · 盛成',
  pill: '<i>University of Leeds</i> MSc ’27 (QS 77) · Anhui Jianzhu BEng ’25 (top 5%) · IELTS 6.5',
  cred: 'M.S. 2027 · University of Leeds · Urban Data Science & Analytics · QS #77', pcap: 'MSc Urban Data Science, University of Leeds — graduating Sept 2027',
  capKicker: 'Core tech stack & capabilities', capTags: '<b>Available now · 6 months</b> Agent runtime · RAG · analytics · spatial',
  legG: 'Anhui Jianzhu University (BEng, top 5%) 2020.09 – 2025.06', legM: 'University of Leeds (MSc) 2026.09 – 2027.09', tlHint: 'Underlined nodes preview on hover and jump on click',
  workTitle: 'AI application & data analytics projects', workSub: 'Four open-source AI applications and three analytics / modelling projects — each with a repo, pipeline and full case study.',
 
  internTitle: 'Internship', internSub: 'Stock-user growth, churn retention and AI sales coaching — from multi-source business data to lists, reports and training data the business can use.',
  atlasTitle: 'Undergraduate spatial analysis and planning', atlasSub: 'Undergraduate spatial-analysis coursework and planning-competition work; click a thumbnail to view.',
  honTitle: 'Competitions, academics and leadership', honSub: 'Click a certificate to view the original; filter by category.', hAll: 'All', hComp: 'Competitions', hAcad: 'Academic', hLead: 'Leadership',
  aboutTitle: 'From urban planning to data and AI applications', meTag: 'Urban Planning → Leeds Urban Data Science', skillsT: 'Skills matrix', expT: 'Education & internships',
  ctTitle: 'Looking for data analytics<br>and AI application internships', ctSub: 'Available now · 6 months · reach me by email or phone', copy: 'Copy email', copied: 'Copied ✓',
  printPdf: 'Print / PDF', backTop: 'Back to top ↑',
  mRole: 'Type', mStack: 'Core stack', mOut: 'Outcome', methodTitle: 'How I run data and AI work', methodSub: 'Four habits behind every project above: definitions first, clean data, cross-checked methods, testable delivery.', design: 'THE DESIGN CHOICE', caseOpen: 'Full case study ↗', demo: 'Live demo ↗', tabG: 'Screens & gallery', tabA: 'Pipeline & metrics', zoom: 'Zoom ↗',
  bg: 'Context', ch: 'Challenge', steps: 'What I built', arch: 'Architecture / flow', shots: 'Screenshots', termTab: 'terminal · offline' }
};
UI.zh.meTag = '城乡规划 → 利兹 城市数据科学';
Object.assign(UI.zh, { navDemos: '在线演示', demoTitle: '在线演示截图', demoSub: '5 个项目均可在浏览器中直接试用（离线模型，无需登录），点击截图打开演示，也可下载截图汇总 PDF', openDemo: '打开演示 ↗', dlPdf: '下载截图汇总 PDF ↓' });
Object.assign(UI.en, { navDemos: 'Demos', demoTitle: 'Live demo screenshots', demoSub: 'Five projects run in the browser with offline models, no login. Click a screenshot to open the demo, or download the PDF summary', openDemo: 'Open demo ↗', dlPdf: 'Download PDF ↓' });
const T = k => UI[lang][k] ?? k;

const DIAG = window.DIAG, TERM = window.TERM;
const G = {};
const gal = (key, arr) => (G[key] = arr.map(s => [s[0], en() ? (s[2] || s[1]) : s[1]]));

function renderStatic() {
 root.lang = en() ? 'en' : 'zh-CN';
 document.querySelectorAll('[data-i]').forEach(el => { const k = el.dataset.i; if (k === 'ctTitle') el.innerHTML = T(k); else el.textContent = k === 'avail' ? L(S.profile, 'availability') : T(k); });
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
  <div class="pv"><p>${esc(L(t, 'tip'))}</p></div></div>`).join('');
}

const pipe = w => `<ol class="pipe">${w.stages.map((st, i) => `<li><i>${String(i + 1).padStart(2, '0')}</i><b>${esc(en() ? st[1] : st[0])}</b><small>${esc(en() ? '' : st[1])}</small></li>`).join('')}</ol>`;
function workCard(w) {
 const k = 'w-' + w.id, g = w.shots ? gal(k, w.shots) : null;
 const gallery = !g ? `<pre class="term">${TERM}</pre>` :
  `<button class="stage${/\.png$/.test(g[0][0]) && !/_ui/.test(g[0][0]) ? ' ct' : ''}" data-open="${k}" data-k="0"><img loading="lazy" src="assets/${g[0][0]}" alt="${esc(g[0][1])}"><span class="ov"><span>${esc(g[0][1])}</span><em>${T('zoom')}</em></span></button>
   ${g.length > 1 ? `<div class="th">${g.map((s, j) => `<button data-t="${j}" aria-current="${j === 0}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt=""><span>${j + 1}/${g.length}</span></button>`).join('')}</div>` : ''}`;
 return `<article class="wk wc rv" data-grp="${w.group}" data-k="${k}">
  <div class="wch"><span class="wtag">${esc(L(w, 'domain'))}</span><span class="wno">${w.num}</span></div>
  <h3>${esc(L(w, 'title'))}</h3>
  <p class="sum">${esc(L(w, 'question'))}</p>
  <div class="wchips">${w.chips.slice(0, 5).map(c => `<span>${esc(c)}</span>`).join('')}</div>
  <div class="wg">${gallery}</div>
  <p class="wst">${esc(L(w, 'status'))}</p>
  <div class="acts"><button class="ab" data-case="${w.id}">${T('caseOpen')}</button>${w.demo ? `<a class="ab t" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab g" href="${GH + w.repo}" target="_blank" rel="noopener">GitHub ↗</a></div>
 </article>`;
}
const I = S.internship;
function renderIntern() {
 const k = 'tel'; gal(k, [['tel-a.jpg', '存量用户价值洞察：多层级筛选漏斗、加权评分与风险过滤（示意界面）', 'Value insight: funnel, weighted score and risk filter (illustrative)'], ['tel-b.jpg', '离网归因流程与 TeleAgent 陪练平台（示意界面）', 'Churn attribution and TeleAgent coaching (illustrative)']]);
 const g = G[k];
 $('internCard').innerHTML = `<article class="wk ic rv" data-k="${k}">
  <div class="il"><div class="meta">${en() ? 'AI DATA ANALYST · CHINA TELECOM' : 'AI 数据分析师 · 中国电信'} · ${esc(L(I, 'date'))}</div>
   <h3>${en() ? 'Telecom stock-user value insight, churn attribution & TeleAgent AI coaching' : '电信存量用户价值洞察、离网归因与 TeleAgent 智能陪练'}</h3>
   <p class="sum">${en() ? 'On ten-million-scale bundle subscribers: SQL cross-table joins and a weighted value score narrow users through a 4-layer funnel and a risk-filter rule engine into executable target lists; a Python framework attributes monthly churn to competitor switching, billing disputes or inactivity; and a TeleAgent-based RAG coaching platform turns business knowledge into multi-turn training data.' : '面向千万级存量融合套餐用户：以 SQL 跨表关联与加权价值评分，经 4 层筛选漏斗与风险过滤规则引擎输出可执行营销名单；基于 Python 构建月度离网归因流程，按异网竞争、资费争议、无使用行为等维度还原流失原因；并参与基于 TeleAgent 大模型的 RAG 智能陪练平台，把业务知识转化为多轮对练语料与能力诊断。'}</p>
   <div class="dc"><span>${T('design')}</span><p>${en() ? 'Unify keys and time grain first (user_id + billing month), aggregate log-level data with window functions, then score; every rule stays traceable so the business can check why a user is on the list.' : '先统一主键与时间粒度（user_id + 账期），日志级数据用窗口函数按月聚合后再评分；每条规则可逐条追溯，业务能核对每个用户入选名单的原因。'}</p></div>
   <div class="big"><div><b>千万级</b><small>${en() ? 'bundle subscribers' : '融合套餐存量用户'}</small></div><div><b>4 层</b><small>${en() ? 'funnel + risk rules' : '筛选漏斗 + 风险规则'}</small></div></div>
   <div class="acts"><button class="ab" data-case="tel">${T('caseOpen')}</button></div></div>
  <div class="ir"><div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="g">${T('tabG')}</button><button role="tab" aria-selected="false" data-tab="a">${en() ? 'Three workstreams' : '三个子项目'}</button></div>
   <div class="pane" data-pane="g"><button class="stage" data-open="${k}" data-k="0"><img src="assets/${g[0][0]}" alt="${esc(g[0][1])}"><span class="ov"><span>${esc(g[0][1])}</span><em>${T('zoom')}</em></span></button>
    <div class="th">${g.map((s, j) => `<button data-t="${j}" aria-current="${j === 0}" aria-label="${esc(s[1])}"><img src="assets/${s[0]}" alt=""><span>${j + 1}/${g.length}</span></button>`).join('')}</div></div>
   <div class="pane tcs" data-pane="a" hidden>${I.cases.map((c, i) => `<div class="tc"><span class="meta">0${i + 1} · ${c.tag}</span><b>${esc(L(c, 'title'))}</b><p>${esc(L(c, 'one'))}</p></div>`).join('')}</div></div>
 </article>`;
}
function renderWork() {
 const grp = (g, zh, enT, n) => `<div class="wgh"><span>${n}</span><b>${en() ? enT : zh}</b><i></i><small>${S.work.filter(w => w.group === g).length} ${en() ? 'projects' : '个项目'}</small></div>` + S.work.filter(w => w.group === g).map(workCard).join('');
 $('workList').innerHTML = grp('ai', 'AI 应用开发', 'AI application development', 'A') + grp('data', '数据分析 / 建模', 'Data analytics / modelling', 'B');
}
function renderDemos() {
 const ws = S.work.filter(w => w.demo);
 $('demoGrid').innerHTML = ws.map((w, i) => `<a class="dm rv" style="--d:${i}" href="${w.demo}" target="_blank" rel="noopener"><img loading="lazy" src="assets/${w.shots[0][0]}" alt="${esc(L(w, 'title'))}"><div><b>${esc(L(w, 'title')).split(/[：:]/)[0]}</b><small>${esc(L(w, 'status'))}</small><em>${T('openDemo')}</em></div></a>`).join('') + `<a class="dm dl rv" href="assets/demo-screenshots.pdf" target="_blank" rel="noopener"><div><b>PDF</b><small>${en() ? 'All screenshots on one A4 page, with links and a QR code to this site' : '一页 A4 汇总全部截图，附链接与作品集二维码'}</small><em>${T('dlPdf')}</em></div></a>`;
}
function renderAtlas() {
 $('atlasGrid').innerHTML = S.atlas.map((a, i) => { const k = 'a' + i; gal(k, a.imgs);
  return `<article class="at rv" style="--d:${i}"><button class="atm" data-open="${k}" data-k="0" aria-label="${esc(G[k][0][1])}"><img loading="lazy" src="assets/${a.imgs[0][0]}" alt="">${a.imgs.length > 1 ? `<span>+${a.imgs.length - 1}</span>` : ''}</button>
   <div><span class="meta">${a.tag}</span><h4>${esc(L(a, 'title'))}</h4><p>${esc(L(a, 'short'))}${a.repo ? ` <a href="${GH + a.repo}" target="_blank" rel="noopener">${en() ? 'Python version ↗' : 'Python 复现 ↗'}</a>` : ''}</p></div></article>`; }).join('');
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
 $('exp').innerHTML = A.exp.map(e => `<li class="${/安徽建筑|池州|安徽省/.test(e.titleZh) ? 'g' : ''}"><span class="d">${esc(L(e, 'date'))}</span><b>${esc(L(e, 'title'))}</b><small>${esc(L(e, 'note'))}</small>${(en() ? e.listEn : e.listZh) ? `<ul class="xl">${(en() ? e.listEn : e.listZh).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</li>`).join('');
 $('ctLinks').innerHTML = `<a href="mailto:${S.profile.email}">✉ ${S.profile.email}</a><button id="copyMail">${T('copy')}</button><span>☏ ${S.profile.phone}</span><a href="${S.profile.github}" target="_blank" rel="noopener">GitHub @chengshengsean-debug ↗</a>`;
}
function renderResume() {
 const P = S.profile, E = en(), sec = (t, h) => `<h2>${t}</h2>${h}`;
 const item = (a, b, ul) => `<div class="ri"><b>${esc(a)}</b><span>${esc(b)}</span></div>${ul ? `<ul>${ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
 $('resumeSheet').innerHTML = `<div class="rs"><div class="rh"><div><h1>${E ? 'Sheng Cheng 盛成' : '盛成 Sheng Cheng'}</h1><div>${E ? 'Data Analytics / AI Application Engineering · available now · 6 months' : '求职意向：数据分析 / AI 应用开发 · 立即到岗 · 可实习 6 个月'}</div></div><small>${P.phone} · ${P.email}<br>${P.github.replace('https://', '')}</small></div>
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

function renderAll() { renderStatic(); renderCaps(); renderTimeline(); renderWork(); renderIntern(); renderDemos(); renderAtlas(); renderHonors(); renderAbout(); renderResume(); observe(); }

/* ---------- modals ---------- */
let last = null;
function openM(id) { last = document.activeElement; const m = $(id); m.hidden = false; requestAnimationFrame(() => m.classList.add('open')); document.body.style.overflow = 'hidden'; m.querySelector('[data-close]')?.focus(); }
function closeM(m) { m.classList.remove('open'); setTimeout(() => { m.hidden = true; if (![...document.querySelectorAll('.modal')].some(x => !x.hidden)) document.body.style.overflow = ''; }, 180); last?.focus?.(); }
function openCase(id) {
 if (id === 'tel') {
  $('caseTag').textContent = `${L(I, 'org')} · ${L(I, 'date')}`; $('caseTitle').textContent = en() ? 'Internship deliveries' : '实习交付复盘';
  $('caseBody').innerHTML = I.cases.map((c, i) => `<h4 class="sub" style="margin-top:${i ? 22 : 0}px">0${i + 1} · ${esc(L(c, 'title'))}</h4><p class="sum">${esc(L(c, 'one'))}</p><ol class="steps">${(en() ? c.ptsEn : c.ptsZh).map(p => `<li>${esc(p)}</li>`).join('')}</ol>`).join('') + `<p class="bound">${en() ? 'Scope: internal business data; no figures or screenshots are published.' : '事实边界：涉及运营商内部业务数据，不公开具体数字与截图。'}</p>`;
  openM('caseModal'); return;
 }
 const w = S.work.find(x => x.id === id), c = w.case, g = w.shots ? gal('w-' + w.id, w.shots) : null;
 $('caseTag').textContent = `${w.num} · ${L(w, 'domain')}`; $('caseTitle').textContent = L(w, 'title');
 $('caseBody').innerHTML = `<p class="sum">${esc(L(c, 'one'))}</p><div class="cg2"><div class="cb"><h4>${T('bg')}</h4><p>${esc(L(c, 'bg'))}</p></div><div class="cb"><h4>${T('ch')}</h4><p>${esc(L(c, 'ch'))}</p></div></div>
  <div class="dc"><span>${T('design')}</span><p>${esc(L(w, 'design'))}</p></div>
  <h4 class="sub">${T('arch')}</h4>${pipe(w)}<div class="dg" style="margin-top:10px">${DIAG[w.diagram]}</div>
  <h4 class="sub" style="margin-top:18px">${T('steps')}</h4><ol class="steps">${(en() ? c.stepsEn : c.stepsZh).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  <table class="mtab">${w.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(en() ? m[2] : m[1])}</td></tr>`).join('')}</table>
  ${g ? `<h4 class="sub" style="margin-top:18px">${T('shots')}</h4><div class="mshots">${g.map((s, j) => `<button data-open="w-${w.id}" data-k="${j}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt="${esc(s[1])}"></button>`).join('')}</div>` : `<pre class="term" style="margin-top:14px">${TERM}</pre>`}
  <p class="bound">${esc(L(c, 'boundary'))}</p>
  <div class="acts" style="margin-top:16px">${w.demo ? `<a class="ab t" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab g" href="${GH + w.repo}" target="_blank" rel="noopener">github.com/chengshengsean-debug/${w.repo} ↗</a></div>`;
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
['internship', 'work', 'demos', 'atlas', 'honors', 'about'].forEach(id => nio.observe($(id)));
renderAll();
})();
