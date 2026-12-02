(() => {
const S = window.SITE, root = document.documentElement;
const GH = S.profile.github + '/';
let lang = root.dataset.lang === 'en' ? 'en' : 'zh';
const L = (o, k) => o[k + (lang === 'en' ? 'En' : 'Zh')] ?? o[k + 'Zh'] ?? '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const UI = {
  zh: { brand: '盛成 · Sheng Cheng', navWork: '精选项目', navIntern: '实习交付', navAtlas: '空间分析', navHonors: '荣誉资质', navAbout: '关于我',
    resume: '一页简历', ctaWork: '浏览精选项目 →', ctaResume: '查看一页简历', name: '盛成 · Sheng Cheng',
    tlKicker: 'EDUCATION & PATH', tlSummary: '城乡规划本科（前 5%）→ 规划院空间数据实习 → 中国电信 AI 数据分析 → 利兹大学城市数据科学与分析硕士。', tlHint: '悬停或聚焦节点可预览，点击跳到对应板块。',
    workKicker: 'SELECTED WORK', workTitle: '从指标定义到 Agent 交付', fAll: '全部', fAi: 'AI 应用', fData: '数据分析',
    internKicker: 'INTERNSHIP DELIVERY', internTitle: '运营商数据与大模型应用落地',
    atlasKicker: 'SPATIAL DATA ATLAS', atlasTitle: '空间数据分析与规划研究（本科）',
    honKicker: 'HONOURS & CREDENTIALS', honTitle: '竞赛荣誉、学业资质与领导力', hAll: '全部', hComp: '竞赛', hAcad: '学业', hLead: '领导力',
    aboutKicker: 'ABOUT & ROADMAP', aboutTitle: '从城市规划，走向数据与 AI 应用', meTag: '城乡规划 ’25 → Leeds 城市数据科学 ’27', skillsT: '技能矩阵', expT: '教育与实习',
    ctTitle: '立即到岗，可实习 6 个月，城市不限。', ctSub: '数据分析 / AI 数据分析 / AI 应用开发（Agent · RAG）实习', copy: '复制邮箱', copied: '已复制 ✓', printPdf: '打印 / 导出 PDF', backTop: '回到顶部 ↑',
    caseOpen: '项目详情', demo: '在线 Demo ↗', code: '代码 ↗', bg: '业务背景', ch: '技术挑战', steps: '关键实现', arch: '架构 / 流程', shots: '截图', fig: 'fig', zoom: '点击放大', termTab: 'terminal · offline' },
  en: { brand: 'Sheng Cheng · 盛成', navWork: 'Work', navIntern: 'Internship', navAtlas: 'Spatial', navHonors: 'Honours', navAbout: 'About',
    resume: 'One-page CV', ctaWork: 'Browse selected work →', ctaResume: 'View one-page CV', name: 'Sheng Cheng · 盛成',
    tlKicker: 'EDUCATION & PATH', tlSummary: 'Urban planning BEng (top 5%) → planning-institute spatial data internships → China Telecom AI data analyst → MSc Urban Data Science at Leeds.', tlHint: 'Hover or focus a node to preview; click to jump to the section.',
    workKicker: 'SELECTED WORK', workTitle: 'From metric definitions to shipped agents', fAll: 'All', fAi: 'AI apps', fData: 'Data analytics',
    internKicker: 'INTERNSHIP DELIVERY', internTitle: 'Telecom data and LLM applications in production',
    atlasKicker: 'SPATIAL DATA ATLAS', atlasTitle: 'Spatial analysis & planning research (undergraduate)',
    honKicker: 'HONOURS & CREDENTIALS', honTitle: 'Competitions, academics and leadership', hAll: 'All', hComp: 'Competitions', hAcad: 'Academic', hLead: 'Leadership',
    aboutKicker: 'ABOUT & ROADMAP', aboutTitle: 'From urban planning to data and AI applications', meTag: 'Urban Planning ’25 → Leeds Urban Data Science ’27', skillsT: 'Skills matrix', expT: 'Education & internships',
    ctTitle: 'Available now · 6-month internship · any city.', ctSub: 'Data analytics / AI data analysis / AI application (agent · RAG) internships', copy: 'Copy email', copied: 'Copied ✓', printPdf: 'Print / PDF', backTop: 'Back to top ↑',
    caseOpen: 'Case study', demo: 'Live demo ↗', code: 'Code ↗', bg: 'Context', ch: 'Challenge', steps: 'What I built', arch: 'Architecture / flow', shots: 'Screenshots', fig: 'fig', zoom: 'click to zoom', termTab: 'terminal · offline' }
};
const T = k => UI[lang][k] || k;

/* ---------- diagrams ---------- */
const N = (t, c = '') => `<span class="nd ${c}">${t}</span>`, A = '<span class="ar">→</span>', BR = '<span class="br"></span>';
const DIAG = {
  tutor: N('question') + A + N('personalize_opener') + A + N('router') + A + N('retrieve') + A + N('evidence_check') + BR + N('sufficient', 'g') + A + N('cite answer', 'g') + BR + N('insufficient', 'o') + A + N('query_rewrite', 'o') + A + N('retrieve ×2') + A + N('still weak', 'o') + A + N('refuse', 'o') + BR + N('learner_update') + A + N('CoursePack: taxonomy · rubric · bank · milestones'),
  miniclaw: N('REPL') + A + N('CommandRouter') + A + N('AgentLoop (state machine)') + A + N('ContextBuilder') + A + N('ModelProvider.stream · SSE') + BR + N('PermissionPolicy') + A + N('ALLOW', 'g') + N('ASK', 'o') + N('DENY', 'o') + A + N('ToolExecutor') + A + N('Sandbox copy') + A + N('/apply → atomic write', 'g') + BR + N('Session · Checkpoint · EventStore · Trace'),
  mcp: N('Vue 3 chat') + A + N('FastAPI /chat') + A + N('LangGraph ReAct') + A + N('Qwen') + BR + N('servers_config.json') + A + N('weather MCP') + N('file-write MCP') + N('amap MCP') + BR + N('thread_id = session_id') + A + N('lock per session', 'g'),
  rag: N('upload') + A + N('sniff by content') + A + N('parse PDF/DOCX/CSV/TXT') + A + N('sentence chunking') + A + N('embed ×2') + BR + N('cloud 1024-d') + N('local 512-d', 'g') + A + N('Milvus') + BR + N('query') + A + N('retrieve') + A + N('cosine ≥ τ ?') + A + N('cite answer', 'g') + N('general + notice', 'o'),
  ab: N('SRM χ²') + A + N('two-prop z + Newcombe') + A + N('bootstrap ×5000') + A + N('Mann-Whitney U') + A + N('power / MDE') + A + N('decision: no ship', 'o'),
  ins: N('metadata table') + A + N('20% hold-out (frozen)') + A + N('in-fold target encoding') + A + N('feature filter → 16') + A + N('10-fold XGBoost') + A + N('calibration') + A + N('AUC 0.627 · lift 2.0×', 'g') + BR + N('SMOTE before CV', 'o') + A + N('AUC 0.855 (leak)', 'o'),
  yelp: N('3.5 GB JSON') + A + N('chunked read') + A + N('exact counts') + N('10% seeded sample') + A + N('log-odds · VADER · bigrams') + A + N('5 business angles', 'g')
};
const TERM = `<span class="c">$ pytest -q</span>
516 passed, 1 skipped in 7.42s
<span class="c">$ python -m miniclaw.evals.cli run tests/fixtures/evals/core.json</span>
<span class="g">10/10 cases passed</span>
<span class="c">$ python examples/full_agent_flow.py --fake</span>
skill loaded: <span class="p">release-notes-writer</span>
plan tasks: 3
delegation: completed
high-risk command denied: <span class="o">yes</span>
source unchanged before apply: <span class="g">yes</span>
applied artifacts: notes.txt
trace written: yes
<span class="c">$ python examples/resumable_project_agent.py</span>
simulated restart
reused completed tool execution: <span class="g">yes</span>`;

/* ---------- galleries ---------- */
const G = {};
const shotSet = (key, arr) => { G[key] = arr.map(s => [s[0], lang === 'en' ? (s[2] || s[1]) : s[1]]); return G[key]; };

function renderStatic() {
  root.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-i]').forEach(el => {
    const k = el.dataset.i;
    if (k === 'avail') el.textContent = L(S.profile, 'availability');
    else if (k === 'lead') el.textContent = L(S.profile, 'lead');
    else if (k === 'cred') el.textContent = L(S.profile, 'cred');
    else el.textContent = T(k);
  });
  document.getElementById('lang').textContent = lang === 'en' ? '中' : 'EN';
  document.getElementById('headline').innerHTML = (lang === 'en' ? S.profile.headlineEn : S.profile.headlineZh).join('<br>');
  document.getElementById('ghLink').href = S.profile.github;
  document.getElementById('contactRow').innerHTML = `<a href="mailto:${S.profile.email}">mail <b>${S.profile.email}</b></a><span>tel <b>${S.profile.phone}</b></span><a href="${S.profile.github}" target="_blank" rel="noopener">github <b>${S.profile.githubHandle}</b></a>`;
  document.title = lang === 'en' ? 'Sheng Cheng · 盛成 | Data Analytics & AI Agent Engineering' : '盛成 · Sheng Cheng | 数据分析与 AI Agent 应用开发';
}

