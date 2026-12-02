/* Portfolio content. Every number here comes from a repo README, a test run, the CV, or a certificate. */
window.SITE = {
 "profile": {
  "nameZh": "盛成",
  "nameEn": "Sheng Cheng",
  "email": "chengsheng.sean@gmail.com",
  "phone": "+86 136 9677 0683",
  "github": "https://github.com/chengshengsean-debug",
  "githubHandle": "@chengshengsean-debug",
  "availabilityZh": "OPEN TO INTERNSHIP · 数据分析 / AI 应用开发 · 随时到岗 · 能实习 6 个月 · 城市不限",
  "availabilityEn": "OPEN TO INTERNSHIP · Data analytics / AI engineering · Start any time · 6 months · Any city in China",
  "headlineZh": [
   "城乡规划出身，",
   "现在做数据分析和 <em>AI Agent</em>。"
  ],
  "headlineEn": [
   "Trained as an urban planner,",
   "now doing data analysis and <em>AI agents</em>."
  ],
  "leadZh": "我在利兹大学读城市数据科学与分析硕士。今年夏天在中国电信实习，用 SQL 和 Python 给千万级存量用户做价值分层和离网原因分析。课余做了几个 Agent 和 RAG 项目，代码和测试都在 GitHub 上，其中两个不配 API Key 也能在本地跑通。",
  "leadEn": "I'm doing an MSc in Urban Data Science & Analytics at Leeds. This summer I interned at China Telecom, using SQL and Python to segment ten-million-scale subscribers and work out why people leave. On the side I built a few agent and RAG projects; code and tests are on GitHub, and two of them run locally without an API key.",
  "credZh": "MSc 2027 · 利兹大学 城市数据科学与分析 · QS 世界第 77",
  "credEn": "MSc 2027 · University of Leeds · Urban Data Science & Analytics · QS #77",
  "portrait": "assets/portrait.jpg"
 },
 "stats": [
  {
   "v": "516",
   "zh": "MiniClaw 自动化测试",
   "en": "MiniClaw tests"
  },
  {
   "v": "161",
   "zh": "学习伙伴后端测试",
   "en": "tutor backend tests"
  },
  {
   "v": "90,189",
   "zh": "A/B 实验玩家",
   "en": "A/B test players"
  },
  {
   "v": "5.26M",
   "zh": "Yelp 评论分析",
   "en": "Yelp reviews analysed"
  },
  {
   "v": "8",
   "zh": "个开源仓库",
   "en": "public repos"
  },
  {
   "v": "5",
   "zh": "个在线 Demo",
   "en": "live demos"
  }
 ],
 "method": [
  {
   "n": "01",
   "zh": "定义问题与口径",
   "en": "Frame the question",
   "dZh": "先和业务对齐「要回答什么」，写清指标定义、时间窗与人群口径，再动数据。",
   "dEn": "Agree on the question, then write down metric definitions, windows and cohorts before touching data."
  },
  {
   "n": "02",
   "zh": "把数据弄干净",
   "en": "Make the data trustworthy",
   "dZh": "缺失、异常、编码陷阱逐个排查：Yelp 的 \"None\" 字符串、车险的缺失即信号都在这一步发现。",
   "dEn": "Hunt missing values, outliers and encoding traps — the Yelp \"None\" string and insurance missingness were caught here."
  },
  {
   "n": "03",
   "zh": "方法服务于结论",
   "en": "Methods that fit",
   "dZh": "按数据形态选方法，并用第二种方法交叉验证：z 检验配 Bootstrap，AUC 配留出集。",
   "dEn": "Choose methods for the data shape and cross-check with a second one: z-test with bootstrap, AUC with a frozen hold-out."
  },
  {
   "n": "04",
   "zh": "可测试地交付",
   "en": "Ship it testable",
   "dZh": "Agent 与 RAG 先写离线测试和评测，再接真实模型；每个结论都标出事实边界。",
   "dEn": "For agents and RAG, offline tests and evals come before real models; every claim states its boundary."
  }
 ],
 "pillars": [
  {
   "v": "516",
   "zh": "MiniClaw 自动化测试通过",
   "en": "MiniClaw tests passing"
  },
  {
   "v": "161 + 4/4",
   "zh": "学习伙伴后端测试 + 评估门禁",
   "en": "Tutor backend tests + eval gate"
  },
  {
   "v": "千万级",
   "vEn": "10M-scale",
   "zh": "运营商存量用户分析",
   "en": "telecom users analysed"
  },
  {
   "v": "90,189",
   "zh": "名玩家 A/B 实验",
   "en": "players in an A/B test"
  },
  {
   "v": "5",
   "zh": "个浏览器内可试玩 Demo",
   "en": "in-browser demos"
  }
 ],
 "caps": [
  {
   "n": "01",
   "c": "teal",
   "zh": "Agent 运行时与工作流编排",
   "en": "Agent runtime & orchestration",
   "subZh": "我花时间最多的方向",
   "subEn": "Where most of my time goes",
   "items": [
    "LangGraph StateGraph / 条件路由",
    "ReAct · Tool Calling",
    "MCP Server / Client",
    "Harness：沙箱 / 权限 / Checkpoint",
    "离线 Evals · 故障注入"
   ]
  },
  {
   "n": "02",
   "c": "brown",
   "zh": "RAG 与知识库",
   "en": "RAG & knowledge bases",
   "subZh": "回答要带出处，云端挂了能切本地",
   "subEn": "Answers cite sources; falls back to local when the cloud fails",
   "items": [
    "Milvus / Chroma",
    "整句切分 · Embedding 降级",
    "相似度阈值拦截 · 拒答",
    "引用溯源",
    "Prompt 工程 · TeleAgent"
   ]
  },
  {
   "n": "03",
   "c": "plum",
   "zh": "数据分析与实验",
   "en": "Analytics & experimentation",
   "subZh": "实习里每天在用",
   "subEn": "Used daily in my internship",
   "items": [
    "SQL · pandas / NumPy · R",
    "指标体系 · 漏斗 / 留存 / 流失",
    "A/B 测试 · Bootstrap · 功效 / MDE",
    "XGBoost · 不平衡分类 · 无泄露评估",
    "Tableau / Power BI"
   ]
  },
  {
   "n": "04",
   "c": "navy",
   "zh": "全栈与空间分析",
   "en": "Full-stack & spatial",
   "subZh": "做项目时补上的，加上本科的 GIS",
   "subEn": "Picked up along the way, plus undergrad GIS",
   "items": [
    "FastAPI / Flask · SQLModel",
    "React 19 / Vue 3 · TypeScript",
    "Docker · GitHub Actions CI",
    "ArcGIS / QGIS · 核密度 · 空间自相关",
    "AHP 栅格叠加 · folium"
   ]
  }
 ],
 "timeline": [
  {
   "side": "g",
   "date": "2020.09",
   "zh": "入读安徽建筑大学",
   "en": "Joined Anhui Jianzhu Univ.",
   "subZh": "城乡规划 · 五年制",
   "subEn": "Urban planning (5-yr)",
   "img": "assets/board-04.jpg",
   "href": "#about"
  },
  {
   "side": "g",
   "date": "2022.07",
   "zh": "池州市规划勘察设计研究总院 · 实习",
   "en": "Chizhou Planning & Survey Institute · intern",
   "subZh": "ArcGIS 图斑 ETL",
   "subEn": "ArcGIS parcel ETL",
   "img": "assets/gis-factors.jpg",
   "href": "#about"
  },
  {
   "side": "g",
   "date": "2022.12",
   "zh": "乡村规划竞赛 · 国二",
   "en": "Rural planning · 2nd",
   "subZh": "中国城市规划学会",
   "subEn": "UPSC",
   "img": "assets/cert-xiangcun.jpg",
   "href": "#honors"
  },
  {
   "side": "g",
   "date": "2024.09",
   "zh": "国土空间规划竞赛 · 国一",
   "en": "Spatial planning · 1st",
   "subZh": "最佳设计奖",
   "subEn": "Best Design",
   "img": "assets/cert-guotu.jpg",
   "href": "#honors"
  },
  {
   "side": "g",
   "date": "2024.10",
   "zh": "安徽省城乡规划设计研究院 · 实习",
   "en": "Anhui Urban-Rural Planning & Design Institute · intern",
   "subZh": "无人机影像 · 文保数据库",
   "subEn": "Drone imagery · heritage DB",
   "img": "assets/gis-sensitivity.jpg",
   "href": "#about"
  },
  {
   "side": "g",
   "date": "2025.06",
   "zh": "本科毕业 · 前 5%",
   "en": "Graduated · top 5%",
   "subZh": "安徽省优秀毕业生",
   "subEn": "Provincial Outstanding Grad",
   "img": "assets/cert-youxiu.jpg",
   "href": "#honors"
  },
  {
   "side": "m",
   "date": "2026.07",
   "zh": "中国电信 · AI 数据分析",
   "en": "China Telecom · AI analyst",
   "subZh": "价值分层 · 流失 · 陪练",
   "subEn": "Segmentation · churn · coaching",
   "img": "assets/tutor_insight.jpg",
   "href": "#work"
  },
  {
   "side": "m",
   "date": "2026.09",
   "zh": "入读利兹大学 · 硕士",
   "en": "MSc at Leeds",
   "subZh": "城市数据科学与分析 · QS 77",
   "subEn": "Urban Data Science · QS 77",
   "img": "assets/hero-duo.jpg",
   "href": "#about"
  }
 ],
 "work": [
  {
   "id": "tutor",
   "num": "01",
   "group": "ai",
   "domainZh": "LANGGRAPH · RAG · FULL-STACK",
   "domainEn": "LANGGRAPH · RAG · FULL-STACK",
   "titleZh": "AI 学习伙伴：基于 RAG 与 LangGraph 的智能教学平台",
   "titleEn": "AI Learning Companion: RAG + LangGraph Teaching Platform",
   "questionZh": "一个课程问答助手：有课程资料支撑才回答，找不到依据就换个问法再查，还是没有就直说不知道。每次问答都记进学生的掌握度。",
   "questionEn": "How do you make a course tutor answer only with evidence, recover before refusing, and turn every turn into learner state for personalised teaching?",
   "statusZh": "pytest 161 passed / 2 skipped · eval 4/4 · Docker + CI",
   "statusEn": "pytest 161 passed / 2 skipped · eval 4/4 · Docker + CI",
   "designZh": "「证据不够」单独当成一条路径来设计。重新生成的次数有上限，另外写了一个模型永远不给引用的测试用例；课程内容全部放在课程包里，引擎代码里不写任何一门课。",
   "designEn": "Treat insufficient evidence as a first-class path: cap regeneration with its own counter and lock it with an always-uncited regression test; inject all course content via CoursePack so the engine has zero course-specific code.",
   "roleZh": "个人项目 · 全栈",
   "roleEn": "Personal · full-stack",
   "outZh": "161 测试 · 4/4 评估",
   "outEn": "161 tests · 4/4 eval",
   "hl": [
    [
     "回答分三条路：有依据就引用，依据不够先改写再查，还不够就拒答",
     "Three paths: cite, rewrite and retry, or refuse"
    ],
    [
     "修了一个被测试替身藏起来的死循环",
     "Fixed an infinite loop a test double had been hiding"
    ],
    [
     "换一门课只需要放一个新的课程包目录",
     "A new course is just a new course-pack folder"
    ]
   ],
   "stages": [
    [
     "问题",
     "question"
    ],
    [
     "路由",
     "router"
    ],
    [
     "检索",
     "retrieve"
    ],
    [
     "证据检查",
     "evidence_check"
    ],
    [
     "改写重检",
     "rewrite ×2"
    ],
    [
     "引用 / 拒答",
     "cite / refuse"
    ],
    [
     "学习者更新",
     "learner_update"
    ]
   ],
   "chips": [
    "LangGraph StateGraph",
    "Chroma",
    "FastAPI",
    "SQLModel",
    "React 19",
    "SSE"
   ],
   "metrics": [
    [
     "161",
     "后端测试通过",
     "backend tests"
    ],
    [
     "4/4",
     "QA 评估门禁",
     "QA eval gate"
    ],
    [
     "14",
     "知识点",
     "topics"
    ],
    [
     "42",
     "预置题",
     "questions"
    ]
   ],
   "repo": "ai-agent-course-tutor",
   "demo": "demos/tutor/",
   "shots": [
    [
     "demo-tutor.jpg",
     "在线 Demo：检索 → 证据检查 → 改写 → 拒答，右侧实时 Trace 与掌握度",
     "Live demo: retrieve → check → rewrite → refuse with live trace and mastery"
    ],
    [
     "tutor_trace.jpg",
     "Agent Trace：证据不足 → 改写查询 → 重检索 → 主动拒答（Mock 模型）",
     "Agent trace: insufficient → rewrite → re-retrieve → refuse (mock model)"
    ],
    [
     "tutor_insight.jpg",
     "讲师端教学洞察：知识点掌握度矩阵（演示数据）",
     "Instructor insights: topic mastery matrix (demo data)"
    ],
    [
     "tutor_train.jpg",
     "训练闭环：按 Rubric 多维批改并更新掌握度（Mock 批改）",
     "Training loop: rubric grading updates mastery (mock grader)"
    ]
   ],
   "diagram": "tutor",
   "case": {
    "oneZh": "学生端能问答、做练习、跟着项目向导走；讲师端能看全班每个知识点的掌握情况和薄弱点排行。底层是一个不绑定具体课程的 LangGraph 引擎。",
    "oneEn": "A domain-agnostic LangGraph learning engine plus pluggable course packs: evidence-grounded Q&A, graded practice and project coaching for students; mastery matrix, weak-topic ranking and milestone funnel for instructors.",
    "bgZh": "通用聊天机器人放到课程里，会编页码、答非所问，也记不住哪个学生哪里弱。讲师那边则看不到全班的整体情况。",
    "bgEn": "Generic chatbots invent page numbers, drift off-topic and forget where a student is weak; instructors have no class-level view.",
    "chZh": "难点有三个：证据不够时不能乱编，也不能太早放弃；测试全过，真实模型却可能陷进死循环；加新课不能去改引擎。",
    "chEn": "1) Neither hallucinate nor give up too early when evidence is thin; 2) a test double hid an infinite regeneration loop; 3) add courses without touching engine code.",
    "stepsZh": [
     "问答流程是 retrieve → evidence_check，不够就 query_rewrite 再检索，最后引用作答或拒答。三条路径都有单元测试，每一步都写进 Trace，通过 SSE 推到前端。",
     "死循环的来历：如果模型一直不输出引用标记，审核会一直打回重写。测试里用的假模型输出自带一个像引用的前缀，每次都刚好通过，所以测试没发现。我给重写单独计数、设上限，并加了一个「永远不引用」的回归测试。",
     "知识点、评分标准、题库和里程碑都放在 CoursePack 里，加一门课就是加一个目录。学生的掌握度分三种来源记录：问答里碰到过、练习得分、讲师手动修正。",
     "其他：已做过的题不再出、项目向导和个性化清单、简单的 token 鉴权、Docker 部署和 GitHub Actions。中途 sqlmodel 升级导致 70 个测试挂掉，锁到 0.0.25 以下后恢复。"
    ],
    "stepsEn": [
     "Q&A state graph: retrieve → evidence_check → (insufficient) query_rewrite → re-retrieve → cite / refuse. All three paths are unit-tested; each node is written to the agent trace and streamed over SSE.",
     "Unbounded loop fix: an answer that never carries citation markers retriggered regeneration forever, and the test double's prefix happened to pass review. Added a separate counter and cap plus an always-uncited regression test.",
     "Engine / course-pack split: topics, rubric, question bank and milestones are injected via CoursePack; a new course is a new folder. Learner state separates Q&A exposure, practice scores and instructor overrides.",
     "Engineering: exclude_ids for unseen-question rotation, project wizard + personalised checklist, self-signed token auth, Docker and GitHub Actions CI; pinned sqlmodel < 0.0.25 after 70 tests broke on the latest release."
    ],
    "boundaryZh": "说明：截图和在线 Demo 用的是假的 LLM 和 Embedding，离线运行。真实环境接的是火山方舟，没有真实用户上线过。",
    "boundaryEn": "Scope: screenshots and demo run offline with a mock LLM and mock embeddings; the real setup targets Volcengine Ark and has not been validated with live users."
   }
  },
  {
   "id": "miniclaw",
   "num": "02",
   "group": "ai",
   "domainZh": "ZERO-FRAMEWORK · AGENT HARNESS",
   "domainEn": "ZERO-FRAMEWORK · AGENT HARNESS",
   "titleZh": "MiniClaw：零框架终端 Agent Harness",
   "titleEn": "MiniClaw: Zero-Framework Terminal Agent Harness",
   "questionZh": "不用任何 Agent 框架和厂商 SDK，自己从头写一个终端 Agent：改代码先在副本里改，危险操作要人批准，进程崩了能接着跑，每一步都有记录。",
   "questionEn": "Without any agent framework or vendor SDK, how do you hand-write a runtime whose edits are isolated, permissions approved, crashes recoverable and every step auditable?",
   "statusZh": "pytest 516 passed / 1 skipped · evals 10/10 · 运行时仅依赖 httpx",
   "statusEn": "pytest 516 passed / 1 skipped · evals 10/10 · httpx is the only runtime dependency",
   "designZh": "权限看工具「会碰什么」（文件、网络、子进程、密钥），不看工具名字。改动先落在沙箱副本，执行 /apply 才写回；崩溃前没跑完、又不能重复执行的调用，恢复时要人工确认。",
   "designEn": "Decide permissions from declared capabilities, not tool names; edits land in a sandbox copy and are written back atomically only on /apply; unfinished non-idempotent calls need human approval before replay.",
   "roleZh": "个人项目 · 运行时",
   "roleEn": "Personal · runtime",
   "outZh": "516 测试 · 10/10 评测",
   "outEn": "516 tests · 10/10 evals",
   "hl": [
    [
     "按工具声明的能力判断允许、询问还是拒绝",
     "Allow / ask / deny from declared capabilities"
    ],
    [
     "改动先进副本，/apply 之后才写回源码",
     "Edits land in a sandbox copy until /apply"
    ],
    [
     "崩溃恢复时，不能重复执行的操作要人批准",
     "Non-idempotent calls need approval on resume"
    ]
   ],
   "stages": [
    [
     "终端输入",
     "REPL"
    ],
    [
     "状态机",
     "AgentLoop"
    ],
    [
     "上下文预算",
     "Context"
    ],
    [
     "SSE 流",
     "stream"
    ],
    [
     "权限策略",
     "Policy"
    ],
    [
     "沙箱执行",
     "Sandbox"
    ],
    [
     "审批写回",
     "/apply"
    ]
   ],
   "chips": [
    "Agent Loop",
    "Capability Policy",
    "Sandbox Diff",
    "Checkpoint",
    "SSE",
    "Evals"
   ],
   "metrics": [
    [
     "516",
     "自动化测试",
     "tests"
    ],
    [
     "10/10",
     "离线评测",
     "offline evals"
    ],
    [
     "1",
     "运行时依赖",
     "runtime dep"
    ],
    [
     "~9.8k",
     "行 Python",
     "lines of Python"
    ]
   ],
   "repo": "miniclaw-agent-harness",
   "demo": "demos/miniclaw/",
   "term": true,
   "shots": [
    [
     "demo-claw.jpg",
     "在线 Demo：能力矩阵、审批弹窗、沙箱 Diff 与事件流",
     "Live demo: capability matrix, approval modal, sandbox diff, event store"
    ]
   ],
   "diagram": "miniclaw",
   "case": {
    "oneZh": "一个类似 Claude Code 的终端 Agent。主循环、工具调用、上下文预算、记忆、规划、权限、沙箱、技能、子 Agent、定时任务、MCP 客户端、Trace 和评测，都是仓库里自己写的代码。",
    "oneEn": "A Claude-Code-style terminal agent where the loop, tool runtime, context budget, memory, planning, permissions, sandbox, skills, subagents, scheduler, MCP client, tracing and evals are all in-repo code.",
    "bgZh": "常见框架封装太深，默认权限也给得太大。让 Agent 直接改真实代码、或者悄悄执行高危命令，在实际工作里是不能接受的，出了事也查不清楚。",
    "bgEn": "Heavy frameworks hide state and grant broad permissions; silently editing a real codebase or running risky commands is unacceptable and hard to audit.",
    "chZh": "三个问题：权限按什么判断；工具已经产生副作用、结果还没存下来时进程挂了怎么办；流式输出到一半失败，怎么重试才不会重复输出。",
    "chEn": "1) Permission by capability, not tool name; 2) recover when a process dies after a side effect but before the result is saved; 3) retry streaming failures without duplicating output.",
    "stepsZh": [
     "AgentLoop 写成显式状态机，非法的状态跳转直接报错。用 httpx 直接读 SSE 流，自己解析和拼装工具调用，每次运行有预算上限。",
     "每个工具声明自己会碰文件、网络、子进程还是密钥，以及风险等级，统一的策略给出允许、询问或拒绝。改动只写进工作区副本，/apply 审批后用临时文件原子替换。子 Agent 只能用父 Agent 工具的交集，委派层数有限制，后台任务遇到「询问」一律拒绝。",
     "Checkpoint 会校验摘要，并检查工具调用和结果是否成对。没配上对的调用，看它是否声明了幂等：能重放的直接重放，不能的要人批准。",
     "流式请求在第一个事件之前被限流或超时，按指数退避加随机抖动重试，并遵守 Retry-After；一旦开始输出就不再重来。事件日志改成按事件 ID 和序号增量索引。"
    ],
    "stepsEn": [
     "Explicit state machine: illegal transitions raise; SSE is decoded by hand over httpx, tool calls are assembled manually, each run has a budget.",
     "Capability policy: tools declare filesystem / network / subprocess / secrets / risk_level, one policy returns ALLOW / ASK / DENY; edits land in a workspace copy and are atomically written back only after /apply; subagents get the intersection of tool allow-lists and a depth limit; background runs deny anything that would ASK.",
     "Checkpoint integrity: digests plus call/result pairing detect unfinished calls; idempotency declarations decide recovery, and unfinished non-idempotent calls need human approval before replay.",
     "Streaming & logs: rate-limit/timeouts before the first event retry with capped exponential backoff + jitter and honour Retry-After, never after output starts; the event log uses an incremental index on event id and run sequence while keeping duplicate and gap checks."
    ],
    "boundaryZh": "说明：测试、评测和示例都用 FakeModel / ScriptedModel 离线运行，不需要 API Key。这个仓库和公开的 mini-openclaw-harness 是同一个来源。",
    "boundaryEn": "Scope: tests, evals and examples run fully offline with FakeModel / ScriptedModel, no API key; the code shares its origin with the public mini-openclaw-harness project."
   }
  },
  {
   "id": "mcp",
   "num": "03",
   "group": "ai",
   "domainZh": "LANGGRAPH · MCP · REACT",
   "domainEn": "LANGGRAPH · MCP · REACT",
   "titleZh": "MCP 多服务架构 ReAct 智能体",
   "titleEn": "MCP Multi-Server ReAct Agent",
   "questionZh": "一个 Agent 要接天气、文件、地图好几个工具。我希望加工具时不用改主流程，某个服务挂了也不影响其他的。",
   "questionEn": "How can one agent plug into heterogeneous tool servers so that adding a tool never touches the main loop and one failing server never takes the agent down?",
   "statusZh": "19 个离线端到端测试 · 50 并发会话隔离验证 · CI",
   "statusEn": "19 offline end-to-end tests · isolation verified under 50 concurrent sessions · CI",
   "designZh": "每个工具单独做成一个 MCP Server，在配置文件里登记，挂掉就跳过。多步工具调用改用非流式，换稳定性；会话用 session_id 隔开。",
   "designEn": "One MCP server per tool, registered by config and skipped when down; trade streaming for multi-step stability and use session_id as thread_id for isolation.",
   "roleZh": "个人项目 · 全栈",
   "roleEn": "Personal · full-stack",
   "outZh": "19 测试 · 50 并发",
   "outEn": "19 tests · 50 concurrent",
   "hl": [
    [
     "一个工具一个 MCP Server，加工具不碰主流程",
     "One MCP server per tool; the main loop never changes"
    ],
    [
     "自己写了天气和文件两个服务，错误都转成能看懂的提示",
     "Wrote weather and file servers with readable errors"
    ],
    [
     "同一会话排队执行，不同会话可以并发",
     "Same session runs in order; sessions run in parallel"
    ]
   ],
   "stages": [
    [
     "Vue 3",
     "UI"
    ],
    [
     "FastAPI",
     "/chat"
    ],
    [
     "ReAct",
     "LangGraph"
    ],
    [
     "工具选择",
     "tool call"
    ],
    [
     "MCP 服务",
     "servers"
    ],
    [
     "观察",
     "observe"
    ],
    [
     "回答",
     "answer"
    ]
   ],
   "chips": [
    "LangGraph",
    "MCP",
    "Qwen",
    "FastAPI",
    "Vue 3",
    "pytest"
   ],
   "metrics": [
    [
     "19",
     "端到端测试",
     "e2e tests"
    ],
    [
     "50",
     "并发会话验证",
     "concurrent sessions"
    ],
    [
     "3",
     "MCP 工具服务",
     "MCP servers"
    ],
    [
     "0",
     "新增工具改动主链路",
     "loop changes per new tool"
    ]
   ],
   "repo": "mcp-react-agent",
   "demo": "demos/mcp-agent/",
   "shots": [
    [
     "demo-mcp.jpg",
     "在线 Demo：关停某个 MCP 服务后自动跳过、路径越界被拦截",
     "Live demo: a down server is skipped; path escape is blocked"
    ],
    [
     "mcp_ui.png",
     "一次请求触发 get_weather_tips → write_file 两次真实 MCP 调用（离线测试模型）",
     "One request triggers two real MCP calls, get_weather_tips → write_file (offline test model)"
    ]
   ],
   "diagram": "mcp",
   "case": {
    "oneZh": "通义千问加 LangGraph 的 ReAct Agent，通过 MCP 接天气、文件写入和高德地图。后端 FastAPI，前端 Vue 3。",
    "oneEn": "Qwen + LangGraph ReAct agent that reaches weather, file-writing and map tools through MCP, delivered full-stack with FastAPI and Vue 3.",
    "bgZh": "很多多工具 Agent 把工具直接写死在主流程里，协议各不相同，维护很麻烦；外部服务一超时，整次请求就失败。",
    "bgEn": "Multi-tool agents often hard-code tools into the loop; protocols differ, maintenance hurts, and one slow service fails the whole request.",
    "chZh": "通义千问在流式模式下做多步工具调用，会触发 LangGraph 内部的索引错误；多个用户同时用时，上下文会串。",
    "chEn": "Qwen streaming broke LangGraph's internal indexing during multi-step tool calls; user contexts leaked across sessions.",
    "stepsZh": [
     "每个工具是一个独立的 MCP Server，在 servers_config.json 里登记。没配置或者起不来的服务直接跳过。",
     "自己写了两个 MCP Server：一个异步查 OpenWeather，超时、404、5xx 都转成可读的错误；一个写文件，限制了路径和大小。",
     "改成非流式调用后，多步工具链的索引错误没了。另外加了递归步数上限和请求超时。",
     "浏览器生成的 session_id 直接当 checkpointer 的 thread_id。同一会话加锁按顺序跑，不同会话并发。接口错误按 422 / 502 / 503 / 504 区分。"
    ],
    "stepsEn": [
     "MCP multi-server: every tool is its own MCP server registered in servers_config.json; missing or failing servers are skipped.",
     "Two custom servers: async OpenWeather (timeouts / 404 / 5xx become readable errors) and a sandboxed, size-limited file writer.",
     "Stability: switched to non-streaming calls to fix the multi-step indexing error; recursion cap; request timeouts.",
     "Session isolation: a per-browser session_id is the checkpointer thread_id; one session runs serially under a lock, sessions run concurrently; errors map to 422 / 502 / 503 / 504."
    ],
    "boundaryZh": "说明：截图里的回复文字来自脚本化的测试模型，工具调用是真实启动的 MCP 子进程。",
    "boundaryEn": "Scope: the reply text in the screenshot comes from a scripted test model; the tool calls are real MCP subprocess calls."
   }
  },
  {
   "id": "rag",
   "num": "04",
   "group": "ai",
   "domainZh": "RAG · MILVUS · CITATION",
   "domainEn": "RAG · MILVUS · CITATION",
   "titleZh": "Milvus RAG 知识库问答系统",
   "titleEn": "Milvus RAG Knowledge-Base Q&A",
   "questionZh": "给公司内部文档做问答。文件格式很乱，云端 Embedding 时好时坏，我想让每个回答都能点回原文，检索不到靠谱内容时就别硬答。",
   "questionEn": "With messy private documents and an unreliable cloud embedding API, how do you keep answers traceable, the service degradable and weak recalls out of the LLM?",
   "statusZh": "18 个 pytest 用例跑在真实 Milvus Lite 与真实文件上 · CI",
   "statusEn": "18 pytest cases on real Milvus Lite and real files · CI",
   "designZh": "文件格式看内容判断，不信扩展名。每段文字同时存云端和本地两份向量，云端连续出错就熔断 60 秒。相似度不够的片段不交给大模型。",
   "designEn": "Sniff format by content, not extension; dual cloud/local vectors with a 60 s breaker keep it available; chunks below the cosine threshold never reach the LLM.",
   "roleZh": "个人项目 · 全栈",
   "roleEn": "Personal · full-stack",
   "outZh": "18 测试 · 可溯源",
   "outEn": "18 tests · traceable",
   "hl": [
    [
     "看文件内容识别格式，PDF 留页码，DOCX 留标题，CSV 按行",
     "Formats detected from content, with page / heading / row kept"
    ],
    [
     "云端 Embedding 出错就切本地向量，60 秒后再试云端",
     "Falls back to local vectors; retries cloud after 60 s"
    ],
    [
     "相似度太低的片段直接拦下，引用能点回原文",
     "Low-similarity chunks are blocked; citations link back"
    ]
   ],
   "stages": [
    [
     "上传",
     "upload"
    ],
    [
     "格式识别",
     "sniff"
    ],
    [
     "整句切分",
     "chunk"
    ],
    [
     "双向量",
     "embed ×2"
    ],
    [
     "Milvus",
     "index"
    ],
    [
     "阈值拦截",
     "gate"
    ],
    [
     "带引用回答",
     "cite"
    ]
   ],
   "chips": [
    "Milvus",
    "Flask",
    "DashScope / Qwen",
    "sentence-transformers",
    "Vue 3"
   ],
   "metrics": [
    [
     "18",
     "pytest 用例",
     "tests"
    ],
    [
     "2",
     "套向量（云 + 本地）",
     "vector sets"
    ],
    [
     "60s",
     "熔断冷却",
     "circuit breaker"
    ],
    [
     "4",
     "文档格式",
     "file formats"
    ]
   ],
   "repo": "milvus-rag-qa",
   "demo": "demos/rag-kb/",
   "shots": [
    [
     "demo-rag.jpg",
     "在线 Demo：浏览器内真实检索、阈值拦截与引用定位",
     "Live demo: real in-browser retrieval, threshold gate and citations"
    ],
    [
     "rag_ui.png",
     "点击引用 [1]，高亮 PDF 第 2 页原文",
     "Clicking citation [1] highlights page 2 of the PDF"
    ]
   ],
   "diagram": "rag",
   "case": {
    "oneZh": "上传 PDF、DOCX、TXT 或 CSV，系统解析、按整句切分、向量化存进 Milvus。提问时检索并过滤低相似度片段，再让通义千问带引用回答，引用能点回原文的页码或行号。",
    "oneEn": "Upload PDF / DOCX / TXT / CSV → parse, sentence-aware chunking, embed into Milvus → retrieve with a confidence gate → Qwen answers with citations that jump back to page or row.",
    "bgZh": "内部知识库问答常出三种问题：文件解析错、答案没有出处、外部服务一挂整个系统用不了。",
    "bgEn": "Private-KB Q&A usually fails three ways: bad parsing, answers without sources, and total outage when an external service fails.",
    "chZh": "扩展名被改过的文件、GBK 编码的 CSV、中英文混排的切分，还有云端 Embedding 不稳定时检索不能全挂。",
    "chEn": "Files with lying extensions, GBK-encoded CSVs, mixed Chinese/English chunking; retrieval must survive cloud embedding outages.",
    "stepsZh": [
     "按文件内容判断格式：改名成 .txt 的 PDF 照样能解析，冒充 .pdf 的文本直接拒绝。PDF 保留页码，DOCX 保留标题层级和表格，CSV 每行转成「列名: 值」，GBK 编码自动识别。",
     "切分时中英文句号都算句末，长度按一个汉字等于一个英文单词算，重叠部分也以整句为单位。",
     "每段文字同时存一份云端 1024 维向量和一份本地 512 维向量。云端失败就用本地；失败后 60 秒内不再请求云端，之后自动恢复。",
     "余弦相似度低于阈值的片段不交给大模型。如果全部低于阈值，就改成通用回答，并在界面上写明「知识库中未找到相关资料」。"
    ],
    "stepsEn": [
     "Content sniffing: a PDF renamed to .txt still parses, a text file posing as .pdf is rejected; PDFs keep page numbers, DOCX keeps headings and tables, CSV rows become 'column: value', GBK is detected.",
     "Sentence-aware chunking for Chinese and English, counting one Chinese character as one English word; overlap is whole sentences.",
     "Dual vectors + circuit breaker: each chunk stores a 1024-d cloud and a 512-d local vector; retrieval falls back locally and skips the cloud for 60 s after a failure.",
     "Confidence gate: chunks under the cosine threshold never reach the LLM; if all fail, the UI says nothing relevant was found and answers generally."
    ],
    "boundaryZh": "说明：测试里的 Embedding 用确定性哈希代替，LLM 是桩，其余都走真实流程。",
    "boundaryEn": "Scope: tests use a deterministic hashing embedder and a stub LLM; everything else is the production path."
   }
  },
  {
   "id": "ab",
   "num": "05",
   "group": "data",
   "domainZh": "EXPERIMENTATION · INFERENCE",
   "domainEn": "EXPERIMENTATION · INFERENCE",
   "titleZh": "手游 A/B 实验：关卡门槛与留存",
   "titleEn": "Mobile-Game A/B Test: Gate Position & Retention",
   "questionZh": "手游 Cookie Cats 把第一个关卡门槛从第 30 关挪到第 40 关，要不要全量上线？",
   "questionEn": "Should the first gate move from level 30 to level 40?",
   "statusZh": "7 日留存显著下降 0.82pp（p = 0.002）· 建议不上线",
   "statusEn": "7-day retention down 0.82pp (p = 0.002) · do not ship",
   "designZh": "先检查分流比例对不对，再看结果。留存这种比例指标用 z 检验加 Newcombe 区间，游戏局数这种长尾数据用 Mann-Whitney U；结果不显著时先算功效，再决定怎么说。",
   "designEn": "Check SRM before reading results; z-test with Newcombe CI for proportions, Mann-Whitney U for long tails; compute power before calling anything non-significant.",
   "roleZh": "个人项目 · 实验分析",
   "roleEn": "Personal · experimentation",
   "outZh": "不上线 · p = 0.002",
   "outEn": "no ship · p = 0.002",
   "hl": [
    [
     "先查分流：49.6% / 50.4%，p = 0.009，没有到告警线",
     "Checked the split first: 49.6 / 50.4%, p = 0.009"
    ],
    [
     "z 检验和 5000 次 Bootstrap 结果一致",
     "z-test and 5,000 bootstrap draws agree"
    ],
    [
     "1 日留存的功效只有 43%，不显著不能说明没影响",
     "Day-1 power was only 43%"
    ]
   ],
   "stages": [
    [
     "数据校验",
     "validate"
    ],
    [
     "SRM",
     "χ²"
    ],
    [
     "比例检验",
     "z + CI"
    ],
    [
     "Bootstrap",
     "×5000"
    ],
    [
     "长尾检验",
     "MWU"
    ],
    [
     "功效 / MDE",
     "power"
    ],
    [
     "决策",
     "decide"
    ]
   ],
   "chips": [
    "SciPy",
    "statsmodels",
    "Bootstrap",
    "Power / MDE",
    "Hash bucketing"
   ],
   "metrics": [
    [
     "90,189",
     "名玩家",
     "players"
    ],
    [
     "−0.82pp",
     "7 日留存",
     "D7 retention"
    ],
    [
     "0.002",
     "p 值",
     "p-value"
    ],
    [
     "43%",
     "1 日留存功效",
     "D1 power"
    ]
   ],
   "repo": "cookie-cats-ab-test",
   "demo": "demos/ab-test/",
   "shots": [
    [
     "demo-ab.jpg",
     "在线 Demo：改数字即可实时重算 p 值、置信区间、功效与 MDE",
     "Live demo: recompute p, CIs, power and MDE as you type"
    ],
    [
     "ab_02_bootstrap_retention.png",
     "Bootstrap 留存差异分布",
     "Bootstrap retention differences"
    ],
    [
     "ab_01_eda.png",
     "数据概览",
     "EDA"
    ],
    [
     "ab_04_power_curve.png",
     "功效曲线",
     "Power curve"
    ]
   ],
   "diagram": "ab",
   "case": {
    "oneZh": "主指标是 7 日留存，次要指标 1 日留存，护栏指标是 14 天内的游戏局数。按分流检查、显著性检验、Bootstrap、功效和最小可检测效应、Hash 分流的顺序走了一遍。",
    "oneEn": "Primary D7 retention, secondary D1, guardrail 14-day rounds; the full SRM → tests → bootstrap → power/MDE → hash bucketing workflow.",
    "bgZh": "产品的直觉是门槛往后挪能减少早期流失，需要数据给出一个能拍板的结论。",
    "bgEn": "Product intuition said a later gate would reduce early churn; the decision needed evidence.",
    "chZh": "游戏局数长尾很严重，最大值 49,854，99 分位才 493；1 日留存不显著，但样本量其实不够。",
    "chEn": "Game rounds are extremely long-tailed (max 49,854 vs p99 493); D1 is non-significant but under-powered.",
    "stepsZh": [
     "去掉 1 个异常用户。卡方检验看分流，49.6% 对 50.4%，p = 0.009，没到 p < 0.001 的告警线。",
     "留存用双比例 z 检验加 Newcombe 置信区间，再用 5,000 次 Bootstrap 核对。7 日留存从 19.02% 降到 18.20%，95% 区间是 [−1.33, −0.31] 个百分点。",
     "游戏局数同时用 Mann-Whitney U 和 Welch t / Bootstrap 均值差，并说明这两种检验回答的不是同一个问题。",
     "1 日留存的功效只有 43%，所以「不显著」不能写成「没影响」。最后用 MD5 加盐演示了 Hash 分流的一致性和正交性。结论是不上线。"
    ],
    "stepsEn": [
     "Validation & SRM: one outlier removed; chi-square on the 49.6 / 50.4 split (p = 0.009, under the p < 0.001 alarm).",
     "Retention: two-proportion z-test with Newcombe CI and a 5,000-resample bootstrap; D7 19.02% → 18.20%, 95% CI [−1.33, −0.31] pp.",
     "Long tail: Mann-Whitney U alongside Welch t and bootstrap mean difference, explaining that they answer different questions.",
     "Power & MDE: D1 power is only 43%, so non-significant is not no-effect; MD5 + salt bucketing demonstrates consistency and orthogonality."
    ],
    "boundaryZh": "说明：用公开数据集复现，结论只针对这次实验的样本。",
    "boundaryEn": "Scope: public dataset; conclusions apply to this experiment."
   }
  },
  {
   "id": "insurance",
   "num": "06",
   "group": "data",
   "domainZh": "IMBALANCED ML · RISK SCORING",
   "domainEn": "IMBALANCED ML · RISK SCORING",
   "titleZh": "车险理赔概率预测",
   "titleEn": "Auto-Insurance Claim Prediction",
   "questionZh": "车险数据里理赔和不理赔的比例是 1:26，特征全是匿名的。我想要一个评估结果可信、能直接拿来分风险等级的理赔概率。",
   "questionEn": "On anonymised features with a 1:26 class ratio, how do you get a claim probability whose evaluation can be trusted and that is usable for risk tiers?",
   "statusZh": "留出集 AUC 0.627 · Top-10% 理赔率 2.0×",
   "statusEn": "Hold-out AUC 0.627 · top-10% claim rate 2.0×",
   "designZh": "一开始就留出 20% 的数据不碰。编码、采样都只在训练折里做。评估看 AUC、AUPRC 和 Gini，不看准确率。",
   "designEn": "Freeze a 20% hold-out first and keep every encoding and resampling step inside training folds; judge with AUC / AUPRC / Gini, never accuracy.",
   "roleZh": "个人项目 · 建模",
   "roleEn": "Personal · modelling",
   "outZh": "AUC 0.627 · 2.0×",
   "outEn": "AUC 0.627 · 2.0×",
   "hl": [
    [
     "发现先 SMOTE 再交叉验证造成的泄露，AUC 从 0.855 改回 0.627",
     "Found a SMOTE-before-CV leak: 0.855 → 0.627"
    ],
    [
     "缺失值单独当一类，另加缺失标记",
     "Kept missingness as its own category plus a flag"
    ],
    [
     "折内目标编码，特征从 60 个筛到 16 个",
     "In-fold target encoding; 60 → 16 features"
    ]
   ],
   "stages": [
    [
     "元数据",
     "metadata"
    ],
    [
     "冻结留出集",
     "hold-out"
    ],
    [
     "缺失处理",
     "missing"
    ],
    [
     "折内编码",
     "TE"
    ],
    [
     "特征筛选",
     "16"
    ],
    [
     "10 折 XGB",
     "XGBoost"
    ],
    [
     "概率校准",
     "calibrate"
    ]
   ],
   "chips": [
    "XGBoost",
    "scikit-learn",
    "imbalanced-learn",
    "Target encoding",
    "Calibration"
   ],
   "metrics": [
    [
     "595k",
     "训练保单",
     "training policies"
    ],
    [
     "0.627",
     "留出集 AUC",
     "hold-out AUC"
    ],
    [
     "2.0×",
     "Top-10% 理赔率",
     "top-10% lift"
    ],
    [
     "16",
     "最终特征",
     "final features"
    ]
   ],
   "repo": "insurance-claim-prediction",
   "shots": [
    [
     "ins_04_roc_pr_leaky_vs_correct.png",
     "泄露评估（虚线）与正确评估的 ROC / PR 对比",
     "Leaky (dashed) vs correct ROC / PR"
    ],
    [
     "ins_05_lift_and_gains.png",
     "提升度与累计增益",
     "Lift and gains"
    ],
    [
     "ins_03_feature_importance.png",
     "特征重要性",
     "Feature importance"
    ]
   ],
   "diagram": "ins",
   "case": {
    "oneZh": "Porto Seguro 数据，训练集 59.5 万条，要预测 89.3 万条，理赔率只有 3.64%。最后输出校准过的理赔概率和风险分层。",
    "oneEn": "Porto Seguro data: 595k training rows, 893k to score, 3.64% positives; outputs calibrated claim probabilities and risk tiers.",
    "bgZh": "一个准确率 96.34% 的逻辑回归，效果和「全部猜不理赔」一样，所以准确率在这里没有意义。",
    "bgEn": "A 96.34%-accurate logistic regression is identical to predicting 'no claim' for everyone — accuracy is meaningless here.",
    "chZh": "最初的方案先做 SMOTE 再交叉验证，合成样本混进了验证折，AUC 被抬到 0.855。",
    "chEn": "The original notebook ran SMOTE before cross-validation, leaking synthetic samples into validation folds and inflating AUC to 0.855.",
    "stepsZh": [
     "先按列名规则把特征分成二元、名义、有序、连续四类，记下每列的缺失率和要不要保留，后面的清洗和编码都按这张表来。",
     "缺失率超过 67% 的列删掉。有些离散变量缺失的人理赔率更高，就把缺失单独当一类；连续变量用中位数填，再加一个缺失标记。",
     "20% 留出集全程不碰。104 个取值的高基数变量在折内做平滑目标编码；二阶交互先按方差、再按 XGBoost 增益筛到 16 个；ps_calc_* 这类特征单独的 AUC 不超过 0.503，直接删掉。",
     "10 折模型取平均，校准后预测均值 3.65%，和实际一致。留出集 AUC 0.627，AUPRC 是随机水平的 1.7 倍，风险最高的 10% 保单理赔率是平均的 2.0 倍。"
    ],
    "stepsEn": [
     "Metadata table: features typed as binary / nominal / ordinal / interval with missing rates and keep decisions driving cleaning and encoding.",
     "Missingness as signal: drop columns > 67% missing; keep missing as its own category where it carries higher claim rates; median-impute continuous features with a flag.",
     "Leak-free protocol: untouched 20% hold-out; in-fold smoothed target encoding for a 104-level feature; interactions filtered to 16 by variance and XGBoost gain; ps_calc_* dropped (single-feature AUC ≤ 0.503).",
     "Result: averaged 10-fold models, calibrated mean 3.65% matches reality; AUC 0.627, AUPRC 1.7× random, riskiest decile claims at 2.0× average."
    ],
    "boundaryZh": "说明：0.627 是没有泄露的真实结果，0.855 只是拿来对比的错误示范。",
    "boundaryEn": "Scope: 0.627 is the leak-free figure; 0.855 is shown only as the leaky counter-example."
   }
  },
  {
   "id": "yelp",
   "num": "07",
   "group": "data",
   "domainZh": "EDA · NLP · SPATIAL",
   "domainEn": "EDA · NLP · SPATIAL",
   "titleZh": "Yelp 平台多维数据分析",
   "titleEn": "Yelp Platform Analytics",
   "questionZh": "526 万条 Yelp 评论，我想回答几个点评平台关心的问题：星级准不准，内容主要是谁写的，差评都在抱怨什么。",
   "questionEn": "Across 5.26M reviews, what should a review platform care about: are ratings trustworthy, who produces content, what do bad reviews say?",
   "statusZh": "免费 Colab 约 6 分钟跑完全量 · 修复精英用户分组颠倒 bug",
   "statusEn": "Full run in ~6 min on free Colab · fixed an inverted elite-user grouping bug",
   "designZh": "计数和趋势用全量数据算，文本分析用固定随机种子抽样。每个发现最后都落到平台或商户能做的事上。",
   "designEn": "Exact statistics on the full data, fixed-seed samples for text; every finding is translated into an action for the platform or merchant.",
   "roleZh": "个人项目 · 分析",
   "roleEn": "Personal · analytics",
   "outZh": "5 个业务视角",
   "outEn": "5 business angles",
   "hl": [
    [
     "3.5 GB 数据分块读，免费 Colab 6 分钟左右跑完",
     "3.5 GB read in chunks; about 6 minutes on free Colab"
    ],
    [
     "elite 字段里的 \"None\" 是字符串，差点把用户分组弄反",
     "The \"None\" string in elite nearly flipped the user groups"
    ],
    [
     "用 log-odds、VADER 和二元词组网络看差评",
     "log-odds, VADER and bigram networks on bad reviews"
    ]
   ],
   "stages": [
    [
     "读取",
     "load"
    ],
    [
     "清洗",
     "clean"
    ],
    [
     "供给",
     "supply"
    ],
    [
     "内容",
     "content"
    ],
    [
     "用户",
     "users"
    ],
    [
     "时间",
     "time"
    ],
    [
     "单店口碑",
     "store"
    ]
   ],
   "chips": [
    "pandas",
    "seaborn",
    "folium",
    "NLTK / VADER",
    "TextBlob",
    "NetworkX"
   ],
   "metrics": [
    [
     "5.26M",
     "条评论",
     "reviews"
    ],
    [
     "68%",
     "评论来自前 10% 用户",
     "from top-10% users"
    ],
    [
     "2.7×",
     "精英用户有用票",
     "elite useful votes"
    ],
    [
     "0.31–0.38",
     "情感与星级相关",
     "sentiment-star ρ"
    ]
   ],
   "repo": "yelp-review-analytics",
   "shots": [
    [
     "14_praise_vs_complaints.png",
     "好评与差评用词差异（log-odds）",
     "Praise vs complaint vocabulary (log-odds)"
    ],
    [
     "08_user_concentration.png",
     "评论集中度",
     "Review concentration"
    ],
    [
     "10_checkin_heatmap.png",
     "签到热力图：周末晚间高峰",
     "Check-in heatmap"
    ],
    [
     "16_bigram_networks.png",
     "二元词组网络",
     "Bigram networks"
    ]
   ],
   "diagram": "yelp",
   "case": {
    "oneZh": "从商户分布、评论内容、用户行为、到店时间和单店口碑五个方面做探索分析，另外对一家韩式烤肉店做了文本挖掘和情感分析。",
    "oneEn": "EDA from five angles — supply, content, users, visit time and single-store reputation — plus text mining on one Korean BBQ restaurant.",
    "bgZh": "点评平台想知道星级有没有虚高、内容靠哪些人撑着、商户该改什么。",
    "bgEn": "A review platform needs to know whether stars are inflated, who it depends on and what merchants should fix.",
    "chZh": "3.5 GB 的评论表在免费 Colab 上内存不够；elite 字段里的「None」是字符串，不是空值。",
    "chEn": "A 3.5 GB review table on free Colab; 'None' in the elite field is a string, not null.",
    "stepsZh": [
     "分块读取。计数和趋势用全量精确算，文本分析用 10% 固定种子抽样。",
     "如果用 isnull() 判断 elite，精英用户和普通用户会整组对调。改成按字符串判断，再核对了一遍。",
     "用 log-odds 比较好评和差评的用词，VADER、AFINN、TextBlob 三种方法打情感分，再画二元词组网络看「服务」「肉」「排队」。",
     "结果：43% 的评论是 5 星，所以 4 星其实只算中等；前 10% 的用户写了 68% 的评论；差评更长，也更容易被点「有用」；那家烤肉店的差评集中在账单、小费、优惠券和排队。"
    ],
    "stepsEn": [
     "Chunked reads: exact counts and trends on the full data, text on a fixed-seed 10% sample.",
     "Data trap: isnull() would invert elite vs regular users; switched to a string check and verified.",
     "Text: log-odds vocabulary, VADER / AFINN / TextBlob scoring, bigram networks around service, meat and waiting.",
     "Findings: 43% of reviews are 5★ so 4★ is merely average; top-10% users write 68% of reviews; negative reviews are longer and more useful; one store's complaints are about bills, tips, coupons and queues."
    ],
    "boundaryZh": "说明：用 Yelp 公开数据集复现。",
    "boundaryEn": "Scope: public Yelp dataset."
   }
  }
 ],
 "internship": {
  "orgZh": "中国电信 · AI 数据分析师",
  "orgEn": "China Telecom · AI Data Analyst",
  "dateZh": "2026.07 – 2026.09",
  "dateEn": "2026.07 – 2026.09",
  "cases": [
   {
    "tag": "STOCK · VALUE SEGMENTATION",
    "titleZh": "存量用户价值洞察与精准经营",
    "titleEn": "Existing-User Value Insight & Precision Marketing",
    "oneZh": "千万级融合套餐用户，数据分散在资费、宽带活跃、业务办理好几张表里。我用 SQL 把这些表关联起来，做了一个用户价值分层，找出值得重点营销的人。",
    "oneEn": "On ten-million-scale bundle subscribers' tariff, broadband activity and service history, built a SQL-based value segmentation model to find high-potential users and sharpen marketing.",
    "ptsZh": [
     "价值信号散在不同的表里，只看套餐字段看不出用户真正值多少。我设计了一个多层筛选漏斗和加权特征，把这些零散行为折算成一个统一的价值分。",
     "用 SQL 按实收金额、宽带是否活跃、入网时长、近半年有没有办过业务等条件一层层筛，把目标人群收窄到高潜力用户。",
     "再用黑红名单、价格敏感度、投诉记录、拒接外呼、改过套餐等标签做一轮过滤，去掉高风险、不太会响应的用户，少做无效营销。",
     "按语音和流量的使用占比算饱和度，给每个人打一个业务提升潜力分，最后交出能直接执行的名单和经营建议。"
    ],
    "ptsEn": [
     "Value signals were split across tariff, broadband and service tables; designed a multi-level funnel and weighted feature system that turned fragmented behaviour into one value score.",
     "Automated SQL targeting on paid-amount thresholds, broadband activity, tenure and six-month service history, narrowing the audience step by step.",
     "Built a risk-filter rule engine over blacklists, price sensitivity, complaints, call aversion and plan changes to drop high-risk, low-response users.",
     "Computed voice/data saturation to score upgrade potential and delivered executable user lists and recommendations."
    ]
   },
   {
    "tag": "CHURN · ATTRIBUTION",
    "titleZh": "离网用户流失原因分析",
    "titleEn": "Churned-User Root-Cause Analysis",
    "oneZh": "把历史派单、协议状态、语音 / 流量 / 宽带使用量这些数据合在一起，搭了一个每月跑一次的离网用户分析，看用户是被异网抢走了、根本不用了，还是对资费不满。",
    "oneEn": "Combined campaign dispatches, contract status and voice / data / broadband usage into a monthly churn analysis that recovers real causes such as competitor switching, inactivity and billing disputes.",
    "ptsZh": [
     "离网原因很杂，看单个指标判断不准。我用 pandas 把签转结果、营销记录、协议状态和使用量关联起来，写成一套规则来判定原因，结果能解释，也少了误判。",
     "把最终签转结果和历史派单按时间对齐，看用户离网前接到过哪些营销、有没有回应，找出因为营销没用或体验差而走的人。",
     "算了协议剩余期限、语音 / 流量 / 宽带的月环比，用来发现「协议到期没续」「用量突然掉下来」这类预警信号。",
     "牵头定了流失原因的分类标签（异网竞争、资费争议、不再使用等），每月出一份统计报告，给挽留团队调整策略用。"
    ],
    "ptsEn": [
     "Built a Python cross-validation framework joining sign-off results, campaign records, contract status and usage with rule-based attribution, reducing misclassification and improving explainability.",
     "Aligned pre-churn marketing touchpoints and responses on a timeline to find users lost to ineffective campaigns or poor experience.",
     "Derived contract-remaining and month-over-month usage features to flag 'contract expired, not renewed' and 'usage collapse' early warnings.",
     "Led the churn-reason taxonomy (competitor, billing dispute, inactivity) and monthly reports for the retention team."
    ]
   },
   {
    "tag": "LLM · RAG · EVAL",
    "titleZh": "AI 智能陪练平台建设",
    "titleEn": "AI Sales-Coaching Platform",
    "oneZh": "参与做了一个基于电信 TeleAgent 大模型的营销陪练平台。用 Prompt 和知识库把业务知识喂给模型，配合 RAG 让模型扮演客户，营销人员跟它练话术。",
    "oneEn": "Helped build an AI coaching platform on China Telecom's TeleAgent LLM, injecting business knowledge through prompts and a knowledge base with RAG for simulated customer role-play.",
    "ptsZh": [
     "业务知识很复杂，直接给大模型它理解不了。我设计了结构化的知识切片和向量索引，搭了「知识大纲 → 问答对」的标注流程，又调了 Prompt 模板，让多轮对话答得更准、更前后一致。",
     "整理业务知识大纲，做成覆盖工具使用和成交技巧的语料库，切分后做了向量化。",
     "按客户经营的真实场景写多轮一问一答的训练数据，用 Prompt 编排模拟营销对话里的不同分支。",
     "参与设计按对练表现评估岗位能力的办法，定了量化打分的维度，结合模型输出生成能力诊断报告。"
    ],
    "ptsEn": [
     "Designed structured knowledge slicing and vector indexing plus an outline → Q&A annotation pipeline, and tuned prompt templates for multi-turn accuracy and consistency.",
     "Built the structured corpus on tool skills and conversion techniques, chunked and embedded.",
     "Designed multi-turn role-play datasets with prompt-orchestrated dialogue branches.",
     "Helped design quantified scoring dimensions and model-generated capability diagnosis reports."
    ]
   }
  ]
 },
 "atlas": [
  {
   "tag": "RASTER · AHP · OVERLAY",
   "titleZh": "长江上游城市岸线生态敏感性评价：以重庆主城区为例",
   "titleEn": "Ecological Sensitivity of Upper-Yangtze Urban Shorelines (Chongqing)",
   "shortZh": "7 个因子用 AHP 定权做栅格叠加，评价两江岸线的生态敏感性。后来用 Python 重写了一遍。",
   "shortEn": "Seven-factor AHP raster overlay of shoreline sensitivity; later rebuilt in Python.",
   "repo": "chongqing-shoreline-sensitivity",
   "bodyZh": "本科课程研究：7 因子 AHP 栅格叠加评价两江岸线生态敏感性。现已用 GeoPandas / Rasterio 重写为可复现流水线，并补做 300 次权重扰动与因子方向检验——方向修正后 83% 像元换了等级，权重扰动下平均稳定度 0.76。详见精选项目 08。",
   "bodyEn": "Undergraduate study: a seven-factor AHP raster overlay of shoreline sensitivity. Now rebuilt in GeoPandas / Rasterio with 300 weight draws and a direction check — flipping two factor directions moves 83% of pixels, weight noise leaves mean stability at 0.76. See project 08.",
   "imgs": [
    [
     "gis-sensitivity.jpg",
     "原 ArcGIS 成果：综合生态敏感性分级",
     "Original ArcGIS map"
    ],
    [
     "cq_02_sensitivity_paper.png",
     "Python 复现",
     "Python reproduction"
    ],
    [
     "cq_04_weight_stability.png",
     "权重扰动稳定度",
     "Weight stability"
    ]
   ],
   "py": true
  },
  {
   "tag": "POI · KDE · ELLIPSE",
   "titleZh": "广州市三星级及以上酒店空间分布分析",
   "titleEn": "Spatial Pattern of 3★+ Hotels in Guangzhou",
   "shortZh": "用高德 POI、核密度和标准差椭圆，看星级酒店在哪里扎堆、往哪个方向扩。",
   "shortEn": "Amap POIs, KDE and a deviational ellipse on where star hotels cluster and spread.",
   "bodyZh": "爬取 2022 年高德 POI 并筛选星级酒店；标准差椭圆刻画方向与离散，分星级核密度对比热点并三维可视化。结论：多中心集聚并向外扩散，星级与空间聚合度正相关，整体南北向发展，2000 年后向南拓展。",
   "bodyEn": "2022 Amap POIs filtered to star hotels; standard-deviational ellipse for direction, KDE by star level and 3D density. Result: polycentric clustering spreading outward, higher stars cluster tighter, north–south growth with a southward shift after 2000.",
   "imgs": [
    [
     "gis-kde.jpg",
     "标准差椭圆与核密度",
     "Ellipse and KDE"
    ],
    [
     "gis-kde3.jpg",
     "分星级核密度",
     "KDE by star level"
    ],
    [
     "gis-3d.jpg",
     "核密度三维可视化",
     "3D density"
    ]
   ]
  },
  {
   "tag": "POINT PATTERN · AUTOCORRELATION",
   "titleZh": "安徽省 499 个乡村振兴示范村的空间格局",
   "titleEn": "Spatial Pattern of 499 Rural-Revitalisation Villages in Anhui",
   "shortZh": "用最近邻指数、核密度和 Gi* 热点，看 499 个示范村是怎么分布的。",
   "shortEn": "Nearest-neighbour, KDE and Gi* hot spots for 499 model villages.",
   "bodyZh": "逐一拾取 499 村坐标建库：平均最近邻 R = 0.83（集聚型），不平衡指数 S = 0.21；核密度识别阜阳、淮南、黄山 3 个高密度核心，Gi* 呈「大分散、小集聚」，标准差椭圆呈西北—东南走向。缓冲区叠加：84.4% 位于河流 5 km 内，48.5% 位于高速 5 km 内，80% 坡度在 0–20°。",
   "bodyEn": "Geocoded all 499 villages: nearest-neighbour R = 0.83 (clustered), imbalance S = 0.21; KDE finds three cores, Gi* shows large dispersion with small clusters, the ellipse runs NW–SE. Buffers: 84.4% within 5 km of rivers, 48.5% within 5 km of motorways, 80% on 0–20° slopes.",
   "imgs": [
    [
     "ah-kde.jpg",
     "核密度：3 个高密度核心区",
     "KDE: three high-density cores"
    ],
    [
     "ah-hotspot.jpg",
     "Getis-Ord Gi* 冷热点",
     "Getis-Ord Gi* hot/cold spots"
    ],
    [
     "ah-ellipse.jpg",
     "标准差椭圆：西北—东南走向",
     "Standard-deviational ellipse: NW–SE"
    ]
   ]
  },
  {
   "tag": "URBAN DESIGN · NATIONAL 1ST PRIZE",
   "titleZh": "一水润半岛 · 创艺兴九龙：九龙半岛电厂片区更新规划设计",
   "titleEn": "Kowloon Peninsula Power-Plant District Regeneration (Chongqing)",
   "shortZh": "全国大学生国土空间规划设计竞赛一等奖，同时拿了最佳设计奖。",
   "shortEn": "National spatial-planning design competition, 1st prize and Best Design.",
   "bodyZh": "第四届全国大学生国土空间规划设计竞赛（本科生组）一等奖、最佳设计奖。从发电流程视角组织韧性山城、TOD、慢行与工业遗产更新。",
   "bodyEn": "National 1st prize and Best Design, 4th National Spatial Planning Design Competition. Organised around the power-generation process: resilient hill city, TOD, slow mobility and industrial heritage.",
   "imgs": [
    [
     "board-01.jpg",
     "展板 1",
     "Board 1"
    ],
    [
     "board-02.jpg",
     "展板 2",
     "Board 2"
    ],
    [
     "board-03.jpg",
     "展板 3",
     "Board 3"
    ],
    [
     "board-04.jpg",
     "展板 4",
     "Board 4"
    ]
   ]
  }
 ],
 "honors": [
  {
   "cat": "comp",
   "levelZh": "国家级 · 一等奖",
   "levelEn": "National · 1st",
   "titleZh": "第四届全国大学生国土空间规划设计竞赛（本科生组）一等奖 · 最佳设计奖",
   "titleEn": "4th National Undergraduate Spatial Planning Design Competition — 1st Prize & Best Design",
   "metaZh": "2024.09 · 竞赛组委会 / 自然资源部人力资源开发中心",
   "metaEn": "2024.09 · Organising committee / MNR HR Development Centre",
   "img": "cert-guotu.jpg"
  },
  {
   "cat": "comp",
   "levelZh": "国家级 · 二等奖",
   "levelEn": "National · 2nd",
   "titleZh": "全国高等院校城乡规划专业大学生乡村规划方案竞赛 · 村庄规划方案单元二等奖",
   "titleEn": "National Rural Planning Competition — Village Plan, 2nd Prize",
   "metaZh": "2022.12 · 中国城市规划学会",
   "metaEn": "2022.12 · Urban Planning Society of China",
   "img": "cert-xiangcun.jpg"
  },
  {
   "cat": "acad",
   "levelZh": "省级",
   "levelEn": "Provincial",
   "titleZh": "2025 届安徽省普通高等学校优秀毕业生",
   "titleEn": "Anhui Provincial Outstanding Graduate (2025)",
   "metaZh": "2025.04",
   "metaEn": "2025.04",
   "img": "cert-youxiu.jpg"
  },
  {
   "cat": "acad",
   "levelZh": "学业",
   "levelEn": "Academic",
   "titleZh": "本科 GPA 专业前 5%",
   "titleEn": "Top 5% GPA in cohort",
   "metaZh": "安徽建筑大学 · 城乡规划",
   "metaEn": "Anhui Jianzhu University"
  },
  {
   "cat": "lead",
   "levelZh": "领导力",
   "levelEn": "Leadership",
   "titleZh": "班长 · 优秀学生干部 · 三好学生",
   "titleEn": "Class monitor · Outstanding Student Leader · Merit Student",
   "metaZh": "多次获得校级奖学金、社会奖学金",
   "metaEn": "Multiple university and corporate scholarships"
  },
  {
   "cat": "acad",
   "levelZh": "语言",
   "levelEn": "Language",
   "titleZh": "雅思 IELTS 总分 6.5",
   "titleEn": "IELTS Academic 6.5 overall",
   "metaZh": "可使用英文阅读论文、文档与完成课程汇报",
   "metaEn": "Working English for papers, docs and presentations"
  },
  {
   "cat": "acad",
   "levelZh": "学业",
   "levelEn": "Academic",
   "titleZh": "利兹大学 · 城市数据科学与分析硕士",
   "titleEn": "MSc Urban Data Science & Analytics, University of Leeds",
   "metaZh": "QS 世界大学排名第 77 · 2027.09 毕业",
   "metaEn": "QS World #77 · graduating 2027.09"
  }
 ],
 "about": {
  "bioZh": [
   "我本科学的是城乡规划，五年下来养成一个习惯：动手之前先问清楚是谁、在哪、为什么。转做数据以后，这个习惯变成先跟业务把问题和指标口径对齐，再挑方法，最后给能执行的建议。",
   "我比较在意结论站不站得住。Yelp 项目里，一个字段的处理差点把精英用户和普通用户整组弄反；车险项目里，先过采样再交叉验证让 AUC 虚高到 0.855，改完是 0.627。做 Agent 时，我会给工具故障、并发、死循环和崩溃恢复都写离线测试。",
   "现在想找数据分析或 AI 应用方向的实习，随时可以到岗，能实习 6 个月，城市不限。"
  ],
  "bioEn": [
   "I studied urban planning for five years, which left me with a habit: before doing anything, ask who, where and why. In data work that became: agree on the question and the metric definitions with the business, then pick a method, then give advice someone can act on.",
   "I care whether a result holds up. In the Yelp project one field nearly swapped elite and regular users; in the insurance project, oversampling before cross-validation pushed AUC to 0.855 when the real figure was 0.627. For agents I write offline tests for tool failures, concurrency, loops and crash recovery.",
   "I'm looking for a data analysis or AI application internship. I can start any time, stay six months, and work in any city."
  ],
  "skills": [
   [
    "Agent 工程",
    "Agent engineering",
    "LangGraph StateGraph · 条件路由 · ReAct · MCP Server / Client · 权限与沙箱 · Checkpoint · SSE"
   ],
   [
    "RAG 与评测",
    "RAG & evaluation",
    "Chroma / Milvus · 切分与 Embedding 降级 · 证据分级与拒答 · 离线 Evals · 故障注入 · FakeModel"
   ],
   [
    "后端 / 前端",
    "Backend / frontend",
    "Python · FastAPI / Flask · SQLModel · React / Vue 3 + TypeScript · Docker · GitHub Actions"
   ],
   [
    "数据分析",
    "Data analytics",
    "SQL · pandas / NumPy · R · 指标体系 · 漏斗 / 留存 / 流失 · 用户分群 · Tableau / Power BI"
   ],
   [
    "统计与建模",
    "Statistics & ML",
    "A/B 测试 · 假设检验 · Bootstrap · 功效 / MDE · XGBoost / scikit-learn · 不平衡分类 · 无泄露评估"
   ],
   [
    "空间分析",
    "Spatial analysis",
    "ArcGIS / QGIS · 核密度 · 空间自相关 · 栅格叠加 · AHP · folium"
   ]
  ],
  "exp": [
   {
    "dateZh": "2026.09 – 2027.09",
    "dateEn": "2026.09 – 2027.09",
    "titleZh": "University of Leeds · 城市数据科学与分析（硕士）",
    "titleEn": "University of Leeds · MSc Urban Data Science & Analytics",
    "noteZh": "QS 世界第 77 · 雅思 6.5 · 空间数据科学、机器学习、城市分析",
    "noteEn": "QS World #77 · IELTS 6.5 · spatial data science, ML, urban analytics"
   },
   {
    "dateZh": "2026.07 – 2026.09",
    "dateEn": "2026.07 – 2026.09",
    "titleZh": "中国电信 · AI 数据分析师（实习）",
    "titleEn": "China Telecom · AI Data Analyst (intern)",
    "noteZh": "价值分层 · 流失归因 · AI 陪练平台",
    "noteEn": "Value segmentation · churn · AI coaching"
   },
   {
    "dateZh": "2024.10 – 2024.12",
    "dateEn": "2024.10 – 2024.12",
    "titleZh": "安徽省城乡规划设计研究院 · 数据分析（实习）",
    "titleEn": "Anhui Urban & Rural Planning Institute · Data intern",
    "noteZh": "5000+ 无人机影像结构化，厘米级三维实景模型；300+ 文保单位可检索数据库",
    "noteEn": "5,000+ drone images; cm-level 3D model; 300+ heritage-site database"
   },
   {
    "dateZh": "2022.07 – 2022.09",
    "dateEn": "2022.07 – 2022.09",
    "titleZh": "池州市规划勘察设计研究总院 · 数据分析（实习）",
    "titleEn": "Chizhou Planning & Survey Institute · Data intern",
    "noteZh": "ArcGIS 二 / 三调图斑 ETL 与核查，10 幅变化专题图；人口密度、服务半径、可达性空间评估",
    "noteEn": "ArcGIS land-survey ETL & QA, 10 change maps; accessibility-based spatial assessment"
   },
   {
    "dateZh": "2020.09 – 2025.06",
    "dateEn": "2020.09 – 2025.06",
    "titleZh": "安徽建筑大学 · 城乡规划（本科）",
    "titleEn": "Anhui Jianzhu University · BEng Urban Planning",
    "noteZh": "GPA 前 5% · 安徽省优秀毕业生 · 毕业设计：合肥新站区磨店老街控制性详细规划",
    "noteEn": "Top 5% · Provincial Outstanding Graduate · thesis: regulatory plan for Modian Old Street, Hefei"
   }
  ]
 }
};
