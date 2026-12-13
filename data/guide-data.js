// AI.ATLAS v4 — First-Hand Verified Learning Roadmap & Global AI Careers Data
// Every link, course, open-source repo, official career portal, and practitioner signal is verified from first-hand sources.

window.ATLAS_GUIDE_DATA = {
  // ================= MODULE A: 初学 → 进阶 → 精通 入行与跃迁指南 =================
  roadmap: {
    title: '初学 → 进阶 → 精通 · AI 全产业链入行与跃迁指南',
    subtitle: '紧扣 6 大技术板块，全部落到可核查的一手课程、官方文档、开源仓库源码清单、简历级实战里程碑与避坑要点。',
    stages: [
      { id: 'all', label: '全部阶段' },
      { id: 'l1', label: 'L1 初学夯基' },
      { id: 'l2', label: 'L2 进阶攻坚' },
      { id: 'l3', label: 'L3 精通破局' }
    ],
    principles: [
      {
        author: 'Andrej Karpathy',
        role: 'OpenAI 联合创始人 · 前 Tesla AI 总监',
        quote: '模型智力日益商品化之后，自主推进复杂工程与排查问题的行动力（Agency）成为一线招聘的第一筛选维度。训练不是玄学，必须从极简基线过拟合单批数据开始工程化排障。',
        sourceLabel: 'X 原帖 · Agency > Intelligence',
        sourceUrl: 'https://x.com/karpathy/status/1894099637218545984'
      },
      {
        author: 'Percy Liang & Tatsunori Hashimoto',
        role: 'Stanford CS336 联合主讲',
        quote: '越来越多从业者只调用高层封装脚本而脱离了底层细节。把 Tokenizer、算子、并行、数据清洗到后训练全链路亲手写一遍，才能具备将 NanoGPT Speedrun 从 39.9s 压到 6.7s 的系统级优化直觉。',
        sourceLabel: 'X 原帖 · Stanford CS336 总结',
        sourceUrl: 'https://x.com/percyliang/status/1935458532037640211'
      },
      {
        author: 'Nathan Lambert',
        role: 'Trillium Labs · 前 Ai2 OLMo 负责人',
        quote: '研究的核心是在复杂未知系统中找到事实立足点（a foothold of truth）。新人打破圈层壁垒最有效的途径是 Build in public——公开可复现实验、源码拆解与清晰的技术写作。',
        sourceLabel: 'X 原帖 · NeurIPS New in ML 指南',
        sourceUrl: 'https://x.com/natolambert/status/2131398984589578472'
      },
      {
        author: 'vLLM 官方团队',
        role: '开源推理引擎核心社区',
        quote: '给主流推理与训练框架提交高质量 PR 是无学历滤镜、确定性最高的 AI Infra 入行通道。vLLM Talent Pool 上线 1 个多月即通过官方内推将多名学生与工程师送入一线 Lab 与云厂 Infra 团队。',
        sourceLabel: 'X 原帖 · vLLM Talent Pool',
        sourceUrl: 'https://x.com/vllm_project/status/2007314588744728667'
      },
      {
        author: 'Tri Dao & Mark Saroufim',
        role: 'FlashAttention 作者 · GPU MODE 发起人',
        quote: '算子优化不是黑魔法：理解计算密集与访存密集边界后，用 CuTe-DSL 纯 Python 也能把 H100 访存受限算子打到硬件光速；跳过营销概念词，直接掌握 CUDA Graph、Persistent Kernels 与 PDL。',
        sourceLabel: 'X 原帖 · CuTe-DSL Speed-of-Light',
        sourceUrl: 'https://x.com/tri_dao/status/1943372100774900056'
      },
      {
        author: 'Thariq & Boris Cherny',
        role: 'Anthropic Claude Code 核心团队',
        quote: '顶级 Agent Harness 工程师的硬功夫在于做减法与重划边界——为新一代模型删掉约 80% 历史 System Prompt，并把壁垒建立在多层防间接提示词注入、Worktree 隔离并发与可控上下文机制上。',
        sourceLabel: 'X 原帖 · 删减 80% System Prompt 复盘',
        sourceUrl: 'https://x.com/trq212/status/2080710971228918066'
      }
    ],
    sectors: [
      {
        domainId: 'infra',
        num: '01',
        name: 'AI Infra / 芯片算子 / 推理引擎 / 云原生调度',
        tagline: '从 Roofline 第一性原理到 CUDA/昇腾 CANN 双栈算子、vLLM/SGLang 推理与万卡 Kubernetes 集群。',
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 初学夯基',
            horizon: '第 1–8 周',
            goal: '吃透 GPU 内存层次（HBM / SRAM / Register）、Roofline 模型、FlashAttention 访存切分与推理 Prefill / Decode 两阶段特征。',
            resources: [
              { title: 'Google DeepMind · How to Scale Your Model（Roofline 与通信算术必读）', url: 'https://jax-ml.github.io/scaling-book/' },
              { title: 'CMU 10-414 · Deep Learning Systems（手写自动微分与 CUDA 后端）', url: 'https://dlsyscourse.org/' },
              { title: 'MIT 6.5940 · TinyML & Efficient Deep Learning（量化/剪枝/推理引擎）', url: 'https://hanlab.mit.edu/courses/2024-fall-65940' },
              { title: 'Horace He · Tensor Core 与 Triton 底层原理解析', url: 'https://x.com/cHHillee/status/1567590401028296704' }
            ],
            codeReading: [
              { name: 'openai/triton（vector_add / fused_softmax / flash_attention 教程）', url: 'https://github.com/triton-lang/triton' },
              { name: 'vllm-project/vllm（core/scheduler 与 block_manager）', url: 'https://github.com/vllm-project/vllm' }
            ],
            milestone: '用 Triton 手写 Fused RMSNorm、RoPE 与分块 FlashAttention-2，并用 Nsight Compute（ncu）输出算术强度与 HBM 带宽利用率对比报告。',
            pitfall: '只背诵“Tensor Core 很快”而从不跑 Profiler（ncu / msprof）——Decode 阶段 90% 的瓶颈是 HBM 访存带宽而非 FLOPS，盲目优化计算指令不会带来端到端提速。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 进阶攻坚',
            horizon: '第 2–5 个月',
            goal: '掌握连续批处理、PagedAttention / RadixAttention、PD 分离、KV-Cache 跨节点传输，以及 Kubernetes GPU 拓扑调度与昇腾 CANN 生态适配。',
            resources: [
              { title: 'Tri Dao · QuACK（CuTe-DSL 纯 Python 写 H100 光速算子）', url: 'https://x.com/tri_dao/status/1943372100774900056' },
              { title: 'Mark Saroufim · CUDA Graph / Persistent Kernels / PDL 核心原语', url: 'https://x.com/marksaroufim/status/2111649118380777868' },
              { title: 'vLLM Ascend 官方适配文档与社区仓库', url: 'https://github.com/vllm-project/vllm-ascend' },
              { title: 'Kubernetes Kueue & Gateway API Inference Extension', url: 'https://github.com/kubernetes-sigs/kueue' }
            ],
            codeReading: [
              { name: 'sgl-project/sglang（RadixCache 与 Zero-Overhead Scheduler）', url: 'https://github.com/sgl-project/sglang' },
              { name: 'kvcache-ai/Mooncake（Transfer Engine 与 KVCache 池化）', url: 'https://github.com/kvcache-ai/Mooncake' },
              { name: 'deepseek-ai/DeepEP & FlashMLA（MoE 通信与 MLA 解码）', url: 'https://github.com/deepseek-ai/DeepEP' }
            ],
            milestone: '在单机多卡或双机环境部署 SGLang / vLLM PD 分离（或接 Mooncake KV 池），压测不同输入/输出长度分布下的 TTFT、TPOT 与 Goodput 曲线，并向 vLLM / SGLang / vllm-ascend 提交至少 1 个可合并 PR。',
            pitfall: '只跑单并发吞吐数字而不测 P99 TTFT 与多租户长上下文前缀缓存命中率；在 K8s 集群忽略 NVLink / PCIe / NUMA 拓扑亲和，导致跨机 All-to-All 通信打爆网卡。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 精通破局',
            horizon: '第 6 个月以上',
            goal: '主导异构集群（CUDA + 昇腾 NPU）大规模训推一体架构、FP8/FP4 低精度推理与自动化算子持续编译闭环。',
            resources: [
              { title: 'Tri Dao · Together Compiler（自动化持续算子编译 Agent 闭环）', url: 'https://x.com/tri_dao/status/2118418321456660572' },
              { title: 'vLLM · vime（slime + vLLM 训推一体 RL 后训练引擎）', url: 'https://x.com/vllm_project/status/2064397637634376174' },
              { title: 'LMSYS · SGLang Summit 2026（混合 GPU 集群与低精度 RL 推理）', url: 'https://x.com/lmsysorg/status/2118474290006045075' }
            ],
            codeReading: [
              { name: 'deepseek-ai/DeepGEMM（FP8 细粒度缩放矩阵乘内核）', url: 'https://github.com/deepseek-ai/DeepGEMM' },
              { name: 'NVIDIA/TensorRT-LLM & NVIDIA/Dynamo（分布式低时延编排）', url: 'https://github.com/ai-dynamo/dynamo' }
            ],
            milestone: '设计并开源一套端到端异构推理或训推权重热更新方案（支持毫秒级权重广播、显存弹性换出、故障节点秒级剔除与自动拓扑重建），或进入 vLLM / SGLang 核心维护者序列。',
            pitfall: '在低精度量化（FP8/INT4）或异构芯片迁移时只核对单算子相对误差，不做长对话多步累积漂移与工具调用准确率回归测试。'
          }
        ]
      },
      {
        domainId: 'data',
        num: '02',
        name: '数据工程 / 语料管线 / 多模态与轨迹数据',
        tagline: '决定模型天花板的隐形主战场：从 PB 级去重、模型分类器打分到代码/Web 可验证合成轨迹。',
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 初学夯基',
            horizon: '第 1–6 周',
            goal: '理解 Web 爬虫语料噪声分布、启发式过滤、MinHash LSH 近似去重、Tokenizer 压缩率与数据配比对 Loss 的直接影响。',
            resources: [
              { title: 'Hugging Face · FineWeb 技术博客与数据管线拆解', url: 'https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1' },
              { title: 'Stanford CS336 · Data Filtering & Tokenization 讲义与作业', url: 'https://stanford-cs336.github.io/' },
              { title: 'Ai2 Dolma 论文与开源清洗工具链文档', url: 'https://github.com/allenai/dolma' }
            ],
            codeReading: [
              { name: 'huggingface/datatrove（大规模分布式文本过滤与去重流水线）', url: 'https://github.com/huggingface/datatrove' },
              { name: 'NVIDIA-NeMo/Curator（GPU 加速语料去重与分类）', url: 'https://github.com/NVIDIA-NeMo/Curator' }
            ],
            milestone: '用 datatrove 对 10GB 原始 CommonCrawl / GitHub 代码子集搭建完整管线（提取 → 语言识别 → 质量过滤 → MinHash 去重 → 评测集防污染剔除），量化每一步的数据留存率与下游小模型验证集 Loss 变化。',
            pitfall: '直接用现成规则脚本一刀切，导致代码缩进、数学公式、表格结构被 HTML 清洗器破坏，或误删高信息密度的技术文档。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 进阶攻坚',
            horizon: '第 2–4 个月',
            goal: '掌握模型驱动的语义质量分类器（FastText / FineWeb-Edu 范式）、多阶段数据退火（Mid-training / Annealing）与合成数据去同质化。',
            resources: [
              { title: 'Hugging Face · FineWeb-Edu & Cosmopedia 合成数据实践', url: 'https://github.com/huggingface/cosmopedia' },
              { title: 'Ray Data 官方文档（多模态 PB 级流式预处理与对象存储联动）', url: 'https://docs.ray.io/en/latest/data/data.html' }
            ],
            codeReading: [
              { name: 'allenai/dolma（Bloom Filter 去重与多源混合配比）', url: 'https://github.com/allenai/dolma' },
              { name: 'lance-format/lance（多模态向量与列式随机读取存储格式）', url: 'https://github.com/lancedb/lance' }
            ],
            milestone: '训练轻量教育/代码质量打分器，在小规模代理模型（如 0.5B–1.5B）上做 3 组受控数据配比消融实验，输出可复现的 Data Scaling 曲线与测试集污染审计脚本。',
            pitfall: '用未做多样性控制的单一强模型无限合成数据导致模型坍缩（Model Collapse），或者训练语料中混入 SWE-bench / MATH 等公开基准题造成虚高分。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 精通破局',
            horizon: '第 5 个月以上',
            goal: '构建高信号 Agent 交互轨迹数据工厂（可运行代码仓库 PR、真实 Web/GUI 环境、长程多工具排障与自动执行校验闭环）。',
            resources: [
              { title: 'SWE-smith · 低成本批量合成可执行软件工程任务与测试环境', url: 'https://github.com/SWE-bench/SWE-smith' },
              { title: 'DataJuicer · 多模态数据算子编排与沙箱过滤框架', url: 'https://github.com/modelscope/data-juicer' }
            ],
            codeReading: [
              { name: 'SWE-bench/SWE-smith（自动构筑可控 Bug 与验证测试集）', url: 'https://github.com/SWE-bench/SWE-smith' },
              { name: 'ByteDance/MegaScale & 3FS 配套数据加载吞吐设计', url: 'https://github.com/deepseek-ai/3FS' }
            ],
            milestone: '搭建一套闭环轨迹数据飞轮：自动从真实开源项目或可控沙箱生成任务 → 执行多路径采样 → 确定性单元测试/状态校验器筛除假阳性 → 产出高质量 SFT/RL 训练轨迹集。',
            pitfall: '只过滤“最终答案正确”的轨迹，却保留了中途走弯路、反复报错或利用评测漏洞作弊（Reward Hacking）的脏过程，反而污染推理策略。'
          }
        ]
      },
      {
        domainId: 'pretrain',
        num: '03',
        name: '大规模分布式预训练（Pre-training）',
        tagline: '吃透 3D/5D 并行、MoE 负载均衡、FP8 混合精度数值稳定与万卡容错断点续训。',
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 初学夯基',
            horizon: '第 1–8 周',
            goal: '从零手写现代 Transformer（RoPE / SwiGLU / RMSNorm / GQA / MLA）、理解 Chinchilla Scaling Law 与 AdamW 显存账本。',
            resources: [
              { title: 'Stanford CS336 · Language Models from Scratch（全栈手写作业）', url: 'https://stanford-cs336.github.io/' },
              { title: 'Andrej Karpathy · A Recipe for Training Neural Networks', url: 'https://x.com/karpathy/status/1121449636403638272' },
              { title: 'Hugging Face · The Ultra-Scale Playbook（分布式并行全景图解）', url: 'https://huggingface.co/spaces/nanotron/ultrascale-playbook' }
            ],
            codeReading: [
              { name: 'karpathy/llm.c & modded-nanogpt（极致单机训练速度基准）', url: 'https://github.com/KellerJordan/modded-nanogpt' },
              { name: 'pytorch/torchtitan（PyTorch 官方原生分布式预训练参考实现）', url: 'https://github.com/pytorch/torchtitan' }
            ],
            milestone: '不依赖 Hugging Face Trainer，纯 PyTorch 从零实现支持 FSDP2 + Gradient Checkpointing + FlashAttention 的 300M–1B 预训练脚本，并在 FineWeb 子集上复现平滑下降的 Loss 曲线与稳定 MFU。',
            pitfall: '不写显存与吞吐计算器就开始调参；忽略梯度范数（grad norm）、激活最大值与学习率 Warmup/WSD 衰减曲线监控，导致中后期 Loss Spike 无法定位根因。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 进阶攻坚',
            horizon: '第 2–5 个月',
            goal: '精通 TP / PP / CP / EP（专家并行）组合通信拓扑、计算与通信重叠（Overlap）、FP8 训练数值稳定性与异步 Checkpoint。',
            resources: [
              { title: 'DeepSeek-V3 Technical Report（MLA / 无辅助损失 MoE / DualPipe / FP8）', url: 'https://github.com/deepseek-ai/DeepSeek-V3' },
              { title: 'Tatsunori Hashimoto · NanoGPT Speedrun 极限系统调优复盘', url: 'https://x.com/tatsu_hashimoto/status/2115507333807956092' },
              { title: 'PyTorch FSDP2 & DTensor 官方设计文档', url: 'https://pytorch.org/docs/stable/distributed.tensor.html' }
            ],
            codeReading: [
              { name: 'NVIDIA/Megatron-LM（核心并行切分与 TransformerEngine FP8 集成）', url: 'https://github.com/NVIDIA/Megatron-LM' },
              { name: 'deepseek-ai/DualPipe（双向流水线气泡压缩调度器）', url: 'https://github.com/deepseek-ai/DualPipe' },
              { name: 'Ascend/MindSpeed-LLM（昇腾 NPU 大规模并行适配层）', url: 'https://gitcode.com/Ascend/MindSpeed-LLM' }
            ],
            milestone: '基于 Megatron-LM 或 TorchTitan 搭建多机 MoE 训练压测，使用 PyTorch Profiler / Nsight Systems 定位通信气泡，通过通信重叠或序列并行将有效 MFU 提升 15% 以上并输出逐帧 Trace 分析。',
            pitfall: '盲目套用 Megatron 默认超参（如跨节点开 TP=8）把高速互联优势打碎在 RoCE/IB 上；或者同步写 Checkpoint 阻塞全部 GPU 造成有效训练时间（Goodput）腰斩。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 精通破局',
            horizon: '第 6 个月以上',
            goal: '主导千卡至万卡集群的长稳训练（>95% Effective Training Time）、静默数据损坏（SDC）自动隔离、长上下文扩窗（128K–1M）与多模态原生预训练架构演进。',
            resources: [
              { title: 'Meta Llama 3 论文 · Infrastructure & Fault Tolerance 章节', url: 'https://arxiv.org/abs/2407.21783' },
              { title: 'DeepSeek · 3FS 高性能并行文件系统与 Smallpond', url: 'https://github.com/deepseek-ai/3FS' }
            ],
            codeReading: [
              { name: 'NVIDIA/TransformerEngine（FP8 Block-wise Scaling 与内核）', url: 'https://github.com/NVIDIA/TransformerEngine' },
              { name: 'huggingface/nanotron（简洁清晰的 3D 并行参考实现）', url: 'https://github.com/huggingface/nanotron' }
            ],
            milestone: '构建自动化万卡故障注入与无感弹性恢复方案（含硬件巡检、慢节点自动摘除、内存/本地 NVMe 异步热备份与零重复计算续训），并在公开技术博客或论文中发布端到端复现指标。',
            pitfall: '忽视极少数 GPU 偶发的静默浮点计算错误（Silent Data Corruption），这类故障不会直接报错宕机，却会在数千步后悄悄毁掉整炉大模型的收敛质量。'
          }
        ]
      },
      {
        domainId: 'rl',
        num: '04',
        name: '后训练与强化学习（Post-training & Agentic RL）',
        tagline: '当前决定推理与 Agent 能力代差的主引擎：核心壁垒是全异步吞吐、可验证环境工程与防 Reward Hacking。',
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 初学夯基',
            horizon: '第 1–6 周',
            goal: '手写推导并实现 SFT、DPO、PPO、REINFORCE++ 与 GRPO 核心损失函数，理解 KL 散度惩罚、熵坍缩与优势归一化机制。',
            resources: [
              { title: 'Nathan Lambert · RLHF Book（开源免费权威后训练教科书）', url: 'https://rlhfbook.com/' },
              { title: 'DeepSeek-R1 论文（GRPO 与可验证奖励驱动推理涌现）', url: 'https://github.com/deepseek-ai/DeepSeek-R1' },
              { title: 'Nathan Lambert · 一线 RL 仍以 REINFORCE/GRPO 为核心底座', url: 'https://x.com/natolambert/status/2127756889463173311' }
            ],
            codeReading: [
              { name: 'huggingface/trl（GRPOTrainer 与 DPOTrainer 参考实现）', url: 'https://github.com/huggingface/trl' },
              { name: 'OpenRLHF/OpenRLHF（基于 Ray 的分布式 RLHF 经典架构）', url: 'https://github.com/OpenRLHF/OpenRLHF' }
            ],
            milestone: '在单机 1–4 卡上用 GRPO 训练一个 1.5B–7B 模型解决数学或可单测代码题，记录训练步数、回复长度增长曲线、策略熵变化与验证集 Pass@1 提升。',
            pitfall: '把奖励模型分数涨了当成能力涨了——没有配独立留出验证集和人工抽检，结果模型学会了“疯狂凑格式/绕过单测”的 Reward Hacking。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 进阶攻坚',
            horizon: '第 2–5 个月',
            goal: '掌握训推分离/共置架构（verl / slime / AReaL）、全异步 Rollout 调度、长尾轨迹（Straggler）处理与多轮工具调用环境封装。',
            resources: [
              { title: 'Fuli Luo · MiMo-V2.6 规模化全异步 RL 实战参数（~2B tokens/step）', url: 'https://x.com/natolambert/status/2100324332916335033' },
              { title: 'LMSYS · Agent 开发与 GPU 训练执行解耦架构', url: 'https://x.com/lmsysorg/status/2118474309501071582' },
              { title: 'verl 官方文档（HybridEngine 训推切换与显存复用）', url: 'https://github.com/volcengine/verl' }
            ],
            codeReading: [
              { name: 'volcengine/verl（Single-Controller 调度与 FSDP/Megatron + vLLM/SGLang 衔接）', url: 'https://github.com/volcengine/verl' },
              { name: 'inclusionAI/AReaL（完全解耦异步 RL 引擎）', url: 'https://github.com/inclusionAI/AReaL' },
              { name: 'THUDM/slime（SGLang 原生高性能 RL 训练框架）', url: 'https://github.com/THUDM/slime' }
            ],
            milestone: '基于 verl 或 AReaL 搭建一个多轮代码/Shell 沙箱 RLVR 训练闭环，实现异步采样与权重更新流水线，量化并消除长尾生成导致的 GPU 空转气泡。',
            pitfall: '在异步 RL 中放任策略版本滞后（Off-policy Staleness）过大却不做重要性采样裁剪，或未对齐训练侧与推理侧算子精度（如 BF16 vs FP8 推理采样差异）导致 KL 爆炸。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 精通破局',
            horizon: '第 6 个月以上',
            goal: '攻坚大规模 Agentic RL（SWE / Browser-Use / 终端操作长程多步信用分配）、高并发隔离沙箱集群与低精度 RL 训推一致。',
            resources: [
              { title: 'vLLM · vime（slime + vLLM 深度融合后训练系统）', url: 'https://x.com/vllm_project/status/2064397637634376174' },
              { title: 'Nathan Lambert · 深入训练机理直觉拿到一线 Lab Offer', url: 'https://x.com/natolambert/status/2118362983285850288' }
            ],
            codeReading: [
              { name: 'SkyRL / OpenHands RL 环境接口与容器沙箱并发管理', url: 'https://github.com/NovaSky-AI/SkyRL' },
              { name: 'primeintellect-ai/prime-rl（去中心化与大规模异步 RL 实践）', url: 'https://github.com/PrimeIntellect-ai/prime-rl' }
            ],
            milestone: '构建支持数百并发隔离沙箱的 Multi-turn Agentic RL 管线，解决长程稀疏奖励下的信用分配与环境重置吞吐瓶颈，并在真实留出基准（如 SWE-bench / Web 沙箱）上验证泛化收益。',
            pitfall: '环境校验器存在漏洞（例如 Agent 能读取测试脚本、修改时间或利用网络外链作弊），导致 RL 迅速把所有算力烧在“钻环境空子”上。'
          }
        ]
      },
      {
        domainId: 'eval',
        num: '05',
        name: '评测工程与基准体系（Evaluation Engineering）',
        tagline: '评测不是发布前的走过场，而是驱动训练迭代与 Agent 产品决策的精密仪器。',
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 初学夯基',
            horizon: '第 1–4 周',
            goal: '理解 Pass@k vs Pass^k（一致性）、统计显著性（配对检验/Bootstrap 置信区间）、Prompt 敏感度与数据污染检测。',
            resources: [
              { title: 'Anthropic Engineering · Demystifying Evals for AI Agents（必读实战）', url: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents' },
              { title: 'EleutherAI lm-evaluation-harness 官方文档', url: 'https://github.com/EleutherAI/lm-evaluation-harness' },
              { title: 'UK AISI Inspect AI · 现代 Agent 评测框架文档', url: 'https://inspect.aisi.org.uk/' }
            ],
            codeReading: [
              { name: 'UKGovernmentBEIS/inspect_ai（沙箱化任务定义与 Scorer 架构）', url: 'https://github.com/UKGovernmentBEIS/inspect_ai' },
              { name: 'SWE-bench/SWE-bench（容器化评测与补丁验证管线）', url: 'https://github.com/SWE-bench/SWE-bench' }
            ],
            milestone: '基于 Inspect AI 为某一垂直任务（代码修复或网页信息抽取）写出 50 题确定性终态评测集，输出含 95% 置信区间、Pass@1 与 Pass^3 稳定性、单题耗时和 Token 成本的四维对比报表。',
            pitfall: '只跑单次采样（n=1）就宣布“新方案涨了 2 个百分点”，或者在只有几十道题、过半题目全对/全错的低区分度测试集上硬做显著性结论。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 进阶攻坚',
            horizon: '第 2–4 个月',
            goal: '搭建隔离可复现的动态执行评测平台、校准 LLM-as-a-Judge 与人类专家的一致性（Cohen Kappa），并建立线上失败轨迹自动回流。',
            resources: [
              { title: 'OpenAI Evals & Simple Evals 开源参考实现', url: 'https://github.com/openai/simple-evals' },
              { title: 'τ-bench / Terminal-Bench（有状态工具与终端交互评测设计）', url: 'https://github.com/laude-institute/terminal-bench' }
            ],
            codeReading: [
              { name: 'sierra-research/tau-bench（数据库终态一致性与用户模拟评测）', url: 'https://github.com/sierra-research/tau-bench' },
              { name: 'laude-institute/terminal-bench（真实容器终端评测架构）', url: 'https://github.com/laude-institute/terminal-bench' }
            ],
            milestone: '建立完整的失败轨迹自动聚类分析管线（对 100 题基线失败用例按“工具调用错 / 上下文丢失 / 环境超时 / 幻觉判断”自动归因），并用真实误差分布指导一轮定向优化。',
            pitfall: '无条件信任 LLM-as-a-Judge 而不做位置偏置、长度偏置和同源模型偏袒校准；把脆弱的正则匹配当成终态校验器。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 精通破局',
            horizon: '第 5 个月以上',
            goal: '设计抗污染、抗过拟合、能区分“真理解 vs 记忆背题”的反事实/动态活体基准，并与模型训练和线上灰度回滚打通。',
            resources: [
              { title: 'LiveCodeBench（按时间窗口防污染的动态代码评测方法论）', url: 'https://livecodebench.github.io/' },
              { title: 'Epoch AI · 前沿模型评测与算力趋势分析', url: 'https://epoch.ai/' }
            ],
            codeReading: [
              { name: 'LiveCodeBench/LiveCodeBench（时间切片防污染评测管线）', url: 'https://github.com/LiveCodeBench/LiveCodeBench' },
              { name: 'OSWorld / WebArena（多模态桌面与可控 Web 终态验证器）', url: 'https://github.com/xlang-ai/OSWorld' }
            ],
            milestone: '主导一套组织级或公开顶会级新基准（具备严格统计检验力计算、防污染隔离机制与开源复现脚本），能够稳定预测新模型上线后的真实业务表现。',
            pitfall: '只追求刷高公开榜单一维总分，却忽略了“任务完成率 × 安全防注入 × 延迟 × 成本”的真实生产帕累托前沿。'
          }
        ]
      },
      {
        domainId: 'harness',
        num: '06',
        name: 'Agent Harness / 上下文工程 / 沙箱运行时',
        tagline: '告别浅层套壳编排，深入生产级工具协议、KV-Cache 上下文工程、隔离沙箱与安全防线。',
        tracks: [
          {
            stage: 'l1',
            stageLabel: 'L1 初学夯基',
            horizon: '第 1–4 周',
            goal: '抛开重型编排框架，用原生 API 手写最简 ReAct / Tool-Use 循环，吃透上下文窗口管理、Prompt Caching 前缀命中与结构化工具报错回传。',
            resources: [
              { title: 'Anthropic Engineering · Building Effective Agents（极简设计金标准）', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
              { title: 'Model Context Protocol（MCP）官方协议规范', url: 'https://modelcontextprotocol.io/' },
              { title: 'Anthropic Engineering · Effective Context Engineering for AI Agents', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' }
            ],
            codeReading: [
              { name: 'SWE-agent/mini-swe-agent（极简无多余抽象的 SWE Agent 核心循环）', url: 'https://github.com/SWE-agent/mini-swe-agent' },
              { name: 'anthropics/anthropic-cookbook（Tool Use 与 Prompt Caching 模式）', url: 'https://github.com/anthropics/anthropic-cookbook' }
            ],
            milestone: '不用任何 LangChain 类框架，200 行以内从零写出支持 Bash + 文件读写 + Prompt Cache 稳定命中 + 结构化 Trace 日志的 Coding Agent，并在 30 道真实 Bug 题上跑通基准分。',
            pitfall: '一上来就堆砌 5 个角色扮演 Multi-Agent 和 50 个臃肿工具，把模型上下文塞满噪声，结果反而不如单循环 + 3 个原子工具（Bash / 读 / 改）。'
          },
          {
            stage: 'l2',
            stageLabel: 'L2 进阶攻坚',
            horizon: '第 2–4 个月',
            goal: '掌握渐进式披露（Skills / 按需加载）、无损上下文压缩与 Checkpoint、Git Worktree 并发隔离、浏览器/容器沙箱与持久化执行（Durable Execution）。',
            resources: [
              { title: 'Thariq · 为新模型删减 ~80% System Prompt 与 AGENTS.md 边界设计', url: 'https://x.com/trq212/status/2080710971228918066' },
              { title: 'Boris Cherny · Subagent Worktree 并发迁移实战', url: 'https://x.com/bcherny/status/2025117826412106216' },
              { title: 'OpenHands 架构与沙箱运行时开源实现', url: 'https://github.com/All-Hands-AI/OpenHands' }
            ],
            codeReading: [
              { name: 'openai/codex（开源 CLI Agent 沙箱策略、审批边界与工具循环）', url: 'https://github.com/openai/codex' },
              { name: 'anomalyco/opencode（终端 Agent 会话持久化与多模型适配）', url: 'https://github.com/anomalyco/opencode' },
              { name: 'browser-use/browser-use（DOM/可访问性树与多模态浏览器执行环）', url: 'https://github.com/browser-use/browser-use' }
            ],
            milestone: '实现一套带微虚拟机/容器隔离（Firecracker / E2B / Docker）、断线可恢复状态机、前缀 KV-Cache 命中率 >85% 的生产级 Coding 或 Browser Agent 运行时。',
            pitfall: '在上下文中途动态修改 System Prompt 或工具列表顺序导致 KV-Cache 整段失效（推理延迟和账单暴涨 5–10 倍）；或者把长日志原样塞进上下文冲掉原始目标。'
          },
          {
            stage: 'l3',
            stageLabel: 'L3 精通破局',
            horizon: '第 5 个月以上',
            goal: '构建生产级多层防间接提示词注入防线、跨长程任务记忆/反思系统，以及“Harness × 模型后训练”协同演进闭环。',
            resources: [
              { title: 'Boris Cherny · 生产级 Agent 将间接提示词注入压到 ~0 的多层安全栈', url: 'https://x.com/bcherny/status/2085860677990883454' },
              { title: 'Thariq · Harness Mod 可扩展定制架构讨论', url: 'https://x.com/trq212/status/2101009393731278917' },
              { title: '国内一线秋招复盘 · Agent Harness + 后端 + Infra 复合栈护城河', url: 'https://x.com/xiangnong111/status/2129397278003941679' }
            ],
            codeReading: [
              { name: 'e2b-dev/e2b（Firecracker 毫秒级冷启动云端 Agent 沙箱）', url: 'https://github.com/e2b-dev/e2b' },
              { name: 'temporalio/temporal（长程 Agent 持久化工作流引擎）', url: 'https://github.com/temporalio/temporal' }
            ],
            milestone: '端到端打通“生产 Harness 真实失败 Trace → 自动脱敏回流 → 可验证沙箱评测回归 → 模型微调/RL 迭代 → 反向瘦身 Harness 冗余逻辑”的闭环体系。',
            pitfall: '把特定旧模型的补丁式 Prompt 规则硬编码进 Harness 永久保留——新模型一发布，旧规则与模型原生能力打架导致性能倒退。'
          }
        ]
      }
    ],
    transitions: [
      {
        from: '云原生 / Kubernetes / 分布式存储 / 数据库 / SRE',
        to: 'AI Infra（集群调度、推理网关、KV-Cache 池化、万卡容错）',
        advantage: '天然具备网络（RDMA/TCP）、内核调度、存储 I/O、多租户隔离与高可用排障功底，是各大 Lab 和云厂最急缺的稀缺背景。',
        plan: '90 天切入：先补 Roofline 与 GPU 内存模型（DeepMind Scaling Book）→ 跑通 vLLM/SGLang PD 分离 + Mooncake 压测 → 结合 Kueue / Gateway Inference Extension 落地一个拓扑感知弹性调度项目或向 vLLM/SGLang 提 PR。'
      },
      {
        from: '后端开发 / 分布式系统工程师',
        to: 'Agent Harness 工程 / 评测平台 / 异步 RL 系统',
        advantage: '强状态机设计、并发控制、沙箱安全隔离、高吞吐消息队列与可观测性经验，恰好击中浅层套壳 Agent 开发者最缺的底层工程短板。',
        plan: '90 天切入：手写无框架 Agent 循环并吃透 Prompt Caching → 攻克沙箱安全（容器/MicroVM/Worktree）与持久化执行 → 进阶接入 verl / AReaL 异步 Rollout 环境网关。'
      },
      {
        from: '传统算法 / CV / NLP / 搜广推工程师',
        to: 'Post-training RL / 数据工程 / Research Engineer',
        advantage: '熟悉大规模数据分布调优、特征/打分模型迭代、离线与在线 AB 归因及实验严谨性，非常适合转向数据配比、RLVR 奖励防作弊与多模态后训练。',
        plan: '90 天切入：过完 Stanford CS336 核心作业 + RLHF Book → 动手跑通 verl GRPO 端到端实验与失败轨迹归因 → 用高质量复现博客与开源评估集建立公开作品集。'
      },
      {
        from: '在校本科生 / 研究生（零生产经验）',
        to: '一线 AI Lab 实习 / Research Engineer / 推理与训练开源贡献者',
        advantage: '时间整块集中、包袱轻，最适合用高密度公开产出（Build in public）替代空洞简历。',
        plan: '90 天切入：参考 MATS 周末 16–20 小时极限实证法，完成 2 个小而硬核的公开复现项目（如 CS336 从零手写 / NanoGPT 调优 / vLLM 合并 PR），直接申请 vLLM Talent Pool 或一线 Lab 实习。'
      }
    ]
  },

  // ================= MODULE B: 国内外一线 AI 岗位全景图 =================
  careers: {
    title: '国内外一线 AI 岗位全景图（官方 JD 与一手信源驱动）',
    subtitle: '严格基于各大 AI Lab 官方招聘页、工程博客与一线负责人公开言论梳理：横向拆解 7 大岗位族，覆盖海外 10 家与国内 9 家核心阵地。不编造未公开薪资。',
    roleFamilies: [
      {
        id: 'infra-sre',
        name: 'AI Infra / 集群调度与 AI SRE',
        domainId: 'infra',
        scope: '负责千卡至万卡训练与推理集群的底层网络（InfiniBand / RoCE / HCCS）、高性能存储（3FS / Lustre）、K8s/Slurm 拓扑调度、慢节点/SDC 故障自愈与算力利用率（Goodput）。',
        stack: ['Kubernetes / Kueue / Volcano / Slurm', 'RDMA / NCCL / HCCL 拓扑诊断', 'Linux 内核 / GPU 驱动 / DCGM', 'Go / Python / C++ / Rust', '高并发存储 I/O 与可观测性'],
        interviewBar: '强调真实大规模故障排查（如慢卡定位、集合通信死锁、存储打爆）、Linux/网络底层功底、系统架构设计与生产编码；海外与国内大厂均高度欢迎具备强 K8s/存储/网络背景的跨界资深工程师。',
        diff: '海外 Frontier Lab（OpenAI / Anthropic / xAI / GDM）更偏小团队扁平自治、强调基础设施直接服务单一超大集群极限稳定；国内云厂与大厂（字节/阿里/腾讯/华为）除超大规模训练外，还覆盖多租户云平台售卖与国产芯片（昇腾等）异构适配。',
        transition: '云原生 K8s、分布式存储、数据库内核、核心网与资深 SRE 工程师最直接的高薪切入通道。'
      },
      {
        id: 'inference-kernel',
        name: '推理引擎与底层算子内核（Inference & Kernel）',
        domainId: 'infra',
        scope: '攻克大模型推理吞吐与延迟极限（TTFT / TPOT / Goodput）：覆盖 vLLM / SGLang / TensorRT-LLM / MindIE 调度优化、PD 分离、KV-Cache 池化、FP8/FP4 量化及 CUDA / Triton / CuTe-DSL / Ascend C 算子编写。',
        stack: ['CUDA C++ / PTX / Triton / CuTe-DSL / Ascend C', 'vLLM / SGLang / TensorRT-LLM / MindIE', 'CUDA Graph / Persistent Kernels / PDL', 'FlashAttention / FlashMLA / DeepGEMM', 'Nsight Compute / Nsight Systems / msprof'],
        interviewBar: '高度实战化：手写或推导 Roofline 计算/访存瓶颈、手写 Triton/CUDA 归约或 GEMM 分块、现场分析推理引擎调度与显存碎片问题。vLLM 官方 Talent Pool 已验证“高质量开源 PR 可直接免简历初筛拿一线 Offer”。',
        diff: '海外重 H100/B200/TPU 硬件光速挖掘与自动化编译（如 Together Compiler / CuTe-DSL）；国内除 NVIDIA 生态外，DeepSeek 与华为昇腾生态衍生出庞大的“多芯片适配、大 EP 推理与软硬协同优化”专属岗位需求。',
        transition: 'HPC 高性能计算、编译器（LLVM/MLIR）、图形学/游戏引擎底层、C++/Rust 系统工程师转行壁垒最低、供需比最紧俏。'
      },
      {
        id: 'pretrain-sys',
        name: '大规模分布式预训练（Pre-training Systems & Modeling）',
        domainId: 'pretrain',
        scope: '负责基座模型架构演进（MoE / MLA / 线性注意力 / 原生多模态）、3D/5D 分布式并行策略（TP/PP/CP/EP/FSDP2）、FP8 混合精度稳定性、Scaling Law 拟合与万卡级无损断点续训。',
        stack: ['PyTorch / TorchTitan / Megatron-LM / JAX', 'TransformerEngine / DeepEP / DualPipe', 'FSDP2 / DTensor / MindSpeed', 'Scaling Law 建模与 Loss Spike 归因', '万卡 Profiling 与异步 Checkpoint'],
        interviewBar: '考察分布式通信量/显存占用纸笔手算（AllReduce vs ReduceScatter vs AllGather）、手写注意力/并行核心模块、分析真实训练发散或 MFU 偏低案例；要求既懂系统吞吐又懂优化器与数值直觉。',
        diff: '全球范围内真正能握有万卡级预训练炉子的头部机构高度集中（中美合计约 10 余家核心 Lab），岗位坑位少而精，极度看重真实大模型训练操盘经验或强底层源码改造记录。',
        transition: '推理内核工程师向训练侧延伸，或具备强 PyTorch/JAX 底层功底的研究型工程师通过 CS336 / TorchTitan / Megatron 实战切入。'
      },
      {
        id: 'post-rl',
        name: '后训练与强化学习（Post-training & Agentic RL）',
        domainId: 'rl',
        scope: '驱动模型从“能续写”跃迁到“会推理、会写代码、会用工具”：涵盖 SFT、偏好对齐、大规模全异步 RLVR（GRPO / REINFORCE++）、可验证代码/Web 环境构建、防 Reward Hacking 与训推一体系统（verl / slime / AReaL / vime）。',
        stack: ['verl / slime / AReaL / OpenRLHF / TRL', 'GRPO / PPO / DPO / 异步 Rollout 调度', '高并发代码与浏览器验证沙箱', '训推权重热更新与低精度对齐', '奖励函数设计与防作弊审计'],
        interviewBar: '一线面试已跳过泛泛背诵 PPO 公式，直击实战痛点：如何处理异步 Off-policy 滞后与长尾轨迹空转、如何排查 Reward Hacking、如何设计可验证环境与难样本算力分配（参考 MiMo-V2.6 2B tokens/step 全异步实战标准）。',
        diff: '海外 Lab 将 Post-training 与 Agentic RL 拆分为“RL 算法/环境研究员”与“RL Infra 工程师”紧密协作；国内字节 Seed、DeepSeek、通义、Kimi、MiniMax、阶跃等对该方向抢人最为激烈，懂 verl/slime 训推一体系统的复合人才溢价极高。',
        transition: '传统推荐/搜索/博弈 RL 算法工程师，或懂推理引擎的 AI Infra 工程师向上补齐策略优化与环境工程。'
      },
      {
        id: 'agent-harness',
        name: 'Agent 与 Harness 工程（Agent Systems & Runtime）',
        domainId: 'harness',
        scope: '构建真正可在生产环境长程可靠运行的 Coding / Browser / Computer-Use Agent：涵盖极简工具循环、KV-Cache 友好的上下文工程、渐进式技能加载、隔离沙箱（Firecracker / Worktree）、持久化执行与防间接提示词注入安全栈。',
        stack: ['原生 Tool-Use / MCP / Prompt Caching', '浏览器与终端沙箱（Playwright / CDP / Firecracker / Docker）', 'Git Worktree 并发与 Durable Execution（Temporal）', '安全防御（防间接注入 / 权限审批边界）', 'TypeScript / Python / Rust / Go 全栈系统'],
        interviewBar: '彻底淘汰只会调 LangChain 搭 Demo 的候选人。一线团队（如 Anthropic Claude Code / Cursor / OpenAI Codex）重点考察：做减法的系统品味、上下文与缓存优化、沙箱隔离与安全攻防、以及用严格评测驱动迭代的能力。',
        diff: '海外已形成清晰的“Agent Product / Harness Engineer”顶级序列（Anthropic、Anysphere/Cursor、OpenAI 等开出与核心 Infra 齐平的待遇）；国内 2026 招聘市场已迅速分化，浅层套壳开发严重饱和，而“Agent Harness + 后端系统 + AI Infra”成为抗周期黄金栈。',
        transition: '全栈/后端分布式工程师、IDE/DevTools 开发者、浏览器自动化与安全工程师的绝佳主场。'
      },
      {
        id: 'rs-vs-re',
        name: 'Research Scientist（RS）vs Research Engineer（RE）',
        domainId: 'pretrain',
        scope: '前沿 AI Lab 的双核心研究序列：RS 侧重提出新问题、设计实验范式与突破算法/架构上限；RE 侧重把前沿想法在千卡集群、多 Agent 系统与复杂评测上落地并打穿工程天花板。在顶级 Lab 中两者同组协作、边界高度融合。',
        stack: ['极强的实验代码与快速证伪能力', '数学直觉与论文精读/复现品味（Research Taste）', '大规模分布式实验设计与数据归因', 'AI 辅助极限编程（GDM 编码面试已全面允许使用 Agent）', '清晰的技术写作与公开影响力'],
        interviewBar: 'Anthropic 可解释性负责人 Chris Olah 公开表示招募 ~10 名 RE 时优先找资深 ML Infra 工程师、完全不要求先验研究经历；GDM Neel Nanda 明确 2026 编码面试全部允许使用 Agent，更核心筛查研究品味与 16–20 小时独立推进小课题的实证力。',
        diff: '海外顶级 Lab 已基本消除 RE 与 RS 的待遇级差（官方 Greenhouse 公开基准显示 Anthropic Staff RE $500K–$850K 与 OpenAI RS/RE $380K–$850K 上限完全齐平）；国内校招/社招纯算法研究员岗依然高度看重顶会一作与顶级学历，而 RE / 工程攻坚轨更看重硬核开源项目与系统战绩。',
        transition: '有强工程背景的开发者优先瞄准 Research Engineer 轨，用高质量复现与开源贡献跨入核心研究组，再视兴趣向方法创新延伸。'
      },
      {
        id: 'eval-data',
        name: '评测与数据工程（Eval & Data Engineering）',
        domainId: 'eval',
        scope: '定义模型“好不好”与“吃什么”的底层裁判与粮仓：涵盖 PB 级多模态语料清洗与配比、防污染动态基准构建、确定性沙箱验证器、LLM-as-a-Judge 校准、红队安全评测与线上失败轨迹回流闭环。',
        stack: ['datatrove / Ray Data / NeMo Curator / Lance', 'Inspect AI / SWE-bench / τ-bench / Terminal-Bench', '统计学（配对检验 / 功效分析 / Bootstrap CI）', '合成数据多样性与去污染管线', '安全红队与边界失效归因'],
        interviewBar: '考察实验严谨性与统计功底（识别伪显著与数据泄漏）、能否设计出低方差高区分度的自动化终态验证器，以及如何把模型失败日志转化为可训练的高信号数据飞轮。',
        diff: '海外头部 Lab（Anthropic / OpenAI / GDM / UK AISI）已将 Evaluation Engineer 与 Alignment/Safety Eval 独立成高权重核心岗；国内头部基座厂同样重金投入 Coding/Math/Agent 数据工厂与评测团队，但初创中小厂常把评测混在测试或产品岗中。',
        transition: '数据平台工程师、搜索/推荐评估专家、安全测试与具备扎实统计学背景的算法/工程人员。'
      }
    ],
    rsReComparison: [
      { dim: '核心产出目标', rs: '提出新假设、验证新范式、推进架构/训练/对齐能力边界', re: '打穿大规模训练、评测与 Multi-Agent 系统工程瓶颈，让前沿想法稳定规模化' },
      { dim: '代码与系统要求', rs: '同样要求亲自写核心实验代码、看懂底层训练/采样曲线', re: '生产级分布式系统、性能 Profiling、容错与工具链架构能力极强' },
      { dim: '先验背景门槛', rs: '通常看重顶会代表作、原创问题定义能力与深厚学术直觉', re: '一线 Lab 明确欢迎资深 ML Infra / 系统工程师跨界（无需先验细分研究论文）' },
      { dim: '2026 公开薪资信号（美国官方 JD）', rs: 'OpenAI RS/RE 官方基准：$380K–$850K（源自官方 Greenhouse 公开范围汇总）', re: 'Anthropic Staff RE（Multi-Agent Scaling）：$500K–$850K，上限已与 RS 完全齐平' }
    ],
    companies: [
      // Overseas Tier-1 (10)
      {
        region: 'overseas',
        name: 'OpenAI',
        hq: '海外一线 · Frontier Lab',
        careersUrl: 'https://openai.com/careers',
        tracks: ['Research Scientist / Engineer', 'Pre-training & Post-training Systems', 'Inference & Kernel Optimization', 'Codex / Agent Harness', 'Preparedness & Evals'],
        stack: 'PyTorch / Triton / Kubernetes 超大规模集群 / Codex 沙箱运行时 / 异步 RL',
        signal: '公开 Greenhouse 薪资基准显示 RS/RE 同轨（$380K–$850K）；高度强调极高 Agency、从 0 到 1 扛复杂系统与快速实验闭环。'
      },
      {
        region: 'overseas',
        name: 'Anthropic',
        hq: '海外一线 · Frontier Lab',
        careersUrl: 'https://www.anthropic.com/careers',
        tracks: ['Research Engineer（含 Interpretability / Alignment）', 'Claude Code & Agent Harness', 'Inference / Kernel & Cluster Infra', 'Agent Evals & Safeguards'],
        stack: '极简 Agent 架构 / 多层防间接提示词注入 / 异构算力（TPU + GPU + Trainium）/ 严格评测工程',
        signal: 'Chris Olah 公开直招资深 ML Infra 转型 RE（不要求先验研究经历）；Staff RE 公开基准达 $500K–$850K；极度看重工程克制与安全品味。'
      },
      {
        region: 'overseas',
        name: 'Google DeepMind',
        hq: '海外一线 · Frontier Lab',
        careersUrl: 'https://deepmind.google/about/careers/',
        tracks: ['Research Scientist & Research Engineer（同组双轨）', 'AGI Safety & Frontier Evals', 'Gemini Training & TPU Scaling', 'World Models & Agents'],
        stack: 'JAX / XLA / Pallas / TPU Pod 5D 并行 / 大规模多模态与长上下文训练',
        signal: 'Neel Nanda 公开确认 GDM AGI Safety 等团队所有编码面试全面允许使用 AI Agent，更核心筛查研究品味（great taste）与独立实证推进力。'
      },
      {
        region: 'overseas',
        name: 'NVIDIA',
        hq: '海外一线 · 算力与底层全栈底座',
        careersUrl: 'https://jobs.nvidia.com/careers',
        tracks: ['Deep Learning Kernel / CUTLASS / CuTe 工程师', 'TensorRT-LLM / Dynamo 推理系统', 'Megatron-LM / NeMo 分布式训练', 'NCCL / 集群网络与 AI SRE'],
        stack: 'CUDA C++ / PTX / CuTe-DSL / NVLink & InfiniBand / TransformerEngine / FP8-FP4',
        signal: '全球 AI 底层软硬协同定义者，对 GPU 体系结构、内存层次、集合通信与底层 C++/CUDA 功底要求最硬核，职业壁垒极长。'
      },
      {
        region: 'overseas',
        name: 'xAI',
        hq: '海外一线 · 超大集群与基座 Lab',
        careersUrl: 'https://x.ai/careers',
        tracks: ['Member of Technical Staff（AI Infra / 集群网络）', 'Pre-training & RL Systems', 'CUDA Kernel & Inference', 'Reasoning & Coding Agents'],
        stack: '十万卡级自建超级计算集群 / Rust & C++ / JAX & PyTorch / 极致扁平工程文化',
        signal: '几乎不做繁琐层级细分，以 MTS（Member of Technical Staff）为核心头衔，直接筛查极强底层动手能力与高强度交付速度。'
      },
      {
        region: 'overseas',
        name: 'Meta（FAIR & GenAI）',
        hq: '海外一线 · 开源基座与 PyTorch 生态',
        careersUrl: 'https://www.metacareers.com/',
        tracks: ['PyTorch 核心 / TorchTitan / 编译器团队', 'AI Systems & Cluster Infra', 'GenAI Post-training & RL', 'FAIR 基础研究'],
        stack: 'PyTorch / FSDP2 / Triton / 自研 RoCE 万卡网络 / 开源大模型全栈',
        signal: 'PyTorch 与 GPU MODE 社区的核心大本营，极其看重开源生态贡献、系统性能 Profiling 与超大规模生产集群稳定性。'
      },
      {
        region: 'overseas',
        name: 'Databricks（Mosaic AI）',
        hq: '海外一线 · 数据与企业级 AI 平台',
        careersUrl: 'https://www.databricks.com/company/careers',
        tracks: ['LLM Training & Inference Infra', 'Agent Bricks & Eval Systems', 'Distributed Data Engine（Spark / Photon）', 'Applied AI Research'],
        stack: '数据湖仓 + 分布式训练 + 推理网关 + 企业级评测与微调闭环',
        signal: '数据工程与模型训推结合最紧密的代表厂商，适合兼具大数据/分布式引擎与 LLM 工程能力的复合开发者。'
      },
      {
        region: 'overseas',
        name: 'Anysphere（Cursor）',
        hq: '海外一线 · Coding Agent 标杆产品',
        careersUrl: 'https://www.cursor.com/careers',
        tracks: ['Applied ML / Speculative Edit & Tab 模型', 'Agent Harness & Sandbox Runtime', 'Codebase Indexing & Retrieval', 'High-Throughput Low-Latency Inference'],
        stack: '超低时延自定义推理 / 代码库语义索引 / 后台云端沙箱 Agent / TypeScript & Rust & Python',
        signal: 'Coding Agent 赛道工程与产品结合的标杆，极度看重延迟直觉、真实开发者工作流洞察、自研小模型/RL 与极致工程品味。'
      },
      {
        region: 'overseas',
        name: 'Together AI',
        hq: '海外一线 · 开源模型云与算子编译器',
        careersUrl: 'https://boards.greenhouse.io/togetherai',
        tracks: ['GPU Kernel & CuTe-DSL / FlashAttention', 'Inference Engine & Continual Compilation', 'Distributed Training Cloud Infra', 'Research Scientist / Engineer'],
        stack: 'FlashAttention / QuACK / Together Compiler / CUDA & Triton / 弹性 GPU 云',
        signal: '由 Tri Dao、Percy Liang 等顶尖学者联合创立，算子优化与自动化编译闭环处于全球最前沿。'
      },
      {
        region: 'overseas',
        name: 'Anyscale（Ray）',
        hq: '海外一线 · 分布式 AI 计算底座',
        careersUrl: 'https://www.anyscale.com/careers',
        tracks: ['Ray Core / Ray Data / Ray Serve 引擎', 'LLM & RL 分布式编排系统', 'Cloud-Native Multi-Tenant K8s Infra'],
        stack: 'Ray / C++ & Python / Kubernetes / 大规模异构算力调度与数据流',
        signal: '几乎所有主流 RL 后训练框架（verl / OpenRLHF 等）底层均依托 Ray，适合深耕分布式运行时与弹性算力编排的工程师。'
      },
      // Domestic Tier-1 (9)
      {
        region: 'domestic',
        name: 'DeepSeek（深度求索）',
        hq: '国内一线 · 底层系统与算法双顶尖 Lab',
        careersUrl: 'https://www.deepseek.com/',
        tracks: ['深度学习研究员（AGI / 推理 / 多模态）', '核心系统研发（分布式训练 / 推理引擎 / 3FS）', '全栈 / 底层内核与异构芯片适配'],
        stack: 'MLA / MoE / DeepEP / DeepGEMM / DualPipe / 3FS / PTX 级调优与昇腾等异构推理适配',
        signal: '行业公认“不唯资历看极限硬实力”的标杆团队，从开源周（DeepEP / FlashMLA / DualPipe / 3FS）即可直观看出其对第一性原理与硬件光速的极致追求。'
      },
      {
        region: 'domestic',
        name: '字节跳动（Seed / 火山引擎）',
        hq: '国内一线 · 超大算力基础研究与云底座',
        careersUrl: 'https://seed.bytedance.com/',
        tracks: ['Seed 基础模型与多模态研究（含 Top Seed 人才计划）', 'Seed RL / Post-training 与 verl 核心系统', '火山引擎 AI Infra / 推理加速 / 大规模 K8s 集群'],
        stack: 'verl / MegaScale / VeOmni / 大规模异步 RL / 字节自研高性能网络与云原生 GPU 平台',
        signal: '国内算力投入与开源系统产出最密集的阵营之一（开源 verl 已成行业 RL 事实标准之一）；招聘官网见 jobs.bytedance.com。'
      },
      {
        region: 'domestic',
        name: '阿里巴巴（通义千问 Qwen / 阿里云 PAI）',
        hq: '国内一线 · 全球顶级开源基座与云 AI Infra',
        careersUrl: 'https://talent.alibaba.com/',
        tracks: ['通义千问预训练 / 后训练 / Coding & Agent 模型', '阿里云 PAI 分布式训练与推理引擎', '云原生 GPU 调度与异构算力虚拟化'],
        stack: 'Qwen 全尺寸开源基座 / vLLM & SGLang 深度共建 / PAI-Megatron / 云原生弹性集群',
        signal: 'vLLM 官方点名的核心生产采用与贡献方之一，在开源模型影响力与超大规模云端推理部署两端均有大量核心研发岗。'
      },
      {
        region: 'domestic',
        name: '腾讯（混元大模型 / 腾讯云 Infra）',
        hq: '国内一线 · 全模态基座与高并发推理引擎',
        careersUrl: 'https://careers.tencent.com/',
        tracks: ['混元基础模型与多模态 / 3D / Agent 研究', '大集群训练框架与 Angel / 推理加速', '腾讯云高性能算力网络与容器调度'],
        stack: 'MoE 大规模训练 / 高并发低时延在线推理 / vLLM 生产共建 / 业务级 Agent 落地',
        signal: '同样位列 vLLM 官方核心生产采用阵营，兼具万卡底层系统攻坚与十亿级真实产品场景（微信/代码/游戏/内容）的复杂流量考验。'
      },
      {
        region: 'domestic',
        name: '华为昇腾（Ascend / CANN / MindSpore）',
        hq: '国内一线 · 国产全栈算力芯片与软件生态',
        careersUrl: 'https://career.huawei.com/',
        tracks: ['CANN 算子开发（Ascend C）与图编译优化', 'vllm-ascend / MindIE / SGLang 昇腾推理适配', 'MindSpeed 大规模分布式训练与 HCCL 通信', 'CloudMatrix 384 超节点系统架构'],
        stack: '昇腾 NPU / CANN / Ascend C / HCCL / MindSpeed-LLM / vllm-ascend / MindIE',
        signal: '国内国产化算力替代与 DeepSeek 昇腾深度适配的核心主战场，对既懂 NVIDIA CUDA/vLLM 又懂昇腾 CANN/Ascend C 的双栈系统工程师需求极大。'
      },
      {
        region: 'domestic',
        name: '智谱 AI（Zhipu / GLM）',
        hq: '国内一线 · 基座大模型与 GLM/slime 生态',
        careersUrl: 'https://www.zhipuai.cn/',
        tracks: ['GLM 预训练与长程推理 / Coding 模型', 'Post-training RL 与 slime 系统研发', 'AutoGLM（GUI / Phone / Browser Agent）工程与研究'],
        stack: 'GLM 全系列 / slime 高性能 RL 框架 / GUI & Computer-Use Agent / 大规模评测',
        signal: '在推理模型、开源高性能 RL 框架（slime）以及端到端 GUI/Browser Agent 方向均有持续高频的工程与科研产出。'
      },
      {
        region: 'domestic',
        name: '月之暗面（Moonshot AI / Kimi）',
        hq: '国内一线 · 长上下文与训推系统标杆',
        careersUrl: 'https://www.kimi.com/',
        tracks: ['长上下文与推理基座研究（Kimi K 系列）', 'Mooncake 分离式推理架构与 KV-Cache 系统', 'RL Scaling 与 Coding / Deep Research Agent'],
        stack: 'Mooncake（以 KVCache 为中心的 PD 分离架构）/ Checkpoint Engine / Muon 优化器与大规模 RL',
        signal: 'vLLM 官方点名的核心采用与合作方之一，其开源的 Mooncake 架构深刻影响了全行业推理系统设计，极度推崇顶级系统与算法原生创新。'
      },
      {
        region: 'domestic',
        name: 'MiniMax',
        hq: '国内一线 · 全模态与高性价比线性注意力架构',
        careersUrl: 'https://www.minimaxi.com/',
        tracks: ['Hybrid Linear Attention / MoE 基座架构研究', '语音 / 视频 / 文本全模态生成与推理加速', 'Agent 基础设施与全球化 AI 原生产品工程'],
        stack: 'Lightning Attention / MoE / 低延迟流式多模态推理 / 全球化高并发线上服务',
        signal: '在混合线性注意力长上下文架构与全模态低延迟推理成本控制上独具特色，对算法与产品工程双驱动型人才需求旺盛。'
      },
      {
        region: 'domestic',
        name: '阶跃星辰（StepFun）',
        hq: '国内一线 · 多模态推理与底层训推协同',
        careersUrl: 'https://www.stepfun.com/',
        tracks: ['多模态理解/生成统一基座研究', 'Step-3 / 推理架构与软硬协同优化', '端云协同多模态 Agent 工程'],
        stack: 'AFD（Attention-FFN 分离）与多芯片推理协同 / 多模态大模型预训练 / 高吞吐视觉-语言管线',
        signal: '系统底层功底扎实（多位核心成员来自顶尖分布式系统背景），在多模态基座与硬件感知模型架构协同设计方面表现突出。'
      }
    ],
    sourcesLedger: [
      { label: 'Stanford CS336 · Language Models from Scratch', url: 'https://stanford-cs336.github.io/' },
      { label: 'CMU 10-414 · Deep Learning Systems', url: 'https://dlsyscourse.org/' },
      { label: 'MIT 6.5940 · Efficient Deep Learning', url: 'https://hanlab.mit.edu/courses/2024-fall-65940' },
      { label: 'Google DeepMind · How to Scale Your Model', url: 'https://jax-ml.github.io/scaling-book/' },
      { label: 'Hugging Face · The Ultra-Scale Playbook', url: 'https://huggingface.co/spaces/nanotron/ultrascale-playbook' },
      { label: 'Nathan Lambert · RLHF Book & NeurIPS New in ML Guide', url: 'https://rlhfbook.com/' },
      { label: 'Anthropic Engineering · Building Effective Agents & Demystifying Evals', url: 'https://www.anthropic.com/engineering' },
      { label: 'Andrej Karpathy · Agency > Intelligence (X)', url: 'https://x.com/karpathy/status/1894099637218545984' },
      { label: 'Neel Nanda × Chris Olah · GDM Agent 面试 & Anthropic RE 招聘 (X)', url: 'https://x.com/NeelNanda5/status/2083254536140202300' },
      { label: 'Lenny Rachitsky · 官方 Greenhouse 公开薪资基准汇总 (X)', url: 'https://x.com/lennysan/status/2115218529100407161' },
      { label: 'vLLM Official · vLLM Talent Pool & vime (X)', url: 'https://x.com/vllm_project/status/2007314588744728667' },
      { label: 'Tri Dao · CuTe-DSL QuACK & Together Compiler (X)', url: 'https://x.com/tri_dao/status/1943372100774900056' },
      { label: 'Mark Saroufim · CUDA Graph / Persistent Kernels / PDL (X)', url: 'https://x.com/marksaroufim/status/2111649118380777868' },
      { label: 'Thariq & Boris Cherny · Claude Code Harness 减法与多层防注入 (X)', url: 'https://x.com/bcherny/status/2085860677990883454' },
      { label: 'Fuli Luo / MiMo-V2.6 · 规模化异步 RL 实战规模 (X)', url: 'https://x.com/natolambert/status/2100324332916335033' },
      { label: 'LMSYS / SGLang Summit 2026 · 混合集群与 RL 系统解耦 (X)', url: 'https://x.com/lmsysorg/status/2118474290006045075' }
    ]
  }
};
