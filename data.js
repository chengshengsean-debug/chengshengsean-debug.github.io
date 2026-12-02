/* Portfolio content. Every number here comes from a repo README, a test run, the CV, or a certificate. */
window.SITE = {
 "profile": {
  "nameZh": "盛成",
  "nameEn": "Sheng Cheng",
  "email": "chengsheng.sean@gmail.com",
  "phone": "+86 136 9677 0683",
  "github": "https://github.com/chengshengsean-debug",
  "githubHandle": "@chengshengsean-debug",
  "availabilityZh": "OPEN TO INTERNSHIP · 数据分析 / AI 应用开发 · 立即到岗 · 可实习 6 个月",
  "availabilityEn": "OPEN TO INTERNSHIP · Data Analytics / AI Engineering · Available now · 6 months",
  "headlineZh": [
   "让数据回答业务问题，",
   "让 AI 应用在真实业务中",
   "<em>可控、可靠地运行</em>"
  ],
  "headlineEn": [
   "Data that answers business questions,",
   "AI applications that run in real business",
   "<em>controlled and reliable</em>"
  ],
  "leadZh": "求职意向：数据分析 / AI 应用开发（Agent · RAG）。利兹大学城市数据科学与分析硕士在读（QS 77），安徽建筑大学城乡规划本科前 5%、安徽省优秀毕业生。具备中国电信 AI 数据分析实习经验，负责千万级存量用户价值分层、离网归因与 TeleAgent 智能陪练平台；独立完成 LangGraph RAG 教学平台、零框架 Agent Harness、MCP 多工具 Agent 等项目，均附测试与离线评测。",
  "leadEn": "Seeking data analytics / AI application (agent · RAG) internships. MSc Urban Data Science & Analytics at Leeds (QS 77); BEng Urban Planning, top 5%, Provincial Outstanding Graduate. Interned at China Telecom on value segmentation and churn attribution for ten-million-scale subscribers and a TeleAgent coaching platform; built a LangGraph RAG tutor, a zero-framework agent harness and an MCP multi-tool agent, each with tests and offline evals.",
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
   "subZh": "核心方向 · 可测试的 Agent",
   "subEn": "Core · testable agents",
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
   "subZh": "可溯源 · 可降级",
   "subEn": "Traceable · degradable",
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
   "subZh": "业务口径 · 统计推断",
   "subEn": "Business metrics · inference",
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
   "subZh": "工程交付 · 城市数据",
   "subEn": "Delivery · urban data",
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
   "href": "#about",
   "tipZh": "五年制城乡规划，系统训练空间分析、GIS 与城市系统思维，后来成为做城市数据和业务分析的底子。",
   "tipEn": "Five-year planning degree: spatial analysis, GIS and systems thinking — the base for later data work."
  },
  {
   "side": "g",
   "date": "2022.07",
   "zh": "池州市规划勘察设计研究总院 · 实习",
   "en": "Chizhou Planning & Survey Institute · intern",
   "subZh": "ArcGIS 图斑 ETL",
   "subEn": "ArcGIS parcel ETL",
   "img": "assets/gis-factors.jpg",
   "href": "#about",
   "tipZh": "ArcGIS 处理三个区域二调 / 三调土地数据 ETL 与图斑核查，产出 10 幅变化专题图，第一次把空间数据当作数据工程来做。",
   "tipEn": "ArcGIS ETL and QA on land-survey data for three districts; 10 change maps — spatial data treated as data engineering."
  },
  {
   "side": "g",
   "date": "2022.12",
   "zh": "乡村规划竞赛 · 国二",
   "en": "Rural planning · 2nd",
   "subZh": "中国城市规划学会",
   "subEn": "UPSC",
   "img": "assets/cert-xiangcun.jpg",
   "href": "#honors",
   "tipZh": "全国村庄规划方案竞赛二等奖：从人口、产业、用地数据出发做村庄发展判断，再落到方案。",
   "tipEn": "National rural-planning 2nd prize: from population, industry and land data to a village plan."
  },
  {
   "side": "g",
   "date": "2024.09",
   "zh": "国土空间规划竞赛 · 国一",
   "en": "Spatial planning · 1st",
   "subZh": "最佳设计奖",
   "subEn": "Best Design",
   "img": "assets/cert-guotu.jpg",
   "href": "#honors",
   "tipZh": "全国国土空间规划设计竞赛一等奖 + 最佳设计奖：以发电流程组织片区更新，带团队把分析结论落成完整方案。",
   "tipEn": "National spatial-planning 1st prize and Best Design: led the team from analysis to a full regeneration scheme."
  },
  {
   "side": "g",
   "date": "2024.10",
   "zh": "安徽省城乡规划设计研究院 · 实习",
   "en": "Anhui Urban-Rural Planning & Design Institute · intern",
   "subZh": "无人机影像 · 文保数据库",
   "subEn": "Drone imagery · heritage DB",
   "img": "assets/gis-sensitivity.jpg",
   "href": "#about",
   "tipZh": "5000+ 张无人机影像采集、清洗与结构化，构建厘米级三维实景模型；整合 300+ 文保单位属性数据搭建可检索数据库。",
   "tipEn": "5,000+ drone images structured into a cm-level 3D model; 300+ heritage sites in a searchable database."
  },
  {
   "side": "g",
   "date": "2025.06",
   "zh": "本科毕业 · 前 5%",
   "en": "Graduated · top 5%",
   "subZh": "安徽省优秀毕业生",
   "subEn": "Provincial Outstanding Grad",
   "img": "assets/cert-youxiu.jpg",
   "href": "#honors",
   "tipZh": "GPA 专业前 5%，安徽省优秀毕业生；本科阶段完成从规划设计向数据分析的方法积累。",
   "tipEn": "Top 5% GPA, Provincial Outstanding Graduate; the methods groundwork for moving into data."
  },
  {
   "side": "m",
   "date": "2026.07",
   "zh": "中国电信 · AI 数据分析",
   "en": "China Telecom · AI analyst",
   "subZh": "价值分层 · 流失 · 陪练",
   "subEn": "Segmentation · churn · coaching",
   "img": "assets/tutor_insight.jpg",
   "href": "#work",
   "tipZh": "千万级存量用户价值分层与圈人、月度离网归因、TeleAgent 智能陪练平台：第一次把 SQL / Python / 大模型同时用在真实业务里。",
   "tipEn": "Value segmentation for ten-million subscribers, monthly churn attribution and a TeleAgent coaching platform — SQL, Python and LLMs on real business."
  },
  {
   "side": "m",
   "date": "2026.09",
   "zh": "入读利兹大学 · 硕士",
   "en": "MSc at Leeds",
   "subZh": "城市数据科学 · QS 77",
   "subEn": "Urban Data Science · QS 77",
   "img": "assets/hero-duo.jpg",
   "href": "#about",
   "tipZh": "城市数据科学与分析硕士（QS 77）：空间数据科学编程、机器学习与城市政策分析，同时持续做 Agent / RAG 开源项目。",
   "tipEn": "MSc Urban Data Science & Analytics (QS 77): spatial data science, ML and policy analytics, alongside agent / RAG projects."
  }
 ],
 "work": [
  {
   "id": "tutor",
   "num": "01",
   "group": "ai",
   "domainZh": "GITHUB 开源项目 · AI-AGENT-COURSE-TUTOR（LANGGRAPH + RAG）",
   "domainEn": "OPEN-SOURCE PROJECT · AI-AGENT-COURSE-TUTOR (LANGGRAPH + RAG)",
   "titleZh": "AI 学习伙伴：基于 RAG 与 LangGraph 的智能教学平台",
   "titleEn": "AI Learning Companion: RAG + LangGraph Teaching Platform",
   "questionZh": "如何让课程问答只在有证据时作答、证据不足时先自救再诚实拒答，并把每一次问答沉淀成可用于个性化教学的学习者状态？",
   "questionEn": "How do you make a course tutor answer only with evidence, recover before refusing, and turn every turn into learner state for personalised teaching?",
   "statusZh": "pytest 161 passed / 2 skipped · eval 4/4 · Docker + CI",
   "statusEn": "pytest 161 passed / 2 skipped · eval 4/4 · Docker + CI",
   "designZh": "证据不足作为独立分支处理：改写重检与重生成分别计数并设上限，以「始终无引用」回归用例固定行为；课程知识点、Rubric 与题库全部经 CoursePack 注入，引擎不含课程代码。",
   "designEn": "Treat insufficient evidence as a first-class path: cap regeneration with its own counter and lock it with an always-uncited regression test; inject all course content via CoursePack so the engine has zero course-specific code.",
   "roleZh": "个人项目 · 全栈",
   "roleEn": "Personal · full-stack",
   "outZh": "161 测试 · 4/4 评估",
   "outEn": "161 tests · 4/4 eval",
   "hl": [
    [
     "LangGraph 条件路由：有据回答 / 改写重检 / 主动拒答三条路径",
     "LangGraph routing: cite / rewrite-and-retry / refuse"
    ],
    [
     "修复测试替身掩盖的重生成死循环，加计数上限与回归用例",
     "Fixed an unbounded regeneration loop hidden by a test double"
    ],
    [
     "CoursePack 注入课程内容，引擎零课程硬编码",
     "CoursePack injection: zero course code in the engine"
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
     "ui2-tutor.jpg",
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
    "oneZh": "主导设计并搭建基于课程资料检索与学习者画像的 AI 学习伙伴平台，采用 FastAPI、LangGraph、Chroma、SQLModel 与 React 技术栈，实现课程问答、训练批改、项目进度管理和教学洞察的一体化 MVP，交付覆盖 4 个课程模块、14 个知识点、42 道预置题和 6 个项目里程碑的完整功能链路。",
    "oneEn": "A domain-agnostic LangGraph learning engine plus pluggable course packs: evidence-grounded Q&A, graded practice and project coaching for students; mastery matrix, weak-topic ranking and milestone funnel for instructors.",
    "bgZh": "通用聊天机器人在课程场景里会编造页码、答非所问，也不会记住学生哪里薄弱；讲师则看不到全班的掌握情况。",
    "bgEn": "Generic chatbots invent page numbers, drift off-topic and forget where a student is weak; instructors have no class-level view.",
    "chZh": "1）证据不足时如何既不编造、也不过早放弃；2）测试替身掩盖了重生成死循环；3）新增课程不改引擎代码。",
    "chEn": "1) Neither hallucinate nor give up too early when evidence is thin; 2) a test double hid an infinite regeneration loop; 3) add courses without touching engine code.",
    "stepsZh": [
     "基于 LangGraph 构建带条件路由的问答状态图，实现资料来源定位与证据分级机制，设计证据不足时的查询改写与重检索回环以及达到上限后的拒答分支，使系统具备有证据回答、检索恢复和主动拒答三条可测试路径，支持按节点定位问题并通过离线评估验证拒答与引用来源关联行为。",
     "针对模型持续输出缺失引用标记导致重生成无限循环的问题，且测试替身自带的前缀恰好通过审核检查从而掩盖缺陷，为回答重生成路径增加独立计数与循环上限，补充始终输出无引用文本的回归测试用例，确保异常路径具备明确终止条件。",
     "设计学习引擎与课程包解耦架构，通过统一 CoursePack 对象注入知识点、评分标准、题库和里程碑，使课程内容维护与引擎开发分离；构建区分问答接触、练习成绩和讲师修正三类可信度依据的学习者状态模型，驱动个性化选题、回答深浅调整与讲师端掌握度分布、薄弱点排行等教学洞察。",
     "定位并修复选题重复返回同题问题，前端记录本轮已展示题目并通过 exclude_ids 传递后端排除已见题，实现知识点耗尽后自动轮换；将模糊的进度自述改造为立项向导与个性化项目清单，同时完成执行轨迹记录、SSE 事件接口、自动化测试、CI 与容器化部署等工程配套。"
    ],
    "stepsEn": [
     "Q&A state graph: retrieve → evidence_check → (insufficient) query_rewrite → re-retrieve → cite / refuse. All three paths are unit-tested; each node is written to the agent trace and streamed over SSE.",
     "Unbounded loop fix: an answer that never carries citation markers retriggered regeneration forever, and the test double's prefix happened to pass review. Added a separate counter and cap plus an always-uncited regression test.",
     "Engine / course-pack split: topics, rubric, question bank and milestones are injected via CoursePack; a new course is a new folder. Learner state separates Q&A exposure, practice scores and instructor overrides.",
     "Engineering: exclude_ids for unseen-question rotation, project wizard + personalised checklist, self-signed token auth, Docker and GitHub Actions CI; pinned sqlmodel < 0.0.25 after 70 tests broke on the latest release."
    ],
    "boundaryZh": "事实边界：截图与 Demo 使用 Mock LLM / Mock Embedding 离线运行；真实环境对接火山方舟 Ark，未做线上用户规模验证。",
    "boundaryEn": "Scope: screenshots and demo run offline with a mock LLM and mock embeddings; the real setup targets Volcengine Ark and has not been validated with live users."
   },
   "sumZh": "基于 LangGraph StateGraph 构建「检索 → 证据检查 → 改写重检 → 引用 / 拒答」问答链路，配合 CoursePack 课程包与学习者掌握度模型，覆盖学生问答、训练批改与讲师洞察。修复测试替身掩盖的无界重生成缺陷，后端 161 项测试通过、QA 评估 4/4。",
   "sumEn": "A LangGraph retrieve → evidence check → rewrite → cite / refuse pipeline with course packs and a learner-mastery model, covering student Q&A, graded practice and instructor insights. Fixed an unbounded regeneration bug hidden by a test double; 161 backend tests pass, QA eval 4/4."
  },
  {
   "id": "miniclaw",
   "num": "02",
   "group": "ai",
   "domainZh": "GITHUB 开源项目 · MINICLAW-AGENT-HARNESS（ZERO-FRAMEWORK）",
   "domainEn": "OPEN-SOURCE PROJECT · MINICLAW-AGENT-HARNESS (ZERO-FRAMEWORK)",
   "titleZh": "MiniClaw：零框架终端 Agent Harness",
   "titleEn": "MiniClaw: Zero-Framework Terminal Agent Harness",
   "questionZh": "不依赖任何 Agent 框架或厂商 SDK，怎样手写一个改动可隔离、权限可审批、中断可恢复、全程可审计的 Agent 运行时？",
   "questionEn": "Without any agent framework or vendor SDK, how do you hand-write a runtime whose edits are isolated, permissions approved, crashes recoverable and every step auditable?",
   "statusZh": "pytest 516 passed / 1 skipped · evals 10/10 · 运行时仅依赖 httpx",
   "statusEn": "pytest 516 passed / 1 skipped · evals 10/10 · httpx is the only runtime dependency",
   "designZh": "权限依据工具声明的能力（文件 / 网络 / 子进程 / 密钥）判定，而非工具名称；改动先写入沙箱副本，经 /apply 审批后原子写回；中断时未完成的非幂等调用须人工批准方可重放。",
   "designEn": "Decide permissions from declared capabilities, not tool names; edits land in a sandbox copy and are written back atomically only on /apply; unfinished non-idempotent calls need human approval before replay.",
   "roleZh": "个人项目 · 运行时",
   "roleEn": "Personal · runtime",
   "outZh": "516 测试 · 10/10 评测",
   "outEn": "516 tests · 10/10 evals",
   "hl": [
    [
     "能力声明 → ALLOW / ASK / DENY，后台任务自动收紧",
     "Capabilities → ALLOW / ASK / DENY; background runs tighten"
    ],
    [
     "沙箱副本 + /apply 原子写回，源码零改动",
     "Sandbox copy + atomic /apply; source untouched"
    ],
    [
     "Checkpoint 配对检测 + 幂等声明，非幂等重放需审批",
     "Checkpoint pairing + idempotency; approval before replay"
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
     "ui2-miniclaw.jpg",
     "在线 Demo：能力矩阵、审批弹窗、沙箱 Diff 与事件流",
     "Live demo: capability matrix, approval modal, sandbox diff, event store"
    ],
    [
     "ui2-miniclaw-apply.jpg",
     "/apply 审批后原子写回，事件流记录每一步",
     "Atomic write-back after /apply, every step in the event log"
    ],
    [
     "ui2-miniclaw-resume.jpg",
     "崩溃后 /resume：未完成的非幂等写入需重新审批",
     "Resume after crash: unfinished non-idempotent write needs approval"
    ]
   ],
   "diagram": "miniclaw",
   "case": {
    "oneZh": "独立设计并实现不依赖 Agent 框架的轻量级终端 Agent Harness，基于 httpx 直连大模型 HTTP 流式接口，手写 Agent Loop 显式状态机、工具调用组装与执行预算控制，打通模型交互、工具执行、权限审批、持久化与审计的完整运行链路，核心运行时仅依赖 1 个第三方库，覆盖 516 项自动化测试。",
    "oneEn": "A Claude-Code-style terminal agent where the loop, tool runtime, context budget, memory, planning, permissions, sandbox, skills, subagents, scheduler, MCP client, tracing and evals are all in-repo code.",
    "bgZh": "重型框架封装过深、默认权限过大；直接改真实代码库或静默执行高危命令在交付场景里不可接受，也难以审计。",
    "bgEn": "Heavy frameworks hide state and grant broad permissions; silently editing a real codebase or running risky commands is unacceptable and hard to audit.",
    "chZh": "1）按能力而非工具名定权限；2）工具产生副作用后、结果落盘前进程中断如何恢复；3）流式输出中途失败如何重试而不重复内容。",
    "chEn": "1) Permission by capability, not tool name; 2) recover when a process dies after a side effect but before the result is saved; 3) retry streaming failures without duplicating output.",
    "stepsZh": [
     "设计工具能力声明与统一权限策略机制，将文件、Shell、Git、网页检索等工具的风险操作统一纳入 ALLOW、ASK、DENY 三级审批，结合工作区副本与临时文件原子替换写回，实现执行、检查、应用三步可控的文件修改流程，并通过工具白名单取交集与委派深度限制，将子 Agent 委派和后台无人值守任务纳入权限传播控制。",
     "针对进程可能在工具产生副作用后、结果落盘前中断导致状态不一致的问题，设计基于校验摘要的 Checkpoint 完整性检查，通过工具调用与结果配对检测识别未完成调用，结合工具幂等性声明判断恢复策略，对未完成的非幂等操作强制人工审批后才允许恢复会话。",
     "优化流式执行稳定性与审计日志性能：首个流式事件发出前对限流、超时等可重试异常采用带上限的指数退避与随机抖动重试并遵循服务端重试等待指示，开始输出后不再自动重启流；为事件日志实现事件 ID 与运行序号的增量索引缓存，保留重复事件与序号连续性校验。",
     "搭建基于 FakeModel 与脚本化模型的离线评测与故障注入验证体系，无需真实 API Key 即可稳定复现限流恢复、认证失败、网络异常等场景，基础离线 Evals 共 10 项全部通过，并接入 CI 实现系统行为的可重复验证。"
    ],
    "stepsEn": [
     "Explicit state machine: illegal transitions raise; SSE is decoded by hand over httpx, tool calls are assembled manually, each run has a budget.",
     "Capability policy: tools declare filesystem / network / subprocess / secrets / risk_level, one policy returns ALLOW / ASK / DENY; edits land in a workspace copy and are atomically written back only after /apply; subagents get the intersection of tool allow-lists and a depth limit; background runs deny anything that would ASK.",
     "Checkpoint integrity: digests plus call/result pairing detect unfinished calls; idempotency declarations decide recovery, and unfinished non-idempotent calls need human approval before replay.",
     "Streaming & logs: rate-limit/timeouts before the first event retry with capped exponential backoff + jitter and honour Retry-After, never after output starts; the event log uses an incremental index on event id and run sequence while keeping duplicate and gap checks."
    ],
    "boundaryZh": "事实边界：测试、评测与示例全部离线运行（FakeModel / ScriptedModel），不需要 API Key；仓库与公开的 mini-openclaw-harness 同源。",
    "boundaryEn": "Scope: tests, evals and examples run fully offline with FakeModel / ScriptedModel, no API key; the code shares its origin with the public mini-openclaw-harness project."
   },
   "sumZh": "不依赖 Agent 框架与厂商 SDK，实现 Claude Code 形态的终端 Agent 运行时：显式状态机、能力声明式权限（ALLOW / ASK / DENY）、沙箱副本 + /apply 原子写回、Checkpoint 配对校验与幂等恢复。516 项测试通过，核心评测 10/10。",
   "sumEn": "A Claude-Code-style terminal agent runtime without frameworks or vendor SDKs: explicit state machine, capability-based permissions (allow / ask / deny), sandbox copy with atomic /apply, checkpoint pairing and idempotent recovery. 516 tests pass; core evals 10/10."
  },
  {
   "id": "mcp",
   "num": "03",
   "group": "ai",
   "domainZh": "GITHUB 开源实战 · MCP-REACT-AGENT（LANGGRAPH + MCP）",
   "domainEn": "OPEN-SOURCE BUILD · MCP-REACT-AGENT (LANGGRAPH + MCP)",
   "titleZh": "MCP 多服务架构 ReAct 智能体",
   "titleEn": "MCP Multi-Server ReAct Agent",
   "questionZh": "如何让一个 Agent 统一接入多个异构工具服务，新增工具不改主链路，某个服务挂掉也不拖垮整体？",
   "questionEn": "How can one agent plug into heterogeneous tool servers so that adding a tool never touches the main loop and one failing server never takes the agent down?",
   "statusZh": "19 个离线端到端测试 · 50 并发会话隔离验证 · CI",
   "statusEn": "19 offline end-to-end tests · isolation verified under 50 concurrent sessions · CI",
   "designZh": "每个工具独立为一个 MCP Server，经配置注册、故障时自动跳过；多步工具链改用非流式调用以保证稳定，同会话加锁串行、跨会话并发。",
   "designEn": "One MCP server per tool, registered by config and skipped when down; trade streaming for multi-step stability and use session_id as thread_id for isolation.",
   "roleZh": "个人项目 · 全栈",
   "roleEn": "Personal · full-stack",
   "outZh": "19 测试 · 50 并发",
   "outEn": "19 tests · 50 concurrent",
   "hl": [
    [
     "每个工具一个 MCP Server，新增工具零改动主链路",
     "One MCP server per tool; zero loop changes"
    ],
    [
     "自研天气 / 文件服务：超时与错误转换、路径沙箱",
     "Custom weather & file servers with error mapping and sandbox"
    ],
    [
     "session_id 作 thread_id，同会话加锁、跨会话并发",
     "session_id as thread_id; locked per session"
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
     "ui2-mcp-agent.jpg",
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
    "oneZh": "主导开发基于 LangGraph + 通义千问的多工具 ReAct Agent 系统，面向用户自然语言驱动的复杂任务场景，支持天气查询、文件写入、地图导航等多步骤工具协同执行，实现从用户意图理解到任务落地的端到端自动化。",
    "oneEn": "Qwen + LangGraph ReAct agent that reaches weather, file-writing and map tools through MCP, delivered full-stack with FastAPI and Vue 3.",
    "bgZh": "多工具 Agent 常把工具硬编码在主链路里，协议不一、难维护，一个外部服务超时就会让整次调用失败。",
    "bgEn": "Multi-tool agents often hard-code tools into the loop; protocols differ, maintenance hurts, and one slow service fails the whole request.",
    "chZh": "通义千问流式输出在多步工具调用时触发 LangGraph 内部索引错误；多用户上下文串扰。",
    "chEn": "Qwen streaming broke LangGraph's internal indexing during multi-step tool calls; user contexts leaked across sessions.",
    "stepsZh": [
     "针对 Agent 接入多个异构工具服务的扩展性难题，引入 MCP 多服务架构统一管理各工具节点，解决不同工具协议不一致、难以统一维护的问题，新增工具无需改动主链路逻辑。",
     "独立开发天气查询与文件写入两个 MCP Server，对接 OpenWeather API 完成异步天气查询能力建设，定位并解决推理链路中流式输出引发的稳定性问题，保障 Agent 多步推理的可靠运行。",
     "基于 FastAPI 设计后端聊天服务，针对多用户并发场景下上下文串扰问题，通过会话隔离机制保障不同用户对话状态的独立性与一致性。",
     "使用 Vue 3 独立完成前端聊天界面开发，引入富文本渲染方案提升 AI 回复可读性，并对接口异常进行分级处理，完成项目前后端全链路联调与交付。"
    ],
    "stepsEn": [
     "MCP multi-server: every tool is its own MCP server registered in servers_config.json; missing or failing servers are skipped.",
     "Two custom servers: async OpenWeather (timeouts / 404 / 5xx become readable errors) and a sandboxed, size-limited file writer.",
     "Stability: switched to non-streaming calls to fix the multi-step indexing error; recursion cap; request timeouts.",
     "Session isolation: a per-browser session_id is the checkpointer thread_id; one session runs serially under a lock, sessions run concurrently; errors map to 422 / 502 / 503 / 504."
    ],
    "boundaryZh": "事实边界：截图回复文本来自脚本化测试模型，工具调用为真实 MCP 子进程调用。",
    "boundaryEn": "Scope: the reply text in the screenshot comes from a scripted test model; the tool calls are real MCP subprocess calls."
   },
   "sumZh": "基于通义千问与 LangGraph ReAct，通过 MCP 统一接入天气、文件写入、高德地图三类工具服务；自研 2 个 MCP Server，非流式调用修复多步工具链索引错误，session_id 映射 thread_id 实现会话隔离。19 项端到端测试、50 并发会话验证。",
   "sumEn": "Qwen + LangGraph ReAct with weather, file-write and Amap tools behind MCP; two custom MCP servers, non-streaming calls to fix a multi-step tool-chain index error, session_id as thread_id for isolation. 19 end-to-end tests; 50 concurrent sessions verified."
  },
  {
   "id": "rag",
   "num": "04",
   "group": "ai",
   "domainZh": "GITHUB 开源实战 · RAG PRIVATE KNOWLEDGE BASE（MILVUS）",
   "domainEn": "OPEN-SOURCE BUILD · RAG PRIVATE KNOWLEDGE BASE (MILVUS)",
   "titleZh": "Milvus RAG 知识库问答系统",
   "titleEn": "Milvus RAG Knowledge-Base Q&A",
   "questionZh": "企业私有文档格式杂、云端 Embedding 不稳定，怎样做到回答可溯源、服务可降级、低质量召回不进大模型？",
   "questionEn": "With messy private documents and an unreliable cloud embedding API, how do you keep answers traceable, the service degradable and weak recalls out of the LLM?",
   "statusZh": "18 个 pytest 用例跑在真实 Milvus Lite 与真实文件上 · CI",
   "statusEn": "18 pytest cases on real Milvus Lite and real files · CI",
   "designZh": "格式以文件内容而非扩展名识别；云端与本地双向量配合 60 秒熔断保证可用性；相似度低于阈值的片段不进入大模型。",
   "designEn": "Sniff format by content, not extension; dual cloud/local vectors with a 60 s breaker keep it available; chunks below the cosine threshold never reach the LLM.",
   "roleZh": "个人项目 · 全栈",
   "roleEn": "Personal · full-stack",
   "outZh": "18 测试 · 可溯源",
   "outEn": "18 tests · traceable",
   "hl": [
    [
     "按内容嗅探格式：PDF 页码 / DOCX 标题 / CSV 行",
     "Content sniffing keeps pages, headings and rows"
    ],
    [
     "云端 + 本地双向量，60 s 熔断自动降级",
     "Dual vectors with a 60 s circuit breaker"
    ],
    [
     "余弦阈值拦截低质量召回，引用一键回原文",
     "Cosine gate on recall; citations jump to source"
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
     "ui2-rag-kb.jpg",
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
    "oneZh": "主导设计并实现完整 RAG 管线，支持用户上传 PDF、DOCX、TXT、CSV 等多格式私有文档，经向量化后存入 Milvus 向量数据库，实现基于企业私有知识库的自然语言智能问答能力。",
    "oneEn": "Upload PDF / DOCX / TXT / CSV → parse, sentence-aware chunking, embed into Milvus → retrieve with a confidence gate → Qwen answers with citations that jump back to page or row.",
    "bgZh": "私有知识库问答常见三类问题：解析错、答案无出处、外部服务一挂整个系统不可用。",
    "bgEn": "Private-KB Q&A usually fails three ways: bad parsing, answers without sources, and total outage when an external service fails.",
    "chZh": "伪造扩展名的文件、GBK 编码 CSV、中英混排切分；云端 Embedding 抖动时检索不能全失效。",
    "chEn": "Files with lying extensions, GBK-encoded CSVs, mixed Chinese/English chunking; retrieval must survive cloud embedding outages.",
    "stepsZh": [
     "针对不同格式文档解析不一致的问题，设计多格式自动识别加载策略，结合语义感知文本切分方案对中英文混合内容进行处理，提升向量化质量与检索召回效果。",
     "针对外部 Embedding 服务不稳定的问题，设计降级容错机制，当云端服务不可用时自动切换至本地模型，保障系统在依赖异常时仍可持续提供服务。",
     "基于 Flask 封装文档管理与问答查询接口，结合检索置信度评估对低质量召回结果进行识别与拦截，对无相关上下文的问题自动切换通用回答策略，有效降低模型幻觉。",
     "使用 Vue 3 完成前端界面开发，支持文档拖拽上传与知识库集合管理，AI 回答支持引用来源追溯展示，用户可定位每条回答对应的原始文档内容，完成前后端全链路联调与交付。"
    ],
    "stepsEn": [
     "Content sniffing: a PDF renamed to .txt still parses, a text file posing as .pdf is rejected; PDFs keep page numbers, DOCX keeps headings and tables, CSV rows become 'column: value', GBK is detected.",
     "Sentence-aware chunking for Chinese and English, counting one Chinese character as one English word; overlap is whole sentences.",
     "Dual vectors + circuit breaker: each chunk stores a 1024-d cloud and a 512-d local vector; retrieval falls back locally and skips the cloud for 60 s after a failure.",
     "Confidence gate: chunks under the cosine threshold never reach the LLM; if all fail, the UI says nothing relevant was found and answers generally."
    ],
    "boundaryZh": "事实边界：测试中 Embedding 为确定性哈希、LLM 为桩，其余均为生产路径。",
    "boundaryEn": "Scope: tests use a deterministic hashing embedder and a stub LLM; everything else is the production path."
   },
   "sumZh": "面向企业私有文档的 RAG 问答：按内容嗅探 PDF / DOCX / TXT / CSV 并保留页码与行号，中英文整句切分入 Milvus；云端 1024 维 + 本地 512 维双向量，60 秒熔断自动降级；余弦阈值拦截低质量召回，回答引用可回溯原文。18 项 pytest 通过。",
   "sumEn": "RAG over private documents: content-sniffed PDF / DOCX / TXT / CSV with page and row kept, sentence chunking into Milvus; cloud 1024-d plus local 512-d vectors with a 60 s circuit breaker; cosine threshold blocks weak recalls; citations link to the source. 18 pytest cases."
  },
  {
   "id": "ab",
   "num": "05",
   "group": "data",
   "domainZh": "数据分析项目 · COOKIE CATS A/B TEST（STATISTICS）",
   "domainEn": "ANALYTICS PROJECT · COOKIE CATS A/B TEST (STATISTICS)",
   "titleZh": "手游 A/B 实验：关卡门槛与留存",
   "titleEn": "Mobile-Game A/B Test: Gate Position & Retention",
   "questionZh": "把第一个关卡门槛从第 30 关后移到第 40 关，该不该全量上线？",
   "questionEn": "Should the first gate move from level 30 to level 40?",
   "statusZh": "7 日留存显著下降 0.82pp（p = 0.002）· 建议不上线",
   "statusEn": "7-day retention down 0.82pp (p = 0.002) · do not ship",
   "designZh": "先做 SRM 校验再解读结果；比例指标用 z 检验 + Newcombe CI，长尾指标用 Mann-Whitney U；结果不显著时先计算功效再下结论。",
   "designEn": "Check SRM before reading results; z-test with Newcombe CI for proportions, Mann-Whitney U for long tails; compute power before calling anything non-significant.",
   "roleZh": "个人项目 · 实验分析",
   "roleEn": "Personal · experimentation",
   "outZh": "不上线 · p = 0.002",
   "outEn": "no ship · p = 0.002",
   "hl": [
    [
     "先 SRM 后结论：49.6% / 50.4%，p = 0.009",
     "SRM first: 49.6 / 50.4, p = 0.009"
    ],
    [
     "z 检验 + Newcombe CI + 5000 次 Bootstrap 交叉验证",
     "z-test + Newcombe CI + 5,000 bootstraps"
    ],
    [
     "1 日留存功效仅 43%：不显著 ≠ 没影响",
     "D1 power only 43%: non-significant ≠ no effect"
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
     "ui2-ab-test.jpg",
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
    "oneZh": "针对手游 Cookie Cats 进度门槛位置调整的产品假设，基于 90,189 名玩家的 A/B 实验数据，以游戏回合数、1 日留存、7 日留存为核心评估指标，搭建完整的 Python 实验分析流程，将产品直觉转化为可量化的决策依据。",
    "oneEn": "Primary D7 retention, secondary D1, guardrail 14-day rounds; the full SRM → tests → bootstrap → power/MDE → hash bucketing workflow.",
    "bgZh": "产品直觉认为门槛后移能减少早期流失，需要用数据给出能拍板的结论。",
    "bgEn": "Product intuition said a later gate would reduce early churn; the decision needed evidence.",
    "chZh": "游戏局数严重长尾（最大 49,854 局远超 99 分位 493）；1 日留存不显著但功效不足。",
    "chEn": "Game rounds are extremely long-tailed (max 49,854 vs p99 493); D1 is non-significant but under-powered.",
    "stepsZh": [
     "游戏行为数据存在严重长尾分布，sum_gamerounds 最大值达 49,854，远超 99 分位数 493，直接使用均值比较容易得出误导性结论；识别并剔除极端异常值，结合正态性与方差齐性检验结果选用 Mann-Whitney U 非参数检验。",
     "针对留存率这一比例型指标，使用两总体比例 Z 检验结合 Bootstrap 重抽样验证，将统计结论从单一 p-value 扩展为方向一致性与稳定性的综合判断。",
     "分析发现 gate_40 方案未能带来预期提升：游戏回合数无显著差异，1 日留存下降 0.59 个百分点且 Bootstrap 显示其有 96.8% 的概率劣于对照组，7 日留存显著下降 0.82 个百分点且置信区间不含 0。",
     "基于多维统计验证结果，给出不建议全量上线 gate_40 的产品决策建议，并提出后续针对不同用户分层设计差异化门槛位置实验的方向。"
    ],
    "stepsEn": [
     "Validation & SRM: one outlier removed; chi-square on the 49.6 / 50.4 split (p = 0.009, under the p < 0.001 alarm).",
     "Retention: two-proportion z-test with Newcombe CI and a 5,000-resample bootstrap; D7 19.02% → 18.20%, 95% CI [−1.33, −0.31] pp.",
     "Long tail: Mann-Whitney U alongside Welch t and bootstrap mean difference, explaining that they answer different questions.",
     "Power & MDE: D1 power is only 43%, so non-significant is not no-effect; MD5 + salt bucketing demonstrates consistency and orthogonality."
    ],
    "boundaryZh": "事实边界：公开数据集复现，结论针对该实验样本。",
    "boundaryEn": "Scope: public dataset; conclusions apply to this experiment."
   },
   "sumZh": "对 Cookie Cats 9 万名玩家的关卡门槛实验（第 30 关 → 第 40 关）完成 SRM 校验、双比例 z 检验 + Newcombe CI、5,000 次 Bootstrap、Mann-Whitney U 与功效 / MDE 分析。7 日留存下降 0.82pp（p = 0.002），结论为不上线。",
   "sumEn": "Gate-move experiment (level 30 → 40) on 90k Cookie Cats players: SRM check, two-proportion z-test with Newcombe CI, 5,000 bootstrap draws, Mann-Whitney U and power / MDE. Day-7 retention fell 0.82 pp (p = 0.002); recommendation: do not ship."
  },
  {
   "id": "insurance",
   "num": "06",
   "group": "data",
   "domainZh": "数据建模项目 · INSURANCE CLAIM PREDICTION（XGBOOST）",
   "domainEn": "MODELLING PROJECT · INSURANCE CLAIM PREDICTION (XGBOOST)",
   "titleZh": "车险理赔概率预测",
   "titleEn": "Auto-Insurance Claim Prediction",
   "questionZh": "正负样本 1:26 的匿名特征数据上，怎样得到一个评估可信、能直接用于风险分层的理赔概率？",
   "questionEn": "On anonymised features with a 1:26 class ratio, how do you get a claim probability whose evaluation can be trusted and that is usable for risk tiers?",
   "statusZh": "留出集 AUC 0.627 · Top-10% 理赔率 2.0×",
   "statusEn": "Hold-out AUC 0.627 · top-10% claim rate 2.0×",
   "designZh": "先冻结 20% 留出集，所有编码与采样仅在训练折内进行；以 AUC / AUPRC / Gini 评估，不使用准确率。",
   "designEn": "Freeze a 20% hold-out first and keep every encoding and resampling step inside training folds; judge with AUC / AUPRC / Gini, never accuracy.",
   "roleZh": "个人项目 · 建模",
   "roleEn": "Personal · modelling",
   "outZh": "AUC 0.627 · 2.0×",
   "outEn": "AUC 0.627 · 2.0×",
   "hl": [
    [
     "识别「先 SMOTE 再交叉验证」泄露：0.855 → 0.627",
     "Caught a SMOTE-before-CV leak: 0.855 → 0.627"
    ],
    [
     "缺失即信号：保留为独立类别 + 缺失标记",
     "Missingness as signal: own category + flag"
    ],
    [
     "折内目标编码 + 两轮筛选，60 → 16 特征",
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
     "cover-insurance.jpg",
     "风险评分总览：留出集 AUC、风险分层与泄露对比",
     "Overview: hold-out AUC, risk deciles and the leak"
    ],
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
    "oneZh": "Porto Seguro 数据：训练 59.5 万、待预测 89.3 万，理赔仅 3.64%；输出校准后的理赔概率与风险分层。",
    "oneEn": "Porto Seguro data: 595k training rows, 893k to score, 3.64% positives; outputs calibrated claim probabilities and risk tiers.",
    "bgZh": "准确率 96.34% 的逻辑回归与「全部预测不理赔」一模一样——准确率在这里毫无意义。",
    "bgEn": "A 96.34%-accurate logistic regression is identical to predicting 'no claim' for everyone — accuracy is meaningless here.",
    "chZh": "原方案先 SMOTE 再交叉验证，合成样本泄露进验证折，AUC 虚高到 0.855。",
    "chEn": "The original notebook ran SMOTE before cross-validation, leaking synthetic samples into validation folds and inflating AUC to 0.855.",
    "stepsZh": [
     "元数据体系：按列名规则把特征归为 binary / nominal / ordinal / interval，记录缺失率与保留决策，驱动后续清洗与编码。",
     "缺失即信号：缺失率 > 67% 的列删除；部分离散变量缺失时理赔率更高，保留为独立类别；连续变量中位数填补 + 缺失标记。",
     "防泄露流程：20% 留出集完全不碰；104 类高基数变量折内平滑目标编码；二阶交互经方差阈值 + XGBoost 增益筛到 16 个；ps_calc_* 单特征 AUC ≤ 0.503 直接剔除。",
     "结果：10 折模型平均，概率校准后预测均值 3.65% 与实际一致；AUC 0.627、AUPRC 为随机水平 1.7×，风险最高 10% 保单理赔率为平均 2.0 倍。"
    ],
    "stepsEn": [
     "Metadata table: features typed as binary / nominal / ordinal / interval with missing rates and keep decisions driving cleaning and encoding.",
     "Missingness as signal: drop columns > 67% missing; keep missing as its own category where it carries higher claim rates; median-impute continuous features with a flag.",
     "Leak-free protocol: untouched 20% hold-out; in-fold smoothed target encoding for a 104-level feature; interactions filtered to 16 by variance and XGBoost gain; ps_calc_* dropped (single-feature AUC ≤ 0.503).",
     "Result: averaged 10-fold models, calibrated mean 3.65% matches reality; AUC 0.627, AUPRC 1.7× random, riskiest decile claims at 2.0× average."
    ],
    "boundaryZh": "事实边界：AUC 0.627 是无泄露评估的真实值；0.855 仅作为泄露反例展示。",
    "boundaryEn": "Scope: 0.627 is the leak-free figure; 0.855 is shown only as the leaky counter-example."
   },
   "sumZh": "Porto Seguro 车险数据（59.5 万训练样本，正负比 1:26）：冻结 20% 留出集，折内目标编码与两轮特征筛选（60 → 16），10 折 XGBoost 平均并概率校准。识别并修正「先 SMOTE 后交叉验证」泄露，AUC 由 0.855 修正为 0.627，风险最高 10% 保单理赔率为均值 2.0 倍。",
   "sumEn": "Porto Seguro claims (595k rows, 1:26): frozen 20% hold-out, in-fold target encoding, 60 → 16 features, averaged 10-fold XGBoost with calibration. Found and fixed a SMOTE-before-CV leak (AUC 0.855 → 0.627); the riskiest decile claims at 2.0× average."
  },
  {
   "id": "yelp",
   "num": "07",
   "group": "data",
   "domainZh": "数据分析项目 · YELP REVIEW ANALYTICS（EDA + NLP）",
   "domainEn": "ANALYTICS PROJECT · YELP REVIEW ANALYTICS (EDA + NLP)",
   "titleZh": "Yelp 平台多维数据分析",
   "titleEn": "Yelp Platform Analytics",
   "questionZh": "526 万条评论里，点评平台最该关心什么：评分可信吗、内容靠谁贡献、差评在说什么？",
   "questionEn": "Across 5.26M reviews, what should a review platform care about: are ratings trustworthy, who produces content, what do bad reviews say?",
   "statusZh": "免费 Colab 约 6 分钟跑完全量 · 修复精英用户分组颠倒 bug",
   "statusEn": "Full run in ~6 min on free Colab · fixed an inverted elite-user grouping bug",
   "designZh": "统计量基于全量数据精确计算，文本分析使用固定种子抽样；每项发现对应平台或商户可执行的动作。",
   "designEn": "Exact statistics on the full data, fixed-seed samples for text; every finding is translated into an action for the platform or merchant.",
   "roleZh": "个人项目 · 分析",
   "roleEn": "Personal · analytics",
   "outZh": "5 个业务视角",
   "outEn": "5 business angles",
   "hl": [
    [
     "3.5 GB 分块读取，免费 Colab 约 6 分钟跑完",
     "3.5 GB chunked; ~6 min on free Colab"
    ],
    [
     "发现 elite 字段 \"None\" 导致分组颠倒",
     "Found the \"None\" string inverting user groups"
    ],
    [
     "log-odds + VADER + 二元词组网络读懂差评",
     "log-odds, VADER and bigram networks on complaints"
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
     "cover-yelp.jpg",
     "总览：526 万条评论、用户集中度与好差评用词",
     "Overview: 5.26M reviews, user concentration and review vocabulary"
    ],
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
    "oneZh": "整合 Yelp 6 张异构数据表完成系统性 EDA，通过 Pandas 多表 merge 与 groupby 聚合处理结构化字段、非结构化文本与半结构化好友列表并存的数据格式。",
    "oneEn": "EDA from five angles — supply, content, users, visit time and single-store reputation — plus text mining on one Korean BBQ restaurant.",
    "bgZh": "点评平台需要知道星级是否失真、内容依赖谁、商户该改进什么。",
    "bgEn": "A review platform needs to know whether stars are inflated, who it depends on and what merchants should fix.",
    "chZh": "3.5 GB 评论表在免费 Colab 上内存不够；elite 字段的「None」是字符串不是空值。",
    "chEn": "A 3.5 GB review table on free Colab; 'None' in the elite field is a string, not null.",
    "stepsZh": [
     "面对百万级用户数据，通过字段筛选与分块读取控制内存占用，识别出 59,106 种商家类别，发现约 80% 用户评论数仅 2 条左右的长尾分布，为用户贡献分层提供数据基础。",
     "搭建全球、区域、城市三级商家地理可视化体系，对 Las Vegas 等四城进行分星级热力动画分析，发现高低评分商家无显著空间聚集规律，为本地商家选址策略提供参考。",
     "从 10 万条评论中聚合 Top 活跃用户画像，以 useful、funny、cool 三项互动指标设置 100 至 1000 梯度阈值分析评论质量，并通过 Folium 时间热力图还原高价值用户跨城市评论轨迹。",
     "基于 pivot_table 聚合全量签到数据构建活跃度矩阵，识别出周末晚间为平台签到核心峰值，转化为商家促销排期和平台活动投放建议。"
    ],
    "stepsEn": [
     "Chunked reads: exact counts and trends on the full data, text on a fixed-seed 10% sample.",
     "Data trap: isnull() would invert elite vs regular users; switched to a string check and verified.",
     "Text: log-odds vocabulary, VADER / AFINN / TextBlob scoring, bigram networks around service, meat and waiting.",
     "Findings: 43% of reviews are 5★ so 4★ is merely average; top-10% users write 68% of reviews; negative reviews are longer and more useful; one store's complaints are about bills, tips, coupons and queues."
    ],
    "boundaryZh": "事实边界：Yelp 公开数据集复现。",
    "boundaryEn": "Scope: public Yelp dataset."
   },
   "sumZh": "对 Yelp 526 万条评论（3.5 GB）分块读取，从商户供给、评论内容、用户行为、到店时间、单店口碑五个维度分析；修复 elite 字段 \"None\" 字符串导致的用户分组颠倒，结合 log-odds、VADER 与二元词组网络解析差评成因。免费 Colab 约 6 分钟完成全量计算。",
   "sumEn": "5.26M Yelp reviews (3.5 GB) read in chunks and analysed across supply, content, users, visit time and single-store reputation; fixed an elite-field \"None\" string that inverted user groups; log-odds, VADER and bigram networks on complaints. Full run in about 6 minutes on free Colab."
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
    "oneZh": "基于千万级存量融合套餐用户的套餐资费、宽带活跃度、业务办理等多维行为数据，用 SQL 完成跨表关联与特征提取，构建用户价值分层模型，识别高价值潜力用户并优化营销策略。",
    "oneEn": "On ten-million-scale bundle subscribers' tariff, broadband activity and service history, built a SQL-based value segmentation model to find high-potential users and sharpen marketing.",
    "ptsZh": [
     "面对价值信号分散在套餐、宽带、业务办理等多张异构表、维度割裂的问题，设计多层级筛选漏斗与加权特征体系，把碎片化行为数据转成统一价值评分，解决单一套餐字段无法反映真实价值的问题。",
     "设计多条件筛选逻辑并用 SQL 自动化圈人：实收金额阈值、首部宽带活跃状态、入网时长、近半年业务办理记录等，构建用户筛选漏斗，把目标群体逐层收窄到高潜力用户。",
     "构建风险过滤规则引擎：整合黑红名单、价格敏感度、投诉记录、外呼反感、套餐变更等标签，多维交叉验证剔除高风险与低响应用户，降低无效营销触达。",
     "基于语音与流量使用占比计算饱和度指标，构建业务提升潜力评分模型，输出可执行的用户名单与经营建议，支撑精准营销落地与存量价值保有。"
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
    "oneZh": "整合历史活动派单、协议状态、语音 / 流量 / 宽带使用等多源异构数据，搭建月度离网用户分析流程，从异网竞争、无使用行为、资费争议等维度还原真实流失原因。",
    "oneEn": "Combined campaign dispatches, contract status and voice / data / broadband usage into a monthly churn analysis that recovers real causes such as competitor switching, inactivity and billing disputes.",
    "ptsZh": [
     "离网原因复杂、单一指标难以判断真实意图：用 Python 设计多维交叉验证分析框架，pandas 关联签转结果、营销记录、协议状态与多业务使用量，构建规则化判定逻辑，解决维度割裂导致的误判，提升准确性与可解释性。",
     "梳理最终签转结果与历史派单记录，按时间维度对齐离网前的营销触点分布与响应情况，识别营销无效或体验不佳导致流失的用户群体。",
     "计算协议剩余期限、语音 / 流量 / 宽带月环比等衍生指标，识别「协议到期未续约」「使用量骤降」等预警特征，定位离网核心驱动因素。",
     "主导设计流失原因分类标签体系（异网竞争、资费争议、无使用等），输出月度统计分析报告，帮助业务团队理解流失机制、优化挽留策略。"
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
    "oneZh": "基于电信 TeleAgent 大模型参与建设 AI 智能陪练平台，通过 Prompt 工程与知识库构建注入业务知识，结合 RAG 支撑模拟客户对练，推动营销培训从人工授课向 AI 辅助训练转型。",
    "oneEn": "Helped build an AI coaching platform on China Telecom's TeleAgent LLM, injecting business knowledge through prompts and a knowledge base with RAG for simulated customer role-play.",
    "ptsZh": [
     "复杂业务知识难以直接转为大模型可理解的语料：设计结构化知识切片与向量化索引方案，构建「知识大纲 → 问答对」标注流水线，并优化 Prompt 模板，提升多轮对话中的理解准确率与响应一致性。",
     "整理业务基础知识大纲，构建覆盖工具应用能力与业务转化技巧的结构化语料库，完成知识条目切分与向量化。",
     "设计客户经营场景下的多轮一问一答训练数据集，用 Prompt 编排模拟真实营销对话流程与话术分支。",
     "参与构建基于对练表现的岗位能力评估机制，设计量化评分维度，结合模型输出生成能力诊断报告。"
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
   "shortZh": "7 因子 AHP 栅格加权叠加，评价两江岸线生态敏感性；后以 Python 复现。",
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
   "shortZh": "基于高德 POI，以核密度与标准差椭圆分析星级酒店集聚与扩展方向。",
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
   "shortZh": "平均最近邻、核密度与 Gi* 热点分析 499 个示范村的空间分布。",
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
   "shortZh": "第四届全国大学生国土空间规划设计竞赛一等奖、最佳设计奖。",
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
  }
 ],
 "about": {
  "bioZh": [
   "利兹大学城市数据科学与分析硕士在读（QS 77），本科毕业于安徽建筑大学城乡规划专业，GPA 前 5%。",
   "在中国电信担任 AI 数据分析师实习期间，基于 SQL / Python 完成千万级存量用户价值分层与离网流失原因分析，并参与基于 TeleAgent 大模型的 AI 智能陪练平台建设。项目方面独立完成 RAG 知识问答系统、MCP 多工具 ReAct Agent、终端 Agent Harness 与 LangGraph 教学平台等 AI 应用开发，以及 A/B 测试、车险理赔预测等数据分析项目。",
   "求职方向：数据分析 / AI 应用开发。可立即到岗，实习 6 个月。"
  ],
  "bioEn": [
   "MSc Urban Data Science & Analytics at the University of Leeds (QS 77); BEng Urban Planning, Anhui Jianzhu University, top 5%.",
   "As an AI data analyst intern at China Telecom I built value segmentation and churn-cause analysis for ten-million-scale subscribers with SQL / Python and helped build a TeleAgent-based AI coaching platform. I have also built a RAG Q&A system, an MCP multi-tool ReAct agent, a terminal agent harness and a LangGraph teaching platform, plus A/B testing and claim-prediction analyses.",
   "Looking for: data analytics / AI application development. Available now, 6 months."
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
    "noteZh": "QS 世界第 77 · 雅思 6.5",
    "noteEn": "QS World #77 · IELTS 6.5",
    "listZh": [
     "Programming for Spatial Data Science：面向数据分析与 AI 系统的 Python 编程",
     "Data Science for Practical Applications：数据处理、探索性分析、机器学习与可视化（空间 / 时空数据）",
     "Creative Coding for Real-World Problems：与行业伙伴合作的团队编程项目",
     "Cities as Complex Systems：城市系统与政策对交通、住房、环境、健康的影响",
     "Analytics for Urban Policy：数据科学支撑城市政策的方法与伦理问题（含实地考察）",
     "Urban Data Science Project：暑期研究项目，产出代码工作簿与政策简报"
    ],
    "listEn": [
     "Programming for Spatial Data Science",
     "Data Science for Practical Applications",
     "Creative Coding for Real-World Problems",
     "Cities as Complex Systems",
     "Analytics for Urban Policy",
     "Urban Data Science Project (summer dissertation)"
    ]
   },
   {
    "dateZh": "2026.07 – 2026.09",
    "dateEn": "2026.07 – 2026.09",
    "titleZh": "中国电信 · AI 数据分析师（实习）",
    "titleEn": "China Telecom · AI Data Analyst (intern)",
    "noteZh": "负责存量用户价值洞察、离网流失原因分析与 AI 智能陪练平台三个项目：",
    "noteEn": "Three projects:",
    "listZh": [
     "存量用户价值洞察与精准经营：基于千万级融合套餐用户多维行为数据，用 SQL 完成跨表关联与特征提取，构建价值分层模型、多层级筛选漏斗与风险过滤规则引擎，输出可执行的营销名单与经营建议",
     "离网用户流失原因分析：整合派单记录、协议状态与语音 / 流量 / 宽带使用数据，基于 Python 构建月度离网分析流程与流失原因标签体系，输出月度统计分析报告",
     "AI 智能陪练平台：基于电信 TeleAgent 大模型，负责知识大纲整理、结构化切片与向量化、多轮问答训练数据设计与 Prompt 编排，参与能力评估评分体系设计"
    ],
    "listEn": [
     "Value segmentation & targeting on ten-million-scale bundle users (SQL, funnel, risk-filter rules)",
     "Monthly churn-reason analysis and labelling (Python / pandas)",
     "TeleAgent-based AI sales-coaching platform: knowledge slicing, RAG, multi-turn training data, prompts"
    ]
   },
   {
    "dateZh": "2024.10 – 2024.12",
    "dateEn": "2024.10 – 2024.12",
    "titleZh": "安徽省城乡规划设计研究院 · 数据分析（实习）",
    "titleEn": "Anhui Urban & Rural Planning Institute · Data intern",
    "noteZh": "无人机影像结构化与三维实景建模；文保单位数据库搭建",
    "noteEn": "Drone imagery processing; heritage-site database"
   },
   {
    "dateZh": "2022.07 – 2022.09",
    "dateEn": "2022.07 – 2022.09",
    "titleZh": "池州市规划勘察设计研究总院 · 数据分析（实习）",
    "titleEn": "Chizhou Planning & Survey Institute · Data intern",
    "noteZh": "ArcGIS 土地调查数据 ETL 与图斑核查",
    "noteEn": "ArcGIS land-survey ETL and QA"
   },
   {
    "dateZh": "2020.09 – 2025.06",
    "dateEn": "2020.09 – 2025.06",
    "titleZh": "安徽建筑大学 · 城乡规划（本科）",
    "titleEn": "Anhui Jianzhu University · BEng Urban Planning",
    "noteZh": "GPA 前 5% · 安徽省优秀毕业生",
    "noteEn": "Top 5% · Provincial Outstanding Graduate"
   }
  ]
 }
};
