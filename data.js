/* =========================================================
   AI 工程师 0→100% 免费课程路线图 · 数据层
   所有外部链接均指向公开官方课程、论文、文档或开源仓库
   ========================================================= */

const S = (name, ch, url) => ({ name, ch, url });

const CHANNELS = [
  "Stanford", "Anthropic", "OpenAI", "Google / DeepMind",
  "Microsoft", "NVIDIA", "Hugging Face", "YouTube", "Papers", "Karpathy"
];

const TIERS = [
  {
    id: 0, code: "00", short: "氛围编程", en: "VIBE CODING",
    from: 0, to: 0, gain: 0, rank: "Vibe Builder",
    title: "AI 优先开发与氛围编程",
    desc: "先动手造东西，再补数学与 PyTorch。掌握 AI 编程代理、规格驱动工作流、无 AI 味的界面系统与一键上线。",
    art: "wire"
  },
  {
    id: 1, code: "01", short: "基础与数学", en: "FOUNDATIONS",
    from: 0, to: 12, gain: 12, rank: "Observer",
    title: "基础工具与数学直觉",
    desc: "后续每一层都默认你已经拥有的工具、向量与梯度。不求证明，但求真的理解。",
    art: "geometry"
  },
  {
    id: 2, code: "02", short: "深度学习", en: "DEEP LEARNING",
    from: 12, to: 25, gain: 13, rank: "Apprentice",
    title: "神经网络、PyTorch 与 Transformer",
    desc: "从单个神经元到一个能跑起来的 GPT，一行一行亲手搭出来。",
    art: "network"
  },
  {
    id: 3, code: "03", short: "预训练", en: "PRE-TRAINING",
    from: 25, to: 40, gain: 15, rank: "Builder",
    title: "预训练、缩放定律与前沿实验室",
    desc: "前沿模型到底怎么造出来的：数据、算力、架构，以及支配它们的经验定律。",
    art: "scale"
  },
  {
    id: 4, code: "04", short: "上下文工程", en: "CONTEXT",
    from: 40, to: 56, gain: 16, rank: "Builder",
    title: "提示、上下文工程与结构化输出",
    desc: "模型是固定的，你能控制的只有送进窗口的内容，以及从窗口出来的格式。",
    art: "context"
  },
  {
    id: 5, code: "05", short: "检索与记忆", en: "RETRIEVAL",
    from: 56, to: 70, gain: 14, rank: "Systems Engineer",
    title: "RAG、向量检索与记忆系统",
    desc: "模型会遗忘也会幻觉。检索，就是给它一张借书证、一套索引和一个记忆系统。",
    art: "retrieval"
  },
  {
    id: 6, code: "06", short: "智能体", en: "AGENTS",
    from: 70, to: 84, gain: 14, rank: "Systems Engineer",
    title: "AI 智能体、工具调用、MCP 与智能体编程",
    desc: "带工具循环起来的 LLM。说起来简单，做可靠很难——这一层专攻难的那部分。",
    art: "agents"
  },
  {
    id: 7, code: "07", short: "后训练与评测", en: "POST-TRAINING",
    from: 84, to: 93, gain: 9, rank: "Frontier Architect",
    title: "微调、RLHF / DPO / GRPO 与评测",
    desc: "预训练造出大脑，后训练塑造性格、推理能力，以及那张成绩单。",
    art: "balance"
  },
  {
    id: 8, code: "08", short: "推理与系统", en: "SYSTEMS",
    from: 93, to: 100, gain: 7, rank: "Frontier Architect",
    title: "推理、GPU、CUDA 与生产级规模",
    desc: "最后一公里：显存带宽、算子内核、量化，以及模型内部到底发生了什么。",
    art: "chip"
  }
];

