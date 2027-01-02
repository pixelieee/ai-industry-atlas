// AI.ATLAS v4.2 — Verified Learning Roadmap, 3-Tier Official Careers (42 Orgs) & 3-Way Node Mapping
window.ATLAS_GUIDE_DATA = {
  // ================= MODULE A: 入行与跃迁路线图 =================
  roadmap: {
    title: 'AI 全产业链入行路线图',
    stages: [
      { id: 'all', label: '全部阶段' },
      { id: 'l1', label: 'L1 夯基' },
      { id: 'l2', label: 'L2 攻坚' },
      { id: 'l3', label: 'L3 破局' }
    ],
    principles: [
      {
        author: 'Andrej Karpathy',
        role: 'OpenAI 联创 · 前 Tesla AI 总监',
        quote: '模型智力商品化后，自主推进工程与排障的行动力（Agency）成为第一筛选维度；训练必须从过拟合单批数据的极简基线开始。',
        sourceLabel: 'Agency > Intelligence',
        sourceUrl: 'https://x.com/karpathy/status/1894099637218545984'
      },
      {
        author: 'Percy Liang & T. Hashimoto',
        role: 'Stanford CS336 主讲',
        quote: '把 Tokenizer、算子、并行、清洗到后训练全链路亲手写一遍，才能建立把 NanoGPT Speedrun 从 39.9s 压到 6.7s 的系统直觉。',
        sourceLabel: 'Stanford CS336',
        sourceUrl: 'https://x.com/percyliang/status/1935458532037640211'
      },
      {
        author: 'Nathan Lambert',
        role: 'Trillium Labs · 前 Ai2 OLMo 负责人',
        quote: '新人打破圈层壁垒最有效的方式是 Build in public：公开可复现实验、源码拆解与清晰的技术写作。',
        sourceLabel: 'NeurIPS New in ML',
        sourceUrl: 'https://x.com/natolambert/status/2131398984589578472'
      },
      {
        author: 'vLLM 核心团队',
        role: '开源推理引擎社区',
        quote: '给主流推理与训练框架提交高质量 PR 是无学历滤镜的 AI Infra 直通车，vLLM Talent Pool 已将多名贡献者直推一线 Lab。',
        sourceLabel: 'vLLM Talent Pool',
        sourceUrl: 'https://x.com/vllm_project/status/2007314588744728667'
      },
      {
        author: 'Tri Dao & Mark Saroufim',
        role: 'FlashAttention 作者 · GPU MODE',
        quote: '吃透计算与访存边界后，用 CuTe-DSL 纯 Python 即可把 H100 算子打到硬件光速；直接掌握 CUDA Graph、Persistent Kernels 与 PDL。',
        sourceLabel: 'CuTe-DSL Speed-of-Light',
        sourceUrl: 'https://x.com/tri_dao/status/1943372100774900056'
      },
      {
        author: 'Thariq & Boris Cherny',
        role: 'Anthropic Claude Code 团队',
        quote: '顶级 Harness 工程的核心是做减法与划清边界：为新模型删掉约 80% 历史 Prompt，把壁垒建在安全防注入与 Worktree 隔离上。',
        sourceLabel: 'Claude Code 复盘',
        sourceUrl: 'https://x.com/trq212/status/2080710971228918066'
      }
    ],
    sectors: [
      {
        domainId: 'infra',
        num: '01',
        name: 'AI Infra · 算子 · 推理 · 云原生',
        tagline: 'Roofline 第一性原理、CUDA/昇腾 CANN 双栈算子、vLLM/SGLang 推理与万卡 K8s 调度。',
        roleIds: ['inference-kernel', 'infra-sre'],
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 夯基',
            horizon: '1–8 周',
            goal: '吃透 GPU 内存层次、Roofline 模型、FlashAttention 切分与 Prefill/Decode 两阶段特征。',
            nodeRefs: ['infra/dev-nv', 'infra/op-nv', 'infra/inf-nv'],
            resources: [
              { title: 'Google DeepMind · How to Scale Your Model', url: 'https://jax-ml.github.io/scaling-book/' },
              { title: 'CMU 10-414 · Deep Learning Systems', url: 'https://dlsyscourse.org/' },
              { title: 'MIT 6.5940 · Efficient Deep Learning', url: 'https://hanlab.mit.edu/courses/2024-fall-65940' },
              { title: 'Horace He · Tensor Core 与 Triton 原理', url: 'https://x.com/cHHillee/status/1567590401028296704' }
            ],
            codeReading: [
              { name: 'triton-lang/triton · 算子教程', url: 'https://github.com/triton-lang/triton' },
              { name: 'vllm-project/vllm · scheduler & block_manager', url: 'https://github.com/vllm-project/vllm' }
            ],
            milestone: '用 Triton 手写 Fused RMSNorm、RoPE 与分块 FlashAttention-2，并用 ncu 输出 HBM 带宽利用率报告。',
            pitfall: '不跑 ncu/msprof 盲目优化计算指令——Decode 阶段 90% 瓶颈在 HBM 带宽而非 FLOPS。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 攻坚',
            horizon: '2–5 月',
            goal: '掌握连续批处理、PD 分离、KV-Cache 池化，以及 K8s GPU 拓扑调度与昇腾 CANN 适配。',
            nodeRefs: ['infra/kv-tier', 'infra/inf-hw-os', 'infra/k8s-sched'],
            resources: [
              { title: 'Tri Dao · QuACK（CuTe-DSL H100 光速算子）', url: 'https://x.com/tri_dao/status/1943372100774900056' },
              { title: 'Mark Saroufim · CUDA Graph / Persistent Kernels / PDL', url: 'https://x.com/marksaroufim/status/2111649118380777868' },
              { title: 'vLLM Ascend 官方适配仓库', url: 'https://github.com/vllm-project/vllm-ascend' },
              { title: 'Kubernetes Kueue 拓扑调度', url: 'https://github.com/kubernetes-sigs/kueue' }
            ],
            codeReading: [
              { name: 'sgl-project/sglang · RadixCache & Scheduler', url: 'https://github.com/sgl-project/sglang' },
              { name: 'kvcache-ai/Mooncake · Transfer Engine', url: 'https://github.com/kvcache-ai/Mooncake' },
              { name: 'deepseek-ai/DeepEP · MoE 通信内核', url: 'https://github.com/deepseek-ai/DeepEP' }
            ],
            milestone: '部署 SGLang/vLLM PD 分离压测 TTFT/TPOT/Goodput，并向 vLLM / SGLang / vllm-ascend 提交可合并 PR。',
            pitfall: '忽略 K8s NVLink/NUMA 拓扑亲和与多租户长上下文前缀命中率，导致跨机通信打爆。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 破局',
            horizon: '6 月+',
            goal: '主导异构集群（CUDA + 昇腾）大规模训推一体架构、FP8/FP4 推理与自动化算子编译闭环。',
            nodeRefs: ['infra/gw-nv', 'infra/op-hw-recipe', 'infra/sre-obs'],
            resources: [
              { title: 'Tri Dao · Together Compiler 自动算子编译', url: 'https://x.com/tri_dao/status/2118418321456660572' },
              { title: 'vLLM · vime 训推一体 RL 引擎', url: 'https://x.com/vllm_project/status/2064397637634376174' },
              { title: 'LMSYS · SGLang Summit 2026 混合集群', url: 'https://x.com/lmsysorg/status/2118474290006045075' }
            ],
            codeReading: [
              { name: 'deepseek-ai/DeepGEMM · FP8 细粒度矩阵乘', url: 'https://github.com/deepseek-ai/DeepGEMM' },
              { name: 'ai-dynamo/dynamo · 分布式低时延编排', url: 'https://github.com/ai-dynamo/dynamo' }
            ],
            milestone: '落地毫秒级权重广播与故障节点自动剔除的异构推理架构，或成为 vLLM/SGLang 核心贡献者。',
            pitfall: '低精度量化迁移只核对单算子误差，不做长对话累积漂移与工具调用准确率回归。'
          }
        ]
      },
      {
        domainId: 'data',
        num: '02',
        name: '数据工程 · 语料管线 · 轨迹数据',
        tagline: 'PB 级去重、神经质量打分、退火配比与可执行 Agent 交互轨迹数据工厂。',
        roleIds: ['eval-data'],
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 夯基',
            horizon: '1–6 周',
            goal: '掌握 Web 语料清洗、MinHash LSH 近似去重、Tokenizer 压缩率与数据去污染。',
            nodeRefs: ['data/etl-parse', 'data/etl-dedup', 'data/mix-tok'],
            resources: [
              { title: 'Hugging Face · FineWeb 技术博客', url: 'https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1' },
              { title: 'Stanford CS336 · Data Filtering & Tokenization', url: 'https://stanford-cs336.github.io/' },
              { title: 'Ai2 Dolma 开源清洗工具链', url: 'https://github.com/allenai/dolma' }
            ],
            codeReading: [
              { name: 'huggingface/datatrove · 分布式过滤去重', url: 'https://github.com/huggingface/datatrove' },
              { name: 'NVIDIA-NeMo/Curator · GPU 语料加速', url: 'https://github.com/NVIDIA-NeMo/Curator' }
            ],
            milestone: '用 datatrove 对 10GB 原始语料搭建提取→过滤→MinHash 去重→防污染管线，量化留存率与小模型 Loss 变化。',
            pitfall: 'HTML 规则清洗一刀切破坏代码缩进、数学公式与表格结构。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 攻坚',
            horizon: '2–4 月',
            goal: '掌握模型质量分类器（FineWeb-Edu 范式）、Mid-training 退火配比与多模态列存流式加载。',
            nodeRefs: ['data/flt-clf', 'data/mix-ratio', 'data/fmt-lance'],
            resources: [
              { title: 'Hugging Face · Cosmopedia 合成数据实践', url: 'https://github.com/huggingface/cosmopedia' },
              { title: 'Ray Data · PB 级流式多模态预处理', url: 'https://docs.ray.io/en/latest/data/data.html' }
            ],
            codeReading: [
              { name: 'allenai/dolma · Bloom Filter 与多源配比', url: 'https://github.com/allenai/dolma' },
              { name: 'lancedb/lance · 多模态零拷贝列存格式', url: 'https://github.com/lancedb/lance' }
            ],
            milestone: '训练轻量质量打分器，在 0.5B–1.5B 代理模型上完成 3 组受控配比消融与测试集污染审计。',
            pitfall: '用单一模型无限合成未控多样性的数据触发 Model Collapse，或混入公开基准题虚高分数。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 破局',
            horizon: '5 月+',
            goal: '构建可执行 Agent 交互轨迹数据工厂（真实代码仓库、Web/GUI 环境与自动单测校验闭环）。',
            nodeRefs: ['data/syn-ver', 'data/syn-traj', 'data/sto-lake'],
            resources: [
              { title: 'SWE-smith · 批量合成可执行软件工程任务', url: 'https://github.com/SWE-bench/SWE-smith' },
              { title: 'DataJuicer · 多模态数据算子编排', url: 'https://github.com/modelscope/data-juicer' }
            ],
            codeReading: [
              { name: 'SWE-bench/SWE-smith · 自动构筑验证任务', url: 'https://github.com/SWE-bench/SWE-smith' },
              { name: 'deepseek-ai/3FS · 高吞吐数据加载存储', url: 'https://github.com/deepseek-ai/3FS' }
            ],
            milestone: '搭建“沙箱生成任务 → 多路径采样 → 确定性单测筛除假阳性 → SFT/RL 轨迹库”闭环飞轮。',
            pitfall: '只过滤终态答案正确而保留中途作弊或死循环的脏轨迹，反向污染推理策略。'
          }
        ]
      },
      {
        domainId: 'pretrain',
        num: '03',
        name: '大规模分布式预训练',
        tagline: '3D/5D 并行、MoE 负载均衡、FP8 数值稳定与万卡容错断点续训。',
        roleIds: ['pretrain-sys', 'rs-vs-re'],
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 夯基',
            horizon: '1–8 周',
            goal: '从零手写现代 Transformer（RoPE / SwiGLU / GQA / MLA）、Scaling Law 与 AdamW 显存账本。',
            nodeRefs: ['pretrain/arch-attn', 'pretrain/fw-nv', 'pretrain/par-mem'],
            resources: [
              { title: 'Stanford CS336 · Language Models from Scratch', url: 'https://stanford-cs336.github.io/' },
              { title: 'Karpathy · Recipe for Training Neural Nets', url: 'https://x.com/karpathy/status/1121449636403638272' },
              { title: 'Hugging Face · The Ultra-Scale Playbook', url: 'https://huggingface.co/spaces/nanotron/ultrascale-playbook' }
            ],
            codeReading: [
              { name: 'KellerJordan/modded-nanogpt · 极限单机提速', url: 'https://github.com/KellerJordan/modded-nanogpt' },
              { name: 'pytorch/torchtitan · 原生分布式预训练', url: 'https://github.com/pytorch/torchtitan' }
            ],
            milestone: '纯 PyTorch 实现支持 FSDP2 + FlashAttention 的 300M–1B 预训练脚本，复现平滑 Loss 与稳定 MFU。',
            pitfall: '不写显存账本与 grad-norm 监控直接开炉，中后期 Loss Spike 无法定根因。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 攻坚',
            horizon: '2–5 月',
            goal: '精通 TP/PP/CP/EP 通信拓扑、计算通信重叠、FP8 稳定性与异步 Checkpoint。',
            nodeRefs: ['pretrain/par-5d', 'pretrain/ovl-pipe', 'pretrain/prec-fp8'],
            resources: [
              { title: 'DeepSeek-V3 Technical Report', url: 'https://github.com/deepseek-ai/DeepSeek-V3' },
              { title: 'T. Hashimoto · NanoGPT Speedrun 调优复盘', url: 'https://x.com/tatsu_hashimoto/status/2115507333807956092' },
              { title: 'PyTorch FSDP2 & DTensor 文档', url: 'https://pytorch.org/docs/stable/distributed.tensor.html' }
            ],
            codeReading: [
              { name: 'NVIDIA/Megatron-LM · 核心并行与 FP8', url: 'https://github.com/NVIDIA/Megatron-LM' },
              { name: 'deepseek-ai/DualPipe · 双向流水线调度', url: 'https://github.com/deepseek-ai/DualPipe' },
              { name: 'Ascend/MindSpeed-LLM · 昇腾并行适配', url: 'https://gitcode.com/Ascend/MindSpeed-LLM' }
            ],
            milestone: '用 Megatron-LM/TorchTitan 跑多机 MoE 压测，借通信重叠将有效 MFU 提升 15%+ 并产出 Trace 分析。',
            pitfall: '跨机滥开高 TP 打碎互联带宽，或同步写 Checkpoint 阻塞整炉 GPU。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 破局',
            horizon: '6 月+',
            goal: '主导千卡至万卡长稳训练、静默数据损坏（SDC）自动隔离与长上下文扩窗架构。',
            nodeRefs: ['pretrain/rel-stab', 'pretrain/rel-sre', 'pretrain/arch-moe'],
            resources: [
              { title: 'Meta Llama 3 · Infrastructure & Fault Tolerance', url: 'https://arxiv.org/abs/2407.21783' },
              { title: 'DeepSeek · 3FS 并行文件系统', url: 'https://github.com/deepseek-ai/3FS' }
            ],
            codeReading: [
              { name: 'NVIDIA/TransformerEngine · FP8 Block Scaling', url: 'https://github.com/NVIDIA/TransformerEngine' },
              { name: 'huggingface/nanotron · 3D 并行参考实现', url: 'https://github.com/huggingface/nanotron' }
            ],
            milestone: '构建自动化故障注入与异步热备份弹性恢复方案，维持 >95% Effective Training Time。',
            pitfall: '忽视偶发静默浮点错误（SDC），不报错宕机却在数千步后毁掉收敛。'
          }
        ]
      },
      {
        domainId: 'rl',
        num: '04',
        name: '后训练与强化学习',
        tagline: '全异步高吞吐 RLVR、可验证环境工程与防 Reward Hacking。',
        roleIds: ['post-rl', 'rs-vs-re'],
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 夯基',
            horizon: '1–6 周',
            goal: '手写 SFT、DPO、PPO 与 GRPO 损失函数，吃透 KL 惩罚、熵坍缩与优势归一化。',
            nodeRefs: ['rl/alg-sft', 'rl/alg-grpo', 'rl/rew-rlvr'],
            resources: [
              { title: 'Nathan Lambert · RLHF Book', url: 'https://rlhfbook.com/' },
              { title: 'DeepSeek-R1 Technical Report', url: 'https://github.com/deepseek-ai/DeepSeek-R1' },
              { title: 'Nathan Lambert · REINFORCE/GRPO 底座复盘', url: 'https://x.com/natolambert/status/2127756889463173311' }
            ],
            codeReading: [
              { name: 'huggingface/trl · GRPOTrainer & DPOTrainer', url: 'https://github.com/huggingface/trl' },
              { name: 'OpenRLHF/OpenRLHF · Ray 分布式 RLHF', url: 'https://github.com/OpenRLHF/OpenRLHF' }
            ],
            milestone: '单机 1–4 卡用 GRPO 训练 1.5B–7B 模型解数学/代码题，记录长度增长、策略熵与 Pass@1 曲线。',
            pitfall: '只盯奖励分上涨不做留出验证与抽检，模型学会凑格式或钻单测空子。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 攻坚',
            horizon: '2–5 月',
            goal: '掌握 verl / slime / AReaL 训推解耦、全异步 Rollout 调度与多轮工具沙箱环境。',
            nodeRefs: ['rl/eng-nv', 'rl/async-rl', 'rl/rew-hack'],
            resources: [
              { title: 'MiMo-V2.6 · 全异步 RL 实战参数', url: 'https://x.com/natolambert/status/2100324332916335033' },
              { title: 'LMSYS · Agent 与 GPU 训练解耦架构', url: 'https://x.com/lmsysorg/status/2118474309501071582' },
              { title: 'verl · HybridEngine 官方文档', url: 'https://github.com/volcengine/verl' }
            ],
            codeReading: [
              { name: 'volcengine/verl · Single-Controller 调度', url: 'https://github.com/volcengine/verl' },
              { name: 'inclusionAI/AReaL · 全解耦异步 RL 引擎', url: 'https://github.com/inclusionAI/AReaL' },
              { name: 'THUDM/slime · SGLang 原生 RL 框架', url: 'https://github.com/THUDM/slime' }
            ],
            milestone: '基于 verl/AReaL 跑通多轮代码/Shell 沙箱 RLVR，量化并消除长尾生成造成的 GPU 空转。',
            pitfall: '放任异步策略陈旧度过大或未对齐 BF16 训练与 FP8 采样精度导致 KL 爆炸。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 破局',
            horizon: '6 月+',
            goal: '攻坚大规模 Multi-turn Agentic RL（SWE / Browser / 终端）、高并发沙箱与低精度训推一致。',
            nodeRefs: ['rl/sbx-roll', 'rl/async-credit', 'rl/eng-hw'],
            resources: [
              { title: 'vLLM · vime 深度融合后训练系统', url: 'https://x.com/vllm_project/status/2064397637634376174' },
              { title: 'Nathan Lambert · 一线 Lab 训练机理直觉', url: 'https://x.com/natolambert/status/2118362983285850288' }
            ],
            codeReading: [
              { name: 'NovaSky-AI/SkyRL · RL 环境与沙箱并发', url: 'https://github.com/NovaSky-AI/SkyRL' },
              { name: 'PrimeIntellect-ai/prime-rl · 大规模异步 RL', url: 'https://github.com/PrimeIntellect-ai/prime-rl' }
            ],
            milestone: '构建百级并发隔离沙箱 Multi-turn Agentic RL 管线，在留出 SWE/Web 基准验证真实泛化收益。',
            pitfall: '环境验证器留洞（Agent 可读测试文件或走外链），算力全烧在作弊捷径上。'
          }
        ]
      },
      {
        domainId: 'eval',
        num: '05',
        name: '评测工程与基准体系',
        tagline: '驱动训练迭代与 Agent 决策的精密仪器：统计严谨、隔离沙箱与防污染。',
        roleIds: ['eval-data'],
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 夯基',
            horizon: '1–4 周',
            goal: '掌握 Pass@k vs Pass^k、Bootstrap 置信区间、Prompt 敏感度与数据污染检测。',
            nodeRefs: ['eval/stat-power', 'eval/fw-eval', 'eval/bm-swe'],
            resources: [
              { title: 'Anthropic · Demystifying Evals for AI Agents', url: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents' },
              { title: 'EleutherAI · lm-evaluation-harness', url: 'https://github.com/EleutherAI/lm-evaluation-harness' },
              { title: 'UK AISI · Inspect AI 框架文档', url: 'https://inspect.aisi.org.uk/' }
            ],
            codeReading: [
              { name: 'UKGovernmentBEIS/inspect_ai · 沙箱任务与 Scorer', url: 'https://github.com/UKGovernmentBEIS/inspect_ai' },
              { name: 'SWE-bench/SWE-bench · 容器补丁验证', url: 'https://github.com/SWE-bench/SWE-bench' }
            ],
            milestone: '基于 Inspect AI 写出 50 题确定性终态评测集，输出 95% CI、Pass^3 稳定性与成本四维报表。',
            pitfall: '单次采样（n=1）就宣称涨点，或在区分度极低的几十道题上硬做结论。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 攻坚',
            horizon: '2–4 月',
            goal: '搭建可复现执行评测平台、校准 LLM-as-a-Judge 一致性并打通失败轨迹自动归因。',
            nodeRefs: ['eval/bm-tool', 'eval/bm-gui', 'eval/perf-serv'],
            resources: [
              { title: 'OpenAI · Simple Evals 参考实现', url: 'https://github.com/openai/simple-evals' },
              { title: 'Terminal-Bench · 终端容器交互评测', url: 'https://github.com/laude-institute/terminal-bench' }
            ],
            codeReading: [
              { name: 'sierra-research/tau-bench · 终态与用户模拟', url: 'https://github.com/sierra-research/tau-bench' },
              { name: 'laude-institute/terminal-bench · 容器终端评测', url: 'https://github.com/laude-institute/terminal-bench' }
            ],
            milestone: '搭建失败轨迹自动聚类管线（工具错/上下文丢/超时/幻觉），用真实误差分布驱动一轮定向优化。',
            pitfall: '无校准盲信 LLM-as-a-Judge，忽略位置偏置、长度偏置与同源偏袒。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 破局',
            horizon: '5 月+',
            goal: '设计抗污染动态活体基准，并与模型训练回归及线上灰度回滚闭环打通。',
            nodeRefs: ['eval/stat-contam', 'eval/bm-kern', 'eval/sbx-eval'],
            resources: [
              { title: 'LiveCodeBench · 时间切片防污染评测', url: 'https://livecodebench.github.io/' },
              { title: 'Epoch AI · 前沿模型评测趋势', url: 'https://epoch.ai/' }
            ],
            codeReading: [
              { name: 'LiveCodeBench/LiveCodeBench · 滚题评测管线', url: 'https://github.com/LiveCodeBench/LiveCodeBench' },
              { name: 'xlang-ai/OSWorld · 桌面终态验证器', url: 'https://github.com/xlang-ai/OSWorld' }
            ],
            milestone: '主导一套具统计检验力与防污染隔离的新基准，稳定预测模型上线后的真实业务表现。',
            pitfall: '只刷公开榜单一维总分，忽略成功率 × 安全防注入 × 延迟 × 成本的真实帕累托前沿。'
          }
        ]
      },
      {
        domainId: 'harness',
        num: '06',
        name: 'Agent Harness · 上下文 · 沙箱运行时',
        tagline: '原生工具循环、KV-Cache 上下文工程、隔离沙箱与多层防注入安全栈。',
        roleIds: ['agent-harness'],
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 夯基',
            horizon: '1–4 周',
            goal: '抛开重型框架手写极简 ReAct 循环，吃透 Prompt Caching 前缀命中与结构化工具回传。',
            nodeRefs: ['harness/loop-core', 'harness/ctx-kv', 'harness/pro-mcp'],
            resources: [
              { title: 'Anthropic · Building Effective Agents', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
              { title: 'Model Context Protocol（MCP）规范', url: 'https://modelcontextprotocol.io/' },
              { title: 'Anthropic · Effective Context Engineering', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' }
            ],
            codeReading: [
              { name: 'SWE-agent/mini-swe-agent · 极简 Agent 循环', url: 'https://github.com/SWE-agent/mini-swe-agent' },
              { name: 'anthropics/anthropic-cookbook · Tool & Cache', url: 'https://github.com/anthropics/anthropic-cookbook' }
            ],
            milestone: '200 行内无框架实现支持 Bash + 文件读写 + Prompt Cache 稳定命中的 Coding Agent 并跑通 30 题基准。',
            pitfall: '盲目堆砌多角色 Multi-Agent 与几十个臃肿工具，把上下文塞满噪声。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 攻坚',
            horizon: '2–4 月',
            goal: '掌握 Skills 渐进式披露、上下文压缩、Worktree 并发隔离、容器/浏览器沙箱与持久化执行。',
            nodeRefs: ['harness/pro-skill', 'harness/orch-multi', 'harness/app-gui'],
            resources: [
              { title: 'Thariq · 删减 80% System Prompt 边界设计', url: 'https://x.com/trq212/status/2080710971228918066' },
              { title: 'Boris Cherny · Subagent Worktree 并发实战', url: 'https://x.com/bcherny/status/2025117826412106216' },
              { title: 'OpenHands · 开源沙箱运行时架构', url: 'https://github.com/All-Hands-AI/OpenHands' }
            ],
            codeReading: [
              { name: 'openai/codex · CLI 沙箱策略与审批边界', url: 'https://github.com/openai/codex' },
              { name: 'anomalyco/opencode · 终端会话与多模型适配', url: 'https://github.com/anomalyco/opencode' },
              { name: 'browser-use/browser-use · DOM 与多模态执行环', url: 'https://github.com/browser-use/browser-use' }
            ],
            milestone: '落地带微虚拟机隔离、断线可恢复状态机、前缀 KV-Cache 命中率 >85% 的生产级 Agent 运行时。',
            pitfall: '中途动态改动 System Prompt 或工具顺序导致 KV-Cache 整段失效、延迟与成本暴涨。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 破局',
            horizon: '5 月+',
            goal: '构建多层防间接提示词注入防线、长期记忆系统与“Harness × 后训练”协同演进闭环。',
            nodeRefs: ['harness/mem-sec', 'harness/sbx-prod', 'harness/obs-trace'],
            resources: [
              { title: 'Boris Cherny · 将间接注入压到 ~0 的安全栈', url: 'https://x.com/bcherny/status/2085860677990883454' },
              { title: 'Thariq · Harness Mod 可扩展定制架构', url: 'https://x.com/trq212/status/2101009393731278917' },
              { title: 'Agent Harness + 后端 + Infra 复合栈复盘', url: 'https://x.com/xiangnong111/status/2129397278003941679' }
            ],
            codeReading: [
              { name: 'e2b-dev/e2b · Firecracker 毫秒级云端沙箱', url: 'https://github.com/e2b-dev/e2b' },
              { name: 'temporalio/temporal · 持久化工作流引擎', url: 'https://github.com/temporalio/temporal' }
            ],
            milestone: '打通“生产失败 Trace → 脱敏回流 → 沙箱评测回归 → RL 微调 → 反向瘦身 Harness”闭环。',
            pitfall: '把旧模型补丁 Prompt 永久硬编码，新模型上线后与原生能力打架。'
          }
        ]
      }
    ],
    transitions: [
      {
        from: '云原生 / K8s / 存储 / 数据库 / SRE',
        to: 'AI Infra（调度 / 推理网关 / KV 池化 / 万卡容错）',
        advantage: '具备 RDMA/TCP 网络、内核调度、存储 I/O 与高可用排障功底，是一线 Lab 与云厂最稀缺背景。',
        plan: '补 Roofline 内存模型 → 跑通 vLLM/SGLang PD 分离 + Mooncake 压测 → 落地 Kueue 拓扑调度或提开源 PR。'
      },
      {
        from: '后端开发 / 分布式系统',
        to: 'Agent Harness / 评测平台 / 异步 RL 系统',
        advantage: '强状态机、并发控制、沙箱隔离与可观测性经验，直击浅层套壳开发最缺的工程底座。',
        plan: '无框架手写 Agent 循环并吃透 Prompt Caching → 攻克沙箱安全与持久化执行 → 接入 verl/AReaL 异步网关。'
      },
      {
        from: '传统算法 / CV / NLP / 搜广推',
        to: 'Post-training RL / 数据工程 / Research Engineer',
        advantage: '熟悉大规模数据配比、打分模型与 AB 归因，天然适配数据工程与 RLVR 防作弊。',
        plan: '完成 Stanford CS336 + RLHF Book → 跑通 verl GRPO 失败归因实验 → 输出可复现公开作品集。'
      },
      {
        from: '本科生 / 研究生',
        to: '一线 AI Lab 实习 / Research Engineer / 开源核心贡献者',
        advantage: '时间整块、包袱轻，最适合用高密度公开产出（Build in public）替代空洞简历。',
        plan: '完成 2 个硬核公开复现（CS336 手写 / NanoGPT 调优 / vLLM 合并 PR），直投 vLLM Talent Pool 或 Lab 实习。'
      }
    ]
  },

  // ================= MODULE B: 国内外多梯队 AI 岗位与官方直链 =================
  careers: {
    title: 'AI 岗位与官方招聘直链',
    tiers: [
      { id: 'all', label: '全部梯队' },
      { id: 'tier1', label: '前沿一线与大厂' },
      { id: 'tier2', label: '独角兽与明星创业' },
      { id: 'tier3', label: '开源与研究机构' }
    ],
    roleFamilies: [
      {
        id: 'infra-sre',
        name: 'AI Infra 与集群调度',
        domainId: 'infra',
        nodeRefs: ['infra/k8s-sched', 'infra/sre-obs', 'infra/fs-io', 'infra/gw-cn'],
        companyIds: ['openai', 'nvidia', 'xai', 'bytedance', 'alibaba', 'modal'],
        scope: '负责千卡至万卡训推集群网络（IB/RoCE/HCCS）、高性能存储（3FS/Lustre）、K8s/Slurm 拓扑调度与慢卡/SDC 自愈。',
        stack: ['Kubernetes / Kueue / Slurm', 'RDMA / NCCL / HCCL', 'Linux / GPU 驱动 / DCGM', 'Go / C++ / Rust / Python'],
        interviewBar: '直考大规模慢卡定位、集合通信死锁与存储打爆排障；极度欢迎强 K8s/存储/网络背景资深工程师跨界。',
        diff: '海外 Lab 偏小团队扁平自治、专注单一超大集群极限稳定；国内云厂兼顾多租户售卖与国产芯片异构适配。',
        transition: '云原生 K8s、分布式存储、数据库内核与核心网 SRE 最直接切入通道。'
      },
      {
        id: 'inference-kernel',
        name: '推理引擎与底层算子',
        domainId: 'infra',
        nodeRefs: ['infra/inf-nv', 'infra/op-nv', 'infra/kv-tier', 'infra/op-hw-recipe'],
        companyIds: ['nvidia', 'together', 'fireworks', 'baseten', 'huawei', 'vllm'],
        scope: '攻克推理吞吐与延迟极限（TTFT/TPOT/Goodput）：vLLM/SGLang/TRT-LLM/MindIE 调度、PD 分离、量化与 CUDA/Triton/Ascend C 内核。',
        stack: ['CUDA / PTX / Triton / CuTe-DSL / Ascend C', 'vLLM / SGLang / TensorRT-LLM / MindIE', 'FlashAttention / DeepGEMM', 'ncu / nsys / msprof'],
        interviewBar: '现场推导 Roofline 瓶颈、手写 Triton/CUDA 归约或 GEMM 分块、分析推理显存碎片；高质量开源 PR 可直通一线 Offer。',
        diff: '海外聚焦 H100/B200/TPU 硬件光速与自动编译；国内叠加昇腾 CANN 与大 EP 多芯片协同优化需求。',
        transition: 'HPC、编译器（LLVM/MLIR）、图形学引擎与 C++/Rust 系统工程师壁垒最低。'
      },
      {
        id: 'pretrain-sys',
        name: '大规模分布式预训练',
        domainId: 'pretrain',
        nodeRefs: ['pretrain/arch-moe', 'pretrain/par-5d', 'pretrain/ovl-pipe', 'pretrain/prec-fp8'],
        companyIds: ['openai', 'anthropic', 'deepmind', 'deepseek', 'bytedance', 'mistral'],
        scope: '主导基座架构（MoE/MLA/多模态）、5D 并行策略（TP/PP/CP/EP/FSDP2）、FP8 数值稳定与万卡无损断点续训。',
        stack: ['PyTorch / TorchTitan / Megatron-LM / JAX', 'TransformerEngine / DeepEP / DualPipe', 'FSDP2 / MindSpeed', 'Scaling Law & Loss 归因'],
        interviewBar: '手算分布式通信量与显存账本、手写并行核心模块、分析真实 Loss Spike 与 MFU 瓶颈。',
        diff: '全球握有万卡预训练炉子的头部机构高度集中，坑位少而精，极度看重真实操盘或底层源码改造记录。',
        transition: '推理内核工程师向训练侧延伸，或借 CS336 / TorchTitan / Megatron 实战切入。'
      },
      {
        id: 'post-rl',
        name: '后训练与强化学习',
        domainId: 'rl',
        nodeRefs: ['rl/alg-grpo', 'rl/eng-nv', 'rl/async-rl', 'rl/rew-rlvr'],
        companyIds: ['deepseek', 'bytedance', 'kimi', 'zhipu', 'primeintellect', 'anthropic'],
        scope: '驱动模型推理、编码与工具使用跃迁：SFT、大规模全异步 RLVR（GRPO/REINFORCE++）、可验证沙箱环境与 verl/slime 训推一体。',
        stack: ['verl / slime / AReaL / OpenRLHF', 'GRPO / 异步 Rollout', '高并发代码与 Web 沙箱', '防 Reward Hacking 审计'],
        interviewBar: '直击实战痛点：Off-policy 陈旧度治理、长尾轨迹空转消除、防作弊校验器与训推精度对齐。',
        diff: '海外多拆分为 RL 算法/环境研究员与 RL Infra 协作；国内抢人最烈，懂 verl/slime 训推一体的复合人才溢价极高。',
        transition: '搜广推/博弈 RL 算法工程师，或推理 Infra 工程师向上补齐策略优化与环境工程。'
      },
      {
        id: 'agent-harness',
        name: 'Agent 与 Harness 工程',
        domainId: 'harness',
        nodeRefs: ['harness/app-cli', 'harness/ctx-kv', 'harness/sbx-prod', 'harness/mem-sec'],
        companyIds: ['anthropic', 'cursor', 'cognition', 'vercel', 'e2b', 'browseruse'],
        scope: '打造生产级 Coding / Browser / Computer-Use Agent：极简工具循环、KV-Cache 上下文工程、隔离沙箱与防间接注入安全栈。',
        stack: ['Tool-Use / MCP / Prompt Caching', 'Playwright / CDP / Firecracker / Docker', 'Worktree 并发 & Temporal', 'TypeScript / Python / Rust / Go'],
        interviewBar: '淘汰浅层套壳 Demo；重点考察做减法的系统品味、缓存命中优化、沙箱安全攻防与评测驱动迭代。',
        diff: '海外已成独立顶级工程序列（与核心 Infra 齐平）；国内套壳开发饱和，Harness + 后端 + Infra 复合栈最抗周期。',
        transition: '全栈/后端分布式、IDE/DevTools、浏览器自动化与安全工程师的绝佳主场。'
      },
      {
        id: 'rs-vs-re',
        name: 'Research Scientist vs Research Engineer',
        domainId: 'pretrain',
        nodeRefs: ['pretrain/arch-attn', 'rl/goal-reason', 'eval/bm-reason'],
        companyIds: ['openai', 'anthropic', 'deepmind', 'meta', 'ai2', 'shlab'],
        scope: 'RS 聚焦提出新假设与突破算法边界；RE 聚焦在千卡集群与复杂评测上打穿工程天花板，一线 Lab 两者同组高度融合。',
        stack: ['快速实验证伪与 Research Taste', '大规模分布式实验归因', 'AI 辅助极限编程', '公开复现与技术写作'],
        interviewBar: 'Anthropic 明确直招资深 ML Infra 转 RE（不强求先验论文）；GDM 编码面试已全面允许使用 Agent，重筛研究品味与实证力。',
        diff: '海外顶级 Lab 的 RE 与 RS 薪资上限已完全齐平（$380K–$850K）；国内纯算法岗仍重顶会学历，RE 轨重硬核开源战绩。',
        transition: '工程背景开发者优先切入 RE 轨，用公开复现与开源 PR 进入核心研究组。'
      },
      {
        id: 'eval-data',
        name: '评测与数据工程',
        domainId: 'eval',
        nodeRefs: ['eval/fw-eval', 'eval/stat-contam', 'data/etl-dedup', 'data/syn-traj'],
        companyIds: ['anthropic', 'openai', 'databricks', 'huggingface', 'baai', 'zhipu'],
        scope: '构建 PB 级语料清洗配比、防污染动态基准、确定性沙箱验证器、LLM Judge 校准与线上失败轨迹数据飞轮。',
        stack: ['datatrove / Ray Data / Lance', 'Inspect AI / SWE-bench / τ-bench', '配对检验 & Bootstrap CI', '红队安全与防污染审计'],
        interviewBar: '重点考察统计严谨性、低方差终态验证器设计，以及把线上失败日志转化为高信号训练数据的闭环能力。',
        diff: '海外头部 Lab 将 Eval/Safety 独立成高权重核心岗；国内头部基座厂重金投入 Coding/Agent 数据工厂。',
        transition: '数据平台工程师、搜广推评估专家、安全测试与强统计背景算法工程师。'
      }
    ],
    rsReComparison: [
      { dim: '核心产出', rs: '提出新假设与新范式，突破架构/训练/对齐上限', re: '打穿大规模训练、评测与 Agent 系统瓶颈，让想法稳定规模化' },
      { dim: '工程要求', rs: '亲自写核心实验代码，看懂底层训练与采样曲线', re: '生产级分布式系统、Profiling、容错与工具链架构极强' },
      { dim: '先验门槛', rs: '看重顶会代表作、原创问题定义与深厚学术直觉', re: '欢迎资深 ML Infra / 系统工程师跨界，不强求细分论文' },
      { dim: '美国公开基准', rs: 'OpenAI RS/RE 官方范围：$380K–$850K', re: 'Anthropic Staff RE：$500K–$850K，上限与 RS 齐平' }
    ],
    companies: [
      // ==================== TIER 1: 前沿一线与大厂 (19) ====================
      // Overseas 10
      {
        id: 'openai',
        tier: 'tier1',
        region: 'overseas',
        name: 'OpenAI',
        hq: 'Frontier Lab',
        careersUrl: 'https://openai.com/careers/search/',
        roleIds: ['pretrain-sys', 'post-rl', 'inference-kernel', 'agent-harness', 'rs-vs-re', 'eval-data'],
        nodeRefs: ['pretrain/par-5d', 'harness/app-cli', 'infra/inf-nv'],
        tracks: [
          { label: 'Research Scientist / Engineer', url: 'https://openai.com/careers/search/?q=Research' },
          { label: 'Pre/Post-training Systems', url: 'https://openai.com/careers/search/?q=Training' },
          { label: 'Inference & Kernel', url: 'https://openai.com/careers/search/?q=Inference' },
          { label: 'Codex / Agent Systems', url: 'https://openai.com/careers/search/?q=Codex' },
          { label: 'Safety & Evals', url: 'https://openai.com/careers/search/?q=Safety' }
        ],
        stack: 'PyTorch / Triton / 超大规模 K8s / Codex 沙箱 / 异步 RL',
        signal: '公开薪资基准 RS/RE 同轨（$380K–$850K），极度看重高 Agency 与从 0 到 1 扛复杂系统能力。'
      },
      {
        id: 'anthropic',
        tier: 'tier1',
        region: 'overseas',
        name: 'Anthropic',
        hq: 'Frontier Lab',
        careersUrl: 'https://job-boards.greenhouse.io/anthropic',
        roleIds: ['rs-vs-re', 'agent-harness', 'inference-kernel', 'post-rl', 'eval-data'],
        nodeRefs: ['harness/loop-core', 'harness/mem-sec', 'eval/fw-eval'],
        tracks: [
          { label: 'Research Engineer (All)', url: 'https://job-boards.greenhouse.io/anthropic' },
          { label: 'Claude Code & Harness', url: 'https://www.anthropic.com/careers/jobs' },
          { label: 'Inference & Kernel Infra', url: 'https://job-boards.greenhouse.io/anthropic' },
          { label: 'Safeguards & Evals', url: 'https://www.anthropic.com/careers/jobs' }
        ],
        stack: 'Claude Code Harness / 防间接注入安全栈 / TPU+GPU+Trainium / 严格评测',
        signal: '公开直招资深 ML Infra 转 RE（不强求研究履历），Staff RE 公开基准达 $500K–$850K。'
      },
      {
        id: 'deepmind',
        tier: 'tier1',
        region: 'overseas',
        name: 'Google DeepMind',
        hq: 'Frontier Lab',
        careersUrl: 'https://deepmind.google/careers/',
        roleIds: ['rs-vs-re', 'pretrain-sys', 'post-rl', 'eval-data'],
        nodeRefs: ['pretrain/arch-attn', 'rl/goal-reason', 'eval/bm-reason'],
        tracks: [
          { label: 'Research Scientist / Engineer', url: 'https://deepmind.google/careers/' },
          { label: 'Gemini & TPU Scaling', url: 'https://deepmind.google/careers/' },
          { label: 'AGI Safety & Evals', url: 'https://deepmind.google/careers/' },
          { label: 'World Models & Agents', url: 'https://deepmind.google/careers/' }
        ],
        stack: 'JAX / XLA / Pallas / TPU Pod 5D 并行 / 原生多模态训练',
        signal: 'AGI Safety 等团队编码面试已全面允许使用 AI Agent，核心筛查研究品味与独立实证力。'
      },
      {
        id: 'nvidia',
        tier: 'tier1',
        region: 'overseas',
        name: 'NVIDIA',
        hq: '全栈算力与前沿模型底座',
        careersUrl: 'https://jobs.nvidia.com/careers',
        roleIds: ['inference-kernel', 'infra-sre', 'pretrain-sys', 'agent-harness'],
        nodeRefs: ['infra/op-nv', 'infra/gw-nv', 'harness/app-gui'],
        tracks: [
          { label: 'CUDA / CUTLASS Kernel', url: 'https://jobs.nvidia.com/careers?query=CUDA' },
          { label: 'TensorRT-LLM / Dynamo', url: 'https://jobs.nvidia.com/careers?query=TensorRT-LLM' },
          { label: 'Megatron-LM / NeMo', url: 'https://jobs.nvidia.com/careers?query=Megatron' },
          { label: 'NCCL & Cluster Network', url: 'https://jobs.nvidia.com/careers?query=NCCL' }
        ],
        stack: 'CUDA C++ / PTX / NVLink & IB / Dynamo / 前沿模型与开源 CUA（NOCA）',
        signal: '覆盖 GPU 内存层次、集合通信与底层 C++/CUDA 研发；2026 年 12 月公开表态切入前沿模型研发并开源三段隔离 CUA（NVIDIA/NOCA）。'
      },
      {
        id: 'xai',
        tier: 'tier1',
        region: 'overseas',
        name: 'xAI',
        hq: '超大集群 Lab',
        careersUrl: 'https://x.ai/careers',
        roleIds: ['infra-sre', 'pretrain-sys', 'inference-kernel', 'post-rl'],
        nodeRefs: ['pretrain/rel-sre', 'infra/sre-obs', 'pretrain/par-5d'],
        tracks: [
          { label: 'MTS · AI Infra & Cluster', url: 'https://x.ai/careers' },
          { label: 'Pre-training & RL Systems', url: 'https://x.ai/careers' },
          { label: 'CUDA Kernel & Inference', url: 'https://x.ai/careers' },
          { label: 'Coding & Reasoning Agents', url: 'https://x.ai/careers' }
        ],
        stack: 'Grok 5 (1.8T Looped) / 22 万卡 C++ 训练栈 / Rust & C++ / 扁平 MTS 文化',
        signal: '极简扁平，以 Member of Technical Staff 为统一头衔，2026 年末以 SpaceX Super Intelligence 推出 1.8T Looped 受限 Beta Grok 5 Beta。'
      },
      {
        id: 'meta',
        tier: 'tier1',
        region: 'overseas',
        name: 'Meta（FAIR & GenAI）',
        hq: '开源基座与 PyTorch',
        careersUrl: 'https://www.metacareers.com/jobsearch/',
        roleIds: ['pretrain-sys', 'infra-sre', 'post-rl', 'rs-vs-re'],
        nodeRefs: ['pretrain/fw-nv', 'infra/dev-nv', 'pretrain/rel-sre'],
        tracks: [
          { label: 'PyTorch / TorchTitan', url: 'https://www.metacareers.com/jobsearch/?q=PyTorch' },
          { label: 'AI Systems & Cluster Infra', url: 'https://www.metacareers.com/jobsearch/?q=AI%20Infrastructure' },
          { label: 'GenAI Post-training & RL', url: 'https://www.metacareers.com/jobsearch/?q=GenAI' },
          { label: 'FAIR Research', url: 'https://www.metacareers.com/jobsearch/?q=FAIR' }
        ],
        stack: 'PyTorch / FSDP2 / Triton / RoCE 万卡网络 / 开源大模型全栈',
        signal: 'PyTorch 与 GPU MODE 核心阵营，高度看重开源贡献、Profiling 与超大规模稳定性。'
      },
      {
        id: 'databricks',
        tier: 'tier1',
        region: 'overseas',
        name: 'Databricks（Mosaic AI）',
        hq: '数据与企业 AI',
        careersUrl: 'https://www.databricks.com/company/careers/open-positions',
        roleIds: ['eval-data', 'pretrain-sys', 'inference-kernel', 'agent-harness'],
        nodeRefs: ['data/sto-lake', 'data/etl-dedup', 'eval/perf-prod'],
        tracks: [
          { label: 'LLM Training & Inference', url: 'https://www.databricks.com/company/careers/open-positions' },
          { label: 'Agent Bricks & Evals', url: 'https://www.databricks.com/company/careers/open-positions' },
          { label: 'Spark / Photon Data Engine', url: 'https://www.databricks.com/company/careers/open-positions' }
        ],
        stack: '湖仓一体 / 分布式训练 / 推理网关 / 企业级评测微调闭环',
        signal: '数据引擎与模型训推结合最紧密的平台，适合兼具大数据引擎与 LLM 工程背景的复合人才。'
      },
      {
        id: 'cursor',
        tier: 'tier1',
        region: 'overseas',
        name: 'Anysphere（Cursor）',
        hq: 'Coding Agent 标杆',
        careersUrl: 'https://cursor.com/careers',
        roleIds: ['agent-harness', 'inference-kernel', 'post-rl'],
        nodeRefs: ['harness/app-cli', 'harness/ctx-kv', 'harness/orch-multi'],
        tracks: [
          { label: 'Applied ML / Tab & Edit Models', url: 'https://cursor.com/careers' },
          { label: 'Agent Harness & Sandbox', url: 'https://cursor.com/careers' },
          { label: 'Low-Latency Inference', url: 'https://cursor.com/careers' }
        ],
        stack: '低时延自研推理 / 代码库语义索引 / 云端沙箱 Agent / TypeScript & Rust & Python',
        signal: 'Coding Agent 工程与产品标杆，极度看重延迟直觉、开发者工作流洞察与工程品味。'
      },
      {
        id: 'together',
        tier: 'tier1',
        region: 'overseas',
        name: 'Together AI',
        hq: '开源模型云与算子',
        careersUrl: 'https://job-boards.greenhouse.io/togetherai',
        roleIds: ['inference-kernel', 'pretrain-sys', 'infra-sre'],
        nodeRefs: ['infra/op-nv', 'infra/inf-nv', 'pretrain/prec-fuse'],
        tracks: [
          { label: 'GPU Kernel & FlashAttention', url: 'https://job-boards.greenhouse.io/togetherai' },
          { label: 'Inference & Compiler', url: 'https://job-boards.greenhouse.io/togetherai' },
          { label: 'Distributed Cloud Infra', url: 'https://job-boards.greenhouse.io/togetherai' }
        ],
        stack: 'FlashAttention / QuACK / Together Compiler / CUDA & Triton / GPU 云',
        signal: 'Tri Dao 与 Percy Liang 联合创立，算子光速优化与自动编译闭环处于全球最前沿。'
      },
      {
        id: 'anyscale',
        tier: 'tier1',
        region: 'overseas',
        name: 'Anyscale（Ray）',
        hq: '分布式计算底座',
        careersUrl: 'https://jobs.ashbyhq.com/anyscale',
        roleIds: ['infra-sre', 'post-rl', 'eval-data'],
        nodeRefs: ['rl/eng-nv', 'data/etl-dedup', 'infra/k8s-sched'],
        tracks: [
          { label: 'Ray Core / Data / Serve', url: 'https://jobs.ashbyhq.com/anyscale' },
          { label: 'LLM & RL Orchestration', url: 'https://jobs.ashbyhq.com/anyscale' },
          { label: 'Multi-Tenant K8s Infra', url: 'https://jobs.ashbyhq.com/anyscale' }
        ],
        stack: 'Ray / C++ & Python / Kubernetes / 弹性算力调度与数据流',
        signal: 'verl / OpenRLHF 等主流 RL 框架底层均依托 Ray，深耕分布式运行时的首选阵地。'
      },

      // Domestic 9 (ZERO product homepages — 100% official recruitment portals!)
      {
        id: 'deepseek',
        tier: 'tier1',
        region: 'domestic',
        name: 'DeepSeek（深度求索）',
        hq: '底层系统与基座 Lab',
        careersUrl: 'https://app.mokahr.com/social-recruitment/high-flyer/140576',
        roleIds: ['pretrain-sys', 'inference-kernel', 'post-rl', 'infra-sre'],
        nodeRefs: ['infra/trn-ds', 'pretrain/ovl-pipe', 'rl/alg-grpo'],
        tracks: [
          { label: '深度学习研究员（AGI / RL）', url: 'https://app.mokahr.com/social-recruitment/high-flyer/140576' },
          { label: '核心系统研发（训练 / 推理 / 3FS）', url: 'https://app.mokahr.com/social-recruitment/high-flyer/140576' },
          { label: '底层内核与异构芯片适配', url: 'https://app.mokahr.com/social-recruitment/high-flyer/140576' },
          { label: 'Agent 平台与全栈研发', url: 'https://app.mokahr.com/social-recruitment/high-flyer/140576' }
        ],
        stack: 'MLA / MoE / DeepEP / DeepGEMM / DualPipe / 3FS / PTX 级调优',
        signal: '托管于幻方官方 Moka 招聘门户，不唯资历直看第一性原理与硬核 Coding 实力。'
      },
      {
        id: 'bytedance',
        tier: 'tier1',
        region: 'domestic',
        name: '字节跳动（Seed / 火山引擎）',
        hq: '超大算力与云底座',
        careersUrl: 'https://jobs.bytedance.com/experienced/position?keywords=Seed',
        roleIds: ['post-rl', 'pretrain-sys', 'infra-sre', 'inference-kernel'],
        nodeRefs: ['rl/eng-nv', 'infra/trn-nv', 'infra/k8s-sched'],
        tracks: [
          { label: 'Seed 基础模型与多模态', url: 'https://jobs.bytedance.com/experienced/position?keywords=Seed' },
          { label: 'Post-training RL & verl', url: 'https://jobs.bytedance.com/experienced/position?keywords=RL' },
          { label: '火山引擎 AI Infra / 推理', url: 'https://jobs.bytedance.com/experienced/position?keywords=AI%20Infra' },
          { label: 'Top Seed 校招/实习', url: 'https://jobs.bytedance.com/campus/position?keywords=Seed' }
        ],
        stack: 'verl / MegaScale / VeOmni / 大规模异步 RL / 云原生 GPU 平台',
        signal: '国内算力投入与开源系统产出最密集阵营，开源 verl 已成行业 RL 事实标准之一。'
      },
      {
        id: 'alibaba',
        tier: 'tier1',
        region: 'domestic',
        name: '阿里巴巴（通义千问 / 阿里云 PAI）',
        hq: '开源基座与云 Infra',
        careersUrl: 'https://talent.alibaba.com/',
        roleIds: ['pretrain-sys', 'inference-kernel', 'infra-sre', 'agent-harness'],
        nodeRefs: ['infra/inf-nv', 'pretrain/arch-moe', 'infra/gw-cn'],
        tracks: [
          { label: '通义千问基座 / Coding 模型', url: 'https://talent.alibaba.com/off-campus/position-list?lang=zh&keywords=%E9%80%9A%E4%B9%89' },
          { label: '阿里云 PAI 训推引擎', url: 'https://talent.alibaba.com/off-campus/position-list?lang=zh&keywords=PAI' },
          { label: '云原生 GPU 调度与推理', url: 'https://talent.alibaba.com/off-campus/position-list?lang=zh&keywords=AI%20Infra' }
        ],
        stack: 'Qwen4 / Qwen-Image-3.5 & Audio-4-TTS / vLLM & SGLang 共建 / PAI-Megatron',
        signal: 'vLLM 官方点名的核心生产采用与贡献方，2026 年底多模态图像与双英文语音榜持续刷新上限。'
      },
      {
        id: 'tencent',
        tier: 'tier1',
        region: 'domestic',
        name: '腾讯（混元 / 腾讯云 Infra）',
        hq: '全模态与高并发推理',
        careersUrl: 'https://careers.tencent.com/',
        roleIds: ['pretrain-sys', 'inference-kernel', 'infra-sre', 'agent-harness'],
        nodeRefs: ['infra/inf-nv', 'infra/gw-cn', 'harness/app-plat'],
        tracks: [
          { label: '混元基础模型与多模态', url: 'https://careers.tencent.com/search.html?keyword=%E6%B7%B7%E5%85%83' },
          { label: '大模型训推加速框架', url: 'https://careers.tencent.com/search.html?keyword=%E6%8E%A8%E7%90%86%E5%BC%95%E6%93%8E' },
          { label: '腾讯云算力网络与容器', url: 'https://careers.tencent.com/search.html?keyword=AI%20Infra' }
        ],
        stack: 'MoE 大规模训练 / 高并发低时延推理 / vLLM 生产共建 / 业务级 Agent',
        signal: '兼具万卡系统攻坚与十亿级真实产品场景（微信/代码/内容）的高并发流量考验。'
      },
      {
        id: 'huawei',
        tier: 'tier1',
        region: 'domestic',
        name: '华为昇腾（Ascend / CANN）',
        hq: '国产全栈算力生态',
        careersUrl: 'https://career.huawei.com/',
        roleIds: ['inference-kernel', 'infra-sre', 'pretrain-sys'],
        nodeRefs: ['infra/hw-hw', 'infra/op-hw-core', 'infra/inf-hw-os'],
        tracks: [
          { label: 'CANN 算子（Ascend C）与编译', url: 'https://career.huawei.com/' },
          { label: 'vllm-ascend / MindIE 推理', url: 'https://career.huawei.com/' },
          { label: 'MindSpeed 训练与 HCCL 通信', url: 'https://career.huawei.com/' },
          { label: 'CloudMatrix 384 超节点架构', url: 'https://career.huawei.com/' }
        ],
        stack: '昇腾 NPU / CANN / Ascend C / HCCL / MindSpeed-LLM / vllm-ascend / MindIE',
        signal: '国产算力与 DeepSeek 昇腾适配主战场，急缺兼懂 CUDA/vLLM 与 CANN/Ascend C 的双栈工程师。'
      },
      {
        id: 'zhipu',
        tier: 'tier1',
        region: 'domestic',
        name: '智谱 AI（Zhipu / GLM）',
        hq: '基座与 slime/Agent',
        careersUrl: 'https://zhipu-ai.jobs.feishu.cn/',
        roleIds: ['post-rl', 'pretrain-sys', 'agent-harness', 'eval-data'],
        nodeRefs: ['rl/eng-nv', 'harness/app-gui', 'eval/bm-gui'],
        tracks: [
          { label: 'GLM 预训练与长程推理', url: 'https://zhipu-ai.jobs.feishu.cn/' },
          { label: 'Post-training RL & slime', url: 'https://zhipu-ai.jobs.feishu.cn/' },
          { label: 'AutoGLM（GUI / Browser Agent）', url: 'https://zhipu-ai.jobs.feishu.cn/' },
          { label: '校招与实习通道', url: 'https://lslfd0slxc.jobs.feishu.cn/zhipucampus' }
        ],
        stack: 'GLM-5.4 Loop Transformer 开源权重 / slime 高性能 RL 框架 / AutoGLM GUI Agent',
        signal: '官方飞书招聘门户直投，2026 年底开源首个 Loop Transformer 旗舰 GLM-5.4 并在 slime 与 GUI Agent 持续高频产出。'
      },
      {
        id: 'kimi',
        tier: 'tier1',
        region: 'domestic',
        name: '月之暗面（Moonshot / Kimi）',
        hq: '长上下文与 Mooncake',
        careersUrl: 'https://careers.kimi.com/',
        roleIds: ['post-rl', 'inference-kernel', 'pretrain-sys', 'agent-harness'],
        nodeRefs: ['infra/kv-tier', 'rl/async-rl', 'harness/ctx-kv'],
        tracks: [
          { label: 'Kimi K 系列基座与长上下文', url: 'https://careers.kimi.com/' },
          { label: 'Mooncake KV-Cache 与推理', url: 'https://careers.kimi.com/' },
          { label: 'RL Scaling & Coding Agent', url: 'https://careers.kimi.com/' }
        ],
        stack: 'Kimi K3.2 Flash (1M ctx · 计划开放 API/权重) / Mooncake PD 分离 / Checkpoint Engine / 大规模 RL',
        signal: '独立官方招聘站 careers.kimi.com；Mooncake PD 分离设计与 K3.2 Flash 公布的 $0.006/1M 缓存定价突出长上下文推理成本控制。'
      },
      {
        id: 'minimax',
        tier: 'tier1',
        region: 'domestic',
        name: 'MiniMax',
        hq: '线性注意力与全模态',
        careersUrl: 'https://minimax.jobs.feishu.cn/',
        roleIds: ['pretrain-sys', 'inference-kernel', 'agent-harness'],
        nodeRefs: ['pretrain/arch-attn', 'infra/inf-nv', 'harness/app-plat'],
        tracks: [
          { label: 'Hybrid Linear Attention / MoE', url: 'https://minimax.jobs.feishu.cn/' },
          { label: '全模态低时延流式推理', url: 'https://minimax.jobs.feishu.cn/' },
          { label: 'Agent 基础设施与全球化产品', url: 'https://minimax.jobs.feishu.cn/' }
        ],
        stack: 'MiniMax M4 (2.74T/66B MoE · MSA2 & MFlashKV) / 流式多模态推理 / 高并发服务',
        signal: '官方飞书招聘门户直投，M4 在 GB300 NVL72 960 并发与 SGLang 174.6K tok/s/GPU 展现高并发 KV 压缩工程壁垒。'
      },
      {
        id: 'stepfun',
        tier: 'tier1',
        region: 'domestic',
        name: '阶跃星辰（StepFun）',
        hq: '多模态与训推协同',
        careersUrl: 'https://app.mokahr.com/campus-recruitment/step/141903#/jobs',
        roleIds: ['pretrain-sys', 'inference-kernel', 'agent-harness'],
        nodeRefs: ['infra/inf-nv', 'pretrain/arch-moe', 'harness/app-gui'],
        tracks: [
          { label: '多模态统一基座研究', url: 'https://app.mokahr.com/campus-recruitment/step/141903#/jobs' },
          { label: 'AFD 推理架构与软硬协同', url: 'https://app.mokahr.com/campus-recruitment/step/141903#/jobs' },
          { label: 'StepStar 顶尖人才与实习', url: 'https://app.mokahr.com/campus-recruitment/step/94905#/' }
        ],
        stack: 'AFD（Attention-FFN 分离）/ 多芯片推理协同 / 多模态预训练 / 端云 Agent',
        signal: '官方 Moka 招聘门户直投（社招/专项/StepStar 实习），核心团队系统底层功底极扎实。'
      },

      // ==================== TIER 2: 高成长独角兽与明星创业 (18) ====================
      // Overseas 12 (ALL HTTP 200 verified!)
      {
        id: 'huggingface',
        tier: 'tier2',
        region: 'overseas',
        name: 'Hugging Face',
        hq: '开源模型与数据枢纽',
        careersUrl: 'https://apply.workable.com/huggingface/',
        roleIds: ['eval-data', 'pretrain-sys', 'post-rl'],
        nodeRefs: ['data/etl-dedup', 'rl/alg-sft', 'pretrain/fw-nv'],
        tracks: [
          { label: 'Transformers / TRL / Nanotron', url: 'https://apply.workable.com/huggingface/' },
          { label: 'Datasets & datatrove', url: 'https://apply.workable.com/huggingface/' },
          { label: 'Open-Source ML Research', url: 'https://apply.workable.com/huggingface/' }
        ],
        stack: 'Transformers / TRL / datatrove / FineWeb / TGI / 远程开源文化',
        signal: '官方 Workable 实时职位板，开源贡献履历权重极高，支持全球远程协作。'
      },
      {
        id: 'mistral',
        tier: 'tier2',
        region: 'overseas',
        name: 'Mistral AI',
        hq: '欧洲前沿开源 Lab',
        careersUrl: 'https://mistral.ai/careers/',
        roleIds: ['pretrain-sys', 'inference-kernel', 'post-rl', 'agent-harness'],
        nodeRefs: ['pretrain/arch-moe', 'infra/inf-nv', 'harness/app-cli'],
        tracks: [
          { label: 'Foundation Models & MoE', url: 'https://mistral.ai/careers/' },
          { label: 'Inference & Distributed Infra', url: 'https://mistral.ai/careers/' },
          { label: 'Applied AI & Coding Agents', url: 'https://mistral.ai/careers/' }
        ],
        stack: '高效率 MoE / Mistral Discovery 科研 AI / vLLM 深度协作 / 分布式训练',
        signal: '极精干高密度研究工程团队，效率导向，2026 年底同步布局面向科研人员的 Mistral Discovery。'
      },
      {
        id: 'perplexity',
        tier: 'tier2',
        region: 'overseas',
        name: 'Perplexity',
        hq: 'AI 搜索与低时延推理',
        careersUrl: 'https://jobs.ashbyhq.com/perplexity',
        roleIds: ['inference-kernel', 'agent-harness', 'post-rl', 'infra-sre'],
        nodeRefs: ['infra/gw-cn', 'harness/ctx-comp', 'eval/perf-serv'],
        tracks: [
          { label: 'Search & Retrieval Ranking', url: 'https://jobs.ashbyhq.com/perplexity' },
          { label: 'Inference Optimization', url: 'https://jobs.ashbyhq.com/perplexity' },
          { label: 'Deep Research Agent', url: 'https://jobs.ashbyhq.com/perplexity' }
        ],
        stack: '大规模实时检索 / 自研微调与推理集群 / Deep Research 多步 Agent',
        signal: '官方 Ashby 招聘板实时开放，高并发搜索推理与后训练工程岗位密集。'
      },
      {
        id: 'fireworks',
        tier: 'tier2',
        region: 'overseas',
        name: 'Fireworks AI',
        hq: '极致推理引擎云',
        careersUrl: 'https://jobs.ashbyhq.com/fireworks',
        roleIds: ['inference-kernel', 'infra-sre', 'post-rl'],
        nodeRefs: ['infra/inf-nv', 'infra/op-nv', 'eval/perf-serv'],
        tracks: [
          { label: 'FireAttention & CUDA Kernel', url: 'https://jobs.ashbyhq.com/fireworks' },
          { label: 'Inference Serving Platform', url: 'https://jobs.ashbyhq.com/fireworks' },
          { label: 'Reinforcement Fine-Tuning', url: 'https://jobs.ashbyhq.com/fireworks' }
        ],
        stack: 'FireAttention / FP8-FP4 量化推理 / 低时延多模型 Serverless GPU 云',
        signal: 'PyTorch 创始核心成员创立，官方 Ashby 职位板常年招募算子与推理系统工程师。'
      },
      {
        id: 'modal',
        tier: 'tier2',
        region: 'overseas',
        name: 'Modal',
        hq: 'Serverless GPU 云',
        careersUrl: 'https://jobs.ashbyhq.com/modal',
        roleIds: ['infra-sre', 'agent-harness'],
        nodeRefs: ['infra/sandbox-pool', 'infra/k8s-sched', 'harness/sbx-prod'],
        tracks: [
          { label: 'Distributed Systems & Rust Runtime', url: 'https://jobs.ashbyhq.com/modal' },
          { label: 'Sub-second Container & GPU Cloud', url: 'https://jobs.ashbyhq.com/modal' },
          { label: 'Forward-Deployed / Infra Eng', url: 'https://jobs.ashbyhq.com/modal' }
        ],
        stack: 'Rust 自定义容器运行时 / 秒级冷启动 GPU 调度 / Agent 沙箱云',
        signal: '官方 Ashby 招聘板，全球顶级 Rust/分布式系统与 Serverless 沙箱工程团队。'
      },
      {
        id: 'baseten',
        tier: 'tier2',
        region: 'overseas',
        name: 'Baseten',
        hq: '生产级模型推理平台',
        careersUrl: 'https://jobs.ashbyhq.com/baseten',
        roleIds: ['inference-kernel', 'infra-sre'],
        nodeRefs: ['infra/inf-nv', 'infra/gw-nv', 'eval/perf-serv'],
        tracks: [
          { label: 'TensorRT-LLM / Dedicated Inference', url: 'https://jobs.ashbyhq.com/baseten' },
          { label: 'Core Platform & GPU SRE', url: 'https://jobs.ashbyhq.com/baseten' },
          { label: 'Forward-Deployed ML Engineer', url: 'https://jobs.ashbyhq.com/baseten' }
        ],
        stack: 'Truss / TensorRT-LLM / SGLang / 多云 GPU 自动扩缩容',
        signal: '官方 Ashby 职位板直投，服务 Cursor/Patreon 等高流量客户的推理 Infra 独角兽。'
      },
      {
        id: 'cognition',
        tier: 'tier2',
        region: 'overseas',
        name: 'Cognition（Devin）',
        hq: '自治软件工程 Agent',
        careersUrl: 'https://jobs.ashbyhq.com/cognition',
        roleIds: ['agent-harness', 'post-rl', 'eval-data'],
        nodeRefs: ['harness/app-plat', 'harness/orch-dur', 'eval/bm-swe'],
        tracks: [
          { label: 'Core Agent Infrastructure', url: 'https://jobs.ashbyhq.com/cognition' },
          { label: 'Applied AI & Coding RL', url: 'https://jobs.ashbyhq.com/cognition' },
          { label: 'Forward-Deployed Engineer', url: 'https://jobs.ashbyhq.com/cognition' }
        ],
        stack: '长程异步 Coding Agent / 持久化沙箱状态机 / 代码仓库上下文工程',
        signal: '官方 Ashby 职位板，Devin 与 Windsurf 背后团队，极重算法竞赛级编码与系统落地力。'
      },
      {
        id: 'sierra',
        tier: 'tier2',
        region: 'overseas',
        name: 'Sierra',
        hq: '企业级对话 Agent',
        careersUrl: 'https://jobs.ashbyhq.com/sierra',
        roleIds: ['agent-harness', 'eval-data', 'inference-kernel'],
        nodeRefs: ['eval/bm-tool', 'harness/loop-guard', 'harness/obs-trace'],
        tracks: [
          { label: 'Agent Engineering & Runtime', url: 'https://jobs.ashbyhq.com/sierra' },
          { label: 'Inference & Platform Infra', url: 'https://jobs.ashbyhq.com/sierra' },
          { label: 'Agent Evals & Guardrails', url: 'https://jobs.ashbyhq.com/sierra' }
        ],
        stack: 'τ-bench 开源作者团队 / 确定性业务规则护栏 / 高可靠企业 Agent 平台',
        signal: 'Bret Taylor 联合创立，官方 Ashby 职位板开放大量 Agent 系统与评测岗位。'
      },
      {
        id: 'vercel',
        tier: 'tier2',
        region: 'overseas',
        name: 'Vercel（AI SDK / v0）',
        hq: '前端云与 AI SDK',
        careersUrl: 'https://vercel.com/careers',
        roleIds: ['agent-harness', 'infra-sre'],
        nodeRefs: ['harness/pro-mcp', 'harness/app-plat', 'harness/sbx-prod'],
        tracks: [
          { label: 'AI SDK & Agent Runtime', url: 'https://vercel.com/careers' },
          { label: 'v0 Applied AI & Evals', url: 'https://vercel.com/careers' },
          { label: 'Edge & Sandbox Infrastructure', url: 'https://vercel.com/careers' }
        ],
        stack: 'TypeScript / Vercel AI SDK / Fluid Compute / v0 生成式前端运行时',
        signal: '前端/全栈工程师切入生产级 AI Agent Runtime 与开发者工具链的顶级标杆。'
      },
      {
        id: 'e2b',
        tier: 'tier2',
        region: 'overseas',
        name: 'E2B',
        hq: 'Agent 云端微虚拟机',
        careersUrl: 'https://jobs.ashbyhq.com/e2b',
        roleIds: ['agent-harness', 'infra-sre'],
        nodeRefs: ['harness/sbx-prod', 'infra/sandbox-pool', 'rl/sbx-roll'],
        tracks: [
          { label: 'Firecracker / Systems Infra', url: 'https://jobs.ashbyhq.com/e2b' },
          { label: 'Sandbox Platform Engineering', url: 'https://jobs.ashbyhq.com/e2b' },
          { label: 'Developer Relations & SDK', url: 'https://jobs.ashbyhq.com/e2b' }
        ],
        stack: 'Firecracker MicroVM / Go & Rust / 毫秒级快照恢复 / 开源 Agent 沙箱',
        signal: '官方 Ashby 招聘板，代码执行与 RL 环境沙箱赛道的明星开源基础设施公司。'
      },
      {
        id: 'browseruse',
        tier: 'tier2',
        region: 'overseas',
        name: 'Browser Use',
        hq: 'Web Agent 开源运行时',
        careersUrl: 'https://www.ycombinator.com/companies/browser-use/jobs',
        roleIds: ['agent-harness', 'eval-data'],
        nodeRefs: ['harness/app-gui', 'harness/sbx-prod', 'eval/bm-gui'],
        tracks: [
          { label: 'Browser Runtime & CDP Infra', url: 'https://www.ycombinator.com/companies/browser-use/jobs' },
          { label: 'Web Agent & Vision Models', url: 'https://browser-use.com/careers' },
          { label: 'Founding / Forward-Deployed Eng', url: 'https://www.ycombinator.com/companies/browser-use/jobs' }
        ],
        stack: 'Playwright / CDP / 高密度浏览器池 / 多模态 DOM-视觉 Web Agent',
        signal: 'YC 官方岗位直投，高强度小团队，专注攻克真实网页执行可靠性与浏览器基础设施。'
      },
      {
        id: 'primeintellect',
        tier: 'tier2',
        region: 'overseas',
        name: 'Prime Intellect',
        hq: '开源异步 RL 与算力网',
        careersUrl: 'https://jobs.ashbyhq.com/primeintellect',
        roleIds: ['post-rl', 'pretrain-sys', 'infra-sre'],
        nodeRefs: ['rl/async-rl', 'rl/rew-rlvr', 'pretrain/ovl-comm'],
        tracks: [
          { label: 'Distributed Training & Async RL', url: 'https://jobs.ashbyhq.com/primeintellect' },
          { label: 'Verifiable Environments Hub', url: 'https://jobs.ashbyhq.com/primeintellect' },
          { label: 'Inference & Compute Platform', url: 'https://jobs.ashbyhq.com/primeintellect' }
        ],
        stack: 'prime-rl / 去中心化分布式训练 / 可验证 RL 环境生态 / PyTorch',
        signal: '官方 Ashby 职位板，开源大规模异步 RL 与去中心化训练赛道的明星新锐。'
      },

      // Domestic 6 (ZERO product homepages — 100% official recruitment portals!)
      {
        id: 'xiaomi',
        tier: 'tier2',
        region: 'domestic',
        name: '小米（MiMo 大模型）',
        hq: '开源推理与端云协同',
        careersUrl: 'https://hr.xiaomi.com/',
        roleIds: ['post-rl', 'pretrain-sys', 'inference-kernel'],
        nodeRefs: ['rl/async-rl', 'infra/inf-nv', 'pretrain/arch-moe'],
        tracks: [
          { label: 'MiMo 预训练与全异步 RL', url: 'https://hr.xiaomi.com/' },
          { label: '端侧多模态与推理加速', url: 'https://hr.xiaomi.com/' },
          { label: 'AI 集群基础设施与算子', url: 'https://hr.xiaomi.com/' }
        ],
        stack: 'MiMo 开源推理模型 / 大规模全异步 RL / 端云协同推理 / 车机与手机生态',
        signal: '官方招聘门户 hr.xiaomi.com，MiMo 团队高密度招募全异步 RL 与基座系统人才。'
      },
      {
        id: 'meituan',
        tier: 'tier2',
        region: 'domestic',
        name: '美团（LongCat 大模型）',
        hq: '自研基座与本地生活 Agent',
        careersUrl: 'https://zhaopin.meituan.com/',
        roleIds: ['pretrain-sys', 'inference-kernel', 'agent-harness'],
        nodeRefs: ['infra/inf-nv', 'harness/app-plat', 'eval/perf-prod'],
        tracks: [
          { label: 'LongCat 大模型预训练/后训练', url: 'https://zhaopin.meituan.com/' },
          { label: '高并发推理引擎与 AI Infra', url: 'https://zhaopin.meituan.com/' },
          { label: '交易与工具调用 Agent 工程', url: 'https://zhaopin.meituan.com/' }
        ],
        stack: 'LongCat 基座模型 / 超高 QPS 推理服务 / 交易闭环工具调用 Agent',
        signal: '官方招聘门户 zhaopin.meituan.com，兼具基座自研与高并发真实商业场景压测。'
      },
      {
        id: 'xiaohongshu',
        tier: 'tier2',
        region: 'domestic',
        name: '小红书 AI（hi lab）',
        hq: '多模态内容与搜索大模型',
        careersUrl: 'https://job.xiaohongshu.com/',
        roleIds: ['post-rl', 'eval-data', 'agent-harness'],
        nodeRefs: ['data/syn-rew', 'rl/alg-grpo', 'harness/ctx-comp'],
        tracks: [
          { label: 'hi lab 多模态理解与生成', url: 'https://job.xiaohongshu.com/' },
          { label: 'AI 搜索与推荐大模型 RL', url: 'https://job.xiaohongshu.com/' },
          { label: '大模型推理与数据平台', url: 'https://job.xiaohongshu.com/' }
        ],
        stack: '图文视频多模态预训练 / AI 搜索 RAG 与 RL / 海量真实社区交互数据',
        signal: '官方招聘门户 job.xiaohongshu.com，多模态内容理解与 AI 搜索落地节奏极快。'
      },
      {
        id: 'siliconflow',
        tier: 'tier2',
        region: 'domestic',
        name: '硅基流动（SiliconFlow）',
        hq: '推理加速与模型云',
        careersUrl: 'https://siliconflow.jobs.feishu.cn/',
        roleIds: ['inference-kernel', 'infra-sre'],
        nodeRefs: ['infra/inf-nv', 'infra/gw-cn', 'infra/op-nv'],
        tracks: [
          { label: '大模型推理引擎与算子优化', url: 'https://siliconflow.jobs.feishu.cn/' },
          { label: '异构多芯片云端调度', url: 'https://siliconflow.jobs.feishu.cn/' },
          { label: '高并发模型 API 网关', url: 'https://siliconflow.jobs.feishu.cn/' }
        ],
        stack: 'OneDiff / 高吞吐推理加速引擎 / 多芯片云端调度 / 开放 API 平台',
        signal: '官方飞书招聘门户直投，国内头部 AI Infra 创业团队，推理优化岗位高度聚焦。'
      },
      {
        id: 'infinigence',
        tier: 'tier2',
        region: 'domestic',
        name: '无问芯穹（Infinigence）',
        hq: '异构算力与软硬协同',
        careersUrl: 'https://infinigence.jobs.feishu.cn/',
        roleIds: ['inference-kernel', 'infra-sre', 'pretrain-sys'],
        nodeRefs: ['infra/op-hw-core', 'infra/dev-hw', 'infra/k8s-sched'],
        tracks: [
          { label: '多芯片异构编译与算子', url: 'https://infinigence.jobs.feishu.cn/' },
          { label: '异构集群分布式训推调度', url: 'https://infinigence.jobs.feishu.cn/' },
          { label: '低比特量化与端侧部署', url: 'https://infinigence.jobs.feishu.cn/' }
        ],
        stack: 'M 模型 × N 芯片软硬协同 / 异构通信与编译器 / 端云算力调度',
        signal: '清华电子系孵化，官方飞书招聘门户直投，专注异构芯片编译与训推协同。'
      },
      {
        id: 'modelbest',
        tier: 'tier2',
        region: 'domestic',
        name: '面壁智能（ModelBest）',
        hq: '高密度端侧与高效基座',
        careersUrl: 'https://modelbest.jobs.feishu.cn/',
        roleIds: ['pretrain-sys', 'inference-kernel', 'post-rl'],
        nodeRefs: ['pretrain/arch-attn', 'data/mix-ratio', 'infra/inf-nv'],
        tracks: [
          { label: 'MiniCPM 高效基座与多模态', url: 'https://modelbest.jobs.feishu.cn/' },
          { label: '端侧推理与低精度量化', url: 'https://modelbest.jobs.feishu.cn/' },
          { label: '预训练数据与 Agent RL', url: 'https://modelbest.jobs.feishu.cn/' }
        ],
        stack: 'MiniCPM 高知识密度架构 / 端侧多模态推理 / CPM Scaling Law 研究',
        signal: '清华系明星大模型企业，官方飞书招聘门户常年开放基座算法、端侧推理与 Infra 岗。'
      },

      // ==================== TIER 3: 开源直通车与研究机构 (5) ====================
      {
        id: 'vllm',
        tier: 'tier3',
        region: 'overseas',
        name: 'vLLM Talent Pool',
        hq: '开源 PR 直推内推池',
        careersUrl: 'https://vllm.ai/contact',
        roleIds: ['inference-kernel', 'infra-sre', 'post-rl'],
        nodeRefs: ['infra/inf-nv', 'infra/inf-hw-os', 'infra/kv-tier'],
        tracks: [
          { label: 'vLLM 核心贡献者直推（talentpool@vllm.ai）', url: 'https://vllm.ai/contact' },
          { label: 'vLLM GitHub Issues & PRs', url: 'https://github.com/vllm-project/vllm/issues' },
          { label: 'vLLM Ascend 生态贡献', url: 'https://github.com/vllm-project/vllm-ascend' }
        ],
        stack: 'vLLM / PagedAttention / vime / 全球一线 Lab 与云厂联合内推网络',
        signal: '无学历滤镜的高杠杆破局通道：提交高质量合并 PR 后由官方团队直推一线 Lab 与云厂。'
      },
      {
        id: 'ai2',
        tier: 'tier3',
        region: 'overseas',
        name: 'Ai2（Allen Institute for AI）',
        hq: '全开源前沿研究院',
        careersUrl: 'https://allenai.org/careers',
        roleIds: ['rs-vs-re', 'pretrain-sys', 'eval-data', 'post-rl'],
        nodeRefs: ['data/etl-dedup', 'pretrain/fw-nv', 'rl/alg-sft'],
        tracks: [
          { label: 'OLMo 全开源预训练与后训练', url: 'https://allenai.org/careers' },
          { label: 'Dolma 开放数据工程', url: 'https://allenai.org/careers' },
          { label: 'Research Engineer & Scientist', url: 'https://allenai.org/careers' }
        ],
        stack: 'OLMo / Dolma / Tülu / 全栈代码、数据与权重完全开源',
        signal: '西雅图顶级非营利 AI 研究院，数据/代码/论文全透明公开，极适合学术与工程并重人才。'
      },
      {
        id: 'yc',
        tier: 'tier3',
        region: 'overseas',
        name: 'YC Jobs（Work at a Startup）',
        hq: 'AI 创业公司官方直投',
        careersUrl: 'https://www.ycombinator.com/jobs',
        roleIds: ['agent-harness', 'infra-sre', 'inference-kernel', 'eval-data'],
        nodeRefs: ['harness/loop-core', 'harness/sbx-prod', 'eval/fw-eval'],
        tracks: [
          { label: 'YC AI Founding Engineer', url: 'https://www.ycombinator.com/jobs/role/software-engineer' },
          { label: 'YC Machine Learning / AI', url: 'https://www.ycombinator.com/jobs/role/machine-learning' },
          { label: 'YC Infrastructure & Systems', url: 'https://www.ycombinator.com/jobs/role/infrastructure' }
        ],
        stack: '直连数百家 YC AI 创业公司创始人 / Founding Engineer / 远程与湾区机会',
        signal: '跳过大厂冗长流程直面创始人，适合高 Agency 工程师切入早期高成长 AI 团队。'
      },
      {
        id: 'shlab',
        tier: 'tier3',
        region: 'domestic',
        name: '上海人工智能实验室（Shanghai AI Lab）',
        hq: '国家级前沿实验室',
        careersUrl: 'https://hr.pjlab.org.cn/',
        roleIds: ['rs-vs-re', 'pretrain-sys', 'eval-data', 'inference-kernel'],
        nodeRefs: ['eval/fw-eval', 'pretrain/fw-nv', 'data/etl-parse'],
        tracks: [
          { label: '官方人才招聘门户（社招/青年学者）', url: 'https://hr.pjlab.org.cn/' },
          { label: '浦江实验室 Moka 社招通道', url: 'https://app.mokahr.com/social-recruitment/pjlab' },
          { label: '校招与实习生网申通道', url: 'https://app.mokahr.com/campus_apply/pjlab' }
        ],
        stack: '书生·浦语 InternLM / OpenCompass 评测 / LMDeploy 推理 / AI for Science',
        signal: '国内顶会论文与开源体系（InternLM / OpenCompass / LMDeploy）双强，硕博与联培极友好。'
      },
      {
        id: 'baai',
        tier: 'tier3',
        region: 'domestic',
        name: '智源研究院（BAAI）',
        hq: '开源生态与多模态研究院',
        careersUrl: 'https://app.mokahr.com/campus-recruitment/baai/42174#/',
        roleIds: ['rs-vs-re', 'eval-data', 'pretrain-sys', 'inference-kernel'],
        nodeRefs: ['data/fmt-lance', 'eval/bm-reason', 'infra/op-hw-core'],
        tracks: [
          { label: '智源 Moka 官方网申与智星计划', url: 'https://app.mokahr.com/campus-recruitment/baai/42174#/' },
          { label: 'FlagOpen / FlagGems 异构算子', url: 'https://app.mokahr.com/campus-recruitment/baai/42174#/' },
          { label: '多模态 / 具身 / 评测研究', url: 'https://app.mokahr.com/campus-recruitment/baai/42174#/' }
        ],
        stack: 'FlagOpen / FlagGems 跨芯片算子 / BGE 向量检索 / Emu 多模态与具身智能',
        signal: '官方 Moka 招聘门户直投，开源氛围浓厚，在校生与研究型工程师高杠杆跳板。'
      }
    ],
    sourcesLedger: [
      { label: 'Stanford CS336 · Language Models from Scratch', url: 'https://stanford-cs336.github.io/' },
      { label: 'CMU 10-414 · Deep Learning Systems', url: 'https://dlsyscourse.org/' },
      { label: 'MIT 6.5940 · Efficient Deep Learning', url: 'https://hanlab.mit.edu/courses/2024-fall-65940' },
      { label: 'Google DeepMind · How to Scale Your Model', url: 'https://jax-ml.github.io/scaling-book/' },
      { label: 'Hugging Face · The Ultra-Scale Playbook', url: 'https://huggingface.co/spaces/nanotron/ultrascale-playbook' },
      { label: 'Nathan Lambert · RLHF Book', url: 'https://rlhfbook.com/' },
      { label: 'Anthropic Engineering · Agents & Evals', url: 'https://www.anthropic.com/engineering' },
      { label: 'Andrej Karpathy · Agency > Intelligence', url: 'https://x.com/karpathy/status/1894099637218545984' },
      { label: 'Neel Nanda × Chris Olah · GDM & Anthropic RE', url: 'https://x.com/NeelNanda5/status/2083254536140202300' },
      { label: 'Lenny Rachitsky · Greenhouse 公开薪资基准', url: 'https://x.com/lennysan/status/2115218529100407161' },
      { label: 'vLLM · Talent Pool & vime', url: 'https://x.com/vllm_project/status/2007314588744728667' },
      { label: 'Tri Dao · CuTe-DSL QuACK & Together Compiler', url: 'https://x.com/tri_dao/status/1943372100774900056' },
      { label: 'Mark Saroufim · CUDA Graph & PDL', url: 'https://x.com/marksaroufim/status/2111649118380777868' },
      { label: 'Thariq & Boris Cherny · Claude Code Harness', url: 'https://x.com/bcherny/status/2085860677990883454' },
      { label: 'MiMo-V2.6 · 规模化全异步 RL', url: 'https://x.com/natolambert/status/2100324332916335033' },
      { label: 'LMSYS · SGLang Summit 2026', url: 'https://x.com/lmsysorg/status/2118474290006045075' }
    ]
  }
};
