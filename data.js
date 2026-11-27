/**
 * Haozhi Zheng — Personal Homepage (v6)
 * Single source of truth for links and EN / 中文 copy.
 */

window.SITE_DATA = {
  meta: {
    email: "zhenghaozhi@moonshot.ai",
    scholarUrl:
      "https://scholar.google.com/citations?hl=en&user=F-lFlwkAAAAJ",
    // Optional links — leave empty to hide cleanly
    githubUrl: "",
    xUrl: "",
  },

  en: {
    pageTitle: "Haozhi Zheng",
    toggleLabel: "中文",
    name: "Haozhi Zheng",
    altName: "郑皓之",
    subtitle: "RL Team · Kimi (Moonshot AI)",
    affiliation: "Tsinghua University · CS '27",
    location: "Beijing",
    copyLabel: "copy",
    copiedLabel: "copied",
    aboutHeading: "About",
    bio: [
      'I am a senior undergraduate in Computer Science at <strong>Tsinghua University</strong> (Class of 2027), where I conducted research at <strong>KEG Lab</strong> advised by <a href="https://keg.cs.tsinghua.edu.cn/yuxiao/" target="_blank" rel="noopener noreferrer">Prof. Yuxiao Dong</a>.',
      "I am also a member of the <strong>RL Team</strong> at <strong>Kimi (Moonshot AI)</strong>, focusing on Coding Post-Training. Previously, I interned with the Coding Post-Training and VLM teams at <strong>Zhipu AI</strong>.",
    ],
    workHeading: "Selected Work",
    work: [
      {
        title: "Kimi K3.1",
        url: "https://www.kimi.com/en/blog/kimi-k3-1-pro",
        meta: "Kimi · 2026",
        desc: "Core contributor to Coding Post-Training. Independently designed and implemented the OPSD Recipe, and led coding benchmark optimization and evaluation infrastructure achieving near-SOTA performance on Terminal-Bench 4.0, DeepSWE v1.1, and Terminal-Bench-Science 0.1.",
        metrics: [
          { label: "Terminal-Bench 4.0", value: "65.7", note: "near-SOTA" },
          { label: "DeepSWE v1.1", value: "75.5" },
          { label: "Terminal-Bench-Science 0.1", value: "38.1" },
        ],
      },
      {
        title: "Kimi K3",
        url: "https://www.kimi.com/en/blog/kimi-k3",
        meta: "Kimi · 2026",
        desc: "Contributor to Coding Post-Training. Led optimization for Terminal-Bench 2.1, achieving near-SOTA performance, and proposed, designed, and implemented <code>msh-synthesis</code>, a post-training infrastructure framework.",
        metrics: [
          { label: "Terminal-Bench 2.1", value: "88.3", note: "near-SOTA" },
        ],
      },
      {
        title: "GLM-5.2",
        url: "https://z.ai/blog/glm-5.2",
        meta: "Zhipu AI · 2026",
        desc: "Contributor to Coding Post-Training. Architected the end-to-end Post-Training Coding Evaluation platform and designed Anti-Hack Guard, a high-recall, low-cost anti-hacking solution tailored for coding scenarios across both training and evaluation.",
      },
      {
        title: "GLM-5V-Turbo",
        url: "https://docs.z.ai/guides/vlm/glm-5v-turbo",
        meta: "Zhipu AI · 2024 — 2026",
        desc: "Worked across VLM agents, coding, and GUI grounding to advance end-to-end Computer-Use Agent (CUA) capabilities. Independently led GUI grounding data construction (40M+ curated samples), model training, and the design of two internal evaluation benchmarks.",
        metrics: [
          { label: "OSWorld-G", value: "71.6", note: "All-Size SOTA" },
          { label: "ScreenSpot-V2", value: "91.8" },
          { label: "ScreenSpot-Pro", value: "55.8" },
        ],
      },
    ],
    expHeading: "Experience & Education",
    experience: [
      {
        period: "2026.10 — Present",
        org: "Kimi (Moonshot AI)",
        role: "Full-time Equivalent, RL Team",
      },
      {
        period: "2026.07 — 2026.10",
        org: "Kimi (Moonshot AI)",
        role: "Intern, RL Team",
      },
      {
        period: "2026.05 — 2026.07",
        org: "Zhipu AI",
        role: "Intern, Coding Post-Training Team",
      },
      {
        period: "2024.11 — 2026.05",
        org: "Zhipu AI",
        role: "Intern, VLM Team",
      },
      {
        period: "2024.04 — 2026.05",
        org: "KEG Lab, Tsinghua University",
        role: 'Undergraduate Researcher (SRT), advised by <a href="https://keg.cs.tsinghua.edu.cn/yuxiao/" target="_blank" rel="noopener noreferrer">Prof. Yuxiao Dong</a>',
      },
      {
        period: "2023.09 — 2027.07",
        org: "Tsinghua University",
        role: "B.E. in Computer Science and Technology (Expected)",
      },
    ],
    footerMeta: "Updated Nov 2026",
    footerNote: "Open to discussions on RL, post-training, and agents.",
  },

  zh: {
    pageTitle: "郑皓之",
    toggleLabel: "EN",
    name: "郑皓之",
    altName: "Haozhi Zheng",
    subtitle: "RL Team · Kimi（月之暗面）",
    affiliation: "清华大学 · 计算机系 2023 级",
    location: "北京",
    copyLabel: "复制",
    copiedLabel: "已复制",
    aboutHeading: "简介",
    bio: [
      '我目前是 <strong>清华大学计算机科学与技术系</strong> 大四本科生（2023 级，预计 2027 年 7 月毕业），曾在 <strong>KEG 实验室</strong> 跟随 <a href="https://keg.cs.tsinghua.edu.cn/yuxiao/" target="_blank" rel="noopener noreferrer">东昱晓教授</a> 开展科研。',
      "同时，我也是 <strong>Kimi（月之暗面）RL Team</strong> 的成员，负责 Coding Post-Training。此前，我曾在 <strong>智谱 AI</strong> 的 Coding Post-Training Team 与 VLM Team 实习。",
    ],
    workHeading: "代表工作",
    work: [
      {
        title: "Kimi K3.1",
        url: "https://www.kimi.com/en/blog/kimi-k3-1-pro",
        meta: "Kimi · 2026",
        desc: "作为核心成员参与 Kimi K3.1 的 Coding Post-Training 研发。独立设计并实现了 OPSD Recipe，负责编程基准与配套评测基建的优化，在 Terminal-Bench 4.0、DeepSWE v1.1 与 Terminal-Bench-Science 0.1 上取得接近 SOTA 的水平。",
        metrics: [
          { label: "Terminal-Bench 4.0", value: "65.7", note: "接近 SOTA" },
          { label: "DeepSWE v1.1", value: "75.5" },
          { label: "Terminal-Bench-Science 0.1", value: "38.1" },
        ],
      },
      {
        title: "Kimi K3",
        url: "https://www.kimi.com/en/blog/kimi-k3",
        meta: "Kimi · 2026",
        desc: "参与 Kimi K3 的 Coding Post-Training 研发。负责 Terminal-Bench 2.1 并取得接近 SOTA 的水平，同时提出、设计并实现了后训练基础设施 <code>msh-synthesis</code>。",
        metrics: [
          { label: "Terminal-Bench 2.1", value: "88.3", note: "接近 SOTA" },
        ],
      },
      {
        title: "GLM-5.2",
        url: "https://z.ai/blog/glm-5.2",
        meta: "智谱 AI · 2026",
        desc: "参与 GLM-5.2 的 Coding Post-Training 研发。端到端搭建了 Post-Training Coding Evaluation 平台，并针对 Coding 场景设计实现了高召回、低成本的 Anti-Hack Guard 反作弊方案，服务于训练与评测全流程。",
      },
      {
        title: "GLM-5V-Turbo",
        url: "https://docs.z.ai/guides/vlm/glm-5v-turbo",
        meta: "智谱 AI · 2024 — 2026",
        desc: "参与 VLM Agent、Coding 与 GUI Grounding 方向研发，推动 Computer-Use Agent（CUA）端到端能力提升；独立负责 GUI Grounding 数据构建（40M+ 高质量样本）与模型训练，并设计了 2 个内部评测基准。",
        metrics: [
          { label: "OSWorld-G", value: "71.6", note: "全尺寸 SOTA" },
          { label: "ScreenSpot-V2", value: "91.8" },
          { label: "ScreenSpot-Pro", value: "55.8" },
        ],
      },
    ],
    expHeading: "经历与教育",
    experience: [
      {
        period: "2026.10 — 至今",
        org: "Kimi（月之暗面）",
        role: "校招 · RL Team",
      },
      {
        period: "2026.07 — 2026.10",
        org: "Kimi（月之暗面）",
        role: "实习生 · RL Team",
      },
      {
        period: "2026.05 — 2026.07",
        org: "智谱 AI",
        role: "实习生 · Coding Post-Training Team",
      },
      {
        period: "2024.11 — 2026.05",
        org: "智谱 AI",
        role: "实习生 · VLM Team",
      },
      {
        period: "2024.04 — 2026.05",
        org: "清华大学 KEG 实验室",
        role: '本科生科研（SRT）· 导师：<a href="https://keg.cs.tsinghua.edu.cn/yuxiao/" target="_blank" rel="noopener noreferrer">东昱晓教授</a>',
      },
      {
        period: "2023.09 — 2027.07",
        org: "清华大学",
        role: "计算机科学与技术 · 工学学士（预计）",
      },
    ],
    footerMeta: "更新于 2026 年 11 月",
    footerNote: "欢迎就强化学习、后训练与 Agent 系统交流探讨。",
  },
};