const LESSONS = [
  /* ── TIER 00 ── */
  {
    id: "00.1", tier: 0, title: "氛围编程思维与规格驱动工作流", art: "spec",
    desc: "从随机聊天式提示，转向有规格、有验收标准的 disciplined 迭代。",
    hours: 3, weight: 0, capstone: false,
    sources: [
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("GitHub", "Anthropic", "https://github.com/anthropics/courses"),
      S("Blog", "Anthropic", "https://beamnxw.substack.com"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs")
    ]
  },
  {
    id: "00.2", tier: 0, title: "AI 编程代理：Claude Code、Cursor、Codex、Gemini CLI 与 MCP", art: "nodes",
    desc: "认识主流终端代理、AI IDE、浏览器构建工具与 MCP 服务器，知道各自擅长什么。",
    hours: 4, weight: 0,
    sources: [
      S("Anthropic", "Anthropic", "https://github.com/anthropics/courses"),
      S("OpenAI", "OpenAI", "https://github.com/openai/openai-cookbook"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook"),
      S("Blog", "Anthropic", "https://www.anthropic.com/engineering/building-effective-agents"),
      S("GitHub", "Microsoft", "https://github.com/microsoft/ai-agents-for-beginners")
    ]
  },
  {
    id: "00.3", tier: 0, title: "界面系统、视觉品味与动效：远离 AI 味设计", art: "layout",
    desc: "摆脱千篇一律的紫色渐变，用编辑式排版、设计系统与克制动效建立辨识度。",
    hours: 4, weight: 0,
    sources: [
      S("GitHub", "Hugging Face", "https://github.com/Shubhamsaboo/awesome-llm-apps"),
      S("Blog", "Anthropic", "https://beamnxw.substack.com"),
      S("Guide", "OpenAI", "https://github.com/dair-ai/Prompt-Engineering-Guide")
    ]
  },
  {
    id: "00.4", tier: 0, title: "把应用真正上线：Git、部署、数据库与密钥安全", art: "shield",
    desc: "几分钟拿到可访问的线上地址，同时不泄露 API Key、不把用户数据裸奔在公网。",
    hours: 4, weight: 0,
    sources: [
      S("Blog", "Anthropic", "https://www.anthropic.com/engineering"),
      S("GitHub", "OpenAI", "https://github.com/openai/openai-cookbook"),
      S("Berkeley", "Stanford", "https://fullstackdeeplearning.com"),
      S("Course", "Microsoft", "https://github.com/microsoft/generative-ai-for-beginners")
    ]
  },

  /* ── TIER 01 ── */
  {
    id: "01.1", tier: 1, title: "Python 与 AI 开发环境", art: "terminal",
    desc: "在碰模型之前先有一张趁手的工作台：Python、NumPy、Notebook 与版本管理。",
    hours: 10, weight: 3,
    sources: [
      S("Blog", "Stanford", "https://cs229.stanford.edu/"),
      S("MIT", "Stanford", "https://introtodeeplearning.com/"),
      S("Book", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Harvard", "Stanford", "https://cs50.harvard.edu/ai/")
    ]
  },
  {
    id: "01.2", tier: 1, title: "线性代数直觉", art: "geometry",
    desc: "向量即语义，矩阵即变换，点积即相似度——把符号翻译成几何画面。",
    hours: 12, weight: 3,
    sources: [
      S("YouTube", "Stanford", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"),
      S("MIT", "Stanford", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"),
      S("Book", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Stanford", "Stanford", "https://cs224r.stanford.edu/")
    ]
  },
  {
    id: "01.3", tier: 1, title: "微积分、梯度与反向传播", art: "curve",
    desc: "学习就是往山下走，反向传播告诉你哪个方向才是下坡。",
    hours: 12, weight: 3,
    sources: [
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("GitHub", "Karpathy", "https://github.com/karpathy/nanoGPT"),
      S("Blog", "Stanford", "https://cs230.stanford.edu/"),
      S("MIT", "Stanford", "https://introtodeeplearning.com/")
    ]
  },
  {
    id: "01.4", tier: 1, title: "概率、统计与经典机器学习", art: "dist",
    desc: "语言模型本质上就是一个概率分布，先学会用它的母语说话。",
    hours: 16, weight: 3,
    sources: [
      S("DeepLearning.AI", "Stanford", "https://www.deeplearning.ai/"),
      S("Stanford", "Stanford", "https://cs229.stanford.edu/"),
      S("Book", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Blog", "Anthropic", "https://www.anthropic.com/engineering")
    ]
  },

  /* ── TIER 02 ── */
  {
    id: "02.1", tier: 2, title: "神经网络与 PyTorch 基础", art: "network",
    desc: "张量、自动微分、nn.Module，以及支撑整个行业的五行训练循环。",
    hours: 12, weight: 3,
    sources: [
      S("Meta", "Papers", "https://pytorch.org/tutorials/"),
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("DeepLearning.AI", "Stanford", "https://www.deeplearning.ai/"),
      S("Book", "Hugging Face", "https://github.com/rasbt/LLMs-from-scratch")
    ]
  },
  {
    id: "02.2", tier: 2, title: "Neural Networks: Zero to Hero", art: "stairs",
    desc: "Karpathy 的亲手搭建路线：从 bigram 计数一路做到一个能生成文本的 GPT。",
    hours: 25, weight: 3,
    sources: [
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("GitHub", "Karpathy", "https://github.com/karpathy/nanoGPT")
    ]
  },
  {
    id: "02.3", tier: 2, title: "分词与 BPE", art: "tokens",
    desc: "这个不起眼的预处理步骤，解释了一半「模型为什么会有奇怪行为」。",
    hours: 8, weight: 3,
    sources: [
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("GitHub", "Karpathy", "https://github.com/karpathy/llm.c"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762")
    ]
  },
  {
    id: "02.4", tier: 2, title: "注意力机制与 Transformer", art: "attention",
    desc: "一篇 2017 年的论文、一个公式，撑起了今天所有前沿模型。",
    hours: 10, weight: 2,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762"),
      S("Blog", "Anthropic", "https://beamnxw.substack.com"),
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("Stanford", "Stanford", "https://web.stanford.edu/class/cs224n/")
    ]
  },
  {
    id: "02.5", tier: 2, title: "NLP 与视觉：CS224N、CS231N、fast.ai", art: "grid",
    capstone: true,
    desc: "大学正典课程，把零散教程变成可迁移的系统性理解。",
    hours: 30, weight: 2,
    sources: [
      S("Stanford", "Stanford", "https://web.stanford.edu/class/cs224n/"),
      S("Stanford", "Stanford", "https://cs231n.stanford.edu/"),
      S("Hugging Face", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762")
    ]
  },

  /* ── TIER 03 ── */
  {
    id: "03.1", tier: 3, title: "CS336：从零构建语言模型", art: "stack",
    desc: "斯坦福全栈课程：分词器、模型、内核、数据、缩放、对齐，全部自己实现。",
    hours: 40, weight: 3,
    sources: [
      S("Stanford", "Stanford", "https://stanford-cs336.github.io/spring2025/"),
      S("GitHub", "Karpathy", "https://github.com/karpathy/nanoGPT"),
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs")
    ]
  },
  {
    id: "03.2", tier: 3, title: "缩放定律：Kaplan 到 Chinchilla", art: "scale",
    desc: "损失是可预测的。这个事实，把 AI 研究变成了资本规划。",
    hours: 8, weight: 3,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Stanford", "Stanford", "https://stanford-cs324.github.io/winter2022/")
    ]
  },
  {
    id: "03.3", tier: 3, title: "大规模数据管线与预训练", art: "pipeline",
    desc: "模型就是数据。FineWeb、nanoGPT 与 llm.c 带你看看 sausage 是怎么做出来的。",
    hours: 20, weight: 3,
    sources: [
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("GitHub", "Karpathy", "https://github.com/karpathy/llm.c"),
      S("Hugging Face", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948")
    ]
  },
  {
    id: "03.4", tier: 3, title: "架构演进：GPT、Llama 与 MoE", art: "moe",
    desc: "从 GPT-2 到 Llama 再到稀疏专家，哪些变了，哪些从未改变。",
    hours: 14, weight: 3,
    sources: [
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762"),
      S("Google", "Google / DeepMind", "https://arxiv.org/abs/1706.03762"),
      S("Stanford", "Stanford", "https://web.stanford.edu/class/cs25/")
    ]
  },
  {
    id: "03.5", tier: 3, title: "读懂前沿：技术报告、模型卡与实验室博客", art: "document",
    capstone: true,
    desc: "像圈内人一样读技术报告、模型卡与实验室长文，快速分辨实质与公关。",
    hours: 12, weight: 3,
    sources: [
      S("YouTube", "Karpathy", "https://karpathy.ai/zero-to-hero.html"),
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("OpenAI", "OpenAI", "https://openai.com/research/"),
      S("Google", "Google / DeepMind", "https://deepmind.google/research/")
    ]
  },

  /* ── TIER 04 ── */
  {
    id: "04.1", tier: 4, title: "提示工程基础", art: "prompt",
    desc: "清晰指令、恰当示例、显式格式——看似朴素，却能真正上线产品的手艺。",
    hours: 10, weight: 4,
    sources: [
      S("Anthropic", "Anthropic", "https://github.com/anthropics/courses"),
      S("OpenAI", "OpenAI", "https://github.com/openai/openai-cookbook"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook"),
      S("Guide", "Papers", "https://github.com/dair-ai/Prompt-Engineering-Guide")
    ]
  },
  {
    id: "04.2", tier: 4, title: "上下文工程", art: "context",
    desc: "注意力是一份预算，上下文工程决定这笔预算怎么花。",
    hours: 8, weight: 3,
    sources: [
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook"),
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762")
    ]
  },
  {
    id: "04.3", tier: 4, title: "结构化输出与函数调用", art: "typed",
    desc: "把文本生成器变成代码可以信任的带类型 API。",
    hours: 8, weight: 3,
    sources: [
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Anthropic", "Anthropic", "https://github.com/anthropics/anthropic-cookbook"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook"),
      S("Blog", "Anthropic", "https://beamnxw.substack.com")
    ]
  },
  {
    id: "04.4", tier: 4, title: "推理模型与思维链", art: "chain",
    desc: "思考 token 是一个新的算力旋钮，学会什么时候该把它拧大。",
    hours: 8, weight: 3,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("OpenAI", "OpenAI", "https://openai.com/research/"),
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("Google", "Google / DeepMind", "https://deepmind.google/research/")
    ]
  },
  {
    id: "04.5", tier: 4, title: "生产环境中的 LLM API", art: "api",
    capstone: true,
    desc: "成本、延迟、流式、缓存、批处理——原型在这里变成产品。",
    hours: 10, weight: 3,
    sources: [
      S("OpenAI", "OpenAI", "https://github.com/openai/openai-cookbook"),
      S("Anthropic", "Anthropic", "https://github.com/anthropics/anthropic-cookbook"),
      S("DeepLearning.AI", "Stanford", "https://www.deeplearning.ai/"),
      S("Book", "Hugging Face", "https://huggingface.co/learn/llm-course")
    ]
  },

  /* ── TIER 05 ── */
  {
    id: "05.1", tier: 5, title: "向量嵌入与语义检索", art: "vectors",
    desc: "语义变成几何，检索变成最近邻查找。",
    hours: 6, weight: 4,
    sources: [
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook"),
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762"),
      S("GitHub", "Microsoft", "https://github.com/microsoft/generative-ai-for-beginners")
    ]
  },
  {
    id: "05.2", tier: 5, title: "构建检索增强生成（RAG）", art: "retrieval",
    desc: "开卷考试胜过死记硬背：先检索，再生成。",
    hours: 7, weight: 4,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("Anthropic", "Anthropic", "https://github.com/anthropics/anthropic-cookbook"),
      S("Microsoft", "Microsoft", "https://github.com/microsoft/generative-ai-for-beginners"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook")
    ]
  },
  {
    id: "05.3", tier: 5, title: "进阶检索：切分、混合检索、重排与 GraphRAG", art: "funnel",
    desc: "稠密向量只是起点，不是完整策略。",
    hours: 7, weight: 3,
    sources: [
      S("Microsoft", "Microsoft", "https://github.com/microsoft/ai-agents-for-beginners"),
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("Stanford", "Stanford", "https://web.stanford.edu/class/cs224w/")
    ]
  },
  {
    id: "05.4", tier: 5, title: "记忆系统与 RAG 评估", art: "memory",
    desc: "如果无法度量检索质量，你交付的就只是感觉。",
    hours: 6, weight: 3,
    sources: [
      S("Book", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("GitHub", "DataTalksClub", "https://github.com/DataTalksClub/llm-zoomcamp"),
      S("Blog", "Anthropic", "https://www.anthropic.com/engineering")
    ]
  },

  /* ── TIER 06 ── */
  {
    id: "06.1", tier: 6, title: "智能体基础与设计范式", art: "loop",
    desc: "先用工作流；只有确实必要时，才升级为自主智能体。",
    hours: 5, weight: 3,
    sources: [
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering/building-effective-agents"),
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("Blog", "OpenAI", "https://openai.com/research/"),
      S("Microsoft", "Microsoft", "https://github.com/microsoft/ai-agents-for-beginners")
    ]
  },
  {
    id: "06.2", tier: 6, title: "工具调用与模型上下文协议（MCP）", art: "protocol",
    desc: "AI 世界的 USB-C：一套协议，连接任意工具与任意客户端。",
    hours: 6, weight: 3,
    sources: [
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering/building-effective-agents"),
      S("GitHub", "Microsoft", "https://github.com/microsoft/ai-agents-for-beginners"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Google", "Google / DeepMind", "https://github.com/google/adk-python")
    ]
  },
  {
    id: "06.3", tier: 6, title: "智能体框架：Agents SDK、ADK、AutoGen 与 LangGraph", art: "graph",
    desc: "框架本质是对状态、交接与控制流的观点，要有意识地选型。",
    hours: 7, weight: 3,
    sources: [
      S("OpenAI", "OpenAI", "https://github.com/openai/openai-cookbook"),
      S("Google", "Google / DeepMind", "https://github.com/google/adk-python"),
      S("Microsoft", "Microsoft", "https://github.com/microsoft/ai-agents-for-beginners"),
      S("GitHub", "Hugging Face", "https://github.com/Shubhamsaboo/awesome-llm-apps")
    ]
  },
  {
    id: "06.4", tier: 6, title: "智能体编程：终端代理与自动化研发", art: "terminal",
    desc: "新的结对程序员会自己跑测试、读堆栈跟踪、提交 PR。",
    hours: 8, weight: 3,
    sources: [
      S("Anthropic", "Anthropic", "https://github.com/anthropics/courses"),
      S("YouTube", "Karpathy", "https://www.youtube.com/@beamnxw"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook")
    ]
  },
  {
    id: "06.5", tier: 6, title: "多智能体系统与安全防护栏", art: "shield",
    capstone: true,
    desc: "更多智能体意味着更高并行度，也意味着更多失效方式。",
    hours: 6, weight: 2,
    sources: [
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering/building-effective-agents"),
      S("OpenAI", "OpenAI", "https://openai.com/research/"),
      S("Microsoft", "Microsoft", "https://github.com/microsoft/ai-agents-for-beginners"),
      S("Blog", "Papers", "https://github.com/Hannibal046/Awesome-LLM")
    ]
  },

  /* ── TIER 07 ── */
  {
    id: "07.1", tier: 7, title: "微调与参数高效方法（LoRA、QLoRA）", art: "grid",
    desc: "不必重训数十亿权重，也能改变模型行为。",
    hours: 8, weight: 3,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762"),
      S("Hugging Face", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("OpenAI", "OpenAI", "https://platform.openai.com/docs"),
      S("GitHub", "Hugging Face", "https://github.com/rasbt/LLMs-from-scratch")
    ]
  },
  {
    id: "07.2", tier: 7, title: "RLHF、宪法式 AI 与 DPO", art: "balance",
    desc: "当「更好」无法写成公式时，怎么把偏好教给模型。",
    hours: 7, weight: 2,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("Hugging Face", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Book", "Hugging Face", "https://github.com/rasbt/LLMs-from-scratch")
    ]
  },
  {
    id: "07.3", tier: 7, title: "推理模型：可验证奖励强化学习与 GRPO", art: "curve",
    desc: "奖励正确答案，模型就学会把思考过程拉长。",
    hours: 6, weight: 2,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("OpenAI", "OpenAI", "https://openai.com/research/"),
      S("Hugging Face", "Hugging Face", "https://huggingface.co/learn/llm-course"),
      S("Google", "Google / DeepMind", "https://deepmind.google/research/")
    ]
  },
  {
    id: "07.4", tier: 7, title: "评测：度量模型到底做了什么", art: "check",
    desc: "评测是 AI 工程的单元测试，而大多数团队直接跳过它。",
    hours: 6, weight: 2,
    sources: [
      S("Blog", "Anthropic", "https://www.anthropic.com/engineering"),
      S("OpenAI", "OpenAI", "https://github.com/openai/openai-cookbook"),
      S("Stanford", "Stanford", "https://stanford-cs324.github.io/winter2022/"),
      S("GitHub", "DataTalksClub", "https://github.com/DataTalksClub/llm-zoomcamp")
    ]
  },

  /* ── TIER 08 ── */
  {
    id: "08.1", tier: 8, title: "GPU 与 CUDA 基础", art: "chip",
    desc: "数千个线程，一条铁律：永远别让它们空等内存。",
    hours: 10, weight: 2,
    sources: [
      S("NVIDIA", "NVIDIA", "https://developer.nvidia.com/cuda-zone"),
      S("GitHub", "Karpathy", "https://github.com/karpathy/llm.c"),
      S("Stanford", "Stanford", "https://stanford-cs336.github.io/spring2025/")
    ]
  },
  {
    id: "08.2", tier: 8, title: "FlashAttention 与推理引擎（vLLM、SGLang、TGI、TensorRT-LLM）", art: "engine",
    desc: "服务 LLM 本质上是内存管理问题，只是穿了一身数学外衣。",
    hours: 8, weight: 2,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/1706.03762"),
      S("Berkeley", "Stanford", "https://fullstackdeeplearning.com"),
      S("GitHub", "NVIDIA", "https://github.com/vllm-project/vllm"),
      S("Hugging Face", "Hugging Face", "https://huggingface.co/learn/llm-course")
    ]
  },
  {
    id: "08.3", tier: 8, title: "量化、投机解码与服务经济学", art: "scale",
    desc: "更少的比特、更少的前向传播、更低的账单。",
    hours: 7, weight: 2,
    sources: [
      S("Paper", "Papers", "https://arxiv.org/abs/2501.12948"),
      S("MIT", "Stanford", "https://introtodeeplearning.com/"),
      S("GitHub", "NVIDIA", "https://github.com/ggml-org/llama.cpp"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook")
    ]
  },
  {
    id: "08.4", tier: 8, title: "可解释性、安全与前方之路", art: "document",
    desc: "我们造出了还读不懂的心智，前沿正在学习如何阅读它。",
    hours: 6, weight: 1,
    sources: [
      S("Anthropic", "Anthropic", "https://www.anthropic.com/engineering"),
      S("Blog", "Google / DeepMind", "https://deepmind.google/research/"),
      S("Google", "Google / DeepMind", "https://github.com/google-gemini/cookbook"),
      S("Stanford", "Stanford", "https://stanford-cs324.github.io/winter2022/")
    ]
  }
];

/* ── 每课 2 道专属题 + 每阶段 5 道通用题库，考试时抽取 5 题 ── */
const Q = (s) => {
  const [q, a, b, c, d, ans, e] = s.split("|");
  return { q, o: [a, b, c, d], a: +ans, e };
};

const QUIZ = {
  lesson: {
    "00.1": [
      Q("规格驱动工作流相比随机聊天提示，最核心的改进是什么？|把需求、验收标准与约束先写清楚再迭代|每次都换一个更复杂的模型|把所有代码交给模型一次性生成|完全不使用版本控制|0|先定义可验证的规格，才能减少返工与幻觉式发挥。"),
      Q("让 AI 编程代理稳定产出代码的关键习惯是？|小步提交并运行测试形成闭环|一次下达二十条互相关联的指令|只在对话里粘贴最终报错|关闭所有自动检查|0|短反馈回路配合自动化测试，是可控迭代的基础。")
    ],
    "00.2": [
      Q("MCP 在 AI 工具生态中解决的核心问题是？|工具与客户端之间的标准化连接|模型权重的压缩格式|GPU 之间的高速互联|前端组件的样式规范|0|MCP 相当于工具接入层的统一协议，避免每个客户端重复适配。"),
      Q("终端编程代理与 AI IDE 的主要差异更接近哪一项？|前者以命令行与仓库为工作现场，后者以编辑器交互为中心|前者只能写 Python，后者只能写 JS|前者不需要模型，后者需要|两者完全等价没有区别|0|形态与交互边界不同，底层都依赖模型与工具调用。")
    ],
    "00.3": [
      Q("避免界面出现「AI 味」最有效的做法是？|建立明确的排版层级、配色与组件规范|把所有按钮改成圆角紫色渐变|堆叠更多发光阴影|使用尽可能多的动画|0|编辑式排版与克制的视觉系统，比堆特效更能建立品质感。"),
      Q("动效在高质量界面中的恰当角色是？|解释状态变化与空间关系|尽可能长时间地吸引注意力|替代所有文字说明|在每次点击时随机触发|0|动效应服务于反馈与连续性，而不是装饰。")
    ],
    "00.4": [
      Q("前端应用绝不能把哪种信息直接写进代码并发布？|生产环境 API 密钥|公开的静态文案|开源库版本号|产品页面标题|0|前端代码对用户完全可见，密钥必须放在服务端或受控代理后。"),
      Q("上线前保护用户数据最基本的一条是？|在服务端做权限校验与数据隔离|只在前端隐藏编辑按钮|把数据库端口公开方便调试|使用更长的域名|0|前端校验只是体验，数据安全必须由服务端强制执行。")
    ],
    "01.1": [
      Q("在 NumPy 中，形状为 (3, 4) 的矩阵与 (4,) 的向量做加法，结果形状是？|(3, 4)|(4, 3)|(3,)|报错|0| broadcasting 会把 (4,) 视作 (1, 4) 再沿第一维广播。"),
      Q("Git 中用于隔离不同实验、避免污染主分支的命令是？|git checkout -b|git rm -rf|git push --force|git reset --hard|0|创建独立分支是并行实验与代码评审的基本手段。")
    ],
    "01.2": [
      Q("两个向量点积接近 0，在几何上通常表示什么？|两向量近似正交|两向量完全相同|两向量长度必为 0|两个向量维度不同|0|点积为 0 意味着方向正交，在嵌入空间中常对应语义无关。"),
      Q("矩阵乘法 A·B 可以理解为？|对 B 的列向量施加 A 所代表的线性变换|把两个矩阵逐元素相乘|把 A 的行与 B 的行拼接|计算两个矩阵的行列式之和|0|矩阵代表变换，乘积代表变换的复合。")
    ],
    "01.3": [
      Q("梯度下降中的学习率过大最典型的表现是？|损失震荡甚至发散|参数永远不更新|显存立刻溢出|数据自动被清洗|0|步长过大会越过极小值，导致损失不稳定或发散。"),
      Q("反向传播的核心作用是？|高效计算损失函数对各参数的梯度|直接生成新的训练数据|压缩模型权重|决定分词词表大小|0|它利用链式法则复用中间结果，把求导复杂度控制在合理范围。")
    ],
    "01.4": [
      Q("语言模型在每一步输出的本质是什么？|词表上的条件概率分布|一个确定的数据库主键|图像的像素矩阵|CPU 的寄存器状态|0|自回归模型逐 token 预测下一个 token 的概率分布。"),
      Q("交叉熵损失衡量的是？|预测概率分布与真实目标之间的差距|两个矩阵的几何夹角|模型参数的总数量|GPU 的占用率|0|它对低概率的正确 token 施加更大惩罚。")
    ],
    "02.1": [
      Q("PyTorch 中 autograd 能够自动计算梯度，依赖的是？|计算图与链式法则|手工编写的反向函数|随机采样近似|编译器内联展开|0|前向传播记录计算图，反向传播沿图自动求导。"),
      Q("训练循环开始前必须调用哪一操作清空旧梯度？|optimizer.zero_grad()|model.eval()|torch.no_grad()|loss.backward()|0|PyTorch 默认累积梯度，不清零会导致梯度叠加。")
    ],
    "02.2": [
      Q("Karpathy 的 Zero to Hero 路线中，从 bigram 推进到 GPT 时引入的关键机制是？|自注意力与位置编码|数据库索引|B 树排序|HTTP 缓存|0|从统计共现到带注意力的自回归网络，是理解现代 LLM 的关键跳跃。"),
      Q("自己从零实现一个小模型最大的价值在于？|把抽象概念变成可调试的具体张量运算|获得比前沿模型更高的算力|省去所有数学学习|直接替代生产级评测|0|亲手实现能暴露维度、掩码、损失等容易被 API 掩盖的细节。")
    ],
    "02.3": [
      Q("BPE 分词器解决的核心矛盾是？|在词表大小与序列长度之间取得平衡|让模型支持无限上下文|消除全部幻觉|替代注意力机制|0|子词切分既控制词表规模，又能处理未见词。"),
      Q("同一段中文文本在不同分词器下 token 数不同，会直接影响？|上下文占用与调用成本|显示器分辨率|Git 提交历史|操作系统进程数|0|计费与上下文窗口都以 token 为单位。")
    ],
    "02.4": [
      Q("缩放点积注意力中除以 sqrt(d_k) 的主要目的是？|防止点积过大导致 softmax 梯度饱和|减少参数量|让序列变短|加速分词|0|维度增大时点积方差变大，缩放可保持数值稳定。"),
      Q("因果掩码（causal mask）在 self-attention 中的作用是？|阻止当前位置看到未来 token|阻止模型看到任何历史 token|随机丢弃注意力权重|把二维矩阵转置|0|自回归生成要求预测只依赖已出现的内容。")
    ],
    "02.5": [
      Q("CS224N 与 CS231N 分别侧重哪两个方向？|自然语言处理与计算机视觉|数据库与操作系统|语音合成与机器人控制|编译器与网络协议|0|二者是斯坦福 NLP 与视觉方向的经典课程。"),
      Q("大学正典课程相对碎片化教程的优势主要是？|建立可迁移的理论框架与系统训练|提供永久免费的 GPU|保证论文发表|替代所有工程实践|0|系统性课程帮助把零散技巧组织成稳定心智模型。")
    ],
    "03.1": [
      Q("CS336「从零构建语言模型」覆盖的范围最准确的是？|分词、模型、内核、数据、缩放与对齐的全栈实现|只讲提示词写法|只做前端界面部署|只研究商业定价|0|它把预训练全链路拆成可亲手完成的工程模块。"),
      Q("分布式训练中需要重点处理的通信问题是？|梯度同步与计算/通信重叠|浏览器缓存失效|DNS 解析延迟|字体加载顺序|0|多卡扩展的瓶颈往往在通信而非单卡算力。")
    ],
    "03.2": [
      Q("Chinchilla 缩放定律相对早期 Kaplan 结论最重要的修正是？|在给定算力下应训练更多 token、模型可相对更小|模型越大永远越好|数据质量完全不重要|推理成本与训练无关|0|等算力预算下，参数与 token 应大体同比例增长。"),
      Q("缩放定律对工程决策最直接的意义是？|可提前估算算力、数据与损失的权衡|可以完全跳过评测|保证模型不会幻觉|让小模型等同于大模型|0|可预测的 loss 曲线使预算规划成为可计算问题。")
    ],
    "03.3": [
      Q("「模型就是数据」强调的是？|数据质量、去重与配比往往决定上限|显卡品牌决定上限|代码行数决定上限|界面配色决定上限|0|大规模预训练中数据管线的质量直接塑造模型能力。"),
      Q("预训练语料去重的主要原因之一是？|降低 memorization 与训练冗余|让文件后缀统一|减少分词器词表|提高浏览器兼容性|0|重复文本会放大过拟合风险并浪费算力。")
    ],
    "03.4": [
      Q("MoE（混合专家）架构的核心特点是？|每个 token 只激活部分专家参数|所有参数对每次推理全部激活|完全不使用注意力|只能在 CPU 上运行|0|稀疏激活使总参数量与单次计算量解耦。"),
      Q("从 GPT-2 到现代架构，长期保持不变的基本骨架是？|Decoder-only Transformer 与自回归预测|手工特征工程|循环神经网络的门控顺序|传统的贝叶斯网络|0|规模与组件细节在变，自回归 Transformer 的主干保持稳定。")
    ],
    "03.5": [
      Q("阅读模型技术报告时，最有信息量的部分通常是？|训练数据构成、评测设置与消融实验|宣传语与商标|页脚版权声明|社交平台转发数|0|消融与评测细节决定结论能否复现与迁移。"),
      Q("模型卡（Model Card）的主要价值是？|说明预期用途、局限与风险|给出股票代码|代替用户协议|列出所有源代码行号|0|它帮助使用者判断模型是否适合自己的场景。")
    ],
    "04.1": [
      Q("高质量提示通常不包括下面哪项？|明确的任务、格式与验收标准|少量代表性示例|对边界情况的处理要求|互相矛盾的多重角色设定|0|清晰、可验证、无冲突才利于稳定输出。"),
      Q("当提示已经足够清晰但输出仍不稳定时，更合理的下一步是？|增加结构化约束或拆分成多步|不断堆砌更多形容词|把温度调到最高|换一个更长的随机前缀|0|稳定性来自约束与流程，不是词藻。")
    ],
    "04.2": [
      Q("「注意力是预算」这句话提醒我们？|窗口中的每一段内容都在竞争模型有限的关注|上下文越长质量必然越高| token 越多越便宜|系统提示可以无限长|0|无关信息会稀释有效信号并推高成本。"),
      Q("上下文工程相比提示工程的视角扩展在于？|系统管理进入窗口的全部信息来源与时机|只改写用户最后一句话|只调整模型温度|只更换 API 供应商|0|它把检索、记忆、工具结果与历史一并纳入设计。")
    ],
    "04.3": [
      Q("结构化输出最常见的落地方式是？|约束解码 / JSON Schema 等 schema 校验|让模型自由发挥后人工猜格式|把所有结果转成图片|关闭所有错误码|0|模式约束让输出可被程序可靠解析。"),
      Q("函数调用（工具调用）与直接让模型编造答案的关键区别是？|由外部系统真实执行工具并回传结果|只是换一种排版|工具名称写得更长|把提示词放进注释|0|模型输出调用意图，执行与校验由代码完成。")
    ],
    "04.4": [
      Q("推理模型增加的「思考 token」本质上是什么？|可被用于多步推理的额外测试时计算|永久写入权重的知识|免费且无限的计算|一种图像压缩格式|0|它用推理时算力换取复杂任务的准确率。"),
      Q("下列哪项任务通常最需要开启更长推理？|多步数学证明与复杂代码调试|固定字段的格式转录|简单关键词分类|静态文本复制|0|需要链式验证的问题更能从思考预算中获益。")
    ],
    "04.5": [
      Q("Prompt Caching 主要降低的是哪一类开销？|重复前缀的重复预填充成本|GPU 硬件采购成本|网络域名费用|数据存储硬盘成本|0|把稳定不变的长前缀缓存起来，可显著减少输入计费与延迟。"),
      Q("生产环境中控制 LLM 延迟与成本的常见组合拳是？|流式输出、缓存、批处理与模型分级路由|始终使用最大模型|关闭所有超时设置|每次请求重复发送全量历史|0|按任务难度路由加上缓存与流式，是性价比最高的工程实践。")
    ],
    "05.1": [
      Q("向量检索中使用余弦相似度，主要衡量的是？|两个嵌入向量方向的接近程度|两个文本的字节长度|模型参数量|服务器负载|0|余弦相似度忽略模长，专注语义方向的一致性。"),
      Q("稠密向量检索的已知短板是？|对精确关键词、编号与专有名词可能漏检|完全无法检索文本|只能处理图像|必须在线训练模型|0|因此常与关键词检索结合做混合检索。")
    ],
    "05.2": [
      Q("标准 RAG  pipeline 的顺序更接近哪一项？|切分与索引 → 检索 → 重排 → 带上下文生成|先生成答案再反推问题|只做向量化不做召回|先微调模型再删除文档|0|先拿到可信证据，再让模型基于证据作答。"),
      Q("RAG 相比单纯微调，更适合哪类需求？|知识频繁更新且需要可追溯来源|彻底改变模型说话风格|压缩模型体积|替代所有评测|0|知识库可热更新、可给出引用，是 RAG 的核心优势。")
    ],
    "05.3": [
      Q("混合检索通常组合哪两种信号？|稠密向量语义相似度 + 稀疏关键词匹配|图像哈希 + 音频频谱|正则替换 + 字体渲染|随机采样 + 排序|0|语义召回与精确词项互补，显著提升召回率。"),
      Q("重排（Reranking）阶段的作用是？|对初筛候选做更精细的相关性打分与排序|重新训练基础模型|把文档全部删除|把 token 转成图片|0|粗排求快、精排求准，是检索系统的经典两段式。")
    ],
    "05.4": [
      Q("评估 RAG 时，应分别度量哪两个环节？|检索命中质量与生成答案的忠实度|只统计页面访问量|只统计模型参数量|只看界面字体|0|答案错了可能是没召回到，也可能是生成时偏离证据。"),
      Q("「忠实度（faithfulness）」指的是？|生成内容是否严格受检索证据支撑|回答是否够长|用词是否华丽|响应速度是否快|0|它用于量化幻觉与证据漂移。")
    ],
    "06.1": [
      Q("Anthropic 对工作流与智能体的建议是？|优先选择可预测的工作流，必要时再引入自主智能体|所有场景都上多智能体|完全不用工具|让模型无限制自主循环|0|增加自主性会带来延迟、成本与不可控风险。"),
      Q("一个可靠智能体循环通常包含？|感知上下文 → 规划 → 调用工具 → 观察结果 → 迭代|随机输出直到命中|一次性生成全部代码|只调用一次 API|0|工具结果的反馈闭环，是智能体区别于单次 prompting 的关键。")
    ],
    "06.2": [
      Q("MCP 被称为「AI 的 USB-C」，因为它？|用统一协议标准化模型客户端与外部工具/数据的连接|统一了所有编程语言的语法|替代了 HTTP 协议|规定界面按钮样式|0|解耦工具提供方与客户端，降低 N×M 适配成本。"),
      Q("工具调用中，服务端最不该省略的一步是？|对工具参数做校验并对高危操作加权限确认|把所有参数直接拼进 shell|相信模型不会传错参数|关闭操作日志|0|模型输出不可信，参数校验与最小权限是安全底线。")
    ],
    "06.3": [
      Q("选择智能体框架时，最值得先弄清的是？|它如何管理状态、交接与控制流|它的 Logo 是否好看|它支持多少种主题|安装包体积是否最小|0|框架本质是对状态机与编排方式的取舍。"),
      Q("多框架并存带来的现实风险是？|抽象层变化快，容易锁定在不利接口上|模型会因此变聪明|数据量自动翻倍|显存自动释放|0|先用简单可控的实现，再按需引入框架更稳妥。")
    ],
    "06.4": [
      Q("智能体编程与补全式代码助手的关键差异是？|能读取仓库、执行命令、运行测试并根据结果继续修改|只能补全当前行|只能解释报错|不接触文件系统|0|闭环执行能力让它从「建议」变成「交付」。"),
      Q("让编程代理更少闯祸的实践是？|提供清晰任务边界与可运行的测试集|允许它直接对生产库执行 DELETE|不设任何权限范围|全部依赖人工肉眼复查|0|沙箱、权限和测试是自动化研发的护栏。")
    ],
    "06.5": [
      Q("多智能体系统相比单智能体，主要增加的风险是？|错误传播、职责重叠与协调成本上升|必然更便宜|必然更准确|不再需要工具|0|并行带来收益，也放大了失效面与调试难度。"),
      Q("设计安全护栏时最有效的一层是？|在工具执行边界做最小权限与人工确认|只在提示里写「请不要犯错」|把日志全部关闭|让模型自己监督自己|0|提示词约束不是安全边界，可执行的外层控制才是。")
    ],
    "07.1": [
      Q("LoRA 的核心思想是？|冻结原权重，只训练低秩增量矩阵|随机删掉一半参数|把所有权重转成整数|重新从头预训练|0|低秩更新以极小训练成本实现行为适配。"),
      Q("LoRA 相比全量微调的主要优势是？|显存与存储开销显著降低，适配器可按需切换|永远优于全量微调|不需要任何数据|可无限扩大 ranks 而无成本|0|它适合多任务适配与低成本实验，但并非所有场景都最优。")
    ],
    "07.2": [
      Q("DPO 相对经典 RLHF 的简化之处在于？|不需要显式训练奖励模型与在线强化学习采样|不需要偏好数据|不需要参考模型|不需要计算概率|0|DPO 直接用偏好对构造目标函数，工程链路更短。"),
      Q("RLHF 主要解决的问题是？|让模型输出更符合人类偏好与安全规范|提高显存带宽|压缩词表|加快网络下载|0|仅靠预训练目标无法直接对齐「有帮助、诚实、无害」。")
    ],
    "07.3": [
      Q("「可验证奖励」适合哪些任务？|数学题、代码单测等能自动判定对错的任务|主观审美评价|开放式的情感陪伴|无法定义标准的文案|0|客观可判定的结果能提供稳定、不易被钻空子的奖励信号。"),
      Q("GRPO 相对 PPO 的工程简化是？|去掉独立 value 模型，用组内相对得分估计优势|完全不需要采样|不需要奖励函数|只能用于图像模型|0|组内归一化显著降低显存与训练复杂度。")
    ],
    "07.4": [
      Q("为什么 AI 工程强调建立评测集？|没有稳定度量就无法判断改动是进步还是退步|评测可以替代所有产品思考|评测集越大一定越好|评测只在论文里需要|0|评测是回归防线，也是迭代方向的依据。"),
      Q("只靠人工「看几条感觉不错」最大的问题是？|样本太小且不可复现，容易漏掉系统性退化|完全没有任何价值|速度太慢无法执行|会自动产生训练数据|0|小样本主观检查容易受确认偏差影响。")
    ],
    "08.1": [
      Q("LLM 推理在很多场景下受限于什么？|显存带宽与内存搬运，而非纯粹算力|键盘输入速度|CSS 渲染帧率|硬盘文件系统类型|0|逐 token 解码时权重需反复从显存读出，是典型的 memory-bound。"),
      Q("CUDA 编程中「减少全局内存访问」为什么重要？|全局内存相对片上共享内存延迟高得多|会改变模型分词结果|会降低网络带宽|能省去编译步骤|0|访存层次结构与线程协作决定内核效率。")
    ],
    "08.2": [
      Q("FlashAttention 的主要收益来自？|分块计算并在片上完成 softmax，减少 HBM 读写|改变注意力数学定义|把模型变成循环网络|减少词表大小|0|它用 IO 感知的调度在不改变结果的前提下大幅提速。"),
      Q("vLLM 的 PagedAttention 借鉴了什么思想？|操作系统虚拟内存分页来管理 KV Cache|数据库事务回滚|浏览器 DOM  diff|编译器宏展开|0|按块分配 KV Cache 减少碎片，提高并发吞吐。")
    ],
    "08.3": [
      Q("量化（如 INT8 / FP8）最直接的目标是？|降低权重与 KV Cache 的显存占用并提升吞吐|增加模型参数量|让训练不需要数据|消除所有评测需求|0|用更低精度表示数值，换取更低成本，需评估精度损失。"),
      Q("投机解码（Speculative Decoding）的基本思路是？|小模型先草拟多个 token，再由大模型一次性并行校验|同时运行十个大模型取平均|把提示词压缩成图片|关闭 KV Cache|0|在不改变输出分布的前提下减少大模型串行解码步数。")
    ],
    "08.4": [
      Q("机制可解释性（Mechanistic Interpretability）试图回答什么？|模型内部具体电路与表征如何产生特定行为|模型作者是谁|服务器坐落在哪|API 定价如何调整|0|它希望打开黑箱，理解而非仅观测输入输出。"),
      Q("部署前沿模型时，下列哪一项属于系统级安全措施？|权限隔离、输出过滤、审计日志与失效回滚|只在提示里请求友好回答|把密钥写进前端|取消所有监控|0|安全需要多层工程控制，而非依赖单一提示约束。")
    ]
  },
  tier: {
    0: [
      Q(" Beginner 阶段最值得优先投入的是？|形成「提出假设 → 快速实现 → 验证」的闭环|背诵所有数学证明|购买最贵的显卡|同时学完五个框架|0|先建立可交付的反馈回路，后续学习才有落点。"),
      Q("AI 优先的工作流里，文档与规格的主要作用是？|把隐性预期变成可验收的显性约束|增加文件数量|替代所有测试|让界面变复杂|0|规格越清晰，代理与人工的协作偏差越小。"),
      Q("下面哪种做法最能减少 AI 生成代码的隐藏缺陷？|要求可运行测试并人工审阅关键路径|只看代码是否能启动|接受第一次输出直接上线|跳过 Git 历史|0|启动成功不等于行为正确，测试与评审缺一不可。"),
      Q("选择开源项目练手时，更好的起点是？|小而完整、能端到端跑通并部署的应用|体量最大、依赖最复杂的仓库|从不维护的归档项目|只有 PPT 没有代码的仓库|0|完整的小闭环能带来更高单位时间收益。"),
      Q("「零 AI 味」设计的核心其实是？|清晰的信息层级与一致的视觉语言|强行不用任何现代组件|使用最花哨的渐变|把文字全部缩小|0|品味体现在取舍与一致性，而非特定风格标签。")
    ],
    1: [
      Q("为什么线性代数对理解 embedding 至关重要？|语义相似度可转化为向量空间中的几何关系|它能直接生成训练语料|它决定 GPU 的散热设计|它替代反向传播|0|向量与矩阵运算是表征与变换的数学语言。"),
      Q("梯度为 0 一定意味着到达全局最优吗？|不一定，可能是局部极小或鞍点|一定|只可能出现在凸函数上|说明模型已经过拟合|0|高维非凸优化中存在大量鞍点与局部极值。"),
      Q("训练集损失很低而验证集损失很高，通常表示？|过拟合|欠拟合|学习率过小|数据全部重复|0|模型记住了训练样本而没有泛化能力。"),
      Q("概率中条件概率 P(A|B) 的含义是？|在 B 已发生前提下 A 发生的概率|A 与 B 同时发生的概率|A 发生的无条件概率|B 导致 A 的因果强度|0|语言模型建模的正是「给定前文，下一个 token 的概率」。"),
      Q("学习基础数学时更推荐的方式是？|结合代码直观实验建立直觉|只做符号推导不写一行代码|只背公式不解释含义|等学完全部课程再开始编程|0|直觉来自可运行的实验与几何图像。")
    ],
    2: [
      Q("自注意力相对 RNN 的关键优势是？|任意两个位置可直接交互，且训练更易并行|参数量必然更少|不需要位置信息|只能处理固定长度输入|0|并行与长程依赖建模是 Transformer 取代循环网络的核心原因。"),
      Q("位置编码为什么必不可少？|注意力本身对 token 顺序不敏感|为了让词表变大|为了压缩显存|为了替代归一化|0|置换等变性使模型需要显式注入顺序信息。"),
      Q("LayerNorm / RMSNorm 在训练中的主要作用是？|稳定中间激活的尺度，改善优化|永久删除异常样本|减少数据标注量|替代损失函数|0|归一化让深层网络的梯度与激活保持可控。"),
      Q("手写反向传播与调用 autograd 的关系是？|前者建立直觉，后者提供工程效率，二者互补|学会 autograd 就永远不必理解梯度|手写代码无法运行在现代硬件|两者完全无关|0|理解原理能帮你调试 autograd 掩盖的问题。"),
      Q("从 zero-to-hero 项目里最应该带走的能力是？|把一个论文公式落成可运行的张量代码|记住某段固定代码|获得现成生产模型|跳过所有错误处理|0|可复现的实现能力比背诵代码片段更重要。")
    ],
    3: [
      Q("缩放定律中的「计算最优」指的是？|在给定算力预算下分配参数量与训练 token 以最小化损失|把预算全部买显卡|把参数量缩到最小|完全不使用验证集|0|它给出的是资源分配的帕累托最优点。"),
      Q("预训练数据配比为什么重要？|不同来源与质量的数据显著影响能力与偏差|只影响文件大小不影响模型|由操作系统决定|只影响推理延迟|0|数据混合是预训练中最关键的工程决策之一。"),
      Q("评估预训练模型时，为什么要注意数据污染？| benchmark 进入训练集会让分数虚高|会让模型体积变大|会导致显卡降温|会改变分词算法|0|污染使评测失去对泛化能力的指示意义。"),
      Q("稀疏专家模型（MoE）的主要权衡是？|总参数大但单次计算少，代价是路由与通信复杂度|完全无额外代价|只能用于小模型|不需要训练数据|0|专家负载均衡与通信开销是工程难点。"),
      Q("读前沿技术报告时应该带着什么问题？|方法解决了什么、代价是什么、消融是否支持结论|作者所在公司市值|排版是否精美|发布日期是否凑整|0|以证据和消融为依据，才能避免被叙事带偏。")
    ],
    4: [
      Q("结构化输出失败时，最稳健的工程处理是？|schema 校验 + 明确重试/降级路径|把报错原文直接展示给用户|无限循环重试|改用更长的自由文本|0|模型输出需经程序验证，失败应有确定性的兜底。"),
      Q("提示缓存生效的前提通常是？|请求前缀稳定且尽量复用相同内容|每次请求都随机改写系统提示|每次更换模型|把缓存放在浏览器 localStorage|0|前缀一致性决定缓存命中率。"),
      Q("推理预算（thinking budget）应该如何设置？|按任务复杂度分级配置|所有请求都开到最大|永远关闭|固定为 0|0|按难度路由，兼顾质量、延迟与成本。"),
      Q("上下文窗口塞满无关历史会带来什么？|成本上升且关键信号被稀释|模型自动变得更聪明| tokens 自动免费|检索必然更准|0|上下文管理需要做筛选、摘要与裁剪。"),
      Q("上线 LLM 功能前，最应提前定义的是？|延迟、成本、成功率与失败兜底指标|界面渐变色|团队团建计划|社交媒体账号|0|没有可观测指标，就无法判断线上是否稳定。")
    ],
    5: [
      Q("RAG 中「召回率」与「精确率」分别关注什么？|召回看该找的是否找到，精确看找到的是否相关|两者完全相同|召回只看速度|精确只看文件大小|0|两阶段检索常先保召回，再用重排提精确。"),
      Q("文档切分（chunking）过大或过小分别有什么问题？|过大引入噪声，过小丢失上下文|没有影响|只会影响字体|只影响数据库价格|0|切分需要结合文档结构与任务语义设计。"),
      Q("为什么 RAG 系统普遍要求给出引用来源？|便于人工核验与定位幻觉|让回答更押韵|减少 token 生成|替代检索步骤|0|可追溯性是知识类应用建立信任的基础。"),
      Q("混合检索中的倒数排名融合（RRF）用于？|融合不同召回列表的排序结果|把 PDF 转成图片|训练新的嵌入模型|加密用户数据|0|RRF 无需归一化分数即可综合多路召回。"),
      Q("向量数据库选型时最该关注什么？|检索延迟、过滤能力、扩展性与运维成本|界面主题数量|公司成立年份|是否支持暗黑模式|0|结合数据规模与查询模式评估，而非看营销榜单。")
    ],
    6: [
      Q("智能体失效时，最先应该检查的是？|工具返回与状态转移日志|界面阴影|模型商标|服务器机房温度|0|可观测的轨迹是调试智能体的前提。"),
      Q("让智能体可恢复的关键设计是？|幂等工具、超时控制与可回滚状态|无限重试不设上限|跳过所有日志|把所有权限一次性放开|0|失败是常态，系统需要能安全重试与回滚。"),
      Q("为什么「人在回路」在高风险操作中必要？|关键动作需要人确认以避免不可逆损失|因为模型运行太慢|为了增加页面点击量|因为工具不支持异步|0|写操作、支付与外部沟通应设置确认边界。"),
      Q("MCP 与此前自定义插件相比的价值在于？|跨客户端复用同一套工具接入|强制所有工具用同一种语言|替代模型推理|免除所有鉴权|0|标准化降低集成与维护成本。"),
      Q("评估智能体时，除了最终答案还应看什么？|工具调用轨迹、步数、成本与错误恢复|只看最终字符串是否顺眼|只看首 token 延迟|只看代码行数|0|轨迹决定可靠性与可维护性。")
    ],
    7: [
      Q("为什么后训练阶段需要独立留出评测集？|防止针对训练偏好过拟合导致线上退化|让训练变快|减少显存|替代数据清洗|0|独立评测才能反映真实泛化。"),
      Q("微调适合解决什么类型的问题？|稳定风格、格式、领域任务分布与特定行为|高频更新的事实知识|完全替代 RAG|消除所有推理延迟|0|易变知识应交给检索，稳定行为才适合微调。"),
      Q("偏好数据中「区分度低」的样本会带来什么？|奖励信号噪声大，训练收益有限|自动提升准确率|模型参数减少|评测自动通过|0|偏好标注需要清晰可比，才能提供有效梯度。"),
      Q("RLHF 中奖励黑客（reward hacking）指的是？|模型钻奖励函数漏洞获得高分却未真正完成任务|奖励值计算溢出|硬件超频|用户给五星好评|0|需要多重校验与人工审计抑制。"),
      Q("什么时候不该急着做微调？|还没有清晰评测与失败案例归因时|已经有大量稳定标注样本时|需要固定输出格式时|需要领域术语风格时|0|先定位问题，再选择最便宜有效的干预手段。")
    ],
    8: [
      Q("KV Cache 的作用与代价分别是？|避免重复计算历史 token 的键值，代价是显存随上下文增长|压缩模型权重，代价是精度下降|加速网络传输，代价是带宽上升|替代分词，代价是词表变大|0|长上下文推理的主要显存压力来自 KV Cache。"),
      Q("批处理（batching）能提高吞吐的原因主要是？|把权重读取摊薄到更多请求上|减少模型参数量|让每个用户独享一张卡|关闭所有注意力|0|解码阶段 memory-bound，批量能显著提升硬件利用率。"),
      Q("生产推理中 TTFT 与 TPOT 分别衡量什么？|首 token 延迟与每个输出 token 的平均间隔|训练时长与数据大小|显存容量与磁盘容量|模型参数与词表大小|0|二者共同决定用户感知的流畅度。"),
      Q("量化后必须重新做评测，原因是？|低精度可能带来特定任务上的能力退化|量化会改变分词器|量化会删除评测集|数值精度对结果绝无影响|0|收益与风险都要用数据确认。"),
      Q("可解释性与安全评估在生产中的价值是？|帮助发现隐性问题并建立可控发布机制|保证模型绝对无风险|替代所有单元测试|让推理零成本|0|它提供诊断与治理依据，而非绝对保证。")
    ]
  }
};

/* ── 官方课程与论文索引 ── */
const COURSES = [
  { code: "CS221", ch: "Stanford", cat: "AI 基础", title: "Artificial Intelligence: Principles and Techniques", desc: "人工智能原理与技术：搜索、推理、学习与决策的完整入门。", url: "https://stanford-cs221.github.io/autumn2024/", level: "入门" },
  { code: "CS224N", ch: "Stanford", cat: "NLP & LLM", title: "Natural Language Processing with Deep Learning", desc: "Manning 的旗舰课程：词向量、Transformer、预训练与后训练。", url: "https://web.stanford.edu/class/cs224n/", level: "核心" },
  { code: "CS224R", ch: "Stanford", cat: "强化学习", title: "Deep Reinforcement Learning", desc: "从策略梯度到现代 RL 系统，衔接后训练与推理模型。", url: "https://cs224r.stanford.edu/", level: "进阶" },
  { code: "CS224U", ch: "Stanford", cat: "RAG & 评测", title: "Natural Language Understanding", desc: "上下文学习、检索增强生成、基准与系统化评测。", url: "https://web.stanford.edu/class/cs224u/", level: "进阶" },
  { code: "CS224W", ch: "Stanford", cat: "图学习", title: "Machine Learning with Graphs", desc: "图神经网络、知识图谱与大规模关系推理。", url: "https://web.stanford.edu/class/cs224w/", level: "进阶" },
  { code: "CS229", ch: "Stanford", cat: "数学与 ML", title: "Machine Learning", desc: "Andrew Ng 的监督学习、优化与泛化理论基石。", url: "https://cs229.stanford.edu/", level: "入门" },
  { code: "CS230", ch: "Stanford", cat: "深度学习", title: "Deep Learning", desc: "项目驱动的深度学习：CNN、序列模型与工程策略。", url: "https://cs230.stanford.edu/", level: "入门" },
  { code: "CS231N", ch: "Stanford", cat: "视觉", title: "Deep Learning for Computer Vision", desc: "从反向传播到 ConvNet、ViT、扩散与多模态模型。", url: "https://cs231n.stanford.edu/", level: "核心" },
  { code: "CS234", ch: "Stanford", cat: "强化学习", title: "Reinforcement Learning", desc: "MDP、探索、老虎机与策略优化的严谨理论课。", url: "https://web.stanford.edu/class/cs234/", level: "进阶" },
  { code: "CS25", ch: "Stanford", cat: "前沿研讨", title: "Transformers United", desc: "Transformer 发明者与前沿实验室负责人的系列讲座。", url: "https://web.stanford.edu/class/cs25/", level: "研讨" },
  { code: "CS324", ch: "Stanford", cat: "基础模型", title: "Advances in Foundation Models", desc: "基础模型的能力、数据、风险与系统剖析。", url: "https://stanford-cs324.github.io/winter2022/", level: "进阶" },
  { code: "CS329S", ch: "Stanford", cat: "MLOps", title: "Machine Learning Systems Design", desc: "Chip Huyen 主讲：生产数据管线、部署、监控与迭代。", url: "https://stanford-cs329s.github.io/", level: "工程" },
  { code: "CS330", ch: "Stanford", cat: "元学习", title: "Deep Multi-Task and Meta Learning", desc: "小样本适应、迁移学习与通用策略。", url: "https://cs330.stanford.edu/", level: "进阶" },
  { code: "CS336", ch: "Stanford", cat: "预训练", title: "Language Modeling from Scratch", desc: "亲手实现 BPE、Triton 内核、分布式训练、缩放定律与 RL。", url: "https://stanford-cs336.github.io/spring2025/", level: "硬核" },
  { code: "6.S191", ch: "MIT", cat: "深度学习", title: "Introduction to Deep Learning", desc: "MIT 年度强化课程：神经网络、Transformer、生成模型与实验。", url: "https://introtodeeplearning.com/", level: "入门" },
  { code: "18.06", ch: "MIT", cat: "数学", title: "Linear Algebra (Gilbert Strang)", desc: "为深度学习直觉量身打造的经典线性代数课程。", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", level: "入门" },
  { code: "CS182", ch: "UC Berkeley", cat: "深度学习", title: "Designing, Visualizing and Understanding Deep Neural Networks", desc: "Sergey Levine 深入剖析优化、架构与表征学习。", url: "https://cs182sp21.github.io/", level: "进阶" },
  { code: "CS285", ch: "UC Berkeley", cat: "强化学习", title: "Deep Reinforcement Learning", desc: "Actor-Critic、基于模型的 RL 与控制的黄金标准课程。", url: "https://rail.eecs.berkeley.edu/deeprlcourse/", level: "进阶" },
  { code: "FSDL", ch: "UC Berkeley", cat: "生产工程", title: "Full Stack Deep Learning & LLM Bootcamp", desc: "端到端工程：上线、评测与运营真实 LLM 应用。", url: "https://fullstackdeeplearning.com/", level: "工程" },
  { code: "CS50 AI", ch: "Harvard", cat: "AI 基础", title: "Introduction to Artificial Intelligence with Python", desc: "项目驱动的 Python AI 入门：搜索、概率、ML 与神经网络。", url: "https://cs50.harvard.edu/ai/", level: "入门" },
  { code: "11-785", ch: "CMU", cat: "深度学习", title: "Introduction to Deep Learning", desc: "底层 autograd、语音、注意力与系统作业的硬核训练。", url: "https://deeplearning.cs.cmu.edu/", level: "硬核" },
  { code: "Attn", ch: "Paper", cat: "必读论文", title: "Attention Is All You Need", desc: "2017 年那篇改变一切的 Transformer 论文。", url: "https://arxiv.org/abs/1706.03762", level: "必读" },
  { code: "Reason", ch: "Paper", cat: "必读论文", title: "DeepSeek-R1: Incentivizing Reasoning Capability via RL", desc: "可验证奖励驱动推理能力的代表性技术报告。", url: "https://arxiv.org/abs/2501.12948", level: "必读" }
];

/* ── 前沿人物名录 ── */
const LEGENDS = [
  { n: "Andrej Karpathy", org: "Eureka Labs（前 OpenAI / Tesla）", tag: "FOUNDATIONS", initials: "AK" },
  { n: "Boris Cherny", org: "Anthropic", tag: "AGENTS", initials: "BC" },
  { n: "Dario Amodei", org: "Anthropic", tag: "FRONTIER LAB", initials: "DA" },
  { n: "Sam Altman", org: "OpenAI", tag: "FRONTIER LAB", initials: "SA" },
  { n: "Jensen Huang", org: "NVIDIA", tag: "SYSTEMS", initials: "JH" },
  { n: "Demis Hassabis", org: "Google DeepMind", tag: "FRONTIER LAB", initials: "DH" },
  { n: "Ilya Sutskever", org: "Safe Superintelligence (SSI)", tag: "FRONTIER LAB", initials: "IS" },
  { n: "Jeff Dean", org: "Google", tag: "SYSTEMS", initials: "JD" },
  { n: "Noam Shazeer", org: "Google", tag: "ARCHITECTURE", initials: "NS" },
  { n: "Andrew Ng", org: "DeepLearning.AI / Stanford", tag: "FOUNDATIONS", initials: "AN" },
  { n: "Chip Huyen", org: "《AI Engineering》作者", tag: "PRODUCTION", initials: "CH" },
  { n: "Lilian Weng", org: "Thinking Machines Lab", tag: "AGENTS", initials: "LW" },
  { n: "Yann LeCun", org: "Meta", tag: "FOUNDATIONS", initials: "YL" },
  { n: "Geoffrey Hinton", org: "多伦多大学", tag: "FOUNDATIONS", initials: "GH" },
  { n: "Fei-Fei Li", org: "Stanford", tag: "VISION", initials: "FL" },
  { n: "Jeremy Howard", org: "fast.ai", tag: "PRACTICE", initials: "JH" },
  { n: "Sebastian Raschka", org: "Ahead of AI", tag: "POST-TRAINING", initials: "SR" },
  { n: "Chris Olah", org: "Anthropic", tag: "INTERPRETABILITY", initials: "CO" },
  { n: "Amanda Askell", org: "Anthropic", tag: "ALIGNMENT", initials: "AA" },
  { n: "Tri Dao", org: "Together AI / Princeton", tag: "SYSTEMS", initials: "TD" },
  { n: "Hamel Husain", org: "Parlance Labs", tag: "EVALS", initials: "HH" },
  { n: "François Chollet", org: "ARC Prize", tag: "REASONING", initials: "FC" }
];

/* ── GitHub 资源库 ── */
const REPOS = [
  { owner: "rasbt", name: "LLMs-from-scratch", desc: "用 PyTorch 从零实现、预训练并微调类 GPT 模型。", tags: ["Pre-Training", "PyTorch"], url: "https://github.com/rasbt/LLMs-from-scratch" },
  { owner: "karpathy", name: "nanoGPT", desc: "最简洁可读的中等规模 GPT 训练与微调实现。", tags: ["Transformer", "Code"], url: "https://github.com/karpathy/nanoGPT" },
  { owner: "karpathy", name: "llm.c", desc: "纯 C / CUDA 训练 GPT-2，直通底层内核与显存。", tags: ["CUDA", "Systems"], url: "https://github.com/karpathy/llm.c" },
  { owner: "anthropics", name: "courses & prompt-eng-interactive-tutorial", desc: "Anthropic 官方课程与交互式提示工程教程。", tags: ["Anthropic", "Context"], url: "https://github.com/anthropics/courses" },
  { owner: "openai", name: "openai-cookbook", desc: "官方示例：工具调用、结构化输出、缓存与评测。", tags: ["OpenAI", "Cookbook"], url: "https://github.com/openai/openai-cookbook" },
  { owner: "google", name: "adk-python (Agent Development Kit)", desc: "Google 官方智能体开发套件与多智能体编排示例。", tags: ["Agents", "Google"], url: "https://github.com/google/adk-python" },
  { owner: "microsoft", name: "ai-agents-for-beginners", desc: "面向初学者的智能体设计模式与实战课程。", tags: ["Agents", "Beginner"], url: "https://github.com/microsoft/ai-agents-for-beginners" },
  { owner: "microsoft", name: "generative-ai-for-beginners", desc: "21 课入门：基础、RAG、函数调用与生产部署。", tags: ["21 Lessons", "RAG"], url: "https://github.com/microsoft/generative-ai-for-beginners" },
  { owner: "Hannibal046", name: "Awesome-LLM", desc: "LLM 全景论文与工程资源清单。", tags: ["Papers", "List"], url: "https://github.com/Hannibal046/Awesome-LLM" },
  { owner: "amitshekhariitbhu", name: "ai-engineer-roadmap", desc: "AI 工程师学习路线与开源资料汇总。", tags: ["Roadmap"], url: "https://github.com/amitshekhariitbhu/ai-engineer-roadmap" },
  { owner: "Shubhamsaboo", name: "awesome-llm-apps", desc: "数十个可运行参考应用：多智能体、MCP、语音与混合 RAG。", tags: ["Apps", "RAG", "Agents"], url: "https://github.com/Shubhamsaboo/awesome-llm-apps" },
  { owner: "dair-ai", name: "Prompt-Engineering-Guide", desc: "系统化的提示、思维链与指南合集。", tags: ["Prompting", "CoT"], url: "https://github.com/dair-ai/Prompt-Engineering-Guide" },
  { owner: "DataTalksClub", name: "llm-zoomcamp", desc: "免费实战训练营：生产 RAG、向量检索、评测与监控。", tags: ["RAG", "Evals"], url: "https://github.com/DataTalksClub/llm-zoomcamp" },
  { owner: "vllm-project", name: "vllm", desc: "高吞吐 LLM 推理与服务引擎。", tags: ["Inference", "Systems"], url: "https://github.com/vllm-project/vllm" },
  { owner: "ggml-org", name: "llama.cpp", desc: "GGUF 量化与本地 CPU / Metal / CUDA 推理。", tags: ["GGUF", "Local AI"], url: "https://github.com/ggml-org/llama.cpp" },
  { owner: "alirezadir", name: "AIMLInterviews", desc: "生成式 AI、ML 系统设计、RAG 与智能体面试题库。", tags: ["Interviews", "System Design"], url: "https://github.com/alirezadir/AIMLInterviews" },
  { owner: "anthropics", name: "anthropic-cookbook", desc: "工具调用、上下文 RAG、提示缓存、引用与评测的官方 Notebook。", tags: ["Anthropic", "Evals"], url: "https://github.com/anthropics/anthropic-cookbook" },
  { owner: "google-gemini", name: "gemini-cookbook", desc: "多模态、结构化输出、函数调用与缓存的官方示例。", tags: ["Google", "Multimodal"], url: "https://github.com/google-gemini/cookbook" },
  { owner: "UC Berkeley / FSDL", name: "Full Stack Deep Learning", desc: "生产级 ML/LLM 工程：数据飞轮、部署、监控与评测。", tags: ["Production", "LLMOps"], url: "https://fullstackdeeplearning.com" },
  { owner: "Hugging Face", name: "LLM & Agents Courses", desc: "交互式免费课程：Transformer、微调、PEFT、数据集与智能体。", tags: ["Fine-Tuning", "Agents"], url: "https://huggingface.co/learn/llm-course" }
];

const EDITORS_PICKS = [
  { no: "01", tag: "EDITOR'S PICK", title: "构建高效智能体", desc: "Anthropic 关于工作流、工具与多智能体架构的工程指南。", url: "https://www.anthropic.com/engineering/building-effective-agents" },
  { no: "02", tag: "FOUNDATIONS · 0% → 12%", title: "经典的持久力量", desc: "为什么线性代数、autograd 与手写反向传播仍区分真正的 AI 工程师与 API 调包者。", url: "https://karpathy.ai/zero-to-hero.html" },
  { no: "03", tag: "PRE-TRAINING · 25% → 40%", title: "从零构建语言模型", desc: "CS336 全栈课程：把分词、内核、分布式训练与缩放定律亲手做一遍。", url: "https://stanford-cs336.github.io/spring2025/" },
  { no: "04", tag: "SYSTEMS · 93% → 100%", title: "把推理成本打下来", desc: "从 KV Cache 到量化与投机解码，理解服务经济学背后的物理约束。", url: "https://github.com/vllm-project/vllm" }
];