function renderPillars() {
  document.getElementById('pillars').innerHTML = S.pillars.map(p => `<div class="pl"><b>${esc(lang === 'en' && p.vEn ? p.vEn : p.v)}</b><span>${esc(L(p, ''))}</span></div>`).join('');
}
// pillars use plain zh/en keys
S.pillars.forEach(p => { p.Zh = p.zh; p.En = p.en; });

function renderTimeline() {
  document.getElementById('timeline').innerHTML = S.timeline.map(t => `<div class="tn ${t.side}"><span class="d">${esc(L(t, 'date'))}</span>
   <b tabindex="0" role="link" data-href="${t.href}">${esc(L(t, 'title'))}</b><p>${esc(L(t, 'note'))}</p>
   <div class="pv"><img src="${t.img}" alt="" loading="lazy"><span>${esc(L(t, 'note'))}</span></div></div>`).join('');
}

let workFilter = 'all';
function renderWork() {
  document.getElementById('workFilter').innerHTML = [['all', 'fAll'], ['ai', 'fAi'], ['data', 'fData']].map(([v, k]) => `<button data-wf="${v}" aria-pressed="${workFilter === v}">${T(k)}</button>`).join('');
  document.getElementById('workList').innerHTML = S.work.map(w => {
    const fig = w.term
      ? `<div class="fig"><div class="ftab"><span>${T('termTab')}</span><span>FakeModel / ScriptedModel</span></div><pre class="term">${TERM}</pre></div>`
      : (() => { const g = shotSet('w-' + w.id, w.shots); return `<div class="fig gal" data-g="w-${w.id}"><div class="ftab"><span>${T('fig')}.${w.num}</span><span>${T('zoom')}</span></div>
        <button class="shot${/\.png$/.test(g[0][0]) && !/_ui/.test(g[0][0]) ? ' ct' : ''}" data-open="w-${w.id}" data-k="0"><img loading="lazy" src="assets/${g[0][0]}" alt="${esc(g[0][1])}"></button>
        <div class="cap">${esc(g[0][1])}</div>
        ${g.length > 1 ? `<div class="strip">${g.map((s, j) => `<button data-t="${j}" aria-current="${j === 0}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt=""></button>`).join('')}</div>` : ''}</div>`; })();
    return `<article class="wk" data-grp="${w.group}" ${workFilter !== 'all' && workFilter !== w.group ? 'hidden' : ''}>
     <div><div class="wt"><span class="n">${w.num}</span><span class="kk">${esc(L(w, 'domain'))}</span></div>
      <h3>${esc(L(w, 'title'))}</h3><p class="q">${esc(L(w, 'question'))}</p><p class="st">✓ ${esc(L(w, 'status'))}</p>
      <div class="mt">${w.metrics.map(m => `<div><b>${esc(m[0])}</b><span>${esc(lang === 'en' ? m[2] : m[1])}</span></div>`).join('')}</div>
      <div class="chips">${w.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div>
      <div class="acts"><button class="ab p" data-case="${w.id}">${T('caseOpen')}</button>${w.demo ? `<a class="ab o" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab" href="${GH + w.repo}" target="_blank" rel="noopener">${T('code')}</a></div></div>
     ${fig}</article>`;
  }).join('');
}

function renderIntern() {
  const I = S.internship;
  document.getElementById('orgName').textContent = L(I, 'org');
  document.getElementById('orgDate').textContent = L(I, 'date');
  document.getElementById('internCases').innerHTML = I.cases.map(c => `<article class="cs gp"><span class="kk">${c.tag}</span><h4>${esc(L(c, 'title'))}</h4><p class="one">${esc(L(c, 'one'))}</p>
    <ol>${(lang === 'en' ? c.ptsEn : c.ptsZh).map(p => `<li>${esc(p)}</li>`).join('')}</ol></article>`).join('');
}

function renderAtlas() {
  document.getElementById('atlasGrid').innerHTML = S.atlas.map((a, i) => {
    const key = 'a' + i; if (a.imgs.length) shotSet(key, a.imgs);
    return `<article class="at"><div class="ab2"><span class="kk">${a.tag}</span><h3>${esc(L(a, 'title'))}</h3><p>${esc(L(a, 'body'))}</p></div>
     ${a.imgs.length ? `<div class="ims${/board/.test(a.imgs[0][0]) ? ' boards' : ''}">${G[key].map((m, j) => `<button data-open="${key}" data-k="${j}" aria-label="${esc(m[1])}"><img loading="lazy" src="assets/${m[0]}" alt="${esc(m[1])}"></button>`).join('')}</div>` : ''}</article>`;
  }).join('');
}

let honFilter = 'all';
function renderHonors() {
  document.getElementById('honFilter').innerHTML = [['all', 'hAll'], ['comp', 'hComp'], ['acad', 'hAcad'], ['lead', 'hLead']].map(([v, k]) => `<button data-hf="${v}" aria-pressed="${honFilter === v}">${T(k)}</button>`).join('');
  const certs = S.honors.filter(h => h.img); shotSet('cert', certs.map(h => [h.img, h.titleZh, h.titleEn]));
  document.getElementById('honGrid').innerHTML = S.honors.map(h => {
    const ci = certs.indexOf(h);
    return `<article class="hc" data-cat="${h.cat}" ${honFilter !== 'all' && honFilter !== h.cat ? 'hidden' : ''}>
     ${h.img ? `<button class="im" data-open="cert" data-k="${ci}" aria-label="${esc(L(h, 'title'))}"><img loading="lazy" src="assets/${h.img}" alt=""></button>` : ''}
     <div class="tx"><span class="lv${h.cat === 'comp' ? ' o' : ''}">${esc(L(h, 'level'))}</span><h4>${esc(L(h, 'title'))}</h4><small>${esc(L(h, 'meta'))}</small></div></article>`;
  }).join('');
}

function renderAbout() {
  const A = S.about;
  document.getElementById('bio').innerHTML = (lang === 'en' ? A.bioEn : A.bioZh).map(p => `<p>${esc(p)}</p>`).join('');
  document.getElementById('skills').innerHTML = A.skills.map(s => `<div class="sk"><dt>${esc(lang === 'en' ? s[1] : s[0])}</dt><dd>${esc(s[2])}</dd></div>`).join('');
  document.getElementById('exp').innerHTML = A.exp.map(e => `<li><span class="d">${esc(L(e, 'date'))}</span><div><b>${esc(L(e, 'title'))}</b><small>${esc(L(e, 'note'))}</small></div></li>`).join('');
  document.getElementById('ctLinks').innerHTML = `<span>${S.profile.email}</span><button id="copyMail">${T('copy')}</button><span>${S.profile.phone}</span><a href="${S.profile.github}" target="_blank" rel="noopener">GitHub ↗</a>`;
}

function renderResume() {
  const P = S.profile, en = lang === 'en';
  const sec = (t, h) => `<h2>${t}</h2>${h}`;
  const item = (a, b, ul) => `<div class="ri"><b>${esc(a)}</b><span>${esc(b)}</span></div>${ul ? `<ul>${ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
  const pick = ids => S.work.filter(w => ids.includes(w.id));
  document.getElementById('resumeSheet').innerHTML = `<div class="rs">
   <div class="rh"><div><h1>${en ? 'Sheng Cheng 盛成' : '盛成 Sheng Cheng'}</h1><div>${en ? 'Data Analytics / AI Application Engineering · available now · 6 months · any city' : '求职意向：数据分析 / AI 应用开发 · 立即到岗 · 可实习 6 个月 · 全国可到岗'}</div></div>
   <small>${P.phone} · ${P.email}<br>${P.github.replace('https://', '')}</small></div>
   ${sec(en ? 'Education' : '教育背景', item(en ? 'University of Leeds · MSc Urban Data Science & Analytics (QS #77)' : '利兹大学 · 城市数据科学与分析（硕士，QS 世界第 77）', '2026.09 – 2027.09') + item(en ? 'Anhui Jianzhu University · BEng Urban Planning · top 5% GPA · Provincial Outstanding Graduate' : '安徽建筑大学 · 城乡规划（本科）· GPA 前 5% · 安徽省优秀毕业生', '2020.09 – 2025.06'))}
   ${sec(en ? 'Internship' : '实习经历', item(L(S.internship, 'org'), L(S.internship, 'date'), S.internship.cases.map(c => `${L(c, 'title')}：${L(c, 'one')}`)) +
      item(en ? 'Anhui Urban & Rural Planning Institute · Data intern' : '安徽省城乡规划设计研究院 · 数据分析', '2024.10 – 2024.12', [en ? '5,000+ drone images cleaned and structured into a cm-level 3D model; 300+ heritage sites in a searchable database.' : '5000+ 张无人机影像采集、清洗与结构化，构建厘米级三维实景模型；整合 300+ 文保单位属性数据，搭建可检索数据库。']) +
      item(en ? 'Chizhou Planning & Survey Institute · Data intern' : '池州市规划勘察设计研究总院 · 数据分析', '2022.07 – 2022.09', [en ? 'ArcGIS ETL and QA of land-survey parcels for three districts; 10 change maps; accessibility-based spatial assessment.' : 'ArcGIS 对三区二调 / 三调数据做 ETL 与图斑核查，产出 10 幅变化专题图；构建人口密度、服务半径、交通可达性空间评估模型。']))}
   ${sec(en ? 'Projects' : '项目经历', pick(['tutor', 'miniclaw', 'mcp', 'rag', 'ab', 'insurance']).map(w => item(L(w, 'title'), w.repo, [L(w.case, 'one'), L(w, 'status')])).join(''))}
   ${sec(en ? 'Skills' : '技能', `<ul>${S.about.skills.map(s => `<li><b>${esc(en ? s[1] : s[0])}</b>：${esc(s[2])}</li>`).join('')}</ul>`)}
   ${sec(en ? 'Honours' : '荣誉', `<ul>${S.honors.slice(0, 3).map(h => `<li>${esc(L(h, 'title'))}（${esc(L(h, 'meta'))}）</li>`).join('')}</ul>`)}
  </div>`;
}

function renderAll() { renderStatic(); renderPillars(); renderTimeline(); renderWork(); renderIntern(); renderAtlas(); renderHonors(); renderAbout(); renderResume(); }

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(id) { lastFocus = document.activeElement; const m = document.getElementById(id); m.hidden = false; document.body.style.overflow = 'hidden'; m.querySelector('[data-close]')?.focus(); }
function closeModal(m) { m.hidden = true; if (![...document.querySelectorAll('.modal')].some(x => !x.hidden)) document.body.style.overflow = ''; lastFocus?.focus?.(); }

function openCase(id) {
  const w = S.work.find(x => x.id === id), c = w.case;
  document.getElementById('caseTag').textContent = `${w.num} · ${L(w, 'domain')}`;
  document.getElementById('caseTitle').textContent = L(w, 'title');
  const g = w.shots ? shotSet('w-' + w.id, w.shots) : null;
  document.getElementById('caseBody').innerHTML = `<p class="q">${esc(L(c, 'one'))}</p>
   <div class="cgrid"><div class="cbox"><h4>${T('bg')}</h4><p>${esc(L(c, 'bg'))}</p></div><div class="cbox"><h4>${T('ch')}</h4><p>${esc(L(c, 'ch'))}</p></div></div>
   <h4 class="sub">${T('arch')}</h4><div class="dg">${DIAG[w.diagram] || ''}</div>
   <h4 class="sub">${T('steps')}</h4><ol class="steps">${(lang === 'en' ? c.stepsEn : c.stepsZh).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
   <div class="mt">${w.metrics.map(m => `<div><b>${esc(m[0])}</b><span>${esc(lang === 'en' ? m[2] : m[1])}</span></div>`).join('')}</div>
   ${g ? `<h4 class="sub">${T('shots')}</h4><div class="mshots">${g.map((s, j) => `<button data-open="w-${w.id}" data-k="${j}" aria-label="${esc(s[1])}"><img loading="lazy" src="assets/${s[0]}" alt="${esc(s[1])}"></button>`).join('')}</div>` : `<pre class="term">${TERM}</pre>`}
   <p class="bound">${esc(L(c, 'boundary'))}</p>
   <div class="acts" style="margin-top:14px">${w.demo ? `<a class="ab o" href="${w.demo}" target="_blank" rel="noopener">${T('demo')}</a>` : ''}<a class="ab" href="${GH + w.repo}" target="_blank" rel="noopener">github.com/chengshengsean-debug/${w.repo} ↗</a></div>`;
  openModal('caseModal');
}

let cur = null, ci = 0;
function showLb() { const s = G[cur][ci]; document.getElementById('lbImg').src = 'assets/' + s[0]; document.getElementById('lbImg').alt = s[1]; document.getElementById('lbCap').textContent = (G[cur].length > 1 ? `${ci + 1} / ${G[cur].length} · ` : '') + s[1]; }
function openLb(key, k) { cur = key; ci = k; showLb(); openModal('lb'); }
const step = d => { ci = (ci + d + G[cur].length) % G[cur].length; showLb(); };

function printResume() { renderResume(); if (document.getElementById('resumeModal').hidden) openModal('resumeModal'); document.body.classList.add('printing'); try { window.print(); } catch (e) {} setTimeout(() => document.body.classList.remove('printing'), 500); }

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const strip = t.closest('[data-t]');
  if (strip) { const fig = strip.closest('.gal'), g = G[fig.dataset.g], j = +strip.dataset.t, sh = fig.querySelector('.shot'); sh.dataset.k = j; sh.querySelector('img').src = 'assets/' + g[j][0]; sh.querySelector('img').alt = g[j][1]; fig.querySelector('.cap').textContent = g[j][1]; fig.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-current', b === strip)); return; }
  const op = t.closest('[data-open]'); if (op) { openLb(op.dataset.open, +op.dataset.k); return; }
  const cs = t.closest('[data-case]'); if (cs) { openCase(cs.dataset.case); return; }
  const wf = t.closest('[data-wf]'); if (wf) { workFilter = wf.dataset.wf; renderWork(); return; }
  const hf = t.closest('[data-hf]'); if (hf) { honFilter = hf.dataset.hf; renderHonors(); return; }
  const tl = t.closest('.tn b'); if (tl) { document.querySelector(tl.dataset.href)?.scrollIntoView({ behavior: 'smooth' }); return; }
  if (t.closest('[data-close]')) { closeModal(t.closest('.modal')); return; }
  if (t.classList.contains('modal')) { closeModal(t); return; }
  if (t.closest('#resumeBtn,#resumeBtn2,#resumeBtn3')) { renderResume(); openModal('resumeModal'); return; }
  if (t.closest('#printResume,#printBtn')) { printResume(); return; }
  if (t.closest('#copyMail')) { const b = t.closest('#copyMail'); navigator.clipboard?.writeText(S.profile.email).then(() => b.textContent = T('copied'), () => b.textContent = S.profile.email); return; }
});
document.addEventListener('keydown', e => {
  const open = [...document.querySelectorAll('.modal')].filter(m => !m.hidden).pop();
  if (e.key === 'Enter' && e.target.matches('.tn b')) e.target.click();
  if (!open) return;
  if (e.key === 'Escape') closeModal(open);
  if (open.id === 'lb' && e.key === 'ArrowLeft') step(-1);
  if (open.id === 'lb' && e.key === 'ArrowRight') step(1);
});
document.getElementById('lbPrev').onclick = () => step(-1);
document.getElementById('lbNext').onclick = () => step(1);
document.getElementById('lang').onclick = () => { lang = lang === 'en' ? 'zh' : 'en'; root.dataset.lang = lang; try { localStorage.setItem('sc-lang', lang); } catch (e) {} renderAll(); };
document.getElementById('theme').onclick = () => { const d = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = d; try { localStorage.setItem('sc-theme', d); } catch (e) {} };

/* active nav */
const links = [...document.querySelectorAll('.nav a')];
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
['work', 'internship', 'atlas', 'honors', 'about'].forEach(id => io.observe(document.getElementById(id)));

renderAll();
})();
