/* Portfolio content. Every number here comes from a repo README, a test run, the CV, or a certificate. */
window.SITE = {
  profile: {
    nameZh: "盛成", nameEn: "Sheng Cheng",
    email: "chengsheng.sean@gmail.com", phone: "+86 136 9677 0683",
    github: "https://github.com/chengshengsean-debug", githubHandle: "@chengshengsean-debug",
    availabilityZh: "OPEN TO INTERNSHIP · 数据分析 / AI 应用开发 · 立即到岗 · 可实习 6 个月 · 全国可到岗",
    availabilityEn: "OPEN TO INTERNSHIP · Data Analytics / AI Engineering · Available now · 6 months · Any city in China",
    headlineZh: ["让数据回答业务问题，", "让 Agent 在真实约束下", "<em>可测试、可审计、可恢复</em>。"],
    headlineEn: ["Data that answers business questions,", "agents that stay", "<em>testable, auditable and recoverable</em>."],
    leadZh: "利兹大学城市数据科学与分析硕士在读，城乡规划背景转数据。做过运营商千万级存量用户的价值分层与流失归因，独立交付过 RAG、MCP 多工具 Agent 与零框架 Agent Harness，习惯用测试和离线评测为每个结论兜底。",
    leadEn: "MSc Urban Data Science & Analytics at Leeds, moving from urban planning into data. Built value segmentation and churn attribution on ten-million-scale telecom users, and shipped RAG, MCP multi-tool agents and a zero-framework agent harness — each backed by tests and offline evals.",
    credZh: "MSc 2027 · 利兹大学 城市数据科学与分析 · QS 世界第 77",
    credEn: "MSc 2027 · University of Leeds · Urban Data Science & Analytics · QS #77",
    portrait: "assets/portrait.jpg"
  },

  stats: [
    { v: "516", zh: "MiniClaw 自动化测试", en: "MiniClaw tests" },
    { v: "161", zh: "学习伙伴后端测试", en: "tutor backend tests" },
    { v: "90,189", zh: "A/B 实验玩家", en: "A/B test players" },
    { v: "5.26M", zh: "Yelp 评论分析", en: "Yelp reviews analysed" },
    { v: "8", zh: "个开源仓库", en: "public repos" },
    { v: "5", zh: "个在线 Demo", en: "live demos" }
  ],
  method: [
    { n: "01", zh: "定义问题与口径", en: "Frame the question", dZh: "先和业务对齐「要回答什么」，写清指标定义、时间窗与人群口径，再动数据。", dEn: "Agree on the question, then write down metric definitions, windows and cohorts before touching data." },
    { n: "02", zh: "把数据弄干净", en: "Make the data trustworthy", dZh: "缺失、异常、编码陷阱逐个排查：Yelp 的 \"None\" 字符串、车险的缺失即信号都在这一步发现。", dEn: "Hunt missing values, outliers and encoding traps — the Yelp \"None\" string and insurance missingness were caught here." },
    { n: "03", zh: "方法服务于结论", en: "Methods that fit", dZh: "按数据形态选方法，并用第二种方法交叉验证：z 检验配 Bootstrap，AUC 配留出集。", dEn: "Choose methods for the data shape and cross-check with a second one: z-test with bootstrap, AUC with a frozen hold-out." },
    { n: "04", zh: "可测试地交付", en: "Ship it testable", dZh: "Agent 与 RAG 先写离线测试和评测，再接真实模型；每个结论都标出事实边界。", dEn: "For agents and RAG, offline tests and evals come before real models; every claim states its boundary." }
  ],
  pillars: [
    { v: "516", zh: "MiniClaw 自动化测试通过", en: "MiniClaw tests passing" },
    { v: "161 + 4/4", zh: "学习伙伴后端测试 + 评估门禁", en: "Tutor backend tests + eval gate" },
    { v: "千万级", vEn: "10M-scale", zh: "运营商存量用户分析", en: "telecom users analysed" },
    { v: "90,189", zh: "名玩家 A/B 实验", en: "players in an A/B test" },
    { v: "5", zh: "个浏览器内可试玩 Demo", en: "in-browser demos" }
  ],


  caps: [
    { n: "01", c: "teal", zh: "Agent 运行时与工作流编排", en: "Agent runtime & orchestration", subZh: "核心方向 · 可测试的 Agent", subEn: "Core · testable agents",
      items: ["LangGraph StateGraph / 条件路由", "ReAct · Tool Calling", "MCP Server / Client", "Harness：沙箱 / 权限 / Checkpoint", "离线 Evals · 故障注入"] },
    { n: "02", c: "brown", zh: "RAG 与知识库", en: "RAG & knowledge bases", subZh: "可溯源 · 可降级", subEn: "Traceable · degradable",
      items: ["Milvus / Chroma", "整句切分 · Embedding 降级", "相似度阈值拦截 · 拒答", "引用溯源", "Prompt 工程 · TeleAgent"] },
    { n: "03", c: "plum", zh: "数据分析与实验", en: "Analytics & experimentation", subZh: "业务口径 · 统计推断", subEn: "Business metrics · inference",
      items: ["SQL · pandas / NumPy · R", "指标体系 · 漏斗 / 留存 / 流失", "A/B 测试 · Bootstrap · 功效 / MDE", "XGBoost · 不平衡分类 · 无泄露评估", "Tableau / Power BI"] },
    { n: "04", c: "navy", zh: "全栈与空间分析", en: "Full-stack & spatial", subZh: "工程交付 · 城市数据", subEn: "Delivery · urban data",
      items: ["FastAPI / Flask · SQLModel", "React 19 / Vue 3 · TypeScript", "Docker · GitHub Actions CI", "ArcGIS / QGIS · 核密度 · 空间自相关", "AHP 栅格叠加 · folium"] }
  ],
  timeline: [
    { side: "g", date: "2020.09", zh: "入读安徽建筑大学", en: "Joined Anhui Jianzhu Univ.", subZh: "城乡规划 · 五年制", subEn: "Urban planning (5-yr)", img: "assets/board-04.jpg", href: "#about" },
    { side: "g", date: "2022.07", zh: "池州市规划勘察设计研究总院 · 实习", en: "Chizhou Planning & Survey Institute · intern", subZh: "ArcGIS 图斑 ETL", subEn: "ArcGIS parcel ETL", img: "assets/gis-factors.jpg", href: "#about" },
    { side: "g", date: "2022.12", zh: "乡村规划竞赛 · 国二", en: "Rural planning · 2nd", subZh: "中国城市规划学会", subEn: "UPSC", img: "assets/cert-xiangcun.jpg", href: "#honors" },
    { side: "g", date: "2024.09", zh: "国土空间规划竞赛 · 国一", en: "Spatial planning · 1st", subZh: "最佳设计奖", subEn: "Best Design", img: "assets/cert-guotu.jpg", href: "#honors" },
    { side: "g", date: "2024.10", zh: "安徽省城乡规划设计研究院 · 实习", en: "Anhui Urban-Rural Planning & Design Institute · intern", subZh: "无人机影像 · 文保数据库", subEn: "Drone imagery · heritage DB", img: "assets/gis-sensitivity.jpg", href: "#about" },
    { side: "g", date: "2025.06", zh: "本科毕业 · 前 5%", en: "Graduated · top 5%", subZh: "安徽省优秀毕业生", subEn: "Provincial Outstanding Grad", img: "assets/cert-youxiu.jpg", href: "#honors" },
    { side: "m", date: "2026.07", zh: "中国电信 · AI 数据分析", en: "China Telecom · AI analyst", subZh: "价值分层 · 流失 · 陪练", subEn: "Segmentation · churn · coaching", img: "assets/tutor_insight.jpg", href: "#internship" },
    { side: "m", date: "2026.09", zh: "入读利兹大学 · 硕士", en: "MSc at Leeds", subZh: "城市数据科学与分析 · QS 77", subEn: "Urban Data Science · QS 77", img: "assets/hero-duo.jpg", href: "#about" }
  ],

  work: [
    {
      id: "tutor", num: "01", group: "ai",
      domainZh: "LANGGRAPH · RAG · FULL-STACK", domainEn: "LANGGRAPH · RAG · FULL-STACK",
      titleZh: "AI 学习伙伴：基于 RAG 与 LangGraph 的智能教学平台", titleEn: "AI Learning Companion: RAG + LangGraph Teaching Platform",
      questionZh: "如何让课程问答只在有证据时作答、证据不足时先自救再诚实拒答，并把每一次问答沉淀成可用于个性化教学的学习者状态？",
      questionEn: "How do you make a course tutor answer only with evidence, recover before refusing, and turn every turn into learner state for personalised teaching?",
      statusZh: "pytest 161 passed / 2 skipped · eval 4/4 · Docker + CI", statusEn: "pytest 161 passed / 2 skipped · eval 4/4 · Docker + CI",
      designZh: "先把「证据不足」当成一等公民：给重生成路径单独计数并设上限，用「始终无引用」的回归用例锁住；再把课程内容全部经 CoursePack 注入，引擎零课程硬编码。", designEn: "Treat insufficient evidence as a first-class path: cap regeneration with its own counter and lock it with an always-uncited regression test; inject all course content via CoursePack so the engine has zero course-specific code.",
      roleZh: "个人项目 · 全栈", roleEn: "Personal \u00b7 full-stack", outZh: "161 测试 · 4/4 评估", outEn: "161 tests \u00b7 4/4 eval",
      hl: [["LangGraph 条件路由：有据回答 / 改写重检 / 主动拒答三条路径", "LangGraph routing: cite / rewrite-and-retry / refuse"], ["修复测试替身掩盖的重生成死循环，加计数上限与回归用例", "Fixed an unbounded regeneration loop hidden by a test double"], ["CoursePack 注入课程内容，引擎零课程硬编码", "CoursePack injection: zero course code in the engine"]],
      stages: [["问题", "question"], ["路由", "router"], ["检索", "retrieve"], ["证据检查", "evidence_check"], ["改写重检", "rewrite ×2"], ["引用 / 拒答", "cite / refuse"], ["学习者更新", "learner_update"]],
      chips: ["LangGraph StateGraph", "Chroma", "FastAPI", "SQLModel", "React 19", "SSE"],
      metrics: [["161", "后端测试通过", "backend tests"], ["4/4", "QA 评估门禁", "QA eval gate"], ["14", "知识点", "topics"], ["42", "预置题", "questions"]],
      repo: "ai-agent-course-tutor", demo: "demos/tutor/",
      shots: [["demo-tutor.jpg", "在线 Demo：检索 → 证据检查 → 改写 → 拒答，右侧实时 Trace 与掌握度", "Live demo: retrieve → check → rewrite → refuse with live trace and mastery"], ["tutor_trace.jpg", "Agent Trace：证据不足 → 改写查询 → 重检索 → 主动拒答（Mock 模型）", "Agent trace: insufficient → rewrite → re-retrieve → refuse (mock model)"],
              ["tutor_insight.jpg", "讲师端教学洞察：知识点掌握度矩阵（演示数据）", "Instructor insights: topic mastery matrix (demo data)"],
              ["tutor_train.jpg", "训练闭环：按 Rubric 多维批改并更新掌握度（Mock 批改）", "Training loop: rubric grading updates mastery (mock grader)"]],
      diagram: "tutor",
      case: {
        oneZh: "一个领域无关的 LangGraph 学习引擎 + 可插拔课程包：学生端做有据问答、训练批改、项目陪练，讲师端看掌握度矩阵、薄弱点排行与里程碑漏斗。",
        oneEn: "A domain-agnostic LangGraph learning engine plus pluggable course packs: evidence-grounded Q&A, graded practice and project coaching for students; mastery matrix, weak-topic ranking and milestone funnel for instructors.",
        bgZh: "通用聊天机器人在课程场景里会编造页码、答非所问，也不会记住学生哪里薄弱；讲师则看不到全班的掌握情况。",
        bgEn: "Generic chatbots invent page numbers, drift off-topic and forget where a student is weak; instructors have no class-level view.",
        chZh: "1）证据不足时如何既不编造、也不过早放弃；2）测试替身掩盖了重生成死循环；3）新增课程不改引擎代码。",
        chEn: "1) Neither hallucinate nor give up too early when evidence is thin; 2) a test double hid an infinite regeneration loop; 3) add courses without touching engine code.",
        stepsZh: [
          "问答状态图：retrieve → evidence_check →（不足）query_rewrite → 重检索 → cite / refuse，三条路径都可单测，每个节点写入 Agent Trace 并经 SSE 推给前端。",
          "修复无界循环：模型持续输出缺引用标记的回答会触发无限重生成，而测试替身自带的前缀恰好通过审核、掩盖了缺陷。为重生成路径加独立计数与上限，并补「始终无引用」回归用例。",
          "引擎 / 课程包解耦：知识点、Rubric、题库、里程碑经 CoursePack 注入，加一门课＝放一个新目录；学习者状态区分问答接触、练习成绩、讲师修正三类可信度依据。",
          "工程配套：exclude_ids 已见题排除与自动轮换、立项向导 + 个性化清单、轻量自签 token 鉴权、Docker 部署与 GitHub Actions CI；修复依赖未锁版本导致的 70 个测试失败（sqlmodel < 0.0.25）。"
        ],
        stepsEn: [
          "Q&A state graph: retrieve → evidence_check → (insufficient) query_rewrite → re-retrieve → cite / refuse. All three paths are unit-tested; each node is written to the agent trace and streamed over SSE.",
          "Unbounded loop fix: an answer that never carries citation markers retriggered regeneration forever, and the test double's prefix happened to pass review. Added a separate counter and cap plus an always-uncited regression test.",
          "Engine / course-pack split: topics, rubric, question bank and milestones are injected via CoursePack; a new course is a new folder. Learner state separates Q&A exposure, practice scores and instructor overrides.",
          "Engineering: exclude_ids for unseen-question rotation, project wizard + personalised checklist, self-signed token auth, Docker and GitHub Actions CI; pinned sqlmodel < 0.0.25 after 70 tests broke on the latest release."
        ],
        boundaryZh: "事实边界：截图与 Demo 使用 Mock LLM / Mock Embedding 离线运行；真实环境对接火山方舟 Ark，未做线上用户规模验证。",
        boundaryEn: "Scope: screenshots and demo run offline with a mock LLM and mock embeddings; the real setup targets Volcengine Ark and has not been validated with live users."
      }
    },
    {
      id: "miniclaw", num: "02", group: "ai",
      domainZh: "ZERO-FRAMEWORK · AGENT HARNESS", domainEn: "ZERO-FRAMEWORK · AGENT HARNESS",
      titleZh: "MiniClaw：零框架终端 Agent Harness", titleEn: "MiniClaw: Zero-Framework Terminal Agent Harness",
      questionZh: "不依赖任何 Agent 框架或厂商 SDK，怎样手写一个改动可隔离、权限可审批、中断可恢复、全程可审计的 Agent 运行时？",
      questionEn: "Without any agent framework or vendor SDK, how do you hand-write a runtime whose edits are isolated, permissions approved, crashes recoverable and every step auditable?",
      statusZh: "pytest 516 passed / 1 skipped · evals 10/10 · 运行时仅依赖 httpx", statusEn: "pytest 516 passed / 1 skipped · evals 10/10 · httpx is the only runtime dependency",
      designZh: "权限按「能力声明」而不是工具名判定；改动先进沙箱副本，/apply 才原子写回；未完成的非幂等调用恢复前必须人工批准。", designEn: "Decide permissions from declared capabilities, not tool names; edits land in a sandbox copy and are written back atomically only on /apply; unfinished non-idempotent calls need human approval before replay.",
      roleZh: "个人项目 · 运行时", roleEn: "Personal \u00b7 runtime", outZh: "516 测试 · 10/10 评测", outEn: "516 tests \u00b7 10/10 evals",
      hl: [["能力声明 → ALLOW / ASK / DENY，后台任务自动收紧", "Capabilities → ALLOW / ASK / DENY; background runs tighten"], ["沙箱副本 + /apply 原子写回，源码零改动", "Sandbox copy + atomic /apply; source untouched"], ["Checkpoint 配对检测 + 幂等声明，非幂等重放需审批", "Checkpoint pairing + idempotency; approval before replay"]],
      stages: [["终端输入", "REPL"], ["状态机", "AgentLoop"], ["上下文预算", "Context"], ["SSE 流", "stream"], ["权限策略", "Policy"], ["沙箱执行", "Sandbox"], ["审批写回", "/apply"]],
      chips: ["Agent Loop", "Capability Policy", "Sandbox Diff", "Checkpoint", "SSE", "Evals"],
      metrics: [["516", "自动化测试", "tests"], ["10/10", "离线评测", "offline evals"], ["1", "运行时依赖", "runtime dep"], ["~9.8k", "行 Python", "lines of Python"]],
      repo: "miniclaw-agent-harness", demo: "demos/miniclaw/", term: true,
      shots: [["demo-claw.jpg", "在线 Demo：能力矩阵、审批弹窗、沙箱 Diff 与事件流", "Live demo: capability matrix, approval modal, sandbox diff, event store"]],
      diagram: "miniclaw",
      case: {
        oneZh: "形态类似 Claude Code 的终端通用 Agent：Agent Loop、Tool Runtime、Context 预算、Memory、Planning、Permission、Sandbox、Skills、Subagent、Scheduler、MCP 客户端、Tracing 与 Evals 全部由仓库代码实现。",
        oneEn: "A Claude-Code-style terminal agent where the loop, tool runtime, context budget, memory, planning, permissions, sandbox, skills, subagents, scheduler, MCP client, tracing and evals are all in-repo code.",
        bgZh: "重型框架封装过深、默认权限过大；直接改真实代码库或静默执行高危命令在交付场景里不可接受，也难以审计。",
        bgEn: "Heavy frameworks hide state and grant broad permissions; silently editing a real codebase or running risky commands is unacceptable and hard to audit.",
        chZh: "1）按能力而非工具名定权限；2）工具产生副作用后、结果落盘前进程中断如何恢复；3）流式输出中途失败如何重试而不重复内容。",
        chEn: "1) Permission by capability, not tool name; 2) recover when a process dies after a side effect but before the result is saved; 3) retry streaming failures without duplicating output.",
        stepsZh: [
          "显式状态机：AgentLoop 非法状态转移直接报错；httpx 直连 SSE 流，手写解码与工具调用组装，单次执行有预算上限。",
          "能力声明式权限：工具声明 filesystem / network / subprocess / secrets / risk_level，统一策略给出 ALLOW / ASK / DENY；改动只落在工作区副本，/apply 审批后临时文件原子替换写回；子 Agent 工具白名单取交集并限制委派深度；后台任务自动收紧为拒绝 ASK。",
          "Checkpoint 完整性：校验摘要 + 工具调用 / 结果配对检测未完成调用，结合幂等性声明决定恢复策略，未完成的非幂等操作必须人工审批后才允许重放。",
          "流式与日志性能：首个事件前的限流 / 超时按指数退避 + 抖动重试并遵循 Retry-After，开始输出后不再重启；事件日志改为事件 ID 与运行序号增量索引，保留重复与序号连续性校验。"
        ],
        stepsEn: [
          "Explicit state machine: illegal transitions raise; SSE is decoded by hand over httpx, tool calls are assembled manually, each run has a budget.",
          "Capability policy: tools declare filesystem / network / subprocess / secrets / risk_level, one policy returns ALLOW / ASK / DENY; edits land in a workspace copy and are atomically written back only after /apply; subagents get the intersection of tool allow-lists and a depth limit; background runs deny anything that would ASK.",
          "Checkpoint integrity: digests plus call/result pairing detect unfinished calls; idempotency declarations decide recovery, and unfinished non-idempotent calls need human approval before replay.",
          "Streaming & logs: rate-limit/timeouts before the first event retry with capped exponential backoff + jitter and honour Retry-After, never after output starts; the event log uses an incremental index on event id and run sequence while keeping duplicate and gap checks."
        ],
        boundaryZh: "事实边界：测试、评测与示例全部离线运行（FakeModel / ScriptedModel），不需要 API Key；仓库与公开的 mini-openclaw-harness 同源。",
        boundaryEn: "Scope: tests, evals and examples run fully offline with FakeModel / ScriptedModel, no API key; the code shares its origin with the public mini-openclaw-harness project."
      }
    },
    {
      id: "mcp", num: "03", group: "ai",
      domainZh: "LANGGRAPH · MCP · REACT", domainEn: "LANGGRAPH · MCP · REACT",
      titleZh: "MCP 多服务架构 ReAct 智能体", titleEn: "MCP Multi-Server ReAct Agent",
      questionZh: "如何让一个 Agent 统一接入多个异构工具服务，新增工具不改主链路，某个服务挂掉也不拖垮整体？",
      questionEn: "How can one agent plug into heterogeneous tool servers so that adding a tool never touches the main loop and one failing server never takes the agent down?",
      statusZh: "19 个离线端到端测试 · 50 并发会话隔离验证 · CI", statusEn: "19 offline end-to-end tests · isolation verified under 50 concurrent sessions · CI",
      designZh: "每个工具一个独立 MCP Server，配置注册、挂掉即跳过；用非流式调用换多步工具链稳定性，用 session_id 做 thread_id 隔离会话。", designEn: "One MCP server per tool, registered by config and skipped when down; trade streaming for multi-step stability and use session_id as thread_id for isolation.",
      roleZh: "个人项目 · 全栈", roleEn: "Personal \u00b7 full-stack", outZh: "19 测试 · 50 并发", outEn: "19 tests \u00b7 50 concurrent",
      hl: [["每个工具一个 MCP Server，新增工具零改动主链路", "One MCP server per tool; zero loop changes"], ["自研天气 / 文件服务：超时与错误转换、路径沙箱", "Custom weather & file servers with error mapping and sandbox"], ["session_id 作 thread_id，同会话加锁、跨会话并发", "session_id as thread_id; locked per session"]],
      stages: [["Vue 3", "UI"], ["FastAPI", "/chat"], ["ReAct", "LangGraph"], ["工具选择", "tool call"], ["MCP 服务", "servers"], ["观察", "observe"], ["回答", "answer"]],
      chips: ["LangGraph", "MCP", "Qwen", "FastAPI", "Vue 3", "pytest"],
      metrics: [["19", "端到端测试", "e2e tests"], ["50", "并发会话验证", "concurrent sessions"], ["3", "MCP 工具服务", "MCP servers"], ["0", "新增工具改动主链路", "loop changes per new tool"]],
      repo: "mcp-react-agent", demo: "demos/mcp-agent/",
      shots: [["demo-mcp.jpg", "在线 Demo：关停某个 MCP 服务后自动跳过、路径越界被拦截", "Live demo: a down server is skipped; path escape is blocked"], ["mcp_ui.png", "一次请求触发 get_weather_tips → write_file 两次真实 MCP 调用（离线测试模型）", "One request triggers two real MCP calls, get_weather_tips → write_file (offline test model)"]],
      diagram: "mcp",
      case: {
        oneZh: "通义千问 + LangGraph ReAct Agent，通过 MCP 统一接入天气、文件写入、高德地图等工具，FastAPI 后端 + Vue 3 前端全栈交付。",
        oneEn: "Qwen + LangGraph ReAct agent that reaches weather, file-writing and map tools through MCP, delivered full-stack with FastAPI and Vue 3.",
        bgZh: "多工具 Agent 常把工具硬编码在主链路里，协议不一、难维护，一个外部服务超时就会让整次调用失败。",
        bgEn: "Multi-tool agents often hard-code tools into the loop; protocols differ, maintenance hurts, and one slow service fails the whole request.",
        chZh: "通义千问流式输出在多步工具调用时触发 LangGraph 内部索引错误；多用户上下文串扰。",
        chEn: "Qwen streaming broke LangGraph's internal indexing during multi-step tool calls; user contexts leaked across sessions.",
        stepsZh: [
          "MCP 多服务：每个工具是独立 MCP Server，在 servers_config.json 注册；未配置或挂掉的服务自动跳过。",
          "自研两个 MCP Server：OpenWeather 异步查询（超时 / 404 / 5xx 转成可读错误）、带路径沙箱与大小限制的文件写入。",
          "稳定性：改非流式调用修复多步工具链索引错误；递归步数上限防死循环；请求超时。",
          "会话隔离：浏览器级 session_id 作为 checkpointer thread_id，同会话加锁串行、不同会话并发；接口错误分级 422 / 502 / 503 / 504。"
        ],
        stepsEn: [
          "MCP multi-server: every tool is its own MCP server registered in servers_config.json; missing or failing servers are skipped.",
          "Two custom servers: async OpenWeather (timeouts / 404 / 5xx become readable errors) and a sandboxed, size-limited file writer.",
          "Stability: switched to non-streaming calls to fix the multi-step indexing error; recursion cap; request timeouts.",
          "Session isolation: a per-browser session_id is the checkpointer thread_id; one session runs serially under a lock, sessions run concurrently; errors map to 422 / 502 / 503 / 504."
        ],
        boundaryZh: "事实边界：截图回复文本来自脚本化测试模型，工具调用为真实 MCP 子进程调用。",
        boundaryEn: "Scope: the reply text in the screenshot comes from a scripted test model; the tool calls are real MCP subprocess calls."
      }
    },
    {
      id: "rag", num: "04", group: "ai",
      domainZh: "RAG · MILVUS · CITATION", domainEn: "RAG · MILVUS · CITATION",
      titleZh: "Milvus RAG 知识库问答系统", titleEn: "Milvus RAG Knowledge-Base Q&A",
      questionZh: "企业私有文档格式杂、云端 Embedding 不稳定，怎样做到回答可溯源、服务可降级、低质量召回不进大模型？",
      questionEn: "With messy private documents and an unreliable cloud embedding API, how do you keep answers traceable, the service degradable and weak recalls out of the LLM?",
      statusZh: "18 个 pytest 用例跑在真实 Milvus Lite 与真实文件上 · CI", statusEn: "18 pytest cases on real Milvus Lite and real files · CI",
      designZh: "按内容而非扩展名识别格式；云端 + 本地双向量 + 60 s 熔断保证可用；低于余弦阈值的片段一律不进大模型。", designEn: "Sniff format by content, not extension; dual cloud/local vectors with a 60 s breaker keep it available; chunks below the cosine threshold never reach the LLM.",
      roleZh: "个人项目 · 全栈", roleEn: "Personal \u00b7 full-stack", outZh: "18 测试 · 可溯源", outEn: "18 tests \u00b7 traceable",
      hl: [["按内容嗅探格式：PDF 页码 / DOCX 标题 / CSV 行", "Content sniffing keeps pages, headings and rows"], ["云端 + 本地双向量，60 s 熔断自动降级", "Dual vectors with a 60 s circuit breaker"], ["余弦阈值拦截低质量召回，引用一键回原文", "Cosine gate on recall; citations jump to source"]],
      stages: [["上传", "upload"], ["格式识别", "sniff"], ["整句切分", "chunk"], ["双向量", "embed ×2"], ["Milvus", "index"], ["阈值拦截", "gate"], ["带引用回答", "cite"]],
      chips: ["Milvus", "Flask", "DashScope / Qwen", "sentence-transformers", "Vue 3"],
      metrics: [["18", "pytest 用例", "tests"], ["2", "套向量（云 + 本地）", "vector sets"], ["60s", "熔断冷却", "circuit breaker"], ["4", "文档格式", "file formats"]],
      repo: "milvus-rag-qa", demo: "demos/rag-kb/",
      shots: [["demo-rag.jpg", "在线 Demo：浏览器内真实检索、阈值拦截与引用定位", "Live demo: real in-browser retrieval, threshold gate and citations"], ["rag_ui.png", "点击引用 [1]，高亮 PDF 第 2 页原文", "Clicking citation [1] highlights page 2 of the PDF"]],
      diagram: "rag",
      case: {
        oneZh: "上传 PDF / DOCX / TXT / CSV → 解析、整句切分、向量化入 Milvus → 检索、置信度拦截 → 通义千问带引用作答，引用可点回原文页码或行号。",
        oneEn: "Upload PDF / DOCX / TXT / CSV → parse, sentence-aware chunking, embed into Milvus → retrieve with a confidence gate → Qwen answers with citations that jump back to page or row.",
        bgZh: "私有知识库问答常见三类问题：解析错、答案无出处、外部服务一挂整个系统不可用。",
        bgEn: "Private-KB Q&A usually fails three ways: bad parsing, answers without sources, and total outage when an external service fails.",
        chZh: "伪造扩展名的文件、GBK 编码 CSV、中英混排切分；云端 Embedding 抖动时检索不能全失效。",
        chEn: "Files with lying extensions, GBK-encoded CSVs, mixed Chinese/English chunking; retrieval must survive cloud embedding outages.",
        stepsZh: [
          "按内容嗅探格式：改名成 .txt 的 PDF 照常解析，伪装成 .pdf 的文本直接拒绝；PDF 保留页码，DOCX 保留标题层级与表格，CSV 每行转「列名: 值」，自动识别 GBK。",
          "中英文整句切分：同时识别中英文句末标点，按「1 汉字 = 1 英文词」计长，重叠也以整句为单位。",
          "双向量降级 + 熔断：每个片段同时存云端 1024 维与本地 512 维向量，云端失败自动切本地；失败后 60 秒内不再请求云端，冷却后自动恢复。",
          "置信度拦截：余弦相似度低于阈值的片段不进大模型；全部低于阈值时切换通用回答并在界面明确提示「知识库中未找到相关资料」。"
        ],
        stepsEn: [
          "Content sniffing: a PDF renamed to .txt still parses, a text file posing as .pdf is rejected; PDFs keep page numbers, DOCX keeps headings and tables, CSV rows become 'column: value', GBK is detected.",
          "Sentence-aware chunking for Chinese and English, counting one Chinese character as one English word; overlap is whole sentences.",
          "Dual vectors + circuit breaker: each chunk stores a 1024-d cloud and a 512-d local vector; retrieval falls back locally and skips the cloud for 60 s after a failure.",
          "Confidence gate: chunks under the cosine threshold never reach the LLM; if all fail, the UI says nothing relevant was found and answers generally."
        ],
        boundaryZh: "事实边界：测试中 Embedding 为确定性哈希、LLM 为桩，其余均为生产路径。",
        boundaryEn: "Scope: tests use a deterministic hashing embedder and a stub LLM; everything else is the production path."
      }
    },
    {
      id: "ab", num: "05", group: "data",
      domainZh: "EXPERIMENTATION · INFERENCE", domainEn: "EXPERIMENTATION · INFERENCE",
      titleZh: "手游 A/B 实验：关卡门槛与留存", titleEn: "Mobile-Game A/B Test: Gate Position & Retention",
      questionZh: "把第一个关卡门槛从第 30 关后移到第 40 关，该不该全量上线？",
      questionEn: "Should the first gate move from level 30 to level 40?",
      statusZh: "7 日留存显著下降 0.82pp（p = 0.002）· 建议不上线", statusEn: "7-day retention down 0.82pp (p = 0.002) · do not ship",
      designZh: "先做 SRM 再看结果；比例指标用 z 检验 + Newcombe CI，长尾指标换 Mann-Whitney U；「不显著」先算功效再下结论。", designEn: "Check SRM before reading results; z-test with Newcombe CI for proportions, Mann-Whitney U for long tails; compute power before calling anything non-significant.",
      roleZh: "个人项目 · 实验分析", roleEn: "Personal \u00b7 experimentation", outZh: "不上线 · p = 0.002", outEn: "no ship \u00b7 p = 0.002",
      hl: [["先 SRM 后结论：49.6% / 50.4%，p = 0.009", "SRM first: 49.6 / 50.4, p = 0.009"], ["z 检验 + Newcombe CI + 5000 次 Bootstrap 交叉验证", "z-test + Newcombe CI + 5,000 bootstraps"], ["1 日留存功效仅 43%：不显著 ≠ 没影响", "D1 power only 43%: non-significant ≠ no effect"]],
      stages: [["数据校验", "validate"], ["SRM", "χ²"], ["比例检验", "z + CI"], ["Bootstrap", "×5000"], ["长尾检验", "MWU"], ["功效 / MDE", "power"], ["决策", "decide"]],
      chips: ["SciPy", "statsmodels", "Bootstrap", "Power / MDE", "Hash bucketing"],
      metrics: [["90,189", "名玩家", "players"], ["−0.82pp", "7 日留存", "D7 retention"], ["0.002", "p 值", "p-value"], ["43%", "1 日留存功效", "D1 power"]],
      repo: "cookie-cats-ab-test", demo: "demos/ab-test/",
      shots: [["demo-ab.jpg", "在线 Demo：改数字即可实时重算 p 值、置信区间、功效与 MDE", "Live demo: recompute p, CIs, power and MDE as you type"], ["ab_02_bootstrap_retention.png", "Bootstrap 留存差异分布", "Bootstrap retention differences"], ["ab_01_eda.png", "数据概览", "EDA"], ["ab_04_power_curve.png", "功效曲线", "Power curve"]],
      diagram: "ab",
      case: {
        oneZh: "主指标 7 日留存、次要指标 1 日留存、护栏指标 14 天游戏局数，走完 SRM → 检验 → Bootstrap → 功效 / MDE → Hash 分流的完整实验流程。",
        oneEn: "Primary D7 retention, secondary D1, guardrail 14-day rounds; the full SRM → tests → bootstrap → power/MDE → hash bucketing workflow.",
        bgZh: "产品直觉认为门槛后移能减少早期流失，需要用数据给出能拍板的结论。",
        bgEn: "Product intuition said a later gate would reduce early churn; the decision needed evidence.",
        chZh: "游戏局数严重长尾（最大 49,854 局远超 99 分位 493）；1 日留存不显著但功效不足。",
        chEn: "Game rounds are extremely long-tailed (max 49,854 vs p99 493); D1 is non-significant but under-powered.",
        stepsZh: [
          "数据校验与 SRM：剔除 1 个异常用户；卡方检验分流 49.6% / 50.4%（p = 0.009，未触发 p < 0.001 告警）。",
          "留存：双比例 z 检验 + Newcombe 置信区间，5,000 次 Bootstrap 交叉验证；7 日留存 19.02% → 18.20%，95% CI [−1.33, −0.31] pp。",
          "长尾指标：Mann-Whitney U 与 Welch t / Bootstrap 均值差并用，并说明两类检验回答的问题不同。",
          "功效与 MDE：1 日留存功效仅 43%，「不显著」不等于「无影响」；MD5 + salt Hash 分流演示一致性与正交性。"
        ],
        stepsEn: [
          "Validation & SRM: one outlier removed; chi-square on the 49.6 / 50.4 split (p = 0.009, under the p < 0.001 alarm).",
          "Retention: two-proportion z-test with Newcombe CI and a 5,000-resample bootstrap; D7 19.02% → 18.20%, 95% CI [−1.33, −0.31] pp.",
          "Long tail: Mann-Whitney U alongside Welch t and bootstrap mean difference, explaining that they answer different questions.",
          "Power & MDE: D1 power is only 43%, so non-significant is not no-effect; MD5 + salt bucketing demonstrates consistency and orthogonality."
        ],
        boundaryZh: "事实边界：公开数据集复现，结论针对该实验样本。", boundaryEn: "Scope: public dataset; conclusions apply to this experiment."
      }
    },
    {
      id: "insurance", num: "06", group: "data",
      domainZh: "IMBALANCED ML · RISK SCORING", domainEn: "IMBALANCED ML · RISK SCORING",
      titleZh: "车险理赔概率预测", titleEn: "Auto-Insurance Claim Prediction",
      questionZh: "正负样本 1:26 的匿名特征数据上，怎样得到一个评估可信、能直接用于风险分层的理赔概率？",
      questionEn: "On anonymised features with a 1:26 class ratio, how do you get a claim probability whose evaluation can be trusted and that is usable for risk tiers?",
      statusZh: "留出集 AUC 0.627 · Top-10% 理赔率 2.0×", statusEn: "Hold-out AUC 0.627 · top-10% claim rate 2.0×",
      designZh: "先冻结 20% 留出集，所有编码与采样只在训练折内发生；用 AUC / AUPRC / Gini 而不是准确率评估。", designEn: "Freeze a 20% hold-out first and keep every encoding and resampling step inside training folds; judge with AUC / AUPRC / Gini, never accuracy.",
      roleZh: "个人项目 · 建模", roleEn: "Personal \u00b7 modelling", outZh: "AUC 0.627 · 2.0×", outEn: "AUC 0.627 \u00b7 2.0\u00d7",
      hl: [["识别「先 SMOTE 再交叉验证」泄露：0.855 → 0.627", "Caught a SMOTE-before-CV leak: 0.855 → 0.627"], ["缺失即信号：保留为独立类别 + 缺失标记", "Missingness as signal: own category + flag"], ["折内目标编码 + 两轮筛选，60 → 16 特征", "In-fold target encoding; 60 → 16 features"]],
      stages: [["元数据", "metadata"], ["冻结留出集", "hold-out"], ["缺失处理", "missing"], ["折内编码", "TE"], ["特征筛选", "16"], ["10 折 XGB", "XGBoost"], ["概率校准", "calibrate"]],
      chips: ["XGBoost", "scikit-learn", "imbalanced-learn", "Target encoding", "Calibration"],
      metrics: [["595k", "训练保单", "training policies"], ["0.627", "留出集 AUC", "hold-out AUC"], ["2.0×", "Top-10% 理赔率", "top-10% lift"], ["16", "最终特征", "final features"]],
      repo: "insurance-claim-prediction",
      shots: [["ins_04_roc_pr_leaky_vs_correct.png", "泄露评估（虚线）与正确评估的 ROC / PR 对比", "Leaky (dashed) vs correct ROC / PR"], ["ins_05_lift_and_gains.png", "提升度与累计增益", "Lift and gains"], ["ins_03_feature_importance.png", "特征重要性", "Feature importance"]],
      diagram: "ins",
      case: {
        oneZh: "Porto Seguro 数据：训练 59.5 万、待预测 89.3 万，理赔仅 3.64%；输出校准后的理赔概率与风险分层。",
        oneEn: "Porto Seguro data: 595k training rows, 893k to score, 3.64% positives; outputs calibrated claim probabilities and risk tiers.",
        bgZh: "准确率 96.34% 的逻辑回归与「全部预测不理赔」一模一样——准确率在这里毫无意义。",
        bgEn: "A 96.34%-accurate logistic regression is identical to predicting 'no claim' for everyone — accuracy is meaningless here.",
        chZh: "原方案先 SMOTE 再交叉验证，合成样本泄露进验证折，AUC 虚高到 0.855。",
        chEn: "The original notebook ran SMOTE before cross-validation, leaking synthetic samples into validation folds and inflating AUC to 0.855.",
        stepsZh: [
          "元数据体系：按列名规则把特征归为 binary / nominal / ordinal / interval，记录缺失率与保留决策，驱动后续清洗与编码。",
          "缺失即信号：缺失率 > 67% 的列删除；部分离散变量缺失时理赔率更高，保留为独立类别；连续变量中位数填补 + 缺失标记。",
          "防泄露流程：20% 留出集完全不碰；104 类高基数变量折内平滑目标编码；二阶交互经方差阈值 + XGBoost 增益筛到 16 个；ps_calc_* 单特征 AUC ≤ 0.503 直接剔除。",
          "结果：10 折模型平均，概率校准后预测均值 3.65% 与实际一致；AUC 0.627、AUPRC 为随机水平 1.7×，风险最高 10% 保单理赔率为平均 2.0 倍。"
        ],
        stepsEn: [
          "Metadata table: features typed as binary / nominal / ordinal / interval with missing rates and keep decisions driving cleaning and encoding.",
          "Missingness as signal: drop columns > 67% missing; keep missing as its own category where it carries higher claim rates; median-impute continuous features with a flag.",
          "Leak-free protocol: untouched 20% hold-out; in-fold smoothed target encoding for a 104-level feature; interactions filtered to 16 by variance and XGBoost gain; ps_calc_* dropped (single-feature AUC ≤ 0.503).",
          "Result: averaged 10-fold models, calibrated mean 3.65% matches reality; AUC 0.627, AUPRC 1.7× random, riskiest decile claims at 2.0× average."
        ],
        boundaryZh: "事实边界：AUC 0.627 是无泄露评估的真实值；0.855 仅作为泄露反例展示。", boundaryEn: "Scope: 0.627 is the leak-free figure; 0.855 is shown only as the leaky counter-example."
      }
    },
    {
      id: "yelp", num: "07", group: "data",
      domainZh: "EDA · NLP · SPATIAL", domainEn: "EDA · NLP · SPATIAL",
      titleZh: "Yelp 平台多维数据分析", titleEn: "Yelp Platform Analytics",
      questionZh: "526 万条评论里，点评平台最该关心什么：评分可信吗、内容靠谁贡献、差评在说什么？",
      questionEn: "Across 5.26M reviews, what should a review platform care about: are ratings trustworthy, who produces content, what do bad reviews say?",
      statusZh: "免费 Colab 约 6 分钟跑完全量 · 修复精英用户分组颠倒 bug", statusEn: "Full run in ~6 min on free Colab · fixed an inverted elite-user grouping bug",
      designZh: "统计量用全量精确算、文本用固定种子抽样；每个发现都翻译成平台或商户能执行的动作。", designEn: "Exact statistics on the full data, fixed-seed samples for text; every finding is translated into an action for the platform or merchant.",
      roleZh: "个人项目 · 分析", roleEn: "Personal \u00b7 analytics", outZh: "5 个业务视角", outEn: "5 business angles",
      hl: [["3.5 GB 分块读取，免费 Colab 约 6 分钟跑完", "3.5 GB chunked; ~6 min on free Colab"], ["发现 elite 字段 \"None\" 导致分组颠倒", "Found the \"None\" string inverting user groups"], ["log-odds + VADER + 二元词组网络读懂差评", "log-odds, VADER and bigram networks on complaints"]],
      stages: [["读取", "load"], ["清洗", "clean"], ["供给", "supply"], ["内容", "content"], ["用户", "users"], ["时间", "time"], ["单店口碑", "store"]],
      chips: ["pandas", "seaborn", "folium", "NLTK / VADER", "TextBlob", "NetworkX"],
      metrics: [["5.26M", "条评论", "reviews"], ["68%", "评论来自前 10% 用户", "from top-10% users"], ["2.7×", "精英用户有用票", "elite useful votes"], ["0.31–0.38", "情感与星级相关", "sentiment-star ρ"]],
      repo: "yelp-review-analytics",
      shots: [["14_praise_vs_complaints.png", "好评与差评用词差异（log-odds）", "Praise vs complaint vocabulary (log-odds)"], ["08_user_concentration.png", "评论集中度", "Review concentration"], ["10_checkin_heatmap.png", "签到热力图：周末晚间高峰", "Check-in heatmap"], ["16_bigram_networks.png", "二元词组网络", "Bigram networks"]],
      diagram: "yelp",
      case: {
        oneZh: "从商户供给、评论内容、用户行为、到店时间、单店口碑 5 个视角做 EDA，并对一家韩式烤肉店做文本挖掘与情感分析。",
        oneEn: "EDA from five angles — supply, content, users, visit time and single-store reputation — plus text mining on one Korean BBQ restaurant.",
        bgZh: "点评平台需要知道星级是否失真、内容依赖谁、商户该改进什么。", bgEn: "A review platform needs to know whether stars are inflated, who it depends on and what merchants should fix.",
        chZh: "3.5 GB 评论表在免费 Colab 上内存不够；elite 字段的「None」是字符串不是空值。", chEn: "A 3.5 GB review table on free Colab; 'None' in the elite field is a string, not null.",
        stepsZh: [
          "分块读取：计数、趋势用全量精确计算，文本分析用 10% 固定种子抽样。",
          "数据排雷：用 isnull() 判断会把精英与普通用户整组颠倒，改为字符串判断并验证。",
          "文本：log-odds 对比好差评用词，VADER / AFINN / TextBlob 打分，二元词组网络看「服务」「肉」「等位」。",
          "结论：43% 评论 5 星、4 星只是中等水平；前 10% 用户贡献 68% 评论；差评更长、更「有用」；单店差评集中在账单、小费、优惠券与排队。"
        ],
        stepsEn: [
          "Chunked reads: exact counts and trends on the full data, text on a fixed-seed 10% sample.",
          "Data trap: isnull() would invert elite vs regular users; switched to a string check and verified.",
          "Text: log-odds vocabulary, VADER / AFINN / TextBlob scoring, bigram networks around service, meat and waiting.",
          "Findings: 43% of reviews are 5★ so 4★ is merely average; top-10% users write 68% of reviews; negative reviews are longer and more useful; one store's complaints are about bills, tips, coupons and queues."
        ],
        boundaryZh: "事实边界：Yelp 公开数据集复现。", boundaryEn: "Scope: public Yelp dataset."
      }
    },
    {
      id: "gis", num: "08", group: "geo",
      domainZh: "GEOPANDAS · RASTER · AHP · MONTE CARLO", domainEn: "GEOPANDAS · RASTER · AHP · MONTE CARLO",
      titleZh: "重庆主城区长江 / 嘉陵江岸线生态敏感性：ArcGIS 研究的 Python 复现与稳健性检验", titleEn: "Chongqing Shoreline Ecological Sensitivity: ArcGIS Study Rebuilt in Python, Stress-Tested",
      questionZh: "本科时手工在 ArcGIS 里做的 7 因子 AHP 叠加，换成代码重跑还站得住吗？结论对权重和因子方向有多敏感？",
      questionEn: "Does my hand-built 7-factor AHP overlay from ArcGIS still hold when re-run as code — and how sensitive is it to the weights and factor directions?",
      statusZh: "10,655 ha · 30 m 栅格 · 300 次权重扰动 · 6 个单元测试", statusEn: "10,655 ha · 30 m grid · 300 weight draws · 6 unit tests",
      designZh: "不改论文的权重与分级，先忠实复现；再单独改一处（权重或方向）看结论动多少——把「哪个假设最要命」量化出来。", designEn: "Reproduce the paper first with its own weights and classes; then change one assumption at a time (weights or direction) and measure how far the map moves.",
      roleZh: "个人项目 · 空间分析", roleEn: "Personal \u00b7 spatial analysis", outZh: "83% 像元随方向改变", outEn: "83% of pixels flip with direction",
      hl: [["7 个因子统一到 CGCS2000 / 30 m 网格，EDT 距离、Renard 降雨侵蚀力全部代码化", "Seven factors on one CGCS2000 30 m grid; EDT distance and Renard erosivity in code"], ["Dirichlet 扰动 AHP 权重 300 次：平均像元稳定度 0.76", "300 Dirichlet weight draws: mean pixel stability 0.76"], ["发现两处论文摘要数字矛盾、两个近乎常数的因子", "Found contradictory abstract figures and two near-constant factors"]],
      stages: [["研究区裁剪", "clip"], ["统一网格", "30 m grid"], ["7 因子", "factors"], ["重分类", "reclass 1–5"], ["加权叠加", "Σ C·W"], ["自然断点", "Jenks"], ["稳健性", "Monte Carlo"]],
      chips: ["GeoPandas", "Rasterio", "SciPy EDT", "jenkspy", "Monte Carlo", "matplotlib", "pytest"],
      metrics: [["10,655", "公顷研究区", "ha study area"], ["0.76", "平均像元稳定度", "mean pixel stability"], ["16.7%", "方向修正后同类像元", "pixel agreement after flip"], ["300", "次权重扰动", "weight draws"]],
      repo: "chongqing-shoreline-sensitivity",
      shots: [["cq_02_sensitivity_paper.png", "情景 A：按论文权重与方向的 Python 复现", "Scenario A: Python reproduction of the paper"], ["cq_01_factor_scores.png", "7 个单因子评分", "Seven factor scores"], ["cq_03_sensitivity_corrected.png", "情景 B：NDVI 与降雨侵蚀力方向修正", "Scenario B: NDVI and erosivity directions corrected"], ["cq_04_weight_stability.png", "±15% 权重扰动下的分级稳定度", "Class stability under ±15% weight noise"], ["cq_05_class_shares.png", "论文 / 复现 / 修正三者的五级占比", "Class shares: paper vs reproduction vs corrected"]],
      diagram: "gis",
      case: {
        oneZh: "把本科课程论文《长江上游城市岸线资源生态敏感性评价——以重庆市主城区为例》从 ArcGIS 手工流程重写为一个可复现的 Python 流水线，并补上原研究没做的权重与方向检验。",
        oneEn: "Rewrote my undergraduate ArcGIS study of shoreline ecological sensitivity in Chongqing as a reproducible Python pipeline, and added the weight and direction checks the original never ran.",
        bgZh: "原研究用 AHP 给 7 个因子定权、栅格叠加后按自然断点分 5 级。过程全靠 ArcGIS 手点，无法复跑，也没人检查过权重和赋分方向是否合理。",
        bgEn: "The original weighted seven factors by AHP, overlaid rasters and cut five natural-break classes — all by hand in ArcGIS, impossible to re-run, and never checked for weight or direction sensitivity.",
        chZh: "1）DEM、土地覆盖、NDVI、降水、灾害缓冲区的坐标系和分辨率各不相同；2）原始研究区跨 105.8–110.1°E，DEM 只覆盖主城区；3）论文中英文摘要给出的五级占比互相矛盾。",
        chEn: "1) DEM, land cover, NDVI, rainfall and hazard rings all differ in CRS and resolution; 2) the corridor polygons span 105.8–110.1°E but the DEM covers only the core city; 3) the paper's Chinese and English abstracts report different class shares.",
        stepsZh: [
          "研究区：两江廊道面 ∩ 主城九区（剔除边界数据里混入的宁波江北区），得到嘉陵江段 2,284 ha、长江段 8,372 ha；全部重投影到 EPSG:4544、30 m 网格。",
          "因子：坡度 / 高程由 ASTER DEM 计算；CLCD 土地覆盖按论文表 1 映射；河流面 + 水体像元做欧氏距离变换；MODIS NDVI 双线性重采样；年降水按 Renard & Freimund (1994) 算 R 因子；灾害点多环缓冲栅格化。",
          "叠加：论文 AHP 权重（等价于 1:2:3:3:15:7:4 / 35）加权求和，20k 像元抽样 Jenks 分 5 级，按江段统计面积。",
          "检验：① 以论文权重为中心做 300 次 Dirichlet 扰动（约 ±15%），统计每个像元保持原等级的概率；② 把 NDVI 与降雨侵蚀力改为常规方向（植被越密、侵蚀力越强越敏感）重跑，对比逐像元一致率。"
        ],
        stepsEn: [
          "Study area: corridor polygons ∩ the nine core districts (dropping a stray Ningbo Jiangbei polygon) → Jialing 2,284 ha, Yangtze 8,372 ha, all on EPSG:4544 at 30 m.",
          "Factors: slope and elevation from ASTER DEM; CLCD land cover mapped to Table 1; Euclidean distance transform from river polygons + water pixels; MODIS NDVI resampled bilinearly; R factor from annual rainfall (Renard & Freimund 1994); hazard rings rasterised.",
          "Overlay: the paper's AHP weights (1:2:3:3:15:7:4 / 35), Jenks on a 20k-pixel sample into five classes, areas by river segment.",
          "Checks: (1) 300 Dirichlet draws around the weights (≈ ±15%), recording each pixel's chance of keeping its class; (2) re-run with NDVI and erosivity in the usual direction and compare pixel by pixel."
        ],
        boundaryZh: "事实边界：输入为课程期间收集的数据裁剪件（CLCD 替代了论文原用地分类），绝对面积与论文不完全一致；降雨侵蚀力的分级断点改用 Jenks。原论文为本科课程研究，未发表。",
        boundaryEn: "Scope: inputs are clipped copies of the coursework data (CLCD replaces the paper's land-use classes), so absolute areas differ; erosivity breaks use Jenks. The original is undergraduate coursework, unpublished."
      },
      page: {
        tableZh: ["五级占比（%）", "不敏感", "轻度", "中度", "高度", "极度"], tableEn: ["Class share (%)", "Not", "Low", "Moderate", "High", "Extreme"],
        rows: [["论文 · 中文摘要", "Paper · Chinese abstract", "22.23", "17.70", "17.61", "20.28", "22.17"], ["论文 · 英文摘要", "Paper · English abstract", "9.23", "15.45", "31.32", "33.92", "10.09"], ["A · Python 复现", "A · Python reproduction", "5.71", "10.78", "27.87", "36.20", "19.44"], ["B · 方向修正", "B · direction-corrected", "11.76", "22.71", "30.21", "25.30", "10.02"]],
        findZh: ["论文两个摘要数字互相矛盾；复现结果的形状（中、高度为峰）接近英文摘要。", "研究区几乎就是河道本身：距水体距离 99.99% 像元得 5 分，高程平均仅 1.14 分——14% 的权重实际上是常数，NDVI（权重 0.43）主导了结果。", "方向比权重更要命：只改 NDVI 与侵蚀力的方向，83% 像元换了等级；长江段极度敏感从 24% 降到 8%，嘉陵江段从 3% 升到 18%。", "权重扰动影响有限：平均稳定度 0.76，35% 像元在 90% 以上的抽样里保持原等级。"],
        findEn: ["The paper's two abstracts disagree; the reproduction's shape (peak at moderate/high) matches the English one.", "The study area is essentially the river: distance-to-water scores 5 on 99.99% of pixels and elevation averages 1.14, so 14% of the weight is a constant and NDVI (w = 0.43) drives the map.", "Direction matters more than weights: flipping NDVI and erosivity changes the class of 83% of pixels; Yangtze 'extreme' falls from 24% to 8%, Jialing rises from 3% to 18%.", "Weight noise matters less: mean stability 0.76; 35% of pixels keep their class in ≥ 90% of draws."]
      }
    }
  ],

  internship: {
    orgZh: "中国电信 · AI 数据分析师", orgEn: "China Telecom · AI Data Analyst", dateZh: "2026.07 – 2026.09", dateEn: "2026.07 – 2026.09",
    cases: [
      { tag: "STOCK · VALUE SEGMENTATION", titleZh: "存量用户价值洞察与精准经营", titleEn: "Existing-User Value Insight & Precision Marketing",
        oneZh: "基于千万级存量融合套餐用户的套餐资费、宽带活跃度、业务办理等多维行为数据，用 SQL 完成跨表关联与特征提取，构建用户价值分层模型，识别高价值潜力用户并优化营销策略。",
        oneEn: "On ten-million-scale bundle subscribers' tariff, broadband activity and service history, built a SQL-based value segmentation model to find high-potential users and sharpen marketing.",
        ptsZh: ["面对价值信号分散在套餐、宽带、业务办理等多张异构表、维度割裂的问题，设计多层级筛选漏斗与加权特征体系，把碎片化行为数据转成统一价值评分，解决单一套餐字段无法反映真实价值的问题。",
                "设计多条件筛选逻辑并用 SQL 自动化圈人：实收金额阈值、首部宽带活跃状态、入网时长、近半年业务办理记录等，构建用户筛选漏斗，把目标群体逐层收窄到高潜力用户。",
                "构建风险过滤规则引擎：整合黑红名单、价格敏感度、投诉记录、外呼反感、套餐变更等标签，多维交叉验证剔除高风险与低响应用户，降低无效营销触达。",
                "基于语音与流量使用占比计算饱和度指标，构建业务提升潜力评分模型，输出可执行的用户名单与经营建议，支撑精准营销落地与存量价值保有。"],
        ptsEn: ["Value signals were split across tariff, broadband and service tables; designed a multi-level funnel and weighted feature system that turned fragmented behaviour into one value score.",
                "Automated SQL targeting on paid-amount thresholds, broadband activity, tenure and six-month service history, narrowing the audience step by step.",
                "Built a risk-filter rule engine over blacklists, price sensitivity, complaints, call aversion and plan changes to drop high-risk, low-response users.",
                "Computed voice/data saturation to score upgrade potential and delivered executable user lists and recommendations."] },
      { tag: "CHURN · ATTRIBUTION", titleZh: "离网用户流失原因分析", titleEn: "Churned-User Root-Cause Analysis",
        oneZh: "整合历史活动派单、协议状态、语音 / 流量 / 宽带使用等多源异构数据，搭建月度离网用户分析流程，从异网竞争、无使用行为、资费争议等维度还原真实流失原因。",
        oneEn: "Combined campaign dispatches, contract status and voice / data / broadband usage into a monthly churn analysis that recovers real causes such as competitor switching, inactivity and billing disputes.",
        ptsZh: ["离网原因复杂、单一指标难以判断真实意图：用 Python 设计多维交叉验证分析框架，pandas 关联签转结果、营销记录、协议状态与多业务使用量，构建规则化判定逻辑，解决维度割裂导致的误判，提升准确性与可解释性。",
                "梳理最终签转结果与历史派单记录，按时间维度对齐离网前的营销触点分布与响应情况，识别营销无效或体验不佳导致流失的用户群体。",
                "计算协议剩余期限、语音 / 流量 / 宽带月环比等衍生指标，识别「协议到期未续约」「使用量骤降」等预警特征，定位离网核心驱动因素。",
                "主导设计流失原因分类标签体系（异网竞争、资费争议、无使用等），输出月度统计分析报告，帮助业务团队理解流失机制、优化挽留策略。"],
        ptsEn: ["Built a Python cross-validation framework joining sign-off results, campaign records, contract status and usage with rule-based attribution, reducing misclassification and improving explainability.",
                "Aligned pre-churn marketing touchpoints and responses on a timeline to find users lost to ineffective campaigns or poor experience.",
                "Derived contract-remaining and month-over-month usage features to flag 'contract expired, not renewed' and 'usage collapse' early warnings.",
                "Led the churn-reason taxonomy (competitor, billing dispute, inactivity) and monthly reports for the retention team."] },
      { tag: "LLM · RAG · EVAL", titleZh: "AI 智能陪练平台建设", titleEn: "AI Sales-Coaching Platform",
        oneZh: "基于电信 TeleAgent 大模型参与建设 AI 智能陪练平台，通过 Prompt 工程与知识库构建注入业务知识，结合 RAG 支撑模拟客户对练，推动营销培训从人工授课向 AI 辅助训练转型。",
        oneEn: "Helped build an AI coaching platform on China Telecom's TeleAgent LLM, injecting business knowledge through prompts and a knowledge base with RAG for simulated customer role-play.",
        ptsZh: ["复杂业务知识难以直接转为大模型可理解的语料：设计结构化知识切片与向量化索引方案，构建「知识大纲 → 问答对」标注流水线，并优化 Prompt 模板，提升多轮对话中的理解准确率与响应一致性。",
                "整理业务基础知识大纲，构建覆盖工具应用能力与业务转化技巧的结构化语料库，完成知识条目切分与向量化。",
                "设计客户经营场景下的多轮一问一答训练数据集，用 Prompt 编排模拟真实营销对话流程与话术分支。",
                "参与构建基于对练表现的岗位能力评估机制，设计量化评分维度，结合模型输出生成能力诊断报告。"],
        ptsEn: ["Designed structured knowledge slicing and vector indexing plus an outline → Q&A annotation pipeline, and tuned prompt templates for multi-turn accuracy and consistency.",
                "Built the structured corpus on tool skills and conversion techniques, chunked and embedded.",
                "Designed multi-turn role-play datasets with prompt-orchestrated dialogue branches.",
                "Helped design quantified scoring dimensions and model-generated capability diagnosis reports."] }
    ]
  },

  atlas: [
    { tag: "RASTER · AHP · OVERLAY", titleZh: "长江上游城市岸线生态敏感性评价：以重庆主城区为例", titleEn: "Ecological Sensitivity of Upper-Yangtze Urban Shorelines (Chongqing)",
      bodyZh: "本科课程研究：7 因子 AHP 栅格叠加评价两江岸线生态敏感性。现已用 GeoPandas / Rasterio 重写为可复现流水线，并补做 300 次权重扰动与因子方向检验——方向修正后 83% 像元换了等级，权重扰动下平均稳定度 0.76。详见精选项目 08。",
      bodyEn: "Undergraduate study: a seven-factor AHP raster overlay of shoreline sensitivity. Now rebuilt in GeoPandas / Rasterio with 300 weight draws and a direction check — flipping two factor directions moves 83% of pixels, weight noise leaves mean stability at 0.76. See project 08.",
      imgs: [["gis-sensitivity.jpg", "原 ArcGIS 成果：综合生态敏感性分级", "Original ArcGIS map"], ["cq_02_sensitivity_paper.png", "Python 复现", "Python reproduction"], ["cq_04_weight_stability.png", "权重扰动稳定度", "Weight stability"]], py: true },
    { tag: "POI · KDE · ELLIPSE", titleZh: "广州市三星级及以上酒店空间分布分析", titleEn: "Spatial Pattern of 3★+ Hotels in Guangzhou",
      bodyZh: "爬取 2022 年高德 POI 并筛选星级酒店；标准差椭圆刻画方向与离散，分星级核密度对比热点并三维可视化。结论：多中心集聚并向外扩散，星级与空间聚合度正相关，整体南北向发展，2000 年后向南拓展。",
      bodyEn: "2022 Amap POIs filtered to star hotels; standard-deviational ellipse for direction, KDE by star level and 3D density. Result: polycentric clustering spreading outward, higher stars cluster tighter, north–south growth with a southward shift after 2000.",
      imgs: [["gis-kde.jpg", "标准差椭圆与核密度", "Ellipse and KDE"], ["gis-kde3.jpg", "分星级核密度", "KDE by star level"], ["gis-3d.jpg", "核密度三维可视化", "3D density"]] },
    { tag: "POINT PATTERN · AUTOCORRELATION", titleZh: "安徽省 499 个乡村振兴示范村的空间格局", titleEn: "Spatial Pattern of 499 Rural-Revitalisation Villages in Anhui",
      bodyZh: "逐一拾取 499 村坐标建库：平均最近邻 R = 0.83（集聚型），不平衡指数 S = 0.21；核密度识别阜阳、淮南、黄山 3 个高密度核心，Gi* 呈「大分散、小集聚」，标准差椭圆呈西北—东南走向。缓冲区叠加：84.4% 位于河流 5 km 内，48.5% 位于高速 5 km 内，80% 坡度在 0–20°。",
      bodyEn: "Geocoded all 499 villages: nearest-neighbour R = 0.83 (clustered), imbalance S = 0.21; KDE finds three cores, Gi* shows large dispersion with small clusters, the ellipse runs NW–SE. Buffers: 84.4% within 5 km of rivers, 48.5% within 5 km of motorways, 80% on 0–20° slopes.",
      imgs: [["ah-kde.jpg", "核密度：3 个高密度核心区", "KDE: three high-density cores"], ["ah-hotspot.jpg", "Getis-Ord Gi* 冷热点", "Getis-Ord Gi* hot/cold spots"], ["ah-ellipse.jpg", "标准差椭圆：西北—东南走向", "Standard-deviational ellipse: NW–SE"]] },
    { tag: "URBAN DESIGN · NATIONAL 1ST PRIZE", titleZh: "一水润半岛 · 创艺兴九龙：九龙半岛电厂片区更新规划设计", titleEn: "Kowloon Peninsula Power-Plant District Regeneration (Chongqing)",
      bodyZh: "第四届全国大学生国土空间规划设计竞赛（本科生组）一等奖、最佳设计奖。从发电流程视角组织韧性山城、TOD、慢行与工业遗产更新。",
      bodyEn: "National 1st prize and Best Design, 4th National Spatial Planning Design Competition. Organised around the power-generation process: resilient hill city, TOD, slow mobility and industrial heritage.",
      imgs: [["board-01.jpg", "展板 1", "Board 1"], ["board-02.jpg", "展板 2", "Board 2"], ["board-03.jpg", "展板 3", "Board 3"], ["board-04.jpg", "展板 4", "Board 4"]] }
  ],

  honors: [
    { cat: "comp", levelZh: "国家级 · 一等奖", levelEn: "National · 1st", titleZh: "第四届全国大学生国土空间规划设计竞赛（本科生组）一等奖 · 最佳设计奖", titleEn: "4th National Undergraduate Spatial Planning Design Competition — 1st Prize & Best Design", metaZh: "2024.09 · 竞赛组委会 / 自然资源部人力资源开发中心", metaEn: "2024.09 · Organising committee / MNR HR Development Centre", img: "cert-guotu.jpg" },
    { cat: "comp", levelZh: "国家级 · 二等奖", levelEn: "National · 2nd", titleZh: "全国高等院校城乡规划专业大学生乡村规划方案竞赛 · 村庄规划方案单元二等奖", titleEn: "National Rural Planning Competition — Village Plan, 2nd Prize", metaZh: "2022.12 · 中国城市规划学会", metaEn: "2022.12 · Urban Planning Society of China", img: "cert-xiangcun.jpg" },
    { cat: "acad", levelZh: "省级", levelEn: "Provincial", titleZh: "2025 届安徽省普通高等学校优秀毕业生", titleEn: "Anhui Provincial Outstanding Graduate (2025)", metaZh: "2025.04", metaEn: "2025.04", img: "cert-youxiu.jpg" },
    { cat: "acad", levelZh: "学业", levelEn: "Academic", titleZh: "本科 GPA 专业前 5%", titleEn: "Top 5% GPA in cohort", metaZh: "安徽建筑大学 · 城乡规划", metaEn: "Anhui Jianzhu University" },
    { cat: "lead", levelZh: "领导力", levelEn: "Leadership", titleZh: "班长 · 优秀学生干部 · 三好学生", titleEn: "Class monitor · Outstanding Student Leader · Merit Student", metaZh: "多次获得校级奖学金、社会奖学金", metaEn: "Multiple university and corporate scholarships" },
    { cat: "acad", levelZh: "语言", levelEn: "Language", titleZh: "雅思 IELTS 总分 6.5", titleEn: "IELTS Academic 6.5 overall", metaZh: "可使用英文阅读论文、文档与完成课程汇报", metaEn: "Working English for papers, docs and presentations" },
    { cat: "acad", levelZh: "学业", levelEn: "Academic", titleZh: "利兹大学 · 城市数据科学与分析硕士", titleEn: "MSc Urban Data Science & Analytics, University of Leeds", metaZh: "QS 世界大学排名第 77 · 2027.09 毕业", metaEn: "QS World #77 · graduating 2027.09" }
  ],

  about: {
    bioZh: [
      "我来自城乡规划，五年训练让我习惯先弄清「谁、在哪里、为什么」，再动手。转向数据之后，这个习惯变成了先定义业务问题与指标口径、再选方法、最后给出可执行建议。",
      "我在意结论是否站得住：在 Yelp 数据里发现让精英 / 普通用户整组颠倒的字段 bug，在车险项目里识别「先过采样再交叉验证」的数据泄露，把 AUC 从 0.855 修正到 0.627；做 Agent 时为工具故障、并发、死循环和中断恢复写离线测试。",
      "接下来希望在数据分析或 AI 应用岗位上，把这些方法用在真实业务里：立即到岗，可实习 6 个月，城市不限。"
    ],
    bioEn: [
      "I come from urban planning, where five years taught me to pin down who, where and why before drawing anything. In data, that became: define the business question and metric first, then pick the method, then give an actionable recommendation.",
      "I care whether a conclusion holds: I caught a field bug that inverted elite and regular Yelp users, and a SMOTE-before-CV leak that inflated an insurance AUC from 0.627 to 0.855. For agents I write offline tests for tool failures, concurrency, loops and crash recovery.",
      "Next I want to apply this in a data analytics or AI application role: available now, for six months, any city."
    ],
    skills: [
      ["Agent 工程", "Agent engineering", "LangGraph StateGraph · 条件路由 · ReAct · MCP Server / Client · 权限与沙箱 · Checkpoint · SSE"],
      ["RAG 与评测", "RAG & evaluation", "Chroma / Milvus · 切分与 Embedding 降级 · 证据分级与拒答 · 离线 Evals · 故障注入 · FakeModel"],
      ["后端 / 前端", "Backend / frontend", "Python · FastAPI / Flask · SQLModel · React / Vue 3 + TypeScript · Docker · GitHub Actions"],
      ["数据分析", "Data analytics", "SQL · pandas / NumPy · R · 指标体系 · 漏斗 / 留存 / 流失 · 用户分群 · Tableau / Power BI"],
      ["统计与建模", "Statistics & ML", "A/B 测试 · 假设检验 · Bootstrap · 功效 / MDE · XGBoost / scikit-learn · 不平衡分类 · 无泄露评估"],
      ["空间分析", "Spatial analysis", "ArcGIS / QGIS · 核密度 · 空间自相关 · 栅格叠加 · AHP · folium"]
    ],
    exp: [
      { dateZh: "2026.09 – 2027.09", dateEn: "2026.09 – 2027.09", titleZh: "University of Leeds · 城市数据科学与分析（硕士）", titleEn: "University of Leeds · MSc Urban Data Science & Analytics", noteZh: "QS 世界第 77 · 雅思 6.5 · 空间数据科学、机器学习、城市分析", noteEn: "QS World #77 · IELTS 6.5 · spatial data science, ML, urban analytics" },
      { dateZh: "2026.07 – 2026.09", dateEn: "2026.07 – 2026.09", titleZh: "中国电信 · AI 数据分析师（实习）", titleEn: "China Telecom · AI Data Analyst (intern)", noteZh: "价值分层 · 流失归因 · AI 陪练平台", noteEn: "Value segmentation · churn · AI coaching" },
      { dateZh: "2024.10 – 2024.12", dateEn: "2024.10 – 2024.12", titleZh: "安徽省城乡规划设计研究院 · 数据分析（实习）", titleEn: "Anhui Urban & Rural Planning Institute · Data intern", noteZh: "5000+ 无人机影像结构化，厘米级三维实景模型；300+ 文保单位可检索数据库", noteEn: "5,000+ drone images; cm-level 3D model; 300+ heritage-site database" },
      { dateZh: "2022.07 – 2022.09", dateEn: "2022.07 – 2022.09", titleZh: "池州市规划勘察设计研究总院 · 数据分析（实习）", titleEn: "Chizhou Planning & Survey Institute · Data intern", noteZh: "ArcGIS 二 / 三调图斑 ETL 与核查，10 幅变化专题图；人口密度、服务半径、可达性空间评估", noteEn: "ArcGIS land-survey ETL & QA, 10 change maps; accessibility-based spatial assessment" },
      { dateZh: "2020.09 – 2025.06", dateEn: "2020.09 – 2025.06", titleZh: "安徽建筑大学 · 城乡规划（本科）", titleEn: "Anhui Jianzhu University · BEng Urban Planning", noteZh: "GPA 前 5% · 安徽省优秀毕业生 · 毕业设计：合肥新站区磨店老街控制性详细规划", noteEn: "Top 5% · Provincial Outstanding Graduate · thesis: regulatory plan for Modian Old Street, Hefei" }
    ]
  }
};

