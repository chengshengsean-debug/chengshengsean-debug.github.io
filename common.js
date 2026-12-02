/* Shared by the home page and the project pages: flow diagrams and the MiniClaw terminal transcript. */
(() => {
const N = (t, c = '') => `<span class="nd ${c}">${t}</span>`, A = '<span class="ar">→</span>', BR = '<span class="br"></span>';
const DIAG = {
 gis: N('两江廊道 ∩ 主城九区') + A + N('EPSG:4544 · 30 m') + BR + N('DEM → slope / elev') + N('CLCD') + N('EDT to water') + N('NDVI') + N('R factor') + N('hazard rings') + BR + N('reclass 1–5') + A + N('Σ C·W') + A + N('Jenks ×5', 'g') + BR + N('Dirichlet ×300', 'o') + A + N('pixel stability') + N('direction flip', 'o') + A + N('83% pixels change'),
 tutor: N('question') + A + N('personalize_opener') + A + N('router') + A + N('retrieve') + A + N('evidence_check') + BR + N('sufficient', 'g') + A + N('cite answer', 'g') + BR + N('insufficient', 'o') + A + N('query_rewrite', 'o') + A + N('retrieve ×2') + A + N('refuse', 'o') + BR + N('learner_update') + A + N('CoursePack · taxonomy · rubric · bank'),
 miniclaw: N('REPL') + A + N('CommandRouter') + A + N('AgentLoop') + A + N('ContextBuilder') + A + N('SSE stream') + BR + N('PermissionPolicy') + A + N('ALLOW', 'g') + N('ASK', 'o') + N('DENY', 'o') + A + N('ToolExecutor') + A + N('sandbox copy') + A + N('/apply', 'g') + BR + N('Session · Checkpoint · EventStore · Trace'),
 mcp: N('Vue 3') + A + N('FastAPI /chat') + A + N('LangGraph ReAct') + A + N('Qwen') + BR + N('servers_config.json') + A + N('weather') + N('file-write') + N('amap') + BR + N('thread_id = session_id') + A + N('lock per session', 'g'),
 rag: N('upload') + A + N('sniff') + A + N('parse') + A + N('sentence chunks') + A + N('embed ×2') + BR + N('cloud 1024-d') + N('local 512-d', 'g') + A + N('Milvus') + BR + N('query') + A + N('retrieve') + A + N('cos ≥ τ ?') + A + N('cite', 'g') + N('notice', 'o'),
 ab: N('SRM χ²') + A + N('z + Newcombe') + A + N('bootstrap ×5000') + A + N('Mann-Whitney U') + A + N('power / MDE') + A + N('no ship', 'o'),
 ins: N('metadata') + A + N('20% hold-out') + A + N('in-fold TE') + A + N('16 features') + A + N('10-fold XGBoost') + A + N('calibrate') + A + N('AUC 0.627', 'g') + BR + N('SMOTE before CV', 'o') + A + N('AUC 0.855 (leak)', 'o'),
 yelp: N('3.5 GB') + A + N('chunked read') + A + N('exact stats') + N('10% sample') + A + N('log-odds · VADER') + A + N('5 angles', 'g')
};
const TERM = `<span class="c">$ pytest -q</span>
516 passed, 1 skipped in 7.42s
<span class="c">$ python -m miniclaw.evals.cli run core.json</span>
<span class="g">10/10 cases passed</span>
<span class="c">$ python examples/full_agent_flow.py --fake</span>
skill loaded: <span class="p">release-notes-writer</span>
plan tasks: 3 · delegation: completed
high-risk command denied: <span class="o">yes</span>
source unchanged before apply: <span class="g">yes</span>
applied artifacts: notes.txt · trace written
<span class="c">$ python examples/resumable_project_agent.py</span>
simulated restart
reused completed tool execution: <span class="g">yes</span>`;

window.DIAG = DIAG; window.TERM = TERM;
})();
