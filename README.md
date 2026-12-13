# AI.ATLAS — AI 全产业链深度交互架构工作台（2026 版）

> **在线交互工作台（GitHub Pages）**：<https://pixelieee.github.io/ai-industry-atlas/>

采用 **Obsidian Dark（默认极客深色）+ Warm Editorial Paper（暖纸浅色）** 双主题与 **三栏架构蓝图工作台** 设计，覆盖 2025–2026 公开开源生态的 **6 大独立深度板块**、**43 个分层纵深**、**70+ 工程模块**与 **200+ 代表开源仓库**。

## 核心交互特性

- **零嵌套 iframe 统一单页架构**：顶部 6 板块极速切换（快捷键 `1`–`6`）+ 左侧分层架构脊柱蓝图 + 右侧常驻 Sticky 工程详情面板（移动端自动切顺滑底部抽屉）。
- **全局命令面板（`⌘K` / `Ctrl+K` / `/`）**：毫秒级模糊检索全站 6 大板块所有模块与开源仓库（如 `vllm-ascend`、`cann-recipes-infer`、`Mooncake`、`DualPipe`、`AReaL`、`Inspect AI`、`Temporal`、`DiskANN`），方向键回车直达并高亮。
- **跨板块关联图谱跳转（Connected Nodes）**：选中任意模块自动在画布标出同域依赖节点（`LINKED`），并在右侧面板支持一键跨板块跳转（如从 `01 INFRA / L4 KV-Cache` 直跳 `06 HARNESS / L4 KV-Cache 前缀稳定`）。
- **多视角 Lens 高亮与双生态切换**：支持一键高亮 `DeepSeek × 昇腾全栈`、`★ K8s / 磁盘 / DB / 可靠性交叉`、`异步多轮 Agentic RL`、`上下文工程与 KV-Cache` 等业务链路，并支持 URL Hash 深链接直达（如 `#infra/op-hw-recipe`、`#rl/async-rl`）。

## 6 大独立深度板块直达

| 编号 | 板块 | 在线直达链接 | 核心深度覆盖 |
| :---: | :--- | :--- | :--- |
| **01** | **AI Infra × 云原生 × 昇腾双生态** (`L0–L7`) | [`#infra`](https://pixelieee.github.io/ai-industry-atlas/#infra) | CUDA vs CANN 全栈对照（`vllm-ascend`、`SGLang-Ascend`、`OmniInfer`、`MindIE`、`cann-recipes-infer/train`、`ops-transformer`、`CATLASS`、`PyPTO`、`TileLang-Ascend`、`MindCluster`）+ K8s/磁盘/KV 卸载/DB/AI SRE 交叉 |
| **02** | **LLM 数据工程与合成管线** (`L0–L6`) | [`#data`](https://pixelieee.github.io/ai-industry-atlas/#data) | `3FS` / `JuiceFS` / `Lance` / `WebDataset`、`Datatrove` / `NeMo Curator` / `Smallpond` / `Data-Juicer`、分类器精筛、可验证合成轨迹、退火配比与防污染血缘 |
| **03** | **LLM 预训练与万卡分布式训练** (`L0–L6`) | [`#pretrain`](https://pixelieee.github.io/ai-industry-atlas/#pretrain) | 细粒度 MoE / MLA / DSA / MTP、`Megatron-Core` / `TorchTitan` / `MindSpeed-LLM`、5D 并行、`DualPipe` / `EPLB`、细粒度 FP8 训练、SDC 巡检与异步 Checkpoint 自愈 |
| **04** | **后训练、RLVR 与多轮 Agentic RL** (`L0–L6`) | [`#rl`](https://pixelieee.github.io/ai-industry-atlas/#rl) | SFT / DPO → `GRPO` / `DAPO` / `GSPO` / `Dr.GRPO`、RLVR 确定性验证器、防 Reward Hacking、训推解耦（`verl`、`slime`、`MindSpeed-RL`）与异步 Partial Rollout（`AReaL`、`SkyRL`、`APRIL`） |
| **05** | **LLM 评测工程与基准体系** (`L0–L6`) | [`#eval`](https://pixelieee.github.io/ai-industry-atlas/#eval) | 统计检验力与防污染方法论、`Inspect AI` / `OpenCompass` / `EvalScope` / `AISBench`、`SWE-bench Pro/rebench`、`Terminal-Bench`、`LiveCodeBench`、`KernelBench`、`CANNBench`、`OSWorld`、`TAU-bench` 与服务化压测 |
| **06** | **Agent Harness 外壳与生产运行时** (`L0–L6`) | [`#harness`](https://pixelieee.github.io/ai-industry-atlas/#harness) | `Claude Code` / `Codex CLI` / `OpenCode` / `OpenHands` / `Browser-Use`、极简循环与安全门控、上下文工程与 KV-Cache 稳定前缀、MCP / Skills、分层记忆（`Letta`、`Mem0`、`Zep`）与防投毒、`Temporal` / `LangGraph`、微虚拟机沙箱与浏览器池 |

## 快捷键速查

- `1` – `6`：切换 6 大板块
- `⌘K` / `Ctrl+K` / `/`：打开全局模块与开源仓库搜索
- `J` / `K`：在当前板块内上下步进浏览模块
- `T`：切换 Obsidian Dark（极客深色） / Warm Editorial Paper（暖纸浅色）
- `ESC`：关闭搜索 / 抽屉或重置 Lens 高亮