/* tech tags for the filter bar */
window.SITE.tags = {
  tutor: ["Agent", "LangGraph", "RAG", "Evals", "FastAPI"],
  miniclaw: ["Agent", "Evals", "Python"],
  mcp: ["Agent", "MCP", "LangGraph", "FastAPI"],
  rag: ["RAG", "Python"],
  ab: ["Statistics", "Python"],
  insurance: ["ML", "Statistics", "Python"],
  yelp: ["NLP", "Spatial", "Python"],
  gis: ["Spatial", "Statistics", "Python"]
};
window.SITE.tagOrder = ["Agent", "LangGraph", "RAG", "MCP", "Evals", "FastAPI", "ML", "Statistics", "NLP", "Spatial", "Python"];

/* technical notes (full text in notes/*.html) */
window.SITE.notes = [
  { slug: "smote-leak", tag: "ML · EVALUATION", date: "2026.08", mins: 6,
    titleZh: "AUC 0.855 是假的：一次「先 SMOTE 再交叉验证」的数据泄露", titleEn: "The 0.855 AUC was fake: a SMOTE-before-CV leak",
    sumZh: "车险理赔数据正负样本 1:26。原方案先过采样再切折，合成样本跨进验证折，AUC 虚高 0.23。怎么发现、怎么改、改完剩下多少真实信号。",
    sumEn: "Claims data at 1:26. Oversampling before splitting let synthetic rows cross into validation folds and inflated AUC by 0.23 — how I spotted it, fixed it, and what real signal was left." },
  { slug: "test-double-loop", tag: "AGENT · TESTING", date: "2026.10", mins: 5,
    titleZh: "测试全绿，线上死循环：被测试替身掩盖的重生成 bug", titleEn: "Green tests, infinite loop: a regeneration bug hidden by a test double",
    sumZh: "LangGraph 学习伙伴里，一个从不带引用标记的回答会无限触发重生成；测试替身的固定前缀刚好通过审核，所以测试从没发现。",
    sumEn: "In the LangGraph tutor, an answer that never carried citation markers retriggered regeneration forever; the test double's fixed prefix happened to pass review, so tests never saw it." },
  { slug: "gis-redo", tag: "SPATIAL · REPRODUCIBILITY", date: "2026.12", mins: 7,
    titleZh: "把本科 ArcGIS 研究重写成 Python 后，我才看见的三个假设", titleEn: "Three assumptions I only saw after rewriting my ArcGIS study in Python",
    sumZh: "重庆岸线生态敏感性：两个近乎常数的因子、两个方向存疑的因子、两份互相矛盾的摘要数字。方向一改，83% 像元换了等级。",
    sumEn: "Chongqing shoreline sensitivity: two near-constant factors, two factors with questionable direction, two contradictory abstracts. Flip the directions and 83% of pixels change class." }
];
