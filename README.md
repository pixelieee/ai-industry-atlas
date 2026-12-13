# AI 全产业链深度交互全景图谱（2026 版）

> **在线交互访问（GitHub Pages）**：<https://pixelieee.github.io/ai-industry-atlas/>

面向工程深水区与全行业视野的 **6 大独立可交互分层架构图**，零外部依赖、纯静态 HTML，可直接通过 GitHub Pages 在浏览器或手机端随时翻阅。

## 入口与 6 大深度板块

- **总导航页**：[`index.html`](./index.html)（顶部一键切换 6 大板块，支持深色/浅色主题与新窗口打开大图）

| 板块 | 文件 | 层级深度 | 核心覆盖内容 |
| :--- | :--- | :---: | :--- |
| **01. AI Infra × 云原生 × DeepSeek / 昇腾** | [`01-ai-infra-cloud-ascend.html`](./01-ai-infra-cloud-ascend.html) | L0–L7 | NVIDIA CUDA 与华为昇腾 CANN 双生态对照（`vllm-ascend`、`SGLang-Ascend`、`OmniInfer`、`MindIE`、`cann-recipes-infer/train`、`ops-transformer`、`CATLASS`、`PyPTO`、`TileLang-Ascend`、`MindCluster`），完整标注 **K8s、磁盘调度、KV 多级卸载、数据库与 AI SRE 可靠性**交叉点 |
| **02. LLM 数据工程与合成数据管线** | [`02-llm-data-engineering.html`](./02-llm-data-engineering.html) | L0–L6 | PB 级存储（`3FS`、`JuiceFS`、`Lance`、`WebDataset`）、分布式去重与清洗（`Datatrove`、`NeMo Curator`、`Data-Juicer`、`Smallpond`）、分类器精筛、可验证合成轨迹、退火配比与防污染血缘治理 |
| **03. LLM 预训练与万卡分布式训练** | [`03-llm-pretraining.html`](./03-llm-pretraining.html) | L0–L6 | 细粒度 MoE / MLA / DSA / MTP、`Megatron-Core` / `TorchTitan` / `MindSpeed-LLM`、5D 并行、`DualPipe` / `EPLB`、`DeepEP` / `HCCL`、细粒度 FP8 训练、静默数据损坏（SDC）巡检与异步 Checkpoint 自愈 |
| **04. 后训练、RLVR 与多轮 Agentic RL** | [`04-llm-posttraining-rl.html`](./04-llm-posttraining-rl.html) | L0–L6 | SFT / DPO / SimPO → `GRPO` / `DAPO` / `GSPO` / `Dr.GRPO`、RLVR 确定性验证器、防 Reward Hacking、训推解耦（`verl`、`slime`、`MindSpeed-RL`、`OpenRLHF`）与异步 Partial Rollout（`AReaL`、`SkyRL`、`APRIL`）+ 并发沙箱池 |
| **05. LLM 评测工程与基准体系** | [`05-llm-evaluation.html`](./05-llm-evaluation.html) | L0–L6 | 统计检验力与防污染方法论、`Inspect AI` / `OpenCompass` / `EvalScope` / `AISBench`、`SWE-bench Pro/rebench`、`Terminal-Bench`、`LiveCodeBench`、`KernelBench`、`CANNBench`、`OSWorld`、`WebArena`、`TAU-bench` 与服务化压测 |
| **06. Agent Harness 外壳与生产运行时** | [`06-agent-harness.html`](./06-agent-harness.html) | L0–L6 | `Claude Code` / `Codex CLI` / `OpenCode` / `OpenHands` / `Browser-Use` 解剖、极简循环与安全门控、上下文工程与 KV-Cache 稳定前缀、MCP 与 Skills 渐进披露、分层记忆（`Letta`、`Mem0`、`Zep`）与防投毒、`Temporal` / `LangGraph` 持久化编排、微虚拟机沙箱与浏览器池 |

## 本地或在线翻阅方式

- **本地打开**：直接用浏览器打开 `index.html` 或任意单张 `.html` 文件即可交互浏览。
- **GitHub Pages 在线访问**：推送至启用 GitHub Pages 的仓库后，即可在电脑、平板或手机浏览器直接打开 `index.html` 随时查阅。
