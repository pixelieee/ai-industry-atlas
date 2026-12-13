# AI 全产业链：初学到精通入行指南与国内外一线岗位全景

> 本文档是 **AI.ATLAS** 的配套纯文本参考手册，紧扣 6 大技术板块（AI Infra、数据工程、预训练、后训练 RL、评测工程、Agent Harness），所有课程、官方文档、开源仓库、官方招聘入口与行业观点均来自一手公开信源并附直达链接。未公开或无法核实的薪资数字一律省略，不作臆测。

---

## 一、2026 一线 AI 工程与科研入行共识（一手信源锚点）

1. **行动力（Agency）高于单纯刷题智力**：Andrej Karpathy 指出，当模型智力变得廉价易得后，自主推进复杂工程与排查问题的行动力（Agency）成为一线招聘的第一筛子；大模型训练必须从极简基线过拟合单批数据开始工程化排障（[X 原帖 · Agency > Intelligence](https://x.com/karpathy/status/1894099637218545984) / [训练工程心法](https://x.com/karpathy/status/1121449636403638272)）。
2. **回归底层第一性原理**：Stanford CS336 联合主讲 Percy Liang 与 Tatsunori Hashimoto 直指当下通病——越来越多从业者只调用高层封装脚本而脱离了底层机制；亲手从零写通 Tokenizer、Transformer、算子、并行、数据清洗到后训练，才能建立将 NanoGPT Speedrun 从 39.9s 压到 6.7s 的系统级优化直觉（[Percy Liang 总结](https://x.com/percyliang/status/1935458532037640211) / [CS336 公开作业](https://x.com/tatsu_hashimoto/status/1913612817552613672) / [Speedrun 复盘](https://x.com/tatsu_hashimoto/status/2115507333807956092)）。
3. **Build in Public 与开源 PR 是无学历滤镜的硬通道**：
   - Nathan Lambert 在 2026 NeurIPS New in ML 指南中强调，研究的核心是在复杂未知系统中找到事实立足点（a foothold of truth），新人被一线 Lab 看见的最有效方式是公开复现实验、源码拆解与清晰写作（[X 原帖](https://x.com/natolambert/status/2131398984589578472) / [训练机理直觉与 Offer](https://x.com/natolambert/status/2118362983285850288)）。
   - vLLM 官方 Talent Pool 上线仅 1 个多月，即通过官方内推将多名学生与工程师送入一线 AI Lab 与云厂 Infra 团队，覆盖 AWS / GCP / Azure / 阿里云 / 字节 / 腾讯 / 百度 / DeepSeek / Moonshot / Qwen（[vLLM 官方公告](https://x.com/vllm_project/status/2007314588744728667)）。
4. **编码面试进入 Agent 时代，但系统品味与实证力要求更高**：Google DeepMind AGI Safety 负责人 Neel Nanda 公开确认，其团队所有编码面试全面允许使用 AI Agent，面试真正筛选的是研究品味（great taste）与 16–20 小时独立把一个小课题做出扎实结论的实证执行力（[GDM 面试规则](https://x.com/NeelNanda5/status/2083254536140202300) / [MATS 周末实战法](https://x.com/NeelNanda5/status/2086799997421658623)）。
5. **跳过营销概念，直击生产原语与做减法**：
   - 算子与推理：Tri Dao 演示用 CuTe-DSL 纯 Python 即可将 H100 访存受限算子打到比 `torch.compile`/Liger 快 33%–50%（[QuACK 原帖](https://x.com/tri_dao/status/1943372100774900056)），前沿走向自动化持续编译闭环（[Together Compiler](https://x.com/tri_dao/status/2118418321456660572)）；Mark Saroufim 点破 Megakernel 包装词，强调直接掌握 CUDA Graph、Persistent Kernels 与 PDL（[X 原帖](https://x.com/marksaroufim/status/2111649118380777868)）。
   - Agent Harness：Anthropic Claude Code 团队为新一代模型删掉约 80% 历史 System Prompt，并把生产壁垒建立在多层防间接提示词注入与 Git Worktree 并发隔离上（[Thariq 删减复盘](https://x.com/trq212/status/2080710971228918066) / [Boris Cherny 防注入安全栈](https://x.com/bcherny/status/2085860677990883454)）。

---

## 二、「初学 → 进阶 → 精通」6 大板块分层路线图

### 01. AI Infra / 芯片算子 / 推理引擎 / 云原生调度

| 阶段 | 周期与核心目标 | 一手课程 / 官方文档 / 论文 | 高星源码精读清单 | 简历级实战里程碑 | 新人高频避坑 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1 初学夯基** | **第 1–8 周**<br>吃透 GPU 内存层次（HBM/SRAM/Register）、Roofline 模型、FlashAttention 切分与 Prefill/Decode 两阶段特征 | • [DeepMind How to Scale Your Model](https://jax-ml.github.io/scaling-book/)<br>• [CMU 10-414 Deep Learning Systems](https://dlsyscourse.org/)<br>• [MIT 6.5940 Efficient Deep Learning](https://hanlab.mit.edu/courses/2024-fall-65940)<br>• [Horace He Tensor Core 拆解](https://x.com/cHHillee/status/1567590401028296704) | • [triton-lang/triton](https://github.com/triton-lang/triton)（softmax / flash_attn）<br>• [vllm-project/vllm](https://github.com/vllm-project/vllm)（scheduler / block_manager） | 用 Triton 手写 Fused RMSNorm、RoPE 与分块 FlashAttention-2，并用 Nsight Compute（`ncu`）输出算术强度与 HBM 带宽利用率报告。 | 不跑 Profiler 就凭直觉改算子——Decode 阶段 90% 的瓶颈是 HBM 访存带宽而非 FLOPS。 |
| **L2 进阶攻坚** | **第 2–5 个月**<br>掌握连续批处理、RadixAttention、PD 分离、KV-Cache 跨节点池化、K8s GPU 拓扑调度与昇腾 CANN 生态适配 | • [Tri Dao CuTe-DSL QuACK](https://x.com/tri_dao/status/1943372100774900056)<br>• [Mark Saroufim CUDA Graph / PDL](https://x.com/marksaroufim/status/2111649118380777868)<br>• [vllm-ascend 官方仓](https://github.com/vllm-project/vllm-ascend)<br>• [Kubernetes Kueue](https://github.com/kubernetes-sigs/kueue) | • [sgl-project/sglang](https://github.com/sgl-project/sglang)<br>• [kvcache-ai/Mooncake](https://github.com/kvcache-ai/Mooncake)<br>• [deepseek-ai/DeepEP](https://github.com/deepseek-ai/DeepEP) | 部署 SGLang/vLLM PD 分离或接 Mooncake KV 池，压测多长度分布下的 P99 TTFT / TPOT / Goodput，并向 vLLM / SGLang / vllm-ascend 提交可合并 PR。 | 只测单并发吞吐不测 P99 尾延迟与前缀缓存命中率；K8s 忽略 NVLink/NUMA 拓扑亲和。 |
| **L3 精通破局** | **6 个月+**<br>主导异构集群（CUDA + 昇腾 NPU）大规模训推一体、FP8/FP4 低精度推理与自动化持续编译闭环 | • [Tri Dao Together Compiler](https://x.com/tri_dao/status/2118418321456660572)<br>• [vLLM vime（slime + vLLM）](https://x.com/vllm_project/status/2064397637634376174)<br>• [SGLang Summit 2026 议题](https://x.com/lmsysorg/status/2118474290006045075) | • [deepseek-ai/DeepGEMM](https://github.com/deepseek-ai/DeepGEMM)<br>• [ai-dynamo/dynamo](https://github.com/ai-dynamo/dynamo) | 设计并开源异构推理或训推权重热更新方案（毫秒级权重广播、故障节点秒级剔除与自动拓扑重建），或进入核心开源引擎维护者序列。 | 低精度或异构迁移时只核对单算子误差，不做长对话多步累积漂移与工具调用准确率回归测试。 |

### 02. 数据工程 / 语料管线 / 多模态与轨迹数据

| 阶段 | 周期与核心目标 | 一手课程 / 官方文档 / 论文 | 高星源码精读清单 | 简历级实战里程碑 | 新人高频避坑 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1 初学夯基** | **第 1–6 周**<br>理解爬虫噪声、启发式过滤、MinHash LSH 去重、Tokenizer 压缩率与数据配比对 Loss 的直接影响 | • [FineWeb 技术博客](https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1)<br>• [Stanford CS336 数据与分词作业](https://stanford-cs336.github.io/)<br>• [Ai2 Dolma 文档](https://github.com/allenai/dolma) | • [huggingface/datatrove](https://github.com/huggingface/datatrove)<br>• [NVIDIA-NeMo/Curator](https://github.com/NVIDIA-NeMo/Curator) | 对 10GB 原始网页/代码子集跑通提取 → 语言识别 → 质量过滤 → MinHash 去重 → 基准防污染剔除，量化每步留存率与验证集 Loss。 | 粗暴 HTML 规则清洗破坏代码缩进、数学公式与表格结构，误杀高密度技术文档。 |
| **L2 进阶攻坚** | **第 2–4 个月**<br>掌握模型驱动的语义打分器（FineWeb-Edu 范式）、多阶段数据退火（Annealing）与合成数据去同质化 | • [Cosmopedia 合成数据实践](https://github.com/huggingface/cosmopedia)<br>• [Ray Data 官方文档](https://docs.ray.io/en/latest/data/data.html) | • [allenai/dolma](https://github.com/allenai/dolma)<br>• [lancedb/lance](https://github.com/lancedb/lance) | 训练轻量教育/代码质量打分器，在 0.5B–1.5B 代理模型上完成 3 组受控数据配比消融与测试集污染审计脚本。 | 用单一模型无限自产合成数据造成模型坍缩，或未剔除公开基准题导致虚高分。 |
| **L3 精通破局** | **5 个月+**<br>构建可执行代码仓库 PR / 真实 Web 沙箱的高信号交互轨迹数据工厂与自动验证飞轮 | • [SWE-smith 可执行任务合成](https://github.com/SWE-bench/SWE-smith)<br>• [DataJuicer 多模态算子](https://github.com/modelscope/data-juicer) | • [SWE-bench/SWE-smith](https://github.com/SWE-bench/SWE-smith)<br>• [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 搭建闭环轨迹数据工厂：自动造题 → 多路径采样 → 确定性单元测试/终态校验器滤除假阳性 → 输出高纯度 SFT/RL 轨迹集。 | 只按最终答案过滤轨迹，却保留了中途绕路报错或钻评测空子的脏轨迹污染策略。 |

### 03. 大规模分布式预训练（Pre-training）

| 阶段 | 周期与核心目标 | 一手课程 / 官方文档 / 论文 | 高星源码精读清单 | 简历级实战里程碑 | 新人高频避坑 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1 初学夯基** | **第 1–8 周**<br>手写现代 Transformer（RoPE/SwiGLU/RMSNorm/GQA/MLA），算清 Chinchilla Scaling Law 与 AdamW 显存账本 | • [Stanford CS336](https://stanford-cs336.github.io/)<br>• [Hugging Face Ultra-Scale Playbook](https://huggingface.co/spaces/nanotron/ultrascale-playbook)<br>• [Karpathy 训练心法](https://x.com/karpathy/status/1121449636403638272) | • [KellerJordan/modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt)<br>• [pytorch/torchtitan](https://github.com/pytorch/torchtitan) | 纯 PyTorch 手写支持 FSDP2 + FlashAttention + Gradient Checkpointing 的 300M–1B 预训练脚本，在 FineWeb 子集复现稳定 MFU。 | 不做显存账本与梯度范数/激活峰值监控，遇到中后期 Loss Spike 无法定位根因。 |
| **L2 进阶攻坚** | **第 2–5 个月**<br>精通 TP/PP/CP/EP 组合拓扑、计算通信重叠（Overlap）、FP8 数值稳定与异步 Checkpoint | • [DeepSeek-V3 Technical Report](https://github.com/deepseek-ai/DeepSeek-V3)<br>• [PyTorch DTensor & FSDP2](https://pytorch.org/docs/stable/distributed.tensor.html)<br>• [NanoGPT Speedrun 复盘](https://x.com/tatsu_hashimoto/status/2115507333807956092) | • [NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)<br>• [deepseek-ai/DualPipe](https://github.com/deepseek-ai/DualPipe)<br>• [Ascend/MindSpeed-LLM](https://gitcode.com/Ascend/MindSpeed-LLM) | 搭建多机 MoE 压测并用 Nsight Systems 定位通信气泡，通过重叠调度或序列并行把有效 MFU 提升 15% 以上。 | 跨机盲目开 TP=8 打碎高速互联优势；同步写 Checkpoint 阻塞全卡导致 Goodput 腰斩。 |
| **L3 精通破局** | **6 个月+**<br>千卡至万卡集群长稳训练（>95% Effective Training Time）、静默数据损坏（SDC）自动隔离与 128K–1M 扩窗 | • [Llama 3 论文 Infra 章节](https://arxiv.org/abs/2407.21783)<br>• [DeepSeek 3FS](https://github.com/deepseek-ai/3FS) | • [NVIDIA/TransformerEngine](https://github.com/NVIDIA/TransformerEngine)<br>• [huggingface/nanotron](https://github.com/huggingface/nanotron) | 实现自动化故障注入与无感弹性恢复方案（慢卡巡检、本地 NVMe 异步热备份与零重复计算续训）。 | 忽视极少数 GPU 偶发的静默浮点损坏（SDC），数千步后悄悄毁掉整炉模型收敛。 |

### 04. 后训练与强化学习（Post-training & Agentic RL）

| 阶段 | 周期与核心目标 | 一手课程 / 官方文档 / 论文 | 高星源码精读清单 | 简历级实战里程碑 | 新人高频避坑 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1 初学夯基** | **第 1–6 周**<br>推导并手写 SFT、DPO、PPO、REINFORCE++ 与 GRPO 核心损失，吃透 KL 约束与熵坍缩 | • [Nathan Lambert · RLHF Book](https://rlhfbook.com/)<br>• [DeepSeek-R1 论文](https://github.com/deepseek-ai/DeepSeek-R1)<br>• [RL 算法底座真相（X）](https://x.com/natolambert/status/2127756889463173311) | • [huggingface/trl](https://github.com/huggingface/trl)<br>• [OpenRLHF/OpenRLHF](https://github.com/OpenRLHF/OpenRLHF) | 在 1–4 卡上用 GRPO 训练 1.5B–7B 模型解数学/可单测代码题，追踪长度涌现、策略熵与留出集 Pass@1。 | 把奖励分数上涨当成能力上涨——缺少独立留出集与人工抽检导致 Reward Hacking。 |
| **L2 进阶攻坚** | **第 2–5 个月**<br>掌握训推分离/共置架构（verl / slime / AReaL）、全异步 Rollout 调度、长尾轨迹处理与多轮工具环境封装 | • [MiMo-V2.6 异步 RL 规模（X）](https://x.com/natolambert/status/2100324332916335033)<br>• [Agent/GPU 执行解耦（X）](https://x.com/lmsysorg/status/2118474309501071582)<br>• [volcengine/verl 文档](https://github.com/volcengine/verl) | • [volcengine/verl](https://github.com/volcengine/verl)<br>• [inclusionAI/AReaL](https://github.com/inclusionAI/AReaL)<br>• [THUDM/slime](https://github.com/THUDM/slime) | 基于 verl 或 AReaL 跑通多轮代码/Shell 沙箱 RLVR 异步采样与权重更新流水线，量化并消除长尾生成 GPU 空转气泡。 | 异步 Off-policy 滞后过大不做重要性采样裁剪，或训推两侧算子精度不对齐引发 KL 爆炸。 |
| **L3 精通破局** | **6 个月+**<br>大规模 Agentic RL（SWE / Browser-Use 长程多步信用分配）、高并发隔离沙箱与低精度 RL 训推一致 | • [vLLM vime](https://x.com/vllm_project/status/2064397637634376174)<br>• [训练机理直觉（X）](https://x.com/natolambert/status/2118362983285850288) | • [NovaSky-AI/SkyRL](https://github.com/NovaSky-AI/SkyRL)<br>• [PrimeIntellect-ai/prime-rl](https://github.com/PrimeIntellect-ai/prime-rl) | 构建支持数百并发隔离沙箱的 Multi-turn Agentic RL 管线，在真实留出 SWE/Web 基准上验证泛化收益。 | 环境校验器留有漏洞（Agent 可读测试脚本或改环境时间），算力全烧在钻空子上。 |

### 05. 评测工程与基准体系（Evaluation Engineering）

| 阶段 | 周期与核心目标 | 一手课程 / 官方文档 / 论文 | 高星源码精读清单 | 简历级实战里程碑 | 新人高频避坑 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1 初学夯基** | **第 1–4 周**<br>掌握 Pass@k vs Pass^k、配对统计检验与 Bootstrap 置信区间、Prompt 敏感度与污染检测 | • [Anthropic · Demystifying Evals for AI Agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)<br>• [UK AISI Inspect AI](https://inspect.aisi.org.uk/)<br>• [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | • [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai)<br>• [SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) | 用 Inspect AI 为代码修复或网页抽取写出 50 题确定性终态评测集，输出含 95% 置信区间、Pass^3、耗时与成本的四维报表。 | 单次采样（n=1）就宣称涨了 2 个百分点，或在过半饱和/垫底的低区分度小题集上硬下结论。 |
| **L2 进阶攻坚** | **第 2–4 个月**<br>搭建隔离可复现执行评测平台、校准 LLM-as-a-Judge 人类一致性、自动聚类线上失败轨迹 | • [openai/simple-evals](https://github.com/openai/simple-evals)<br>• [Terminal-Bench](https://github.com/laude-institute/terminal-bench) | • [sierra-research/tau-bench](https://github.com/sierra-research/tau-bench)<br>• [laude-institute/terminal-bench](https://github.com/laude-institute/terminal-bench) | 建立 100 题基线失败轨迹自动聚类归因管线，并用真实误差分布驱动一轮定向优化。 | 盲信 LLM-as-a-Judge 而不校准位置/长度/同源模型偏置；把脆弱正则当终态验证。 |
| **L3 精通破局** | **5 个月+**<br>设计抗污染、能区分“真事实依据 vs 记忆背题”的反事实/活体基准，并与模型发布灰度门禁打通 | • [LiveCodeBench](https://livecodebench.github.io/)<br>• [Epoch AI](https://epoch.ai/) | • [LiveCodeBench/LiveCodeBench](https://github.com/LiveCodeBench/LiveCodeBench)<br>• [xlang-ai/OSWorld](https://github.com/xlang-ai/OSWorld) | 主导具备严格统计检验力计算与防污染隔离的新基准或组织级发布评测门禁。 | 只刷公开榜单一维总分，忽略“完成率 × 安全防注入 × 延迟 × 成本”的生产帕累托前沿。 |

### 06. Agent Harness / 上下文工程 / 沙箱运行时

| 阶段 | 周期与核心目标 | 一手课程 / 官方文档 / 论文 | 高星源码精读清单 | 简历级实战里程碑 | 新人高频避坑 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L1 初学夯基** | **第 1–4 周**<br>抛开重型编排框架，原生 API 手写最简 Tool-Use 循环，吃透上下文管理与 Prompt Caching 前缀命中 | • [Anthropic · Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)<br>• [Anthropic · Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)<br>• [Model Context Protocol（MCP）](https://modelcontextprotocol.io/) | • [SWE-agent/mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent)<br>• [anthropics/anthropic-cookbook](https://github.com/anthropics/anthropic-cookbook) | 200 行内无框架手写支持 Bash + 文件读写 + Prompt Cache 稳定命中 + 结构化 Trace 的 Coding Agent，在 30 道真实 Bug 题跑通基准。 | 盲目堆砌多角色 Multi-Agent 与几十个臃肿工具，把上下文塞满噪声，效果反不如单循环 + 3 个原子工具。 |
| **L2 进阶攻坚** | **第 2–4 个月**<br>掌握渐进式披露、无损上下文压缩与 Checkpoint、Git Worktree 并发隔离、浏览器/容器沙箱与持久化执行 | • [Thariq · 删减 ~80% System Prompt（X）](https://x.com/trq212/status/2080710971228918066)<br>• [Boris Cherny · Worktree 并发（X）](https://x.com/bcherny/status/2025117826412106216)<br>• [All-Hands-AI/OpenHands](https://github.com/All-Hands-AI/OpenHands) | • [openai/codex](https://github.com/openai/codex)<br>• [anomalyco/opencode](https://github.com/anomalyco/opencode)<br>• [browser-use/browser-use](https://github.com/browser-use/browser-use) | 实现带微虚拟机/容器隔离、断线可恢复状态机、前缀 KV-Cache 命中率 >85% 的生产级 Coding 或 Browser Agent 运行时。 | 对话中途动态改 System Prompt 或工具顺序导致 KV-Cache 整段失效（账单与延迟暴涨 5–10 倍）。 |
| **L3 精通破局** | **5 个月+**<br>生产级多层防间接提示词注入、跨长程任务记忆/反思，以及“Harness × 后训练”协同演进闭环 | • [Boris Cherny · 多层防注入压到 ~0（X）](https://x.com/bcherny/status/2085860677990883454)<br>• [Thariq · Harness Mod 架构（X）](https://x.com/trq212/status/2101009393731278917)<br>• [国内一线秋招复合栈复盘（X）](https://x.com/xiangnong111/status/2129397278003941679) | • [e2b-dev/e2b](https://github.com/e2b-dev/e2b)<br>• [temporalio/temporal](https://github.com/temporalio/temporal) | 打通“线上失败 Trace 脱敏回流 → 沙箱回归评测 → 模型微调/RL → 反向瘦身 Harness 冗余规则”闭环。 | 将针对旧模型的补丁式 Prompt 永久硬编码，新模型上线后旧规则与原生能力打架导致性能倒退。 |

---

## 三、4 类工程师跨界转型 90 天速查路线

1. **云原生 / Kubernetes / 分布式存储 / 数据库 / SRE → AI Infra（集群调度、推理网关、KV-Cache 池化、万卡容错）**
   - **天然杠杆**：具备 RDMA/TCP 网络、内核调度、存储 I/O、多租户隔离与高可用排障功底，是一线 Lab 与云厂最急缺的稀缺背景。
   - **90 天切入**：补 Roofline 与 GPU 内存层次（DeepMind Scaling Book）→ 跑通 vLLM/SGLang PD 分离 + Mooncake 压测 → 结合 Kueue / Gateway Inference Extension 落地拓扑感知弹性调度项目或向 vLLM/SGLang 提交可合并 PR。
2. **后端开发 / 分布式系统 → Agent Harness 工程 / 评测平台 / 异步 RL 系统**
   - **天然杠杆**：强状态机、并发控制、沙箱隔离、高吞吐队列与可观测性经验，直接击中浅层套壳 Agent 开发者最缺的系统短板。
   - **90 天切入**：无框架手写高 Cache 命中率 Agent 循环 → 攻克容器/MicroVM/Worktree 隔离与防注入安全栈 → 进阶接入 verl / AReaL 异步 Rollout 环境网关。
3. **传统算法 / CV / NLP / 搜广推 → Post-training RL / 数据工程 / Research Engineer**
   - **天然杠杆**：熟悉大规模数据分布调优、打分模型迭代与离线/在线归因，天然适合转向数据配比、RLVR 防作弊与多模态后训练。
   - **90 天切入**：完成 Stanford CS336 核心作业 + RLHF Book → 跑通 verl GRPO 端到端实验与失败轨迹归因 → 用可复现实验博客与开源评测集建立公开作品集。
4. **在校本科生 / 研究生 → 一线 AI Lab 实习 / RE / 开源核心贡献者**
   - **天然杠杆**：整块时间集中，最适合用高密度 Build in public 替代空洞简历。
   - **90 天切入**：用 MATS 16–20 小时周末实证法完成 2 个硬核公开复现项目（CS336 从零手写 / NanoGPT 调优 / vLLM 合并 PR），直接切入 vLLM Talent Pool 或一线 Lab 实习。

---

## 四、7 大核心 AI 岗位族横向对照

| 岗位族 | 核心职责边界 | 核心生产技术栈 | 一手面试与筛选标准 | 海外 vs 国内招聘差异 |
| :--- | :--- | :--- | :--- | :--- |
| **1. AI Infra / 集群调度与 AI SRE** | 万卡训练与推理集群网络（IB/RoCE/HCCS）、高性能存储（3FS/Lustre）、K8s/Slurm 拓扑调度、慢节点/SDC 自愈与 Goodput | Kubernetes / Kueue / Slurm、RDMA/NCCL/HCCL、Linux 内核/DCGM、Go/C++/Python/Rust | 强调真实大规模排障（慢卡定位、通信死锁、存储打爆）、网络与内核功底；极度欢迎资深云原生/存储/SRE 跨界 | 海外 Lab 偏小团队服务单一超大集群极限稳定；国内云厂与大厂还兼顾多租户售卖与国产昇腾芯片异构适配 |
| **2. 推理引擎与算子内核** | 攻克 TTFT/TPOT/Goodput 极限：vLLM/SGLang/TRT-LLM/MindIE 调度、PD 分离、KV 池化、FP8/FP4 与 CUDA/Triton/CuTe/Ascend C 内核 | CUDA C++/PTX/Triton/CuTe-DSL/Ascend C、vLLM/SGLang/MindIE、CUDA Graph/PDL、`ncu`/`msprof` | 纸笔算 Roofline、手写 Triton/CUDA 分块算子、拆解推理引擎调度；vLLM Talent Pool 已实证高质量 PR 可直通一线 Offer | 海外重 H100/B200/TPU 硬件光速与自动化编译；国内额外衍生出 DeepSeek × 昇腾双栈与大 EP 推理专属岗位 |
| **3. 大规模分布式预训练** | 基座架构演进（MoE/MLA/原生多模态）、3D/5D 并行、FP8 混合精度稳定、Scaling Law 与万卡无损续训 | PyTorch/TorchTitan/Megatron-LM/JAX、TransformerEngine/DeepEP/DualPipe、FSDP2/MindSpeed | 纸笔手算集合通信量与显存账本、分析真实 Loss Spike 与 MFU 瓶颈；要求系统吞吐与数值直觉兼备 | 全球万卡预训练炉子高度集中（中美合计十余家核心 Lab），坑位少而精，强依赖真实训练战绩或硬核源码改造 |
| **4. 后训练与 Agentic RL** | SFT、偏好对齐、全异步 RLVR（GRPO/REINFORCE++）、可验证代码/Web 环境、防 Reward Hacking 与训推一体系统 | verl / slime / AReaL / OpenRLHF / TRL、异步 Rollout 调度、高并发隔离沙箱、低精度训推对齐 | 跳过泛泛背 PPO 公式，直考异步 Off-policy 滞后、长尾气泡、Reward Hacking 排查与可验证环境设计（如 MiMo-V2.6 2B tokens/step 标准） | 海外常分 RL 算法/环境与 RL Infra 紧密配合；国内头部基座厂抢人最激烈，懂 verl/slime 训推一体复合人才溢价极高 |
| **5. Agent 与 Harness 工程** | 生产级 Coding / Browser / Computer-Use Agent：极简工具循环、KV-Cache 上下文工程、渐进技能、沙箱隔离、持久化执行与防注入 | 原生 Tool-Use / MCP / Prompt Caching、Playwright/CDP/Firecracker/Worktree、Temporal、TS/Python/Rust/Go | 淘汰浅层 LangChain 套壳；一线团队重点考做减法品味、缓存与上下文设计、安全攻防及评测驱动迭代 | 海外已成顶级独立序列（待遇齐平核心 Infra）；国内浅层套壳供过于求，「Agent Harness + 后端 + AI Infra」成抗周期黄金栈 |
| **6. Research Scientist vs Research Engineer** | RS 偏新问题定义与算法/范式上限突破；RE 偏大规模训练、评测与 Multi-Agent 工程落地；顶级 Lab 同组协作、边界高度融合 | 强实验代码与快速证伪、研究品味（Research Taste）、大规模数据归因、善用 AI Agent 极限编码 | Anthropic 公开招募 ~10 名 RE 明确优先资深 ML Infra 且不要求先验研究经历；GDM 编码面试已全面允许使用 Agent | 海外顶级 Lab 已基本消除 RE/RS 薪酬天花板差异（见下表公开基准）；国内纯算法研究员仍重顶会一作，RE 轨更看硬核战绩 |
| **7. 评测与数据工程** | PB 级多模态语料清洗配比、防污染动态基准、确定性终态验证器、Judge 校准、红队安全评测与失败轨迹回流闭环 | datatrove / Ray Data / NeMo Curator / Lance、Inspect AI / SWE-bench / τ-bench、配对统计检验与功效分析 | 考察统计严谨性（识破伪显著与数据污染）、低方差终态验证器设计与数据飞轮闭环能力 | 海外头部 Lab 将 Eval Engineer 独立为高权重核心岗；国内头部基座厂同样重兵布局数据与评测工厂，中小厂易与测试混同 |

### Research Scientist（RS）vs Research Engineer（RE）公开基准速览

| 对比维度 | Research Scientist（RS） | Research Engineer（RE） |
| :--- | :--- | :--- |
| **核心产出** | 提出新假设、验证新范式、推进架构/训练/对齐上限 | 打穿大规模训练、评测与 Multi-Agent 系统工程瓶颈，让前沿想法稳定规模化 |
| **先验背景** | 通常看重顶会代表作、原创问题定义与数学/研究直觉 | 一线 Lab 公开欢迎资深 ML Infra / 分布式系统工程师直转（无需先验细分论文，见 [Chris Olah / Neel Nanda 原帖](https://x.com/NeelNanda5/status/2026126368195711385)） |
| **2026 美国官方公开基准** | OpenAI RS/RE 官方 Greenhouse 公开范围：`$380K–$850K`（来源：[Lenny Rachitsky 汇总](https://x.com/lennysan/status/2115218529100407161)） | Anthropic Staff RE（Multi-Agent Scaling）：`$500K–$850K`，天花板与 RS 完全齐平 |

---

## 五、国内外 19 家一线 AI 机构官方招聘档案

### 海外一线（10 家）

| 机构 | 定位 | 官方 Careers 入口 | 核心开放方向 | 标志性技术栈与一手招聘信号 |
| :--- | :--- | :--- | :--- | :--- |
| **OpenAI** | Frontier Lab | [openai.com/careers](https://openai.com/careers) | RS/RE、Pre/Post-training Systems、Inference/Kernel、Codex Harness、Preparedness & Evals | PyTorch / Triton / 超大规模 K8s / Codex 沙箱；公开基准显示 RS/RE 同轨（`$380K–$850K`），极重 Agency 与快速实证闭环。 |
| **Anthropic** | Frontier Lab | [anthropic.com/careers](https://www.anthropic.com/careers) | Research Engineer（含 Interpretability）、Claude Code Harness、Inference & Cluster Infra、Evals | 极简 Agent 架构 / 多层防间接注入 / 异构算力（TPU+GPU+Trainium）；公开直招资深 ML Infra 转 RE，Staff RE 基准 `$500K–$850K`。 |
| **Google DeepMind** | Frontier Lab | [deepmind.google/about/careers](https://deepmind.google/about/careers/) | RS & RE 双轨、AGI Safety & Evals、Gemini TPU Scaling、World Models | JAX / XLA / Pallas / TPU Pod 5D 并行；官方明确所有编码面试允许使用 Agent，核心筛查研究品味与独立推进力。 |
| **NVIDIA** | 算力与底层全栈 | [jobs.nvidia.com/careers](https://jobs.nvidia.com/careers) | CUTLASS/CuTe 内核、TensorRT-LLM/Dynamo、Megatron-LM/NeMo、NCCL 与集群网络 | CUDA C++ / PTX / CuTe-DSL / NVLink & IB / TransformerEngine；底层软硬协同壁垒最长。 |
| **xAI** | 超大集群基座 Lab | [x.ai/careers](https://x.ai/careers) | Member of Technical Staff（AI Infra / 集群网络 / Pre-training / RL / Kernel / Agents） | 十万卡级自建超算 / Rust & C++ / JAX & PyTorch；极扁平架构，直筛底层动手能力与高强度交付。 |
| **Meta（FAIR & GenAI）** | 开源基座与 PyTorch | [metacareers.com](https://www.metacareers.com/) | PyTorch / TorchTitan / 编译器、AI Systems & RoCE 集群、Post-training RL、FAIR | PyTorch / FSDP2 / Triton / 自研 RoCE 万卡网络；极重开源贡献与生产集群稳定性。 |
| **Databricks** | 数据与企业级 AI | [databricks.com/company/careers](https://www.databricks.com/company/careers) | LLM 训推 Infra、Agent Bricks & Evals、分布式数据引擎（Spark/Photon） | 数据湖仓 + 分布式训练 + 推理网关；适合大数据引擎与 LLM 工程复合人才。 |
| **Anysphere（Cursor）** | Coding Agent 标杆 | [cursor.com/careers](https://www.cursor.com/careers) | Applied ML（Tab / Speculative Edit）、Agent Harness & Sandbox、Codebase Indexing、低时延推理 | 超低延迟推理 / 代码语义索引 / 云端沙箱 Agent / TS & Rust & Python；极重开发者工作流直觉与工程品味。 |
| **Together AI** | 开源模型云与算子编译器 | [boards.greenhouse.io/togetherai](https://boards.greenhouse.io/togetherai) | GPU Kernel & CuTe-DSL、Inference & Continual Compilation、Distributed Cloud Infra | FlashAttention / QuACK / Together Compiler / CUDA & Triton；算子与自动编译闭环处于行业最前沿。 |
| **Anyscale（Ray）** | 分布式 AI 计算底座 | [anyscale.com/careers](https://www.anyscale.com/careers) | Ray Core / Data / Serve、LLM & RL 编排系统、云原生多租户 K8s Infra | Ray / C++ & Python / Kubernetes；主流 RL 框架底层通用运行时。 |

### 国内一线（9 家）

| 机构 | 定位 | 官方 Careers 入口 | 核心开放方向 | 标志性技术栈与一手招聘信号 |
| :--- | :--- | :--- | :--- | :--- |
| **DeepSeek（深度求索）** | 底层系统与算法双顶尖 | [deepseek.com](https://www.deepseek.com/) | 深度学习研究员、核心系统研发（分布式训练/推理/3FS）、底层内核与异构适配 | MLA / MoE / DeepEP / DeepGEMM / DualPipe / 3FS / PTX 调优与昇腾适配；不唯资历、极致看重第一性原理与硬实力。 |
| **字节跳动（Seed / 火山）** | 超大算力基座与云底座 | [seed.bytedance.com](https://seed.bytedance.com/) · [jobs.bytedance.com](https://jobs.bytedance.com/) | Seed 基础模型与多模态、Seed RL 与 verl 核心系统、火山引擎 AI Infra 与 K8s GPU 集群 | verl / MegaScale / VeOmni / 大规模异步 RL；国内算力投入与开源系统产出最密集阵营之一。 |
| **阿里巴巴（通义 Qwen / PAI）** | 顶级开源基座与云 Infra | [talent.alibaba.com](https://talent.alibaba.com/) | 通义千问预训练/后训练/Coding & Agent、PAI 训推引擎、云原生 GPU 虚拟化调度 | Qwen 全尺寸开源基座 / vLLM & SGLang 深度共建 / PAI-Megatron；vLLM 官方核心生产采用与贡献方。 |
| **腾讯（混元 / 腾讯云）** | 全模态基座与高并发推理 | [careers.tencent.com](https://careers.tencent.com/) | 混元基础模型与多模态/3D/Agent、大集群训练与在线推理加速、腾讯云高性能网络 | MoE 训练 / 高并发低时延在线推理 / vLLM 生产共建；兼具万卡系统与十亿级真实业务流量考验。 |
| **华为昇腾（Ascend）** | 国产全栈芯片与软件栈 | [career.huawei.com](https://career.huawei.com/) | CANN 算子（Ascend C）与图编译、vllm-ascend/MindIE、MindSpeed 分布式训练、超节点架构 | 昇腾 NPU / CANN / Ascend C / HCCL / MindSpeed-LLM / vllm-ascend；既懂 CUDA 又懂昇腾的双栈系统人才需求极大。 |
| **智谱 AI（GLM）** | 基座模型与 slime/GUI Agent | [zhipuai.cn](https://www.zhipuai.cn/) | GLM 预训练与推理/Coding 模型、Post-training RL 与 slime 系统、AutoGLM（GUI/Browser Agent） | GLM 全系列 / slime 高性能 RL 框架 / GUI & Computer-Use Agent；在 RL 框架与端到端 GUI Agent 持续高频产出。 |
| **月之暗面（Kimi）** | 长上下文与训推系统标杆 | [kimi.com](https://www.kimi.com/) | 长上下文与推理基座（K 系列）、Mooncake 分离式推理架构、RL Scaling 与 Deep Research Agent | Mooncake（KVCache 为中心的 PD 分离）/ Checkpoint Engine / Muon 优化器；极度推崇原生系统与算法创新。 |
| **MiniMax** | 全模态与线性注意力架构 | [minimaxi.com](https://www.minimaxi.com/) | Hybrid Linear Attention / MoE 基座、语音/视频/文本流式多模态推理、全球化 AI 产品工程 | Lightning Attention / MoE / 低延迟流式多模态推理；算法与全球化产品工程双驱动。 |
| **阶跃星辰（StepFun）** | 多模态推理与软硬协同 | [stepfun.com](https://www.stepfun.com/) | 多模态统一基座、AFD 推理架构与多芯片软硬协同、端云多模态 Agent | AFD（Attention-FFN 分离）/ 硬件感知模型架构协同 / 高吞吐视觉-语言管线；系统底层功底扎实。 |

---

## 六、如何配合 AI.ATLAS 交互图谱使用

- 在线/本地打开 `index.html`：
  - 按 `1`–`6` 浏览 6 大技术板块的 **2D 无限可拖拽/缩放拓扑画布**（支持一键导出高清矢量 SVG / 2x PNG，以及 150+ 真实 GitHub/GitCode 开源仓库直链）；
  - 按 `7` 直达本指南的交互筛选版（可按阶段 `L1/L2/L3` 与 6 大板块交叉筛选，并一键跳回对应架构拓扑图）；
  - 按 `8` 直达国内外一线 AI 岗位全景（可按海外/国内与 7 大岗位族筛选，一键直达 19 家官方 Careers）；
  - 按 `⌘K` 或 `/` 全局秒搜任意模块、开源仓库、入行课程、岗位族或目标公司；按 `T` 在 **极简白（Vercel/Stripe 风）** 与 **曜石黑（3D 极客暗色）** 间瞬切。
