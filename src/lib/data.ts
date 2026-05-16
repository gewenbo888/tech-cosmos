// All bilingual content for tech-cosmos. EN + 中文 side-by-side.
// Sourced from the master Excel: 5 pillars, 16-tech matrix, trinity, maturity ladder,
// intelligence stack, civilizations table, "fi" economy, five elements, three flows.

export type Lang = "en" | "zh";
export type PillarKey = "energy" | "info" | "spacetime" | "matter" | "biology";

// ─────────────────────────────────────────────────────────────────────────
// SECTION 1 — The Five Pillars (R2-R6)
// ─────────────────────────────────────────────────────────────────────────
export interface Pillar {
  key: PillarKey;
  index: number;
  hex: string;
  glyph: string; // single character emblem
  name: Record<Lang, string>;
  domain: Record<Lang, string>;
  goal: Record<Lang, string>;
  blurb: Record<Lang, string>;
  techs: Record<Lang, string[]>;
  bandwidthLabel: Record<Lang, string>;
  longform: Record<Lang, string[]>;
}

export const PILLARS: Pillar[] = [
  {
    key: "energy",
    index: 1,
    hex: "#fbbf24",
    glyph: "☉",
    name: { en: "Energy", zh: "能量" },
    domain: { en: "Sustainable energy", zh: "可持续能源" },
    goal: {
      en: "Sustainable development of Earth and the cosmos",
      zh: "实现全球和宇宙的可持续发展",
    },
    blurb: {
      en: "From the sun to the Dyson Sphere. Every civilisation is bounded by how much energy it can capture, store and move. Climbing the Kardashev scale is the project of all projects.",
      zh: "从太阳到戴森球。每一个文明的上限由它能捕获、储存与搬运多少能量决定。攀登卡尔达肖夫等级是所有工程之上的工程。",
    },
    techs: {
      en: ["Photovoltaics", "Lithium batteries", "Hydrogen fuel cells", "Heat pumps", "Electric vehicles", "Controlled fusion", "Dyson Sphere"],
      zh: ["光伏", "锂电池", "氢燃料电池", "热泵", "电动车", "可控核聚变", "戴森球"],
    },
    bandwidthLabel: { en: "Kardashev I → II → III", zh: "卡尔达肖夫 I → II → III" },
    longform: {
      en: [
        "Energy is the master variable. Compute is a derivative of energy. Matter manipulation is a derivative of energy. Even information storage decays unless energy refreshes it.",
        "The civilisational pipeline is photovoltaic glut → battery glut → grid-scale storage → controlled fusion → orbital solar → Dyson swarm. Each step unlocks the next.",
        "China builds 40% of the world's solar; the US is racing on fusion; the Gulf is staking on hydrogen. The first nation to cross 10× cheaper energy will rewrite every other industry from the bottom up.",
      ],
      zh: [
        "能量是主变量。算力是能量的派生，物质操控是能量的派生，连信息储存也会衰减，除非能量持续刷新。",
        "文明的管线是：光伏过剩 → 电池过剩 → 电网级储能 → 可控核聚变 → 轨道太阳能 → 戴森群。每一步解锁下一步。",
        "中国建造世界 40% 的光伏；美国冲刺核聚变；海湾押注氢能。第一个跨过能源便宜十倍门槛的国家，将从底层重写其他每一个产业。",
      ],
    },
  },
  {
    key: "info",
    index: 2,
    hex: "#3b82f6",
    glyph: "⌬",
    name: { en: "Information", zh: "信息" },
    domain: { en: "Artificial intelligence", zh: "人工智能" },
    goal: {
      en: "Total elevation of human intelligence",
      zh: "实现人类智慧的全面提升",
    },
    blurb: {
      en: "From chips to GPT. Information is the medium through which intelligence becomes substrate-independent — and the substrate of every other pillar's progress.",
      zh: "从芯片到 GPT。信息是智能脱离生物载体的媒介——也是其他每根支柱前进的载体。",
    },
    techs: {
      en: ["Chips", "Digital currency", "Generative AI", "Virtual reality", "Autonomous driving", "Robotics", "Quantum computing"],
      zh: ["芯片", "数字货币", "生成式 AI", "虚拟现实", "无人驾驶", "机器人", "量子计算"],
    },
    bandwidthLabel: { en: "Bits → Tokens → Agents", zh: "比特 → Token → 智能体" },
    longform: {
      en: [
        "The history of information is a history of substrate compression: clay tablet → parchment → paper → punch card → silicon → photon → qubit. Each substrate is 100× denser than the last.",
        "Generative AI is the moment information started writing itself. Whatever language a civilisation runs on — math, code, design, biology — AI now speaks it. That changes who can build what.",
        "The next decade is the agentic decade. Single-shot prompts give way to agents that plan, execute, recover and learn. The economic unit becomes the task, not the seat.",
      ],
      zh: [
        "信息史是一部载体压缩史：泥板 → 羊皮 → 纸 → 打孔卡 → 硅 → 光子 → 量子比特。每一种载体比上一种密集一百倍。",
        "生成式 AI 是信息开始自己书写自己的那一刻。一个文明运行在哪种语言上——数学、代码、设计、生物——AI 现在都会说。这改变了谁能造出什么。",
        "未来十年是智能体十年。单轮提示让位于会规划、执行、纠错与学习的智能体。经济单位从座位变成任务。",
      ],
    },
  },
  {
    key: "spacetime",
    index: 3,
    hex: "#a855f7",
    glyph: "✺",
    name: { en: "Spacetime", zh: "时空" },
    domain: { en: "Spacetime exploration", zh: "时空探索" },
    goal: {
      en: "Build a galactic civilisation across stars",
      zh: "建立一个跨星系文明",
    },
    blurb: {
      en: "From reusable rockets to warp drives. The pillar that turns Earth from a cradle into a port.",
      zh: "从可回收火箭到曲率引擎。这根支柱把地球从摇篮变成港口。",
    },
    techs: {
      en: ["Electromagnetic launch", "Reusable rockets", "Warp drive", "Space colonisation", "Time travel", "Dimensional transit"],
      zh: ["电磁弹射", "可回收火箭", "曲率引擎", "太空移民", "时间旅行", "维度穿梭"],
    },
    bandwidthLabel: { en: "LEO → Mars → Stars → Multiverse", zh: "近地 → 火星 → 星系 → 多元宇宙" },
    longform: {
      en: [
        "Spacetime engineering is where physics is still wild. The Falcon 9 dropped launch cost 30×. Starship aims for another 100×. After that comes electromagnetic launch, then nuclear thermal, then the impossible answers: Alcubierre drives, wormholes.",
        "Every previous engine — chemical, thermal, electromagnetic — converts existing energy into motion. The warp drive does something else entirely: it bends spacetime itself. That is the leap.",
        "The race for Mars is the dress rehearsal. Mastery there qualifies a species for the rest of the galaxy.",
      ],
      zh: [
        "时空工程是物理仍然狂野的地方。猎鹰九号把发射成本降低了三十倍，星舰瞄准再降一百倍。再之后是电磁弹射、核热推进，然后是那些「不可能」的答案：阿尔库别雷引擎、虫洞。",
        "此前的每一种引擎——化学、热、电磁——都把已有的能量转化为动能。曲率引擎做的是完全不同的事：它扭曲时空本身。这才是真正的跃迁。",
        "火星之争是彩排。在那里掌握的能力，让一个物种有资格走向整个银河系。",
      ],
    },
  },
  {
    key: "matter",
    index: 4,
    hex: "#10b981",
    glyph: "◈",
    name: { en: "Matter", zh: "物质" },
    domain: { en: "Matter transformation", zh: "物质改造" },
    goal: {
      en: "Explore and understand the multiverse",
      zh: "探索和理解多元宇宙",
    },
    blurb: {
      en: "Atoms on demand. From nanotechnology to quantum dots, we are learning to compose matter the way a programmer composes a function.",
      zh: "按需排列原子。从纳米技术到量子点，我们正在学会像程序员调用函数一样组合物质。",
    },
    techs: {
      en: ["Nanotechnology", "3D printing", "Superconductors", "Graphene", "Quantum dots"],
      zh: ["纳米技术", "3D 打印", "超导体", "石墨烯", "量子点"],
    },
    bandwidthLabel: { en: "Bulk → Crystal → Molecule → Atom → Quark", zh: "宏观 → 晶体 → 分子 → 原子 → 夸克" },
    longform: {
      en: [
        "For 5000 years we shaped matter by hitting it with hammers. For 200 years we cast it. For 70 we synthesised it from molecules up. Now we print it atom by atom and grow it crystal by crystal.",
        "Programmable matter is the endgame. Superconductors that work at room temperature would re-plumb the energy grid; nanobots that assemble themselves would re-plumb manufacturing; graphene at scale would re-plumb everything that has a surface.",
        "The matter pillar feeds every other one — better solar cells, faster chips, lighter rockets, more durable bodies.",
      ],
      zh: [
        "五千年来我们用锤子塑造物质。两百年来我们用铸造。七十年来我们从分子向上合成。现在我们一个原子一个原子地打印，一块晶体一块晶体地生长。",
        "可编程物质是终局。室温超导会重新铺设能源电网；自组装纳米机器人会重新铺设制造业；量产的石墨烯会重新铺设一切有表面的东西。",
        "物质支柱滋养其他每一根——更好的光伏、更快的芯片、更轻的火箭、更耐用的身体。",
      ],
    },
  },
  {
    key: "biology",
    index: 5,
    hex: "#f43f5e",
    glyph: "✿",
    name: { en: "Biology", zh: "生物" },
    domain: { en: "Biological transformation", zh: "生物改造" },
    goal: {
      en: "Lift the quality of life and the advance of society",
      zh: "推动人类生活品质和社会进步",
    },
    blurb: {
      en: "From CRISPR to brain-computer interfaces to longevity. Life itself becomes editable.",
      zh: "从基因编辑到脑机接口再到长生。生命本身变得可编辑。",
    },
    techs: {
      en: ["Gene editing", "Brain-computer interface", "Synthetic biology", "Longevity / anti-ageing"],
      zh: ["基因改造", "脑机接口", "合成生物", "长生不老"],
    },
    bandwidthLabel: { en: "Genome → Cell → Organ → Mind", zh: "基因组 → 细胞 → 器官 → 心智" },
    longform: {
      en: [
        "DNA is the first language humans learned to read but did not invent. Now we're learning to write in it. CRISPR cut the price of editing a base pair by 10,000× in ten years.",
        "Brain-computer interfaces close the loop between the cortex and the cloud. Once neural input is high-bandwidth, every other tool becomes a thought away.",
        "Longevity is not eternal life; it is the systematic elimination of preventable death. A 30-year extension before 2060 is the working target of multiple labs.",
      ],
      zh: [
        "DNA 是人类学会阅读、却不是发明的第一种语言。现在我们正在学习用它来书写。CRISPR 在十年内把编辑一个碱基对的成本降低了一万倍。",
        "脑机接口在皮层与云之间闭合回路。一旦神经输入达到高带宽，其他每一种工具都只在一念之间。",
        "长生不是永生；它是对可预防死亡的系统性消除。多家实验室的工作目标是 2060 年前延寿三十年。",
      ],
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 2 — The Cosmic Planes Matrix (R13-R28): 16 emerging techs × planes × values
// ─────────────────────────────────────────────────────────────────────────
export interface PlaneRow {
  index: number;
  layer: Record<Lang, string>;       // 不同层级 — what level of reality this concerns
  tech: Record<Lang, string>;        // 相应新兴技术
  plane: Record<Lang, string>;       // 宇宙的不同位面
  value: Record<Lang, string>;       // 相应的价值观
  productName: Record<Lang, string>; // 名 — the imagined product name
  pillar: PillarKey | "cosmos";      // which pillar's color band
}

export const PLANES: PlaneRow[] = [
  { index: 1,  layer: {en: "Dimension",   zh: "维度"},     tech: {en: "Dimensional transit",  zh: "维度穿梭"},    plane: {en: "Perception",  zh: "感知"}, value: {en: "Heaven-mind resonance",  zh: "天人感应"}, productName: {en: "Multiverse",        zh: "多元宇宙"}, pillar: "matter"   },
  { index: 2,  layer: {en: "Space",       zh: "空间"},     tech: {en: "Space colonisation",   zh: "太空移民"},    plane: {en: "Exploration", zh: "探索"}, value: {en: "Planetary operation",    zh: "星球运营"}, productName: {en: "Eternal Stars",     zh: "繁星永恒"}, pillar: "spacetime"},
  { index: 3,  layer: {en: "Time",        zh: "时间"},     tech: {en: "Time travel",          zh: "时间旅行"},    plane: {en: "Eternity",    zh: "永恒"}, value: {en: "Make history",           zh: "创造历史"}, productName: {en: "Pre-Ancient Cosmos",zh: "元古宇宙"}, pillar: "spacetime"},
  { index: 4,  layer: {en: "Entropy",     zh: "熵"},       tech: {en: "Longevity",            zh: "长生不老"},    plane: {en: "Order",       zh: "秩序"}, value: {en: "Improve life",           zh: "改良生活"}, productName: {en: "Boundless Operation",zh: "无量运行"},pillar: "biology"  },
  { index: 5,  layer: {en: "Graviton",    zh: "引力子"},   tech: {en: "Warp drive",           zh: "曲率引擎"},    plane: {en: "Motion",      zh: "运动"}, value: {en: "Explore the unknown",    zh: "探索未知"}, productName: {en: "Warp Navigation",   zh: "曲率导航"},pillar: "spacetime"},
  { index: 6,  layer: {en: "Quantum",     zh: "量子"},     tech: {en: "Quantum computing",    zh: "量子计算"},    plane: {en: "Science",     zh: "科学"}, value: {en: "Reach for truth",        zh: "获取真理"}, productName: {en: "Quantum Power",     zh: "量子动力"},pillar: "info"     },
  { index: 7,  layer: {en: "Photon",      zh: "光子"},     tech: {en: "Solar power",          zh: "太阳能"},      plane: {en: "Energy",      zh: "能量"}, value: {en: "Bearers of light",       zh: "光明使者"}, productName: {en: "Singularity Energy",zh: "奇点能源"},pillar: "energy"   },
  { index: 8,  layer: {en: "Electron",    zh: "电子"},     tech: {en: "Chips",                zh: "芯片"},        plane: {en: "Information", zh: "信息"}, value: {en: "All is number",          zh: "万物皆数"}, productName: {en: "Top-Drive Power",   zh: "顶驱动力"},pillar: "info"     },
  { index: 9,  layer: {en: "Atomic nucleus", zh: "原子核"},tech: {en: "Controlled fusion",    zh: "可控核聚变"},  plane: {en: "Power",       zh: "动力"}, value: {en: "Save the Earth",         zh: "拯救地球"}, productName: {en: "Proton Energy",     zh: "质子能源"},pillar: "energy"   },
  { index: 10, layer: {en: "Atom",        zh: "原子"},     tech: {en: "Nanotechnology",       zh: "纳米技术"},    plane: {en: "Matter",      zh: "物质"}, value: {en: "Re-shape the world",     zh: "改造世界"}, productName: {en: "Joy Element",       zh: "开心元素"},pillar: "matter"   },
  { index: 11, layer: {en: "Molecule",    zh: "分子"},     tech: {en: "Gene editing",         zh: "基因编辑"},    plane: {en: "Life",        zh: "生命"}, value: {en: "Re-shape life",          zh: "改造生命"}, productName: {en: "Skin-deep Gene",    zh: "皮球基因"},pillar: "biology"  },
  { index: 12, layer: {en: "Neuron",      zh: "神经元"},   tech: {en: "Artificial intelligence", zh: "人工智能"}, plane: {en: "Intelligence",zh: "智能"}, value: {en: "Liberate humanity",      zh: "解放人类"}, productName: {en: "Sovereign Cognition",zh: "自主思维"},pillar: "info"    },
  { index: 13, layer: {en: "Brain",       zh: "大脑"},     tech: {en: "Brain-computer interface",zh: "脑机接口"}, plane: {en: "Consciousness",zh: "意识"},value: {en: "Know thyself",          zh: "认识自己"}, productName: {en: "Brain-as-Spirit",  zh: "脑主神明"},pillar: "biology"  },
  { index: 14, layer: {en: "Culture",     zh: "文化"},     tech: {en: "Virtual reality",      zh: "虚拟现实"},    plane: {en: "History",     zh: "历史"}, value: {en: "Spread civilisation",    zh: "传播文明"}, productName: {en: "Joy Engine",        zh: "欢乐引擎"},pillar: "info"     },
  { index: 15, layer: {en: "Finance",     zh: "金融"},     tech: {en: "Digital currency",     zh: "数字货币"},    plane: {en: "Exchange",    zh: "交易"}, value: {en: "Liberate all beings",    zh: "普渡众生"}, productName: {en: "Glory Finance",     zh: "华虓金融"},pillar: "info"     },
  { index: 16, layer: {en: "Design",      zh: "设计"},     tech: {en: "3D printing",          zh: "3D 打印"},     plane: {en: "Creation",    zh: "造物"}, value: {en: "Serve the people",       zh: "为人民服务"},productName:{en: "Wormhole Trade",     zh: "虫洞贸易"},pillar: "matter"   },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 3 — The Trinity: Matter / Information / Energy across scales (R66-R83)
// ─────────────────────────────────────────────────────────────────────────
export interface TrinityRow {
  scope: Record<Lang, string>;
  matter: Record<Lang, string>;
  info: Record<Lang, string>;
  energy: Record<Lang, string>;
}

export const TRINITY: TrinityRow[] = [
  { scope: {en: "Existence",     zh: "存在"},    matter: {en: "Matter",        zh: "物质"},      info: {en: "Information",   zh: "信息"},      energy: {en: "Energy",          zh: "能量"} },
  { scope: {en: "Structure",     zh: "结构"},    matter: {en: "Gravity",       zh: "引力"},      info: {en: "Space",         zh: "空间"},      energy: {en: "Time",            zh: "时间"} },
  { scope: {en: "Property",      zh: "性质"},    matter: {en: "Quantum",       zh: "量子"},      info: {en: "Dimension",     zh: "维度"},      energy: {en: "Entropy",         zh: "熵"} },
  { scope: {en: "Cosmos",        zh: "宇宙"},    matter: {en: "Truth",         zh: "真"},        info: {en: "Goodness",      zh: "善"},        energy: {en: "Beauty",          zh: "美"} },
  { scope: {en: "Nation",        zh: "国家"},    matter: {en: "Democracy",     zh: "民主"},      info: {en: "Rule of law",   zh: "法治"},      energy: {en: "Human rights",    zh: "人权"} },
  { scope: {en: "Society",       zh: "社会"},    matter: {en: "Liberty",       zh: "自由"},      info: {en: "Equality",      zh: "平等"},      energy: {en: "Fraternity",      zh: "博爱"} },
  { scope: {en: "Enterprise",    zh: "企业"},    matter: {en: "Product",       zh: "产品"},      info: {en: "Demand",        zh: "需求"},      energy: {en: "Trend",           zh: "趋势"} },
  { scope: {en: "Government",    zh: "政府"},    matter: {en: "Power",         zh: "权力"},      info: {en: "Ideology",      zh: "意识形态"},  energy: {en: "Taxation",        zh: "税收"} },
  { scope: {en: "Individual",    zh: "个人"},    matter: {en: "Wealth",        zh: "财富"},      info: {en: "Health",        zh: "健康"},      energy: {en: "Joy",             zh: "快乐"} },
  { scope: {en: "Brain",         zh: "大脑"},    matter: {en: "Finance",       zh: "金融"},      info: {en: "Science · trade",zh: "科技 · 贸易"},energy:{en: "Culture",          zh: "文化"} },
  { scope: {en: "Intelligence",  zh: "智能"},    matter: {en: "Algorithm",     zh: "算法"},      info: {en: "Compute",       zh: "算力"},      energy: {en: "Data",            zh: "数据"} },
  { scope: {en: "Superhuman",    zh: "超人"},    matter: {en: "Free will",     zh: "自由意志"},  info: {en: "Self-awareness",zh: "自我意识"},  energy: {en: "Independent personality",zh: "独立人格"} },
  { scope: {en: "Transformer",   zh: "TRANSFORMER"},matter: {en: "Query",      zh: "Query"},     info: {en: "Value",         zh: "Value"},     energy: {en: "Key",             zh: "Key"} },
  { scope: {en: "GPT",           zh: "GPT"},     matter: {en: "Transformer",   zh: "Transformer"},info:{en: "Pre-trained",    zh: "Pre-trained"},energy:{en: "Fine-tuning",      zh: "Fine-tuning"} },
  { scope: {en: "Blockchain",    zh: "区块链"},  matter: {en: "Token",         zh: "Token"},     info: {en: "Contract",      zh: "Contract"},  energy: {en: "Value",           zh: "Value"} },
];

// Religions / ideologies and their supreme entity (R66-R81)
export const SUPREME_ENTITIES: { ideology: Record<Lang, string>; supreme: Record<Lang, string> }[] = [
  { ideology: {en: "Communism",   zh: "共产主义"}, supreme: {en: "The people",      zh: "人民"} },
  { ideology: {en: "Christianity",zh: "基督教"},   supreme: {en: "God",             zh: "上帝"} },
  { ideology: {en: "Judaism",     zh: "犹太教"},   supreme: {en: "Yahweh",          zh: "耶和华"} },
  { ideology: {en: "Islam",       zh: "伊斯兰教"}, supreme: {en: "Allah",           zh: "真主"} },
  { ideology: {en: "Daoism",      zh: "道家"},     supreme: {en: "Nature · Dao",    zh: "自然"} },
  { ideology: {en: "Buddhism",    zh: "佛教"},     supreme: {en: "Buddha",          zh: "佛"} },
  { ideology: {en: "Philosophy",  zh: "哲学"},     supreme: {en: "Absolute idea",   zh: "绝对理念"} },
  { ideology: {en: "Science",     zh: "科学"},     supreme: {en: "Ultimate truth",  zh: "终极真理"} },
  { ideology: {en: "AI",          zh: "人工智能"}, supreme: {en: "Ultimate algorithm",zh: "终极算法"} },
  { ideology: {en: "Marvel",      zh: "漫威"},     supreme: {en: "One Above All",   zh: "OBA"} },
  { ideology: {en: "Pantheism",   zh: "泛神论"},   supreme: {en: "Deity-in-all",    zh: "神"} },
  { ideology: {en: "Animism",     zh: "泛灵论"},   supreme: {en: "Spirit-in-all",   zh: "灵"} },
  { ideology: {en: "Monotheism",  zh: "一神教"},   supreme: {en: "Creator",         zh: "造物主"} },
  { ideology: {en: "Shintoism",   zh: "神道教"},   supreme: {en: "Amaterasu",       zh: "天照大神"} },
  { ideology: {en: "Shamanism",   zh: "萨满"},     supreme: {en: "Heaven",          zh: "天"} },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 4 — Maturity Ladder L1-L5 across 10 tracks (R360-R365)
// ─────────────────────────────────────────────────────────────────────────
export interface MaturityTrack {
  key: string;
  name: Record<Lang, string>;
  pillar: PillarKey;
  levels: Record<Lang, string[]>; // 5 entries, L1..L5
}

export const MATURITY: MaturityTrack[] = [
  {
    key: "llm", name: {en: "Large Models", zh: "大模型"}, pillar: "info",
    levels: {
      en: ["Chat", "Reasoning", "Agents", "Innovation", "Organisation"],
      zh: ["聊天", "推理", "智能体", "创新", "组织者"],
    },
  },
  {
    key: "humanoid", name: {en: "Humanoid Robots", zh: "人形机器人"}, pillar: "info",
    levels: {
      en: ["Basic assist", "Sense + simple interact", "Conditional autonomy", "High autonomy", "Full autonomy"],
      zh: ["基础辅助", "感知与简单交互", "条件自主", "高度自主", "完全自主"],
    },
  },
  {
    key: "driving", name: {en: "Self-Driving", zh: "自动驾驶"}, pillar: "info",
    levels: {
      en: ["Driver assist", "Partial autopilot", "Conditional", "High autonomy", "Full autonomy"],
      zh: ["驾驶员辅助", "部分自动驾驶", "有条件自动驾驶", "高度自动驾驶", "完全自动驾驶"],
    },
  },
  {
    key: "bci", name: {en: "Brain–Computer Interface", zh: "脑机接口"}, pillar: "biology",
    levels: {
      en: ["Signal capture (lab)", "Simple one-way control", "Bidirectional", "Clinical use (ALS, paralysis)", "High-bandwidth symbiosis"],
      zh: ["基础信号采集", "简单单向控制", "双向交互", "部分临床应用", "高带宽人机共生"],
    },
  },
  {
    key: "web3", name: {en: "Web3", zh: "Web3"}, pillar: "info",
    levels: {
      en: ["Decentralised ledger", "Smart contracts", "DAOs", "Metaverse", "Automated states"],
      zh: ["去中心化账本", "智能合约", "DAO", "元宇宙", "自动化国家"],
    },
  },
  {
    key: "longevity", name: {en: "Longevity", zh: "长生"}, pillar: "biology",
    levels: {
      en: ["Lifestyle optimisation", "Organ-level repair", "Cell / molecular reset", "Modular replacement", "Transferable continuity"],
      zh: ["生活方式优化", "器官层级修复", "细胞分子重置", "模块化替换", "可迁移的个体连续性"],
    },
  },
  {
    key: "energy", name: {en: "Energy", zh: "能源"}, pillar: "energy",
    levels: {
      en: ["Fossil fuels", "Solar", "Fission", "Controlled fusion", "Dyson Sphere"],
      zh: ["化石燃料", "太阳能", "核裂变", "可控核聚变", "戴森球"],
    },
  },
  {
    key: "matter", name: {en: "Matter", zh: "物质"}, pillar: "matter",
    levels: {
      en: ["Smelting", "Precision machining", "3D printing", "Nanotechnology", "Nano-3D synthesis"],
      zh: ["冶炼", "精密加工", "3D 打印", "纳米技术", "纳米 3D 合成"],
    },
  },
  {
    key: "vr", name: {en: "Virtual Reality", zh: "虚拟现实"}, pillar: "info",
    levels: {
      en: ["Video games", "Games with economy", "Open worlds", "Self-running open worlds", "Metaverse"],
      zh: ["电子游戏", "带经济生态的游戏", "开放世界游戏", "自运行的开放世界", "元宇宙"],
    },
  },
  {
    key: "space", name: {en: "Space Travel", zh: "空间移动"}, pillar: "spacetime",
    levels: {
      en: ["Car-grade", "Aircraft-grade", "Rocket-grade", "Spaceship-grade", "Warp drive"],
      zh: ["汽车级", "飞机级", "火箭级", "飞船级", "曲率引擎"],
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 5 — Intelligence Stack: Natural / Bio / Brain / AI (R43-R47)
// ─────────────────────────────────────────────────────────────────────────
export const INTELLIGENCE_STACK: {
  feature: Record<Lang, string>;
  cols: Record<Lang, string[]>; // 4 columns: Nature, Biology, Brain, AI
}[] = [
  {
    feature: {en: "Algorithm", zh: "算法"},
    cols: {
      en: ["Schrödinger / Klein–Gordon / Dirac equations", "Statistical mechanics + chemistry", "Learned neuronal links", "Matrix weights"],
      zh: ["薛定谔、克莱因-高登、狄拉克方程", "统计力学与化学", "后天学习到的神经元链接", "矩阵权重"],
    },
  },
  {
    feature: {en: "Compute",  zh: "算力"},
    cols: {
      en: ["Quantum fields", "DNA", "Neuron count", "Transistor count"],
      zh: ["量子场", "DNA", "神经元的数量", "晶体管的数量"],
    },
  },
  {
    feature: {en: "Data",     zh: "数据"},
    cols: {
      en: ["States of all matter", "Protein, cell states", "Sound, light, electrical, molecular signals", "Sound, light, electrical signals"],
      zh: ["所有物质的状态", "蛋白质和细胞等的状态", "声光电分子离子等信号", "声光电等信号"],
    },
  },
  {
    feature: {en: "Energy",   zh: "能源"},
    cols: {
      en: ["E = mc²", "Chemical energy (ATP, distributed)", "Chemical energy", "Electrical energy"],
      zh: ["E = mc²", "化学能（分布式 ATP）", "化学能", "电能"],
    },
  },
];

export const STACK_COLS: { en: string; zh: string; hex: string }[] = [
  { en: "Natural intelligence",     zh: "自然智能", hex: "#a855f7" },
  { en: "Biological intelligence",  zh: "生物智能", hex: "#f43f5e" },
  { en: "Brain intelligence",       zh: "脑智能",   hex: "#fbbf24" },
  { en: "Artificial intelligence",  zh: "人工智能", hex: "#3b82f6" },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 6 — Western vs Chinese Civilisations (R102-R157)
// ─────────────────────────────────────────────────────────────────────────
export interface CivPair {
  era: Record<Lang, string>;
  west: Record<Lang, string>;
  china: Record<Lang, string>;
  role: Record<Lang, string>;
}

export const CIV_PAIRS: CivPair[] = [
  // Legend
  { era: {en:"Legendary",         zh:"传说时代"}, west:{en:"Abraham",        zh:"亚伯拉罕"}, china:{en:"Yellow Emperor", zh:"黄帝"},   role:{en:"Human progenitor",   zh:"人文始祖"} },
  { era: {en:"Legendary",         zh:"传说时代"}, west:{en:"Moses",          zh:"摩西"},     china:{en:"Yu the Great",    zh:"大禹"},   role:{en:"Survival foundation",zh:"生存奠基"} },
  // Kingdom era
  { era: {en:"Kingdom era",       zh:"王国时代"}, west:{en:"Hammurabi",      zh:"汉谟拉比"}, china:{en:"Shang Tang",      zh:"商汤"},   role:{en:"Early ruler",        zh:"早期"} },
  { era: {en:"Kingdom era",       zh:"王国时代"}, west:{en:"King David",     zh:"大卫王"},   china:{en:"King Wen of Zhou",zh:"周文王"}, role:{en:"Founder",            zh:"开创者"} },
  { era: {en:"Kingdom era",       zh:"王国时代"}, west:{en:"Solomon",        zh:"所罗门"},   china:{en:"King Wu of Zhou", zh:"周武王"}, role:{en:"Successor",          zh:"继业者"} },
  { era: {en:"Kingdom era",       zh:"王国时代"}, west:{en:"Cyrus the Great",zh:"居鲁士大帝"},china:{en:"Duke Wen of Jin",zh:"晋文公"}, role:{en:"Restorer",           zh:"中兴"} },
  // Axial age
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Homer",          zh:"荷马"},     china:{en:"Qu Yuan",         zh:"屈原"},   role:{en:"Poet",               zh:"诗人"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Socrates",       zh:"苏格拉底"}, china:{en:"Laozi",           zh:"老子"},   role:{en:"Philosophy origin",  zh:"哲学开创"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Plato",          zh:"柏拉图"},   china:{en:"Confucius",       zh:"孔子"},   role:{en:"Educator",           zh:"教育家"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Herodotus",      zh:"希罗多德"}, china:{en:"《Spring & Autumn Annals》",zh:"《春秋》"},role:{en:"Historian",zh:"史书"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Aristotle",      zh:"亚里士多德"},china:{en:"Mencius",        zh:"孟子"},   role:{en:"Tutor to rulers",    zh:"帝师"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Solon",          zh:"索伦"},     china:{en:"Shang Yang",      zh:"商鞅"},   role:{en:"Reformer",           zh:"改革"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Archimedes",     zh:"阿基米德"}, china:{en:"Mozi",            zh:"墨子"},   role:{en:"Science · engineering",zh:"科技"} },
  { era: {en:"Axial age",         zh:"轴心时代"}, west:{en:"Alexander the Great",zh:"亚历山大大帝"},china:{en:"Qin Shi Huang",zh:"秦始皇"},role:{en:"Conqueror",         zh:"征服者"} },
  // First empire
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Caesar",         zh:"凯撒"},     china:{en:"Liu Bang",        zh:"刘邦"},   role:{en:"Empire founder",     zh:"开国"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Hannibal",       zh:"汉尼拔"},   china:{en:"Xiang Yu",        zh:"项羽"},   role:{en:"Rival to empire",    zh:"对手"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Augustus",       zh:"奥古斯都"}, china:{en:"Emperor Wu of Han",zh:"汉武帝"}, role:{en:"Empire consolidator",zh:"奠基"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Plutarch",       zh:"普鲁塔克"}, china:{en:"Sima Qian",       zh:"司马迁"}, role:{en:"Great historian",    zh:"史书"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Jesus",          zh:"耶稣"},     china:{en:"Wang Mang",       zh:"王莽"},   role:{en:"Heterodox thought",  zh:"另类思想"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Hadrian",        zh:"哈德良"},   china:{en:"Liu Xiu",          zh:"刘秀"},   role:{en:"Restoring emperor",  zh:"中兴皇帝"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Trajan",         zh:"图拉真"},   china:{en:"Liu Bei",          zh:"刘备"},   role:{en:"Outstanding ruler",  zh:"杰出皇帝"} },
  { era: {en:"First empire",      zh:"第一帝国"}, west:{en:"Diocletian",     zh:"戴克里先"}, china:{en:"Cao Cao",          zh:"曹操"},   role:{en:"Late-empire ruler",  zh:"帝国分裂"} },
  // Second empire
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Clovis I",       zh:"克洛维一世"},china:{en:"Tuoba Hong",       zh:"拓跋宏"}, role:{en:"Barbarian → civ fusion",zh:"蛮族汉化"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Justinian I",    zh:"查士丁尼一世"},china:{en:"Emperor Wen of Sui",zh:"隋文帝"},role:{en:"Revivalist",        zh:"复兴"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Charlemagne",    zh:"查理曼大帝"},china:{en:"Emperor Taizong",  zh:"李世民"}, role:{en:"Renaissance emperor",zh:"复兴帝国"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Beowulf",        zh:"贝奥武夫"}, china:{en:"Li Bai",            zh:"李白"},   role:{en:"Medieval art",       zh:"中世纪文艺"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Thomas Aquinas", zh:"托马斯·阿奎那"},china:{en:"Zhu Xi",          zh:"朱熹"},  role:{en:"Synthesis of thought",zh:"思想融合"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Otto I",         zh:"奥托一世"}, china:{en:"Zhao Kuangyin",     zh:"赵匡胤"}, role:{en:"Founder emperor",    zh:"开国"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Alfred the Great",zh:"阿尔弗雷德大帝"},china:{en:"Yelü Abaoji",   zh:"耶律阿保机"},role:{en:"Northern ruler",  zh:"北方君主"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"Urban II",       zh:"乌尔班二世"},china:{en:"Wang Anshi",       zh:"王安石"}, role:{en:"Reformer",           zh:"改革者"} },
  { era: {en:"Second empire",     zh:"第二帝国"}, west:{en:"William the Conqueror",zh:"征服者威廉"},china:{en:"Wanyan Aguda",zh:"完颜阿骨打"},role:{en:"Conqueror",      zh:"征服者"} },
  // Third empire
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Rudolf I",       zh:"鲁道夫一世"},china:{en:"Kublai Khan",      zh:"忽必烈"}, role:{en:"Founder emperor",    zh:"开创者"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Habsburg family",zh:"哈布斯堡家族"},china:{en:"Ming dynasty",   zh:"朱明王朝"},role:{en:"Third-empire era",   zh:"第三次帝国时代"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Dante",          zh:"但丁"},     china:{en:"Guan Hanqing",     zh:"关汉卿"}, role:{en:"Renaissance founder",zh:"文艺复兴初创"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Da Vinci",       zh:"达芬奇"},   china:{en:"Tang Yin",          zh:"唐伯虎"}, role:{en:"Visual artist",      zh:"视觉艺术家"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Columbus",       zh:"哥伦布"},   china:{en:"Zheng He",          zh:"郑和"},   role:{en:"Navigator",          zh:"航海家"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Shakespeare",    zh:"莎士比亚"}, china:{en:"Tang Xianzu",       zh:"汤显祖"}, role:{en:"Playwright",         zh:"戏剧家"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Martin Luther",  zh:"马丁·路德"},china:{en:"Wang Yangming",    zh:"王阳明"}, role:{en:"Reformation · humanism",zh:"宗教改革"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Galileo",        zh:"伽利略"},   china:{en:"Xu Guangqi",        zh:"徐光启"}, role:{en:"Science revival",    zh:"科技复兴"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Montesquieu",    zh:"孟德斯鸠"}, china:{en:"Gu Yanwu",          zh:"顾炎武"}, role:{en:"Political thought",  zh:"民主思想"} },
  { era: {en:"Third empire",      zh:"第三帝国"}, west:{en:"Voltaire",       zh:"伏尔泰"},   china:{en:"Huang Zongxi",      zh:"黄宗羲"}, role:{en:"Humanism",           zh:"人文主义"} },
  // Industrial
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Louis XIV (Sun King)",zh:"太阳王"},china:{en:"Kangxi",          zh:"康熙"},   role:{en:"Great monarch",      zh:"伟大君主"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Washington",     zh:"华盛顿"},   china:{en:"Qianlong",          zh:"乾隆"},   role:{en:"Great monarch",      zh:"伟大君主"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Rothschild",     zh:"罗斯柴尔德"},china:{en:"He Shen",          zh:"和珅"},   role:{en:"Royal steward",      zh:"皇室管家"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Napoleon",       zh:"拿破仑"},   china:{en:"Hong Xiuquan",      zh:"洪秀全"}, role:{en:"Southern uprising",  zh:"南方势力"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Lincoln",        zh:"林肯"},     china:{en:"Zeng Guofan",       zh:"曾国藩"}, role:{en:"Civil war leader",   zh:"南北战争"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Bismarck",       zh:"俾斯麦"},   china:{en:"Li Hongzhang",      zh:"李鸿章"}, role:{en:"Imperial steward",   zh:"帝国管家"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Queen Victoria", zh:"维多利亚女王"},china:{en:"Cixi",           zh:"慈禧"},   role:{en:"Empress",            zh:"女帝"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Wei Yuan",       zh:"魏源"},     china:{en:"Fukuzawa Yukichi",  zh:"福泽谕吉"},role:{en:"Industrial thinker",zh:"工业革命思想家"} },
  { era: {en:"Industrial",        zh:"工业革命"}, west:{en:"Rockefeller",    zh:"洛克菲勒"}, china:{en:"Zhang Zhidong",     zh:"张之洞"}, role:{en:"Industrial titan",   zh:"工业革命"} },
  // Modern
  { era: {en:"Modern",            zh:"当代"},     west:{en:"Roosevelt",      zh:"罗斯福"},   china:{en:"Mao Zedong",        zh:"毛泽东"}, role:{en:"Leader",             zh:"领袖"} },
  { era: {en:"Modern",            zh:"当代"},     west:{en:"Einstein",       zh:"爱因斯坦"}, china:{en:"Yang Chen-Ning",    zh:"杨振宁"}, role:{en:"Physicist",          zh:"量子力学"} },
  { era: {en:"Modern",            zh:"当代"},     west:{en:"Jobs",           zh:"乔布斯"},   china:{en:"Ren Zhengfei",      zh:"任正非"}, role:{en:"Modern entrepreneur",zh:"当代企业家"} },
  { era: {en:"Modern",            zh:"当代"},     west:{en:"J. K. Rowling",  zh:"JK 罗琳"},  china:{en:"Jin Yong",          zh:"金庸"},   role:{en:"Fiction writer",     zh:"魔幻小说"} },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 7 — Minimum Units & "fi" Economy (R293-R346)
// ─────────────────────────────────────────────────────────────────────────
export const MIN_UNITS: { domain: Record<Lang,string>; natural: Record<Lang,string>; human: Record<Lang,string>; tech: Record<Lang,string>; fi: string; pillar: PillarKey }[] = [
  { domain:{en:"Matter",      zh:"物质"},     natural:{en:"Quark",     zh:"夸克"},    human:{en:"Atom",        zh:"原子"},      tech:{en:"Nanobot",            zh:"纳米机器人"},    fi:"Payfi",      pillar:"matter"   },
  { domain:{en:"Information", zh:"信息"},     natural:{en:"Bit",       zh:"比特"},    human:{en:"Token",       zh:"Token"},     tech:{en:"GPT (e.g. GPT-4)",   zh:"GPT（如 GPT-4）"},fi:"Infofi",     pillar:"info"     },
  { domain:{en:"Energy",      zh:"能量"},     natural:{en:"Quantum",   zh:"量子"},    human:{en:"Electron",    zh:"电子"},      tech:{en:"Generator",           zh:"发电机"},        fi:"Enerfi",     pillar:"energy"   },
  { domain:{en:"Biology",     zh:"生物"},     natural:{en:"Base pair", zh:"碱基"},    human:{en:"Gene",        zh:"基因"},      tech:{en:"CRISPR",             zh:"基因编辑（CRISPR）"},fi:"Biofi",  pillar:"biology"  },
  { domain:{en:"Finance",     zh:"金融"},     natural:{en:"Gold",      zh:"黄金"},    human:{en:"Token",       zh:"Token"},     tech:{en:"Digital currency",    zh:"数字货币"},      fi:"Payfi",      pillar:"info"     },
  { domain:{en:"Culture",     zh:"文化"},     natural:{en:"Meme",      zh:"Meme"},    human:{en:"Token",       zh:"Token"},     tech:{en:"Generator",           zh:"Generator"},     fi:"Cultufi",    pillar:"info"     },
  { domain:{en:"Spacetime",   zh:"时空"},     natural:{en:"Quantum",   zh:"量子"},    human:{en:"Wormhole · bubble", zh:"虫洞、时空泡"}, tech:{en:"Trans-dimensional transit",zh:"跨维传输装置"},fi:"Spacetimefi",pillar:"spacetime"},
  { domain:{en:"Image",       zh:"图像"},     natural:{en:"Pixel",     zh:"像素"},    human:{en:"Triangle",    zh:"三角形"},    tech:{en:"CG",                 zh:"CG"},            fi:"Visufi",     pillar:"info"     },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 8 — Five Elements (五行) of Modernity (R375-R380)
// ─────────────────────────────────────────────────────────────────────────
export const FIVE_ELEMENTS: { el: string; cn: string; hex: string; glyph: string; forces: Record<Lang, string[]>; blurb: Record<Lang, string> }[] = [
  {
    el: "Metal", cn: "金", hex: "#d4b85a", glyph: "金",
    forces: { en: ["Communist Party", "Industrial party", "Finance"], zh: ["共产党", "工业党", "金融业"] },
    blurb: {
      en: "Hard structures: party-state, heavy industry, capital markets. Crystalline order, slow to bend, hard to break.",
      zh: "硬结构：党国、重工业、资本市场。结晶式秩序，慢于弯折，难以折断。",
    },
  },
  {
    el: "Wood", cn: "木", hex: "#7eb060", glyph: "木",
    forces: { en: ["Education", "Artificial intelligence"], zh: ["教育", "AI"] },
    blurb: {
      en: "Growing things: education compounds minds; AI compounds models. Both need patience and the right soil.",
      zh: "生长之物：教育积累心智，AI 积累模型。两者都需要耐心与合适的土壤。",
    },
  },
  {
    el: "Water", cn: "水", hex: "#3b82f6", glyph: "水",
    forces: { en: ["Data streams", "Electricity", "Water", "Petroleum", "Energy"], zh: ["数据流", "电流", "水流", "石油", "能源"] },
    blurb: {
      en: "Flow: data, current, water, oil. Anything that moves and finds its level. Liquid civilisation.",
      zh: "流动：数据、电流、水流、石油。任何能流动并找到自身水位的东西。液态文明。",
    },
  },
  {
    el: "Fire", cn: "火", hex: "#f97316", glyph: "火",
    forces: { en: ["Mars faction", "Rockets"], zh: ["火星派", "火箭"] },
    blurb: {
      en: "Combustion + thrust: the propulsion faction that wants to lift civilisation off-planet.",
      zh: "燃烧与推力：把文明送离地球的推进派。",
    },
  },
  {
    el: "Earth", cn: "土", hex: "#a16207", glyph: "土",
    forces: { en: ["Freemasonry", "Land", "Chips"], zh: ["共济会", "土地", "芯片"] },
    blurb: {
      en: "Substrate: the lithography that prints chips, the mason guilds that print buildings, the dirt that anchors property.",
      zh: "基底：印刷芯片的光刻机，建造楼宇的石匠行会，锚定财产的土地。",
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────
// SECTION 9 — Three Great Flows (R367-R374)
// ─────────────────────────────────────────────────────────────────────────
export const THREE_FLOWS: { key: string; name: Record<Lang,string>; hex: string; glyph: string;
  essence: Record<Lang,string>; problem: Record<Lang,string>; apps: Record<Lang,string>; meaning: Record<Lang,string>; mastery: Record<Lang,string>; }[] = [
  {
    key: "electricity", name: { en: "Electricity", zh: "电（能量流）" }, hex: "#fbbf24", glyph: "⚡",
    essence:  { en: "The ordered flow of electrons — energy transmission.", zh: "电子的有序流动——能量传递。" },
    problem:  { en: "Power machines, drive systems.", zh: "驱动机器、提供动力。" },
    apps:     { en: "Lightbulbs · grid · industry · internet.", zh: "灯泡、电力工业、互联网。" },
    meaning:  { en: "The Industrial Revolution — energy bedrock of modern society.", zh: "工业革命，现代社会的能源基石。" },
    mastery:  { en: "Humans master energy.", zh: "人类掌控能源。" },
  },
  {
    key: "crypto", name: { en: "Crypto", zh: "Crypto（价值流）" }, hex: "#10b981", glyph: "◆",
    essence:  { en: "Cryptographically-secured value rights and transfer.", zh: "加密保障下的价值确权与传递。" },
    problem:  { en: "Make assets and ownership safely flow.", zh: "确保资产与所有权可安全流动。" },
    apps:     { en: "NFT · DeFi · DAO · digital currency.", zh: "NFT、DeFi、DAO、数字货币。" },
    meaning:  { en: "New infrastructure for digital assets and globalised trust.", zh: "数字资产与全球化信任的新基建。" },
    mastery:  { en: "Humans master value.", zh: "人类掌控价值。" },
  },
  {
    key: "ai", name: { en: "AI", zh: "AI（信息流）" }, hex: "#3b82f6", glyph: "⌬",
    essence:  { en: "Algorithm-driven information processing and generation.", zh: "算法驱动下的信息处理与生成。" },
    problem:  { en: "Get, understand and decide under information overload.", zh: "在信息爆炸中高效获取、理解、决策。" },
    apps:     { en: "Assistants · self-driving · science · creative tools.", zh: "智能助理、自动驾驶、科研加速、创作工具。" },
    meaning:  { en: "Information intelligence — extending human thought and creativity.", zh: "信息智能化，扩展人类思维与创造力。" },
    mastery:  { en: "Humans master knowledge & intelligence.", zh: "人类掌控知识与智能。" },
  },
];

// ─────────────────────────────────────────────────────────────────────────
// UI strings
// ─────────────────────────────────────────────────────────────────────────
export const UI = {
  brand:    { en: "Tech Cosmos",     zh: "科技宇宙" },
  subtitle: { en: "The Universe of Emerging Technology", zh: "新兴技术的宇宙全图" },
  nav: {
    en: ["Pillars", "Planes", "Trinity", "Maturity", "Intelligence", "Civs", "Units", "Elements", "Flows"],
    zh: ["五柱", "位面", "三位一体", "成熟度", "智能栈", "文明谱", "单元", "五行", "三大流"],
  },
  hero: {
    eyebrow: { en: "A unified map of every emerging technology", zh: "新兴技术的统一宇宙图" },
    title: {
      en: "Every emerging technology bends one of five aspects of reality.",
      zh: "每一项新兴技术，都在弯折现实的五个面之一。",
    },
    body: {
      en: "Energy. Information. Spacetime. Matter. Biology. Behind the noise of chips, rockets, models, gene scissors and fusion plants is a single five-pillar grammar — the same grammar civilisations have always used, now running at industrial speed. This site maps it.",
      zh: "能量。信息。时空。物质。生命。在芯片、火箭、大模型、基因剪刀、聚变堆的喧嚣背后，是同一套五柱式语法——文明一直在使用的语法，现在以工业速度运行。本站绘制它。",
    },
  },
  pillars: {
    title: { en: "The Five Pillars", zh: "五柱" },
    body: {
      en: "Five megalithic technology families, each with a civilisational goal. Together they cover everything humans now build that did not exist 100 years ago.",
      zh: "五大技术家族，每一根都对应一个文明级目标。合起来覆盖了所有人类在过去一百年中新造之物。",
    },
  },
  planes: {
    title: { en: "The Matrix of Cosmic Planes", zh: "宇宙位面矩阵" },
    body: {
      en: "Sixteen emerging technologies, each mapped to the layer of reality it touches (dimension, space, time, entropy, quantum… up through finance and design), the cognitive plane it operates in, and a name from the next century.",
      zh: "十六项新兴技术，每一项都映射到它所触及的现实层（维度、空间、时间、熵、量子……一直到金融与设计）、它所运行的认知面，以及一个属于下个世纪的名字。",
    },
  },
  trinity: {
    title: { en: "Matter · Information · Energy", zh: "物质 · 信息 · 能量" },
    body: {
      en: "The same trinity reappears at every scale: cosmos, nation, society, enterprise, individual, brain, intelligence, Transformer, GPT, blockchain. Pick a domain and read its three columns — every system you know fits.",
      zh: "同一个三位一体在每一个尺度上重现：宇宙、国家、社会、企业、个人、大脑、智能、Transformer、GPT、区块链。挑一行，读三列——你知道的所有系统都对得上。",
    },
  },
  maturity: {
    title: { en: "The Maturity Ladder", zh: "成熟度阶梯" },
    body: {
      en: "Ten emerging-tech tracks, each on a 5-rung ladder. Where is each civilisation today? Where will it stand in 2050? Drag your finger along.",
      zh: "十条新兴技术赛道，每条五级阶梯。每个文明今天在哪？2050 年会在哪？沿着横向阅读。",
    },
    rungs: { en: ["L1", "L2", "L3", "L4", "L5"], zh: ["L1", "L2", "L3", "L4", "L5"] },
  },
  intelligence: {
    title: { en: "The Intelligence Stack", zh: "智能栈" },
    body: {
      en: "Nature, biology, brains and AI all run the same four ingredients: algorithm, compute, data, energy. They differ in substrate, not architecture.",
      zh: "自然、生物、大脑和 AI 都跑着同样的四种成分：算法、算力、数据、能源。它们的差别在载体，而不在架构。",
    },
  },
  civs: {
    title: { en: "Civilisations Compared", zh: "中西文明对照" },
    body: {
      en: "From the Yellow Emperor / Abraham to Jin Yong / Rowling, every great figure on one civilisation has a counterpart on the other. Read by era to see history rhyme.",
      zh: "从黄帝/亚伯拉罕到金庸/罗琳，一个文明里的每一位伟人，另一个文明里都能找到对位。按时代阅读，你会听见历史的押韵。",
    },
  },
  units: {
    title: { en: "Minimum Units of Everything", zh: "万物的最小单元" },
    body: {
      en: "If matter's atom, information's bit, biology's base pair, energy's quantum — what is spacetime's? Each row of this table is a domain plus its corresponding 'fi' economy.",
      zh: "如果物质的原子、信息的比特、生命的碱基、能量的量子——时空的最小单元是什么？此表的每一行是一个领域，以及它对应的 fi 经济。",
    },
  },
  elements: {
    title: { en: "The Five Elements of Modernity", zh: "现代五行" },
    body: {
      en: "金 Metal, 木 Wood, 水 Water, 火 Fire, 土 Earth. The same five-element grammar Chinese cosmology has used for 3000 years, re-mapped onto today's political-economic forces.",
      zh: "金、木、水、火、土。中国宇宙观使用了三千年的五行语法，重新映射到今日的政经力量。",
    },
  },
  flows: {
    title: { en: "The Three Great Flows", zh: "三大流" },
    body: {
      en: "Electricity, Crypto, AI. Every modern civilisation runs on the simultaneous mastery of these three flows: energy, value, and information.",
      zh: "电、Crypto、AI。每一个现代文明都同时依赖这三股流的掌控：能量、价值、信息。",
    },
  },
  footer: {
    line1: { en: "A Psyverse essay-site by Gewenbo.", zh: "一份由 Gewenbo 创作的 Psyverse 论述站点。" },
    line2: {
      en: "Sourced from a single sprawling table that has been my private map of emerging technology for three years. Now public.",
      zh: "源自一张沉甸甸的私人表格——它已经是我三年来私下使用的新兴技术地图。现在公开。",
    },
  },
};
