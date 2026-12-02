(() => {
const S = window.SITE, root = document.documentElement, $ = id => document.getElementById(id);
const GH = S.profile.github + '/';
let lang = root.dataset.lang === 'en' ? 'en' : 'zh';
const en = () => lang === 'en';
const L = (o, k) => o[k + (en() ? 'En' : 'Zh')] ?? o[k + 'Zh'] ?? '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const UI = {
 zh: { brandName: '盛成 · Sheng Cheng', navWork: '精选交付', navIntern: '实习交付', navAtlas: '空间分析与设计', navHonors: '荣誉资质', navAbout: '关于我',
  resume: '一页简历', ctaWork: '浏览精选项目 →', ctaResume: '查看一页简历', name: '盛成 · Sheng Cheng',
  pill: '<i>利兹大学</i> 2027 届硕士（QS 77）· 安徽建筑大学 2025 届本科（前 5% · 省优秀毕业生）· 雅思 6.5',
  cred: 'M.S. 2027 · University of Leeds 城市数据科学与分析 · QS 世界第 77', pcap: '城乡规划 ’25 → 利兹大学城市数据科学 ’27',
  capKicker: 'Core tech stack & capabilities · 核心技术栈与交付能力', capTags: '<b>立即到岗 · 6 个月</b> Agent 运行时 · RAG · 数据分析 · 空间分析',
  legG: '安徽建筑大学（本科 前 5%）2020.09 – 2025.06', legM: '利兹大学（硕士）2026.09 – 2027.09', tlHint: '带下划线的节点可悬停预览、点击跳转',
  workTitle: '从指标定义到 Agent 交付。', workSub: '一段运营商 AI 数据分析实习，加上四个 AI 应用项目、三个数据分析 / 建模项目；每个都附代码仓库、架构流水线与完整技术复盘。',
 
  internTitle: '运营商数据与大模型应用落地。', internSub: '三个项目分别对应存量经营、流失挽留与 AI 培训，从多源业务数据出发，交付业务团队可直接使用的名单、报告与训练数据。',
  atlasTitle: '本科阶段的空间分析与规划设计。', atlasSub: '本科期间的空间分析课程研究与规划设计竞赛作品，点击缩略图查看。',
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
  workTitle: 'From metric definitions to shipped agents.', workSub: 'A telecom AI-analytics internship, plus four AI applications, and three analytics / modelling projects — each with a repo, pipeline and full case study.',
 
  internTitle: 'Telecom data and LLM applications in production.', internSub: 'Stock-user growth, churn retention and AI sales coaching — from multi-source business data to lists, reports and training data the business can use.',
  atlasTitle: 'Undergraduate spatial analysis and planning.', atlasSub: 'Undergraduate spatial-analysis coursework and planning-competition work; click a thumbnail to view.',
  honTitle: 'Competitions, academics and leadership.', honSub: 'Click a certificate to view the original; filter by category.', hAll: 'All', hComp: 'Competitions', hAcad: 'Academic', hLead: 'Leadership',
  aboutTitle: 'From urban planning to data and AI applications.', meTag: 'Urban Planning ’25 → Leeds ’27', skillsT: 'Skills matrix', expT: 'Education & internships',
  ctTitle: 'Good questions are where delivery starts.', ctSub: 'Data analytics / AI data / AI application (agent · RAG) internships · available now · 6 months · any city', copy: 'Copy email', copied: 'Copied ✓',
  printPdf: 'Print / PDF', backTop: 'Back to top ↑',
  mRole: 'Type', mStack: 'Core stack', mOut: 'Outcome', methodTitle: 'How I run data and AI work.', methodSub: 'Four habits behind every project above: definitions first, clean data, cross-checked methods, testable delivery.', design: 'THE DESIGN CHOICE', caseOpen: 'Full case study ↗', demo: 'Live demo ↗', tabG: 'Screens & gallery', tabA: 'Pipeline & metrics', zoom: 'Zoom ↗',
  bg: 'Context', ch: 'Challenge', steps: 'What I built', arch: 'Architecture / flow', shots: 'Screenshots', termTab: 'terminal · offline' }
};
UI.zh.meTag = '城乡规划 ’25 → 利兹 城市数据科学 ’27';
Object.assign(UI.zh, { capKicker: 'STACK · 我常用的技术', capTags: '<b>随时到岗 · 6 个月</b> Agent · RAG · SQL / Python · GIS',
 tlHint: '带下划线的节点可以悬停预览，点一下会跳过去',
 workTitle: '做过的实习和项目', workSub: '第一条是中国电信的实习，后面七个是我自己做的：四个 AI 应用，三个数据分析。每个都能点开看完整过程，代码在 GitHub 上。',
 atlasTitle: '本科时做的一些东西', atlasSub: '城乡规划专业的课程研究和竞赛作品，点图可以看大图。',
 honTitle: '奖项和证书', honSub: '点证书可以看原件。', aboutTitle: '规划转数据，现在在利兹', skillsT: '技能', expT: '教育和实习经历',
 ctTitle: '有合适的实习，欢迎找我聊', ctSub: '数据分析 / AI 应用开发（Agent、RAG）实习，随时可以到岗，能实习 6 个月，城市不限。',
 design: '我的做法', caseOpen: '看完整过程 ↗', tabG: '截图', tabA: '流程和数字', bg: '为什么做', ch: '难在哪', steps: '怎么做的', arch: '流程', shots: '截图',
 mRole: '类型', mStack: '主要技术', mOut: '结果', ctaWork: '看项目 →', ctaResume: '一页简历' });
Object.assign(UI.en, { capKicker: 'STACK · what I use', capTags: '<b>Start any time · 6 months</b> Agents · RAG · SQL / Python · GIS',
 workTitle: 'Internship and projects', workSub: 'First, my China Telecom internship. After that, seven things I built myself: four AI apps and three analytics projects. Each opens into the full write-up; code is on GitHub.',
 atlasTitle: 'Some undergraduate work', atlasSub: 'Coursework and competition entries from my planning degree. Click a picture to enlarge it.',
 honTitle: 'Awards and certificates', honSub: 'Click a certificate to see the original.', aboutTitle: 'From planning to data, now at Leeds',
 ctTitle: 'If you have an internship, let\'s talk', ctSub: 'Data analysis / AI application (agent, RAG) internships. I can start any time, stay six months, and work in any city.',
 design: 'MY CALL', caseOpen: 'Full write-up ↗', tabG: 'Screens', tabA: 'Flow & numbers', bg: 'Why', ch: 'What was hard', steps: 'How', arch: 'Flow', ctaWork: 'See projects →', ctaResume: 'One-page CV' });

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
function workCard(w) {
 const k = 'w-' + w.id, g = w.shots ? gal(k, w.shots) : null;
 const gallery = !g ? `<pre class="term">${TERM}</pre>` :
  `<button class="stage${/\.png$/.test(g[0][0]) && !/_ui/.test(g[0][0]) ? ' ct' : ''}" data-open="${k}" data-k="0"><img loading="lazy" src="assets/${g[0][0]}" alt="${esc(g[0][1])}"><span class="ov"><span>${esc(g[0][1])}</span><em>${T('zoom')}</em></span></button>
   ${g.length > 1 ? `<div class="th">${g.map((s, j) => `<button data-t="${j}" aria-current="${j === 0}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt=""><span>${j + 1}/${g.length}</span></button>`).join('')}</div>` : ''}`;
 return `<article class="wk rv" data-grp="${w.group}" data-k="${k}">
  <div><div class="meta">${esc(L(w, 'domain'))} · ${w.num}</div><h3>${esc(L(w, 'title'))}</h3><p class="sum">${esc(L(w, 'question'))}</p>
   <div class="ms"><div><span>${T('mRole')}</span><b>${esc(L(w, 'role'))}</b></div><div><span>${T('mStack')}</span><b>${esc(w.chips.slice(0, 3).join(' · '))}</b></div><div><span>${T('mOut')}</span><b>${esc(L(w, 'out'))}</b></div></div>
   <div class="dc"><span>${T('design')}</span><p>${esc(L(w, 'design'))}</p></div>
   <ul class="hls">${w.hl.map(h => `<li>${esc(en() ? h[1] : h[0])}</li>`).join('')}</ul>
   <div class="big">${w.metrics.slice(0, 2).map(m => `<div><b class="cnt">${esc(m[0])}</b><small>${esc(en() ? m[2] : m[1])}</small></div>`).join('')}</div>
   <div class="acts"><button class="ab" data-case="${w.id}">${T('caseOpen')}</button>${w.demo ? `<a class="ab t" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab g" href="${GH + w.repo}" target="_blank" rel="noopener">GitHub ↗</a></div></div>
  <div><div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="g">${T('tabG')}</button><button role="tab" aria-selected="false" data-tab="a">${T('tabA')}</button></div>
   <div class="pane" data-pane="g">${gallery}</div>
   <div class="pane" data-pane="a" hidden>${pipe(w)}${w.term ? `<pre class="term" style="margin-top:12px">${TERM}</pre>` : ''}<table class="mtab">${w.metrics.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(en() ? m[2] : m[1])}</td></tr>`).join('')}<tr><td>✓</td><td>${esc(L(w, 'status'))}</td></tr></table><div class="chips">${w.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div></div></div>
 </article>`;
}
const I = S.internship;
function telCard() {
 const k = 'tel';
 return `<article class="wk rv tel" data-k="${k}">
  <div><div class="meta">${en() ? 'AI DATA ANALYST INTERN · CHINA TELECOM' : 'AI 数据分析实习 · 中国电信'} · ${esc(L(I, 'date'))}</div><h3>${en() ? 'China Telecom: user segmentation, churn analysis and an AI coach' : '中国电信实习：用户分层、离网分析和 AI 陪练'}</h3>
   <p class="sum">${en() ? 'Three months, three pieces of work: picking who to market to among ten million subscribers, finding out why people leave, and an LLM sparring partner for sales training.' : '三个月做了三件事：从千万级存量用户里挑出值得营销的人，查清楚用户为什么离网，再帮营销培训做了一个大模型陪练。'}</p>
   <div class="ms"><div><span>${T('mRole')}</span><b>${en() ? 'Internship · analytics' : '实习 · 数据分析'}</b></div><div><span>${T('mStack')}</span><b>SQL · pandas · TeleAgent RAG</b></div><div><span>${T('mOut')}</span><b>${en() ? 'Lists · monthly reports · corpus' : '营销名单、月度报告、训练语料'}</b></div></div>
   <div class="dc"><span>${T('design')}</span><p>${en() ? 'Turn scattered signals into one rule-based score or label the business can check line by line, before any model.' : '先用规则把好几张表的数据拼成评分和标签，业务那边能逐条看懂每个人为什么被选中，然后才考虑上模型。'}</p></div>
   <ul class="hls">${I.cases.map(c => `<li>${esc(L(c, 'title'))}</li>`).join('')}</ul>
   <div class="acts"><button class="ab" data-case="tel">${T('caseOpen')}</button></div></div>
  <div><div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="g">${en() ? 'Three deliveries' : '三件事'}</button><button role="tab" aria-selected="false" data-tab="a">${T('tabA')}</button></div>
   <div class="pane" data-pane="g"><div class="tcs">${I.cases.map((c, i) => `<div class="tc"><span class="meta">0${i + 1} · ${c.tag}</span><b>${esc(L(c, 'title'))}</b><p>${esc(L(c, 'one'))}</p></div>`).join('')}</div></div>
   <div class="pane" data-pane="a" hidden>${pipe({ stages: [['多源数据接入', 'ingest'], ['SQL 跨表关联', 'join'], ['特征与指标', 'features'], ['规则引擎', 'rules'], ['分层 / 归因', 'score'], ['知识库 + RAG', 'RAG'], ['名单与报告', 'deliver']] })}<div class="chips">${['SQL', 'pandas', 'Funnel', 'Rule engine', 'Churn attribution', 'TeleAgent', 'RAG', 'Prompt'].map(c => `<span>${c}</span>`).join('')}</div></div></div>
 </article>`;
}
function renderWork() {
 $('workList').innerHTML = telCard() + S.work.map(workCard).join('');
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

function renderAll() { renderStatic(); renderCaps(); renderTimeline(); renderWork(); renderAtlas(); renderHonors(); renderAbout(); renderResume(); observe(); }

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
$('theme').onclick = () => { const d = root.dataset.theme === 'light' ? 'dark' : 'light'; root.dataset.theme = d; try { localStorage.setItem('sc-theme', d); } catch (e) {} };
addEventListener('scroll', () => $('hdr').classList.toggle('sc', scrollY > 10), { passive: true });
const links = [...document.querySelectorAll('.nav a')];
const nio = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['work', 'atlas', 'honors', 'about'].forEach(id => nio.observe($(id)));
renderAll();
})();
