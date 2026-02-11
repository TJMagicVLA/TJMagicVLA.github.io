/**
 * Internationalization (i18n) - 中英文翻译数据
 * ================================================
 * 所有页面文本均在此处维护，方便统一修改
 */

const translations = {
  zh: {
    /* ── 导航栏 ── */
    nav_home: "首页",
    nav_overview: "项目概览",
    nav_subprojects: "子课题",
    nav_methodology: "技术方案",
    nav_demos: "演示",
    nav_team: "团队",
    nav_publications: "论文",
    lang_switch: "EN",

    /* ── Hero 区域 ── */
    hero_badge: "具身智能基础模型",
    hero_title_line1: "融合三维生成与空间理解",
    hero_title_line2: "长时规划与动作生成的",
    hero_title_line3: "可泛化具身基础模型",
    hero_subtitle:
      "打造集 3D 空间认知、长时技能规划、通用动作生成于一体的下一代具身智能基础模型系统",
    hero_btn_paper: "阅读论文",
    hero_btn_code: "开源代码",
    hero_btn_demo: "在线演示",

    /* ── 项目概览 ── */
    overview_label: "PROJECT OVERVIEW",
    overview_title: "项目概览",
    overview_desc:
      "本项目致力于打造融合<strong>三维生成与空间理解</strong>、<strong>长时规划与动作生成</strong>为一体的可泛化具身基础模型。我们提出了一套统一的技术框架，从空间认知、技能规划到动作执行形成完整闭环，使机器人能够在开放世界中理解三维场景、做出长时序决策、并高效执行多样化操纵任务。",
    overview_stat1_num: "3",
    overview_stat1_label: "核心子课题",
    overview_stat2_num: "Unified",
    overview_stat2_label: "统一基础模型架构",
    overview_stat3_num: "Open",
    overview_stat3_label: "开放世界泛化",
    overview_stat4_num: "E2E",
    overview_stat4_label: "端到端训练",

    /* ── 图片说明占位 ── */
    overview_fig_caption:
      "图: 系统架构总览 — 从三维空间理解到长时任务规划，再到通用动作生成的端到端闭环",

    /* ── 三个子课题 ── */
    subprojects_label: "SUBPROJECTS",
    subprojects_title: "三大核心子课题",
    subprojects_desc:
      "围绕具身基础模型的三大关键能力展开攻坚，形成有机互补的技术闭环",

    sub1_tag: "子课题一",
    sub1_name: "3D-UWA",
    sub1_title: "基于多任务空间认知协同的具身可泛化操纵研究",
    sub1_desc:
      "研究如何让机器人具备对三维世界的深度空间认知能力，包括 3D 场景生成、语义分割、空间关系推理与多任务协同学习，赋能机器人在未知环境中实现零样本泛化操纵。",
    sub1_f1_title: "3D 场景生成",
    sub1_f1_desc: "基于多模态先验的高保真三维场景与物体生成",
    sub1_f2_title: "空间认知理解",
    sub1_f2_desc: "几何-语义联合的三维空间关系推理",
    sub1_f3_title: "可泛化操纵",
    sub1_f3_desc: "跨场景、跨物体的零样本操纵策略迁移",

    sub2_tag: "子课题二",
    sub2_name: "LSTE-VLA",
    sub2_title: "面向具身长时任务的高效技能库与记忆检索方法研究",
    sub2_desc:
      "聚焦长时序复杂任务的规划与执行，构建层次化技能库与高效记忆检索机制，使机器人能够分解长程任务、灵活调用已有技能，并基于历史经验进行在线推理与路径优化。",
    sub2_f1_title: "层次化技能库",
    sub2_f1_desc: "可扩展的多粒度技能表示与检索架构",
    sub2_f2_title: "长时记忆检索",
    sub2_f2_desc: "基于 Episode Memory 的高效经验检索方法",
    sub2_f3_title: "任务分解与规划",
    sub2_f3_desc: "将开放指令分解为可执行子任务序列",

    sub3_tag: "子课题三",
    sub3_name: "PyTrans-VLA",
    sub3_title: "协同统一动作空间与多样数据优势的具身通用操纵研究",
    sub3_desc:
      "探索如何构建统一的动作表示空间，融合来自不同机器人形态和传感器配置的多源异构数据，实现跨平台、跨形态的通用操纵能力，并通过大规模预训练释放数据多样性优势。",
    sub3_f1_title: "统一动作空间",
    sub3_f1_desc: "跨机器人形态的通用动作表示与编码",
    sub3_f2_title: "多源数据融合",
    sub3_f2_desc: "融合异构传感器与多平台采集数据",
    sub3_f3_title: "通用操纵策略",
    sub3_f3_desc: "大规模预训练驱动的跨场景泛化执行",

    /* ── 技术方案 ── */
    methodology_label: "METHODOLOGY",
    methodology_title: "统一技术框架",
    methodology_desc:
      "三个子课题在统一的基础模型架构下协同工作，形成「感知→规划→执行」的完整技术链路",
    method_arch_title: "整体架构",
    method_arch_desc:
      "基于大规模视觉-语言-动作（VLA）预训练范式，构建统一的基础模型骨干网络。采用 Transformer 架构，将三维视觉 token、语言 token 与动作 token 纳入同一序列空间，实现多模态信息的深度交互与联合推理。",

    method_card1_title: "三维空间感知层",
    method_card1_tag: "3D-UWA",
    method_card1_desc:
      "融合 3D 生成与空间理解，输出结构化空间表征，为下游规划提供丰富的三维语义先验。",

    method_card2_title: "长时技能规划层",
    method_card2_tag: "LSTE-VLA",
    method_card2_desc:
      "基于层次化技能库与记忆检索，将复杂长时任务分解为有序的子技能调用序列。",

    method_card3_title: "通用动作执行层",
    method_card3_tag: "PyTrans-VLA",
    method_card3_desc:
      "统一动作空间编码与多源数据优势，生成精确、平滑的机器人动作轨迹。",

    method_fig_caption: "图: 统一 VLA 基础模型技术框架 — 感知·规划·执行三层协同",

    /* ── 演示 ── */
    demos_label: "DEMONSTRATIONS",
    demos_title: "演示视频",
    demos_desc: "展示基础模型在多种场景和任务下的实际部署效果",
    demo1_title: "3D 空间理解与操纵",
    demo1_desc: "机器人理解三维场景布局并完成复杂拾放任务",
    demo2_title: "长时任务规划与执行",
    demo2_desc: "面对复杂指令，模型自动分解并顺序执行子任务",
    demo3_title: "跨平台通用操纵",
    demo3_desc: "同一模型驱动不同机械臂完成抓取、装配等任务",
    demo_placeholder: "视频占位 — 请替换为实际演示视频",

    /* ── 团队 ── */
    team_label: "TEAM",
    team_title: "研究团队",
    team_desc: "跨学科研究团队，专注具身智能、计算机视觉与机器人学",
    team_member_role_pi: "项目负责人",
    team_member_role_colead: "子课题负责人",
    team_member_role_phd: "博士研究生",
    team_member_role_master: "硕士研究生",
    team_name1: "张三",
    team_name2: "李四",
    team_name3: "王五",
    team_name4: "赵六",
    team_name5: "钱七",
    team_name6: "孙八",
    team_aff1: "XX大学 计算机学院",
    team_aff2: "XX大学 人工智能学院",
    team_aff3: "XX大学 计算机学院",
    team_aff4: "XX大学 自动化学院",
    team_aff5: "XX大学 计算机学院",
    team_aff6: "XX大学 计算机学院",

    /* ── 论文与引用 ── */
    publications_label: "PUBLICATIONS",
    publications_title: "论文发表",
    publications_desc: "项目相关的学术论文及引用信息",
    pub1_title: "EmbodiedFoundation: 融合三维生成与空间理解的可泛化具身基础模型",
    pub1_venue: "arXiv 2026 (待替换为实际发表信息)",
    pub1_authors: "张三*, 李四*, 王五, 赵六, 钱七, 孙八 (* 共同第一作者)",
    pub_btn_paper: "论文",
    pub_btn_code: "代码",
    pub_btn_bibtex: "BibTeX",

    bibtex_content: `@article{embodiedfoundation2026,
  title={EmbodiedFoundation: A Generalizable Embodied Foundation Model 
         Integrating 3D Generation, Spatial Understanding, 
         Long-Horizon Planning and Action Generation},
  author={Zhang, San and Li, Si and Wang, Wu and 
          Zhao, Liu and Qian, Qi and Sun, Ba},
  journal={arXiv preprint arXiv:26XX.XXXXX},
  year={2026}
}`,

    /* ── 页脚 ── */
    footer_desc:
      "融合三维生成与空间理解、长时规划与动作生成的可泛化具身基础模型",
    footer_col1_title: "快速导航",
    footer_col2_title: "资源链接",
    footer_link_paper: "论文",
    footer_link_code: "GitHub",
    footer_link_data: "数据集",
    footer_link_models: "模型权重",
    footer_copyright: "© 2026 具身智能基础模型研究团队. All Rights Reserved.",
  },

  en: {
    /* ── Navigation ── */
    nav_home: "Home",
    nav_overview: "Overview",
    nav_subprojects: "Subprojects",
    nav_methodology: "Methodology",
    nav_demos: "Demos",
    nav_team: "Team",
    nav_publications: "Papers",
    lang_switch: "中文",

    /* ── Hero ── */
    hero_badge: "Embodied Foundation Model",
    hero_title_line1: "Integrating 3D Generation",
    hero_title_line2: "& Spatial Understanding with",
    hero_title_line3: "Generalizable Embodied Foundation Model",
    hero_subtitle:
      "A next-generation embodied AI system unifying 3D spatial cognition, long-horizon skill planning, and universal action generation",
    hero_btn_paper: "Paper",
    hero_btn_code: "Code",
    hero_btn_demo: "Demo",

    /* ── Overview ── */
    overview_label: "PROJECT OVERVIEW",
    overview_title: "Project Overview",
    overview_desc:
      "This project aims to build a generalizable embodied foundation model that integrates <strong>3D generation & spatial understanding</strong> with <strong>long-horizon planning & action generation</strong>. We propose a unified technical framework that forms a complete loop from spatial cognition, skill planning, to action execution, enabling robots to understand 3D scenes, make long-horizon decisions, and efficiently perform diverse manipulation tasks in open-world environments.",
    overview_stat1_num: "3",
    overview_stat1_label: "Core Subprojects",
    overview_stat2_num: "Unified",
    overview_stat2_label: "Foundation Architecture",
    overview_stat3_num: "Open",
    overview_stat3_label: "Open-World Generalization",
    overview_stat4_num: "E2E",
    overview_stat4_label: "End-to-End Training",

    overview_fig_caption:
      "Fig: System Architecture Overview — End-to-end loop from 3D spatial understanding to long-horizon planning to universal action generation",

    /* ── Subprojects ── */
    subprojects_label: "SUBPROJECTS",
    subprojects_title: "Three Core Subprojects",
    subprojects_desc:
      "Tackling the three key capabilities of embodied foundation models, forming a complementary technical loop",

    sub1_tag: "Subproject I",
    sub1_name: "3D-UWA",
    sub1_title:
      "Embodied Generalizable Manipulation via Multi-Task Spatial Cognitive Collaboration",
    sub1_desc:
      "Investigating how robots can develop deep spatial cognition of the 3D world, including 3D scene generation, semantic segmentation, spatial relationship reasoning and multi-task collaborative learning, enabling zero-shot generalizable manipulation in unknown environments.",
    sub1_f1_title: "3D Scene Generation",
    sub1_f1_desc:
      "High-fidelity 3D scene and object generation based on multi-modal priors",
    sub1_f2_title: "Spatial Cognition",
    sub1_f2_desc: "Joint geometric-semantic 3D spatial relationship reasoning",
    sub1_f3_title: "Generalizable Manipulation",
    sub1_f3_desc:
      "Zero-shot manipulation policy transfer across scenes and objects",

    sub2_tag: "Subproject II",
    sub2_name: "LSTE-VLA",
    sub2_title:
      "Efficient Skill Library and Memory Retrieval for Embodied Long-Horizon Tasks",
    sub2_desc:
      "Focusing on planning and execution of long-horizon complex tasks, building hierarchical skill libraries and efficient memory retrieval mechanisms, enabling robots to decompose long-range tasks, flexibly invoke acquired skills, and perform online reasoning with historical experience.",
    sub2_f1_title: "Hierarchical Skill Library",
    sub2_f1_desc:
      "Scalable multi-granularity skill representation and retrieval architecture",
    sub2_f2_title: "Long-term Memory Retrieval",
    sub2_f2_desc:
      "Efficient experience retrieval based on episodic memory",
    sub2_f3_title: "Task Decomposition",
    sub2_f3_desc:
      "Decomposing open-ended instructions into executable sub-task sequences",

    sub3_tag: "Subproject III",
    sub3_name: "PyTrans-VLA",
    sub3_title:
      "Embodied Universal Manipulation via Unified Action Space and Diverse Data",
    sub3_desc:
      "Exploring how to build a unified action representation space, integrating heterogeneous data from different robot morphologies and sensor configurations, achieving cross-platform universal manipulation capability through large-scale pre-training.",
    sub3_f1_title: "Unified Action Space",
    sub3_f1_desc:
      "Universal action representation and encoding across robot morphologies",
    sub3_f2_title: "Multi-Source Data Fusion",
    sub3_f2_desc:
      "Integrating heterogeneous sensors and multi-platform data",
    sub3_f3_title: "Universal Manipulation",
    sub3_f3_desc:
      "Cross-scene generalization driven by large-scale pre-training",

    /* ── Methodology ── */
    methodology_label: "METHODOLOGY",
    methodology_title: "Unified Technical Framework",
    methodology_desc:
      "Three subprojects collaborate under a unified foundation model architecture, forming a complete Perceive → Plan → Act pipeline",
    method_arch_title: "Overall Architecture",
    method_arch_desc:
      "Built upon a large-scale Vision-Language-Action (VLA) pre-training paradigm with a unified backbone network. Using a Transformer architecture, 3D visual tokens, language tokens, and action tokens are processed in a shared sequence space, enabling deep multi-modal interaction and joint reasoning.",

    method_card1_title: "3D Spatial Perception",
    method_card1_tag: "3D-UWA",
    method_card1_desc:
      "Integrates 3D generation and spatial understanding, outputting structured spatial representations that provide rich 3D semantic priors for downstream planning.",

    method_card2_title: "Long-Horizon Skill Planning",
    method_card2_tag: "LSTE-VLA",
    method_card2_desc:
      "Leverages hierarchical skill libraries and memory retrieval to decompose complex long-horizon tasks into ordered sub-skill invocation sequences.",

    method_card3_title: "Universal Action Execution",
    method_card3_tag: "PyTrans-VLA",
    method_card3_desc:
      "Unifies action space encoding with multi-source data advantages to generate precise, smooth robot action trajectories.",

    method_fig_caption:
      "Fig: Unified VLA Foundation Model Framework — Perception · Planning · Execution",

    /* ── Demos ── */
    demos_label: "DEMONSTRATIONS",
    demos_title: "Demo Videos",
    demos_desc:
      "Showcasing the foundation model deployed across various scenarios and tasks",
    demo1_title: "3D Spatial Understanding & Manipulation",
    demo1_desc:
      "Robot understands 3D scene layout and completes complex pick-and-place tasks",
    demo2_title: "Long-Horizon Task Planning & Execution",
    demo2_desc:
      "Model automatically decomposes and sequentially executes sub-tasks from complex instructions",
    demo3_title: "Cross-Platform Universal Manipulation",
    demo3_desc:
      "A single model drives different robot arms to complete grasping, assembly and more",
    demo_placeholder: "Video Placeholder — Replace with actual demo video",

    /* ── Team ── */
    team_label: "TEAM",
    team_title: "Research Team",
    team_desc:
      "An interdisciplinary research team specializing in embodied AI, computer vision, and robotics",
    team_member_role_pi: "Principal Investigator",
    team_member_role_colead: "Co-Lead",
    team_member_role_phd: "Ph.D. Student",
    team_member_role_master: "Master Student",
    team_name1: "San Zhang",
    team_name2: "Si Li",
    team_name3: "Wu Wang",
    team_name4: "Liu Zhao",
    team_name5: "Qi Qian",
    team_name6: "Ba Sun",
    team_aff1: "School of CS, XX University",
    team_aff2: "School of AI, XX University",
    team_aff3: "School of CS, XX University",
    team_aff4: "School of Automation, XX University",
    team_aff5: "School of CS, XX University",
    team_aff6: "School of CS, XX University",

    /* ── Publications ── */
    publications_label: "PUBLICATIONS",
    publications_title: "Publications",
    publications_desc: "Academic papers and citation information from this project",
    pub1_title:
      "EmbodiedFoundation: A Generalizable Embodied Foundation Model Integrating 3D Generation, Spatial Understanding, Long-Horizon Planning and Action Generation",
    pub1_venue: "arXiv 2026 (Replace with actual publication info)",
    pub1_authors:
      "San Zhang*, Si Li*, Wu Wang, Liu Zhao, Qi Qian, Ba Sun (* Equal Contribution)",
    pub_btn_paper: "Paper",
    pub_btn_code: "Code",
    pub_btn_bibtex: "BibTeX",

    bibtex_content: `@article{embodiedfoundation2026,
  title={EmbodiedFoundation: A Generalizable Embodied Foundation Model 
         Integrating 3D Generation, Spatial Understanding, 
         Long-Horizon Planning and Action Generation},
  author={Zhang, San and Li, Si and Wang, Wu and 
          Zhao, Liu and Qian, Qi and Sun, Ba},
  journal={arXiv preprint arXiv:26XX.XXXXX},
  year={2026}
}`,

    /* ── Footer ── */
    footer_desc:
      "A Generalizable Embodied Foundation Model Integrating 3D Generation, Spatial Understanding, Long-Horizon Planning and Action Generation",
    footer_col1_title: "Quick Links",
    footer_col2_title: "Resources",
    footer_link_paper: "Paper",
    footer_link_code: "GitHub",
    footer_link_data: "Dataset",
    footer_link_models: "Model Weights",
    footer_copyright:
      "© 2026 Embodied Foundation Model Research Team. All Rights Reserved.",
  },
};
