# AI.ATLAS — AI 全产业链深度交互架构图谱 · 入行指南 · 一线岗位全景

面向 AI 系统工程师、模型算法研究员、云原生/基础设施工程师与技术决策者的开源互动参考站点：**可缩放拖拽的 2D 无限架构拓扑画布 + 150+ 真实 GitHub/GitCode 开源仓直链 + 「初学→进阶→精通」入行跃迁指南 + 海外 10 家 × 国内 9 家一线 AI 岗位全景**。

- **在线访问（GitHub Pages）**：`https://pixelieee.github.io/ai-industry-atlas/`
- **纯文本入行与岗位参考手册**：[CAREER-AND-ROADMAP-GUIDE.md](./CAREER-AND-ROADMAP-GUIDE.md)

## 核心特性（v4）

1. **无限 2D 交互拓扑画布（React Flow / Archify 级体验）**
   - 自由拖拽空白平移、`Ctrl/Cmd + 滚轮` 或 HUD 按钮缩放、任意拖拽重排节点（实时重绘 60fps 三次贝塞尔依赖连线）；
   - 右下角实时交互缩略图（Minimap）支持点按快速跳转；
   - 内置一键 **导出高清矢量 SVG** 与 **导出 2x 高清 PNG**，方便放入技术方案、演讲 PPT 或知识库。
2. **双旗舰视觉主题瞬切（按 `T`）**
   - 默认：**极简编辑部纯白（Vercel / Stripe 风格）**，搭配 3D 指针微倾曜石底座视觉；
   - 切换：**曜石黑 3D 极客暗色**，高对比光学青色贝塞尔信号连线。
3. **150+ 真实开源仓库直链**
   - 画布节点、工程清表与侧边详情抽屉中的所有核心项目标签均可直接点击跳转真实 GitHub / GitCode / 官方主页（含 CUDA 与华为昇腾 CANN / DeepSeek 适配生态、云原生 K8s/存储/数据库/SRE 交叉底座）。
4. **6 大独立架构板块（共 43 层、90 个工程模块）**
   - `01` **AI Infra**：GPU/NPU 芯片、CUDA/Triton/CANN、DeepSeek×昇腾适配、RDMA/3FS/云原生 K8s/SRE、推理引擎与 KV-Cache 池化
   - `02` **数据工程**：网页/代码/多模态清洗去重、模型质量打分、退火配比与可执行轨迹数据工厂
   - `03` **大规模预训练**：3D/5D 并行、MoE/MLA、DualPipe、FP8 稳定、万卡容错与 SDC 隔离
   - `04` **后训练与 Agentic RL**：SFT/DPO/GRPO、verl/slime/AReaL 异步训推一体、可验证沙箱与防 Reward Hacking
   - `05` **评测工程**：Pass@k vs Pass^k、统计检验力与置信区间、Inspect AI / SWE-bench / 动态防污染基准
   - `06` **Agent Harness**：原生 Tool-Use / MCP、Prompt Caching 上下文工程、渐进技能、隔离沙箱与防间接注入安全栈
5. **两大配套实战模块（按 `7` / `8` 或 `⌘K` 全局检索）**
   - `07` **入行跃迁指南（初学 → 进阶 → 精通）**：按 6 大板块 × 3 阶段给出经过核验的一手顶校课程（Stanford CS336 / CMU 10-414 / MIT 6.5940）、权威手册（DeepMind Scaling Book / HF Ultra-Scale Playbook / RLHF Book / Anthropic Engineering）、源码精读清单、简历级里程碑、避坑清单与 4 类工程师 90 天跨界转型路线。
   - `08` **国内外一线 AI 岗位全景**：横向拆解 7 大核心岗位族（含 Research Scientist vs Research Engineer 边界与公开基准），收录海外 10 家与国内 9 家一线机构官方 Careers 入口与一手招聘信号。

## 快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `1` – `6` | 切换 6 大架构板块 |
| `7` / `8` | 切换「入行指南」/「一线岗位全景」 |
| `/` 或 `⌘K` | 全局检索模块、开源仓库、课程、岗位族与公司 |
| `0` / `+` / `-` | 适配全览 / 放大 / 缩小 2D 画布 |
| `F` | 画布全屏切换 |
| `T` | 切换极简白 / 曜石黑主题 |
| `ESC` | 关闭抽屉 / 退出全屏 / 清除链路过滤 |

## 本地运行

纯原生静态站点（零构建依赖），任意静态文件服务器即可启动：

```bash
npx serve .
# 或
python -m http.server 8080
```
