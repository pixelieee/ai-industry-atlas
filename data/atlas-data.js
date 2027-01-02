// AI Industry Atlas v2026.12 — Structured 6-Domain Systems Architecture Dataset
// All modules verified against 2025–2026 open-source ecosystems (CUDA / Ascend CANN / Cloud-Native / LLM Pipeline)

window.ATLAS_DATA = {
  version: 'v2026.12',
  domains: [
    {
      id: 'infra',
      num: '01',
      short: 'INFRA',
      title: 'AI Infra × 云原生 × 昇腾双生态',
      layersLabel: 'L0–L7',
      subtitle: 'NVIDIA CUDA 与华为昇腾 CANN 全栈对照 · K8s / 磁盘调度 / KV 卸载 / 数据库 / AI SRE 交叉全景',
      hasEcoFilter: true,
      defaultNode: 'op-hw-recipe',
      lenses: [
        { id: 'all', label: '全貌', accent: 'indigo', ids: null },
        { id: 'ds-ascend', label: 'DeepSeek × 昇腾全栈', accent: 'crimson', ids: ['gw-hw','inf-hw-os','inf-hw-off','trn-hw','trn-ds','op-hw-recipe','op-hw-core','dev-hw','sre-obs','hw-hw','fs-io'] },
        { id: 'cloud-cross', label: '★ K8s / 磁盘 / DB / 可靠性', accent: 'amber', ids: ['gw-cn','kv-tier','fs-io','db-vec','k8s-sched','sre-obs','sandbox-pool','hw-disk'] },
        { id: 'infer', label: '在线推理 + KV 卸载', accent: 'indigo', ids: ['gw-cn','gw-nv','gw-hw','inf-nv','inf-hw-os','inf-hw-off','kv-tier','op-nv','op-hw-recipe','k8s-sched','hw-disk'] },
        { id: 'train-rl', label: '预训练 + Agent RL 闭环', accent: 'emerald', ids: ['trn-nv','trn-hw','trn-ds','inf-nv','inf-hw-os','fs-io','db-vec','op-nv','op-hw-core','k8s-sched','sre-obs','sandbox-pool'] },
        { id: 'kernel', label: '底层算子与 KernelBench', accent: 'crimson', ids: ['op-nv','op-hw-recipe','op-hw-core','dev-nv','dev-hw','hw-nv','hw-hw'] }
      ],
      layers: [
        {
          id: 'L7', name: '推理网关与控制面', desc: 'KV 感知路由 · PD 分离 · LoRA 编排',
          nodes: [
            {
              id: 'gw-cn', title: '云原生推理网关与 PD 控制面', eco: 'cn', cross: true, tag: '★ K8s/网关',
              sub: '基于 K8s Gateway API 做前缀缓存粘性路由、Prefill/Decode 分离扩缩与高密度 LoRA 调度',
              repos: ['llm-d v1.0', 'Gateway API Inference Ext', 'AIBrix'],
              links: ['inf-nv', 'inf-hw-os', 'kv-tier', 'k8s-sched'],
              detail: {
                core: '将传统七层负载均衡升级为大模型推理控制面：实时追踪各推理节点的前缀 KV-Cache 分布、排队长度与显存水位，把共享相同前缀的请求路由到同一实例，同时协调 Prefill 与 Decode 节点池独立扩缩。',
                pair: '跨芯片中立（Red Hat/Google/IBM 主导的 llm-d v1.0、字节开源的 AIBrix），向上对接业务 API，向下编排 vLLM / SGLang / vllm-ascend 实例。',
                kpi: ['前缀路由命中率 > 85%', 'TTFT / TPOT P99 尾延迟达标率', 'PD 节点池算力利用率均衡度'],
                pitfall: '【云原生 / K8s + 可靠性核心交叉】直接复用 Envoy / K8s Gateway API、过载保护、熔断与自定义指标弹性伸缩（HPA/KEDA）；若忽略前缀热度倾斜，单纯按最小连接数路由会瞬间打穿 KV 缓存。'
              }
            },
            {
              id: 'gw-nv', title: 'NVIDIA Dynamo 推理控制面', eco: 'nv', cross: false, tag: 'CUDA',
              sub: 'NVIDIA 数据中心级分布式推理编排，同步向自研前沿模型与开源 CUA 代理栈延伸',
              repos: ['NVIDIA Dynamo', 'SGLang Router', 'Nvidia Frontier Models', 'NVIDIA NOCA'],
              links: ['inf-nv', 'kv-tier', 'harness/app-gui'],
              detail: {
                core: '专为大规模 NVIDIA GPU 集群（含 Blackwell GB200 NVL72）打造的数据中心级分布式推理控制面，整合 PD 分离调度与 NIXL 零拷贝 KV 传输。2026 年 12 月黄仁勋公开表态 NVIDIA 正式成为前沿 AI 模型公司，并开源三段隔离桌面代理 NVIDIA/NOCA，与 OpenAI、Anthropic、Google 的关系由纯算力供给转向竞合。',
                pair: '昇腾侧对应华为 MindIE-Motor 与 OmniInfer 的 PD 分离路由调度组件。',
                kpi: ['大规模 MoE 集群 Goodput', 'PD 跨节点 KV 迁移延迟', 'SLO 违约率'],
                pitfall: '与 K8s Operator、服务发现及尾延迟（TTFT/TPOT）SLO 治理强相关；PD 配比失衡会导致 Prefill 排队爆表或 Decode 算力空转。'
              }
            },
            {
              id: 'gw-hw', title: '昇腾 PD 分离网关与企业调度', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '面向 DeepSeek 大 EP 集群的 Prefill/Decode 分离调度与多机高并发推理入口',
              repos: ['MindIE-Motor', 'OmniInfer Router'],
              links: ['inf-hw-os', 'inf-hw-off', 'sre-obs'],
              detail: {
                core: '针对 DeepSeek-V3/R1/V4 等超大规模 MoE 模型在昇腾 Atlas A2/A3 集群上的部署需求，协调 Prefill 集群与 Decode 集群配比、大 EP（专家并行）负载均衡及故障节点秒级摘流。',
                pair: '对标 NVIDIA Dynamo 与 llm-d 的 PD 分离调度层。',
                kpi: ['多机大 EP 并发吞吐', '流式输出首字延迟 TTFT', '单机故障摘流恢复时间'],
                pitfall: '涉及分布式流量调度、健康检查与长连接流式输出的高可用保障；多机推理中单卡掉线若不能及时整体隔离会产生大量超时雪崩。'
              }
            }
          ]
        },
        {
          id: 'L6', name: '大模型推理引擎层', desc: '连续批处理 · PagedAttention · 大 EP',
          nodes: [
            {
              id: 'inf-nv', title: 'NVIDIA 主流开源与官方推理引擎', eco: 'nv', cross: false, tag: 'CUDA',
              sub: 'Continuous Batching、RadixAttention 前缀树复用、FP8/FP4 量化与多 Token 预测',
              repos: ['vLLM', 'SGLang', 'TensorRT-LLM'],
              links: ['gw-cn', 'gw-nv', 'kv-tier', 'op-nv'],
              detail: {
                core: '单机/多机推理执行主干，负责把高并发请求打包成动态批次，精细管理显存分页（PagedAttention / RadixAttention）、Chunked Prefill 与投机解码（MTP）。',
                pair: '昇腾侧对应 vllm-ascend、SGLang-Ascend、MindIE、OmniInfer 与 xLLM。',
                kpi: ['单卡 Decode 吞吐 (tok/s)', 'Chunked Prefill 队头阻塞消除率', '显存碎片率 < 4%'],
                pitfall: '内部请求调度队列防队头阻塞、前缀树缓存淘汰与操作系统/数据库调度理念高度相通；长短请求混跑未开 Chunked Prefill 会直接拉爆短请求延迟。'
              }
            },
            {
              id: 'inf-hw-os', title: '昇腾社区开源推理适配栈', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '以插件/原生后端形式将 vLLM、SGLang 生态平移到昇腾 NPU，实现 DeepSeek 0Day 适配',
              repos: ['vllm-ascend', 'SGLang-Ascend', 'omni-infer', 'xLLM'],
              links: ['gw-hw', 'op-hw-recipe', 'dev-hw'],
              detail: {
                core: 'vllm-ascend 通过 vllm.platform_plugins 挂载到 vLLM 主干；SGLang-Ascend 协同 sgl-kernel-npu 实现 128K 长序列大 EP 推理；omni-infer 提供企业级低延迟 P/D 加速套件；xLLM 专注轻量高吞吐场景。',
                pair: '直接复用并对齐上游 vLLM / SGLang 的 NVIDIA CUDA 后端能力。',
                kpi: ['OpenAI API 生态零改造成本', '128K 长序列 TTFT 与并发吞吐', '大 EP + CP 扩展效率'],
                pitfall: '高度依赖 CANN Toolkit、torch_npu 与插件版本严格对齐；多卡 HCCL 通信抖动会直接体现为 P99 生成停顿。'
              }
            },
            {
              id: 'inf-hw-off', title: '华为昇腾官方推理引擎 MindIE', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '全栈自研推理引擎（MindIE-LLM + MindIE-Service），深度绑定 CANN 与达芬奇架构',
              repos: ['MindIE-LLM', 'MindIE-Service', 'ATB-Models'],
              links: ['gw-hw', 'op-hw-core', 'sre-obs'],
              detail: {
                core: '面向信创与极致多卡吞吐场景的官方主力推理引擎，内置针对 DeepSeek-V3/R1 等 MoE 模型的专用专家并行路径、W8A8/BF16 量化与服务化高并发封装。',
                pair: '定位直接对标 NVIDIA 官方的 TensorRT-LLM + Triton Inference Server。',
                kpi: ['多卡满载吞吐上限', 'W8A8 量化精度无损度', '7×24 生产稳定性'],
                pitfall: '偏向深度硬件绑定优化，定制非标准模型结构时灵活度低于 vllm-ascend / SGLang-Ascend。'
              }
            }
          ]
        },
        {
          id: 'L5', name: '训练与 Agentic RL 引擎', desc: '5D 并行预训练 · 训推解耦 · 异步 RL',
          nodes: [
            {
              id: 'trn-nv', title: 'NVIDIA 预训练与后训练 RL 框架', eco: 'nv', cross: false, tag: 'CUDA',
              sub: '万卡预训练（5D 并行）+ 训推解耦异步 RL（GRPO/DAPO、Partial Rollout）',
              repos: ['Megatron-Core', 'TorchTitan', 'FSDP2', 'verl', 'slime', 'AReaL', 'SkyRL'],
              links: ['inf-nv', 'fs-io', 'op-nv', 'sandbox-pool', 'pretrain/fw-nv', 'rl/eng-nv'],
              detail: {
                core: '预训练阶段通过 Megatron-Core / TorchTitan 压榨万卡 MFU；后训练/RL 阶段通过 verl / slime / AReaL / SkyRL 把推理采样、Agent 沙箱交互与梯度更新拧成异步流水线，消除长尾阻塞。',
                pair: '昇腾侧对应 MindSpeed-Core / MindSpeed-LLM / MindSpeed-RL / MindSpeed-MM。',
                kpi: ['预训练 MFU (45%–55%+)', 'RL 训推权重重分片耗时 (秒级)', '异步多轮 Rollout 利用率'],
                pitfall: '涉及弹性断点续训、慢轨迹异步抢占、训练/推理数值对齐（Train-Inference Mismatch）与多租户算力队列协同。'
              }
            },
            {
              id: 'trn-hw', title: '昇腾 MindSpeed 训练与 RL 套件', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '首发适配 DeepSeek-V3/R1/V4-Flash 预训练与 671B 级大规模 GRPO/PPO 强化学习',
              repos: ['MindSpeed-Core', 'MindSpeed-LLM', 'MindSpeed-RL', 'MindSpeed-MM'],
              links: ['inf-hw-os', 'op-hw-recipe', 'op-hw-core', 'sre-obs', 'pretrain/fw-hw', 'rl/eng-hw'],
              detail: {
                core: '托管在 GitCode/Gitee Ascend 组织的昇腾训练全家桶：MindSpeed-Core 桥接 Megatron 并行原语，MindSpeed-LLM/MM 面向语言与多模态训练，MindSpeed-RL 支持超大规模训推共卡/分离异步 RL。',
                pair: '直接对标 NVIDIA 侧的 Megatron-Core + verl / slime / OpenRLHF 组合。',
                kpi: ['671B 模型千卡/万卡扩展效率', 'HCCL 权重广播延迟', '与 GPU 基线 Loss 偏差'],
                pitfall: '高度依赖集群拓扑感知调度、Checkpoint 异步落盘与万卡故障自动恢复（MindCluster）。'
              }
            },
            {
              id: 'trn-ds', title: 'DeepSeek 并行算法与开源周范式', eco: 'cn', cross: false, tag: 'DS 原创',
              sub: '双向流水线掩盖通信气泡 + MoE 动态专家负载均衡，已在 NV 与昇腾双端落地',
              repos: ['DualPipe', 'EPLB', 'DeepSeek-V3/R1'],
              links: ['trn-nv', 'trn-hw', 'op-nv', 'op-hw-core', 'pretrain/ovl-pipe'],
              detail: {
                core: 'DeepSeek 开源周释放的系统级训练范式：DualPipe 通过双向流水线让前向/反向计算与跨节点 All-to-All 通信几乎完全重叠；EPLB 通过冗余专家复制解决 MoE 负载倾斜。',
                pair: '算法思想硬件中立，原始实现面向 NVIDIA Hopper，已被 MindSpeed 与 CANN 生态快速吸收移植。',
                kpi: ['流水线气泡率 < 5%', '专家间 Token 负载方差', '通信完全掩盖占比'],
                pitfall: '本质是分布式计算中的负载均衡与通信-计算重叠调度问题；DualPipe 需额外权重副本显存预算。'
              }
            }
          ]
        },
        {
          id: 'L4', name: '缓存、存储与数据库底座', desc: 'KV 多级卸载 · NVMe 调度 · 向量/状态库',
          nodes: [
            {
              id: 'kv-tier', title: 'KV-Cache 多级卸载与零拷贝传输', eco: 'cn', cross: true, tag: '★ 磁盘/缓存',
              sub: 'HBM → DRAM → 本地 NVMe SSD 多级缓存池与跨层共享压缩，突破长上下文与多轮 Agent 显存墙',
              repos: ['Mooncake', 'LMCache', 'NIXL', 'SGLang Unified Memory', 'The 2KB Token'],
              links: ['gw-cn', 'inf-nv', 'inf-hw-os', 'hw-disk'],
              detail: {
                core: '将重复前缀的 KV-Cache 从昂贵的 GPU/NPU 显存卸载到主机内存和 NVMe SSD，或通过 RDMA 零拷贝迁移。2026 年 12 月下旬再现两项突破：SGLang Unified Memory 让 Beam 1.0 在同样 4 张 B300 上，能容纳的 75K-token 请求数为原来的 4.7 倍；The 2KB Token（arXiv:2612.40502v1）借 64–72 倍跨层共享 int4 KV 与融合 Triton 核，单张 24GB L4 即可并发 64 条 32k 序列（超 2M token）；同期 MiniMax M4 结合 MSA2（相对 M3 每层 KV 足迹降至 1/4）与 MFlashKV 在 GB300 NVL72 跑出 960 并发 P90 136 tok/s/user（SemiAnalysis 原帖称 130+）。',
                pair: '硬件中立架构：NIXL 偏 NVIDIA 侧高速传输栈，Mooncake / LMCache 已被 vLLM、SGLang 及昇腾推理生态广泛对接。',
                kpi: ['跨级 KV 命中率', 'SSD 顺序预取带宽利用率', 'NVMe 写放大系数 (WAF)'],
                pitfall: '【磁盘调度 + 数据库缓存引擎强交叉】核心难点是前缀淘汰算法（类似 DB Buffer Pool）、块对齐防 SSD 写放大、io_uring / Direct IO / GDS 榨干盘带宽。'
              }
            },
            {
              id: 'fs-io', title: 'AI 高吞吐存储与异步 Checkpoint 调度', eco: 'cn', cross: true, tag: '★ 存储/IO',
              sub: '百 TB 语料随机读 + 万卡 TB 级 Checkpoint 异步刷盘 + 百 GB 模型权重冷启动加速',
              repos: ['DeepSeek 3FS', 'JuiceFS', 'Alluxio', 'Lustre'],
              links: ['trn-nv', 'trn-hw', 'hw-disk', 'data/sto-lake'],
              detail: {
                core: 'DeepSeek 开源的 3FS 基于 NVMe+RDMA 提供超高随机读吞吐；JuiceFS / Alluxio 在云原生对象存储（S3）之上构建 POSIX 缓存加速层，解决训练喂数、Checkpoint 写盘和容器权重冷启动瓶颈。',
                pair: '跨 NVIDIA 与昇腾集群通用，是万卡集群不让算力“饿死”的关键底座。',
                kpi: ['集群聚合吞吐 (TB/s)', 'Checkpoint 阻塞训练时间 < 5s', '模型镜像冷启动秒级加速'],
                pitfall: '【磁盘调度 + 存储系统 + 可靠性核心交叉】必须做好读写 IO 优先级隔离（防止刷 Checkpoint 打爆读训练数据）、元数据高并发防护与故障无缝切换。'
              }
            },
            {
              id: 'db-vec', title: '向量检索、多模态列存与 Agent 状态库', eco: 'cn', cross: true, tag: '★ 数据库',
              sub: 'SSD 级图索引（DiskANN）、多模态列存（Lance）与长程 Agent 持久化状态机',
              repos: ['LanceDB (Lance)', 'DiskANN', 'Milvus / Qdrant', 'Temporal / PG'],
              links: ['hw-disk', 'data/fmt-lance', 'harness/mem-arch', 'harness/orch-dur'],
              detail: {
                core: '支撑 RAG 混合查询、百亿级向量在 SSD 上的低内存检索（DiskANN）、多模态训练数据零拷贝随机访问（Lance 格式），以及长程 Agent 执行步骤的持久化状态机与断点恢复（Temporal / PostgreSQL）。',
                pair: '跨云与跨芯片通用，连接底层数据存储与上层 Agent Harness / 评测轨迹库。',
                kpi: ['SSD 向量召回 P99 < 20ms', '标量+向量混合过滤准确率', 'WAL 故障恢复零丢步'],
                pitfall: '【数据库内核核心交叉】SSD 友好图索引布局、标量过滤与向量召回联合查询优化器、WAL 事务幂等与多租户隔离。'
              }
            }
          ]
        },
        {
          id: 'L3', name: '前沿菜谱、算子库与通信', desc: 'DeepSeek 算子 · CANN 开源全家桶 · 集合通信',
          nodes: [
            {
              id: 'op-nv', title: 'NVIDIA 与 DeepSeek 原生极致算子库', eco: 'nv', cross: false, tag: 'CUDA/DS',
              sub: 'FP8 矩阵乘、MLA 解码核、MoE 跨卡通信库及标准基础算子库',
              repos: ['DeepGEMM', 'FlashMLA', 'DeepEP', 'FlashInfer', 'CUTLASS', 'NCCL'],
              links: ['inf-nv', 'trn-nv', 'dev-nv', 'hw-nv'],
              detail: {
                core: 'DeepSeek 开源周针对 Hopper 架构释放了 DeepGEMM（FP8 GEMM）、FlashMLA（潜变量注意力解码）与 DeepEP（低延迟 MoE All-to-All 通信），叠加 NVIDIA 官方 cuBLAS/cuDNN/CUTLASS/NCCL 与 FlashInfer 构成性能天花板。',
                pair: '昇腾侧全面对标 CANN 开源算子家族（cann-recipes-infer/train、ops-transformer、CATLASS、HCCL/hcomm）。',
                kpi: ['Tensor Core 理论算力达成率', 'All-to-All 跨机总线带宽占比', 'FP8 数值误差容限'],
                pitfall: 'NCCL/DeepEP 的跨机通信性能直接受底层 RoCE/IB 网络拥塞控制（ECN/PFC）和 K8s 拓扑亲和性制约。'
              }
            },
            {
              id: 'op-hw-recipe', title: 'CANN 开源菜谱库（DeepSeek 0Day 主阵地）', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: 'GitCode cann 组织下的推理/训练极致优化样板间，涵盖稀疏注意力、FP8/MXFP4 与部署脚本',
              repos: ['cann-recipes-infer', 'cann-recipes-train', 'sgl-kernel-npu'],
              links: ['inf-hw-os', 'trn-hw', 'op-hw-core', 'dev-hw'],
              detail: {
                core: 'cann-recipes-infer 提供 DeepSeek-V3/V4/V4.1-Flash、Qwen、Kimi 等前沿模型的端到端昇腾加速菜谱（Attention-FFN 分离、稀疏 FlashAttention、Lightning Indexer、FP8/MXFP4 量化）；成熟算子会沉淀进 CANN 核心库或被 vllm-ascend / SGLang 集成。',
                pair: '等价于 NVIDIA 侧的 DeepGEMM/FlashMLA/DeepEP + TensorRT-LLM examples 最佳实践合集。',
                kpi: ['前沿新模型 0Day 适配速度', '稀疏注意力与量化端到端加速比', '单机/超节点吞吐基线'],
                pitfall: '与 CANN Toolkit 小版本号及硬件代际（Atlas A2 / A3 / 950）强相关，构建自定义算子前必须锁定匹配的 Git Tag。'
              }
            },
            {
              id: 'op-hw-core', title: 'CANN 开源核心算子库与集合通信', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '神经网络/Transformer 专用算子、达芬奇矩阵模板库、跨芯片通用算子与多卡通信',
              repos: ['ops-transformer', 'ops-nn', 'CATLASS', 'FlagGems', 'HCCL / hcomm'],
              links: ['op-hw-recipe', 'inf-hw-off', 'trn-hw', 'dev-hw', 'hw-hw'],
              detail: {
                core: '在 GitCode `cann` 组织逐步开源的核心底座：ops-transformer 提供 FlashAttention 与 MoE 算子，ops-nn 支持 FP8/MXFP8/MXFP4 新精度，CATLASS 对标 CUTLASS 提供达芬奇 Cube 核模板，FlagGems 提供 Triton 跨芯片算子，hcomm/HCCL 负责多机高速集合通信。',
                pair: '一一对标 NVIDIA 侧的 FlashInfer/cuDNN、CUTLASS、Triton Kernel 与 NCCL/DeepEP。',
                kpi: ['Cube/Vector 核双流水掩盖率', 'HCCL 多机集合通信带宽', '新精度算子覆盖度'],
                pitfall: 'hcomm/HCCL 的集合通信故障检测与慢链路隔离是昇腾万卡可靠性工程的核心切入点。'
              }
            }
          ]
        },
        {
          id: 'L2', name: '算子编程、编译与剖析', desc: 'Kernel DSL · 图编译 · 波形剖析 · 算子基准',
          nodes: [
            {
              id: 'dev-nv', title: 'NVIDIA 算子开发、编译与 Profiler', eco: 'nv', cross: false, tag: 'CUDA',
              sub: 'CUDA C++ / Triton / torch.compile + Nsight 波形剖析 + KernelBench',
              repos: ['CUDA Toolkit', 'Triton', 'torch.compile', 'nsys / ncu', 'KernelBench'],
              links: ['op-nv', 'hw-nv', 'eval/bm-kern'],
              detail: {
                core: '面向 GPU 编写与优化底层 Kernel 的完整工具链：从高生产力 Python DSL（Triton）到贴近硬件的 CUDA C++/PTX，配合 Nsight Systems（类 Verilog 时间轴波形）和 Nsight Compute 定位气泡与 Roofline 带宽瓶颈。',
                pair: '昇腾侧完全对应 Ascend C / PyPTO / TileLang-Ascend / triton-ascend + MindStudio Insight + CANNBench。',
                kpi: ['Roofline 硬件极限逼近率', 'SRAM/Shared Memory 命中率', 'Kernel 间空隙气泡占比'],
                pitfall: '系统级 Profiler（nsys / Perfetto）常与 Linux perf / eBPF 联用，定位 CPU 侧调度和 IO 阻塞导致的 GPU 空转。'
              }
            },
            {
              id: 'dev-hw', title: '昇腾 CANN 编程体系与多级 DSL', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: 'Ascend C + PyPTO + TileLang-Ascend + triton-ascend + torch_npu + CANNBench',
              repos: ['Ascend C', 'PyPTO', 'TileLang-Ascend', 'triton-ascend', 'torch_npu', 'MindStudio Insight', 'CANNBench'],
              links: ['op-hw-recipe', 'op-hw-core', 'hw-hw', 'eval/bm-kern'],
              detail: {
                core: '昇腾多级算子开发生态：底层有 Ascend C，中层推出 PyPTO（Parallel Tensor/Tile Operation）与 TileLang-Ascend / triton-ascend 让开发者用 Python 块级语法高效编译到 NPU，torch_npu 承接 PyTorch，MindStudio Insight 负责时序波形剖析。',
                pair: '对标 NVIDIA 的 CUDA C++、Triton、PyTorch torch.cuda、Nsight 与 KernelBench。',
                kpi: ['Python DSL 编译后相对手写 Ascend C 性能比', 'Host-Device 同步空隙耗时', 'CANNBench fast_p'],
                pitfall: 'MindStudio Insight 的 Host-Device 协同时间轴能直观暴露磁盘读数、主机内存拷贝和网络通信瓶颈。'
              }
            }
          ]
        },
        {
          id: 'L1', name: '云原生编排、调度与可靠性', desc: 'K8s 拓扑调度 · 算力切分 · 沙箱池 · AI SRE',
          nodes: [
            {
              id: 'k8s-sched', title: 'K8s AI 拓扑调度、队列与算力切分', eco: 'cn', cross: true, tag: '★ K8s/调度',
              sub: 'Gang 成组调度、多租户队列、DRA 声明式加速卡分配与分数卡切分',
              repos: ['Kueue', 'Volcano', 'K8s DRA', 'LeaderWorkerSet', 'KAI-Scheduler / HAMi'],
              links: ['gw-cn', 'trn-nv', 'trn-hw', 'hw-nv', 'hw-hw', 'pretrain/infra-topo'],
              detail: {
                core: '填补原生 K8s 在 AI 场景的短板：Kueue 管多租户作业排队与配额借用；Volcano 提供拓扑感知与 Gang 调度；K8s DRA（v1.34/1.35 GA）取代传统 Device Plugin 实现声明式硬件分配；LWS 管多机一体推理 Pod 组；KAI-Scheduler/HAMi 支持分数卡切分消除碎片。',
                pair: '跨 NVIDIA 与昇腾通用（Volcano 在昇腾集群中更是默认核心调度组件）。',
                kpi: ['集群加速卡分配率与碎片率', 'NVLink/HCCS 拓扑亲和命中率', '多租户作业排队公平性'],
                pitfall: '【K8s / 云原生核心交叉】无需从头学模型算法，直接用 K8s 调度器、CRD/Operator 与拓扑编排能力切入 AI Infra 核心层。'
              }
            },
            {
              id: 'sre-obs', title: '双生态集群运维、可观测与容错自愈（AI SRE）', eco: 'cn', cross: true, tag: '★ AI SRE',
              sub: '硬件健康巡检、SDC 静默错检、慢卡/慢盘定位、故障秒级隔离与弹性续训',
              repos: ['GPU-Operator / DCGM', 'MindCluster / ClusterD / NPU-Exporter', 'eBPF / Prometheus'],
              links: ['trn-nv', 'trn-hw', 'gw-hw', 'hw-nv', 'hw-hw', 'pretrain/rel-sre'],
              detail: {
                core: '保障万卡集群有效训练时长（Goodput）：NVIDIA 侧用 GPU-Operator + DCGM-Exporter，昇腾侧用 MindCluster（ClusterD + Ascend-docker-runtime + NPU-Exporter），结合 eBPF 追踪网络重传和磁盘慢 IO，实现坏卡自动摘除、热备顶替与自动续训。',
                pair: 'NVIDIA GPU-Operator + DCGM ↔ 华为昇腾 MindCluster（ClusterD + NPU-Exporter + Ascend-docker-runtime）。',
                kpi: ['有效训练时长 Goodput > 95%', '故障自动隔离与续训 MTTR < 5 min', 'SDC 静默数据损坏检出率'],
                pitfall: '【系统可靠性与运维排障核心交叉】万卡集群掉卡与慢节点排查，极度依赖 Linux 内核、网络、存储与大规模 SRE 实战直觉。'
              }
            },
            {
              id: 'sandbox-pool', title: '云原生 Agent 隔离沙箱与快照池', eco: 'cn', cross: true, tag: '★ K8s/沙箱',
              sub: '毫秒级拉起安全隔离终端/浏览器环境，并探索 WASM 真 Linux 微沙箱支撑轻量无依赖执行',
              repos: ['Firecracker', 'Kata Containers', 'gVisor', 'CRIU', 'E2B / Modal / Daytona', 'pithings/unkernel / unkernel-rs'],
              links: ['trn-nv', 'hw-disk', 'rl/sbx-roll', 'eval/sbx-eval', 'harness/sbx-prod'],
              detail: {
                core: '当 Coding Agent / Browser Use 执行不可信代码或操作浏览器时，必须隔离宿主内核并支持并发数千个环境秒级启停与状态回滚；除微虚拟机与预热容器池外，2026-12-31 Simon Willison 介绍了将 Linux 编译至 WASM 的 pithings/unkernel 与基于 Wasmtime 提供 Rust/Python 封装的 NJannasch/unkernel-rs（v0.1.0 发于 11-28），展示跨平台超轻量微 VM 隔离路径。',
                pair: '跨芯片通用，运行在 CPU/混合云原生节点池上，与 GPU/NPU 推理节点协同工作。',
                kpi: ['沙箱冷启动 P99 < 300ms', '单宿主机并发容器/浏览器密度', '零内核逃逸与僵尸进程零累积'],
                pitfall: '【云原生 + 磁盘快照 + Browser Use 黄金交汇点】涉及 OverlayFS/写时复制磁盘调度、网络隔离、容器冷启动优化与高密度资源超卖。'
              }
            }
          ]
        },
        {
          id: 'L0', name: '物理算力、互联与存储介质', desc: 'GPU/NPU 超节点 · 无损网络 · NVMe 阵列',
          nodes: [
            {
              id: 'hw-nv', title: 'NVIDIA 算力与超节点互联', eco: 'nv', cross: false, tag: 'GPU HW',
              sub: 'H100 / H200 / B200 / GB200 NVL72 + NVLink / InfiniBand / Spectrum-X RoCE',
              repos: ['GB200 NVL72', 'NVLink / NVSwitch', 'InfiniBand / Spectrum-X'],
              links: ['dev-nv', 'op-nv', 'k8s-sched', 'sre-obs'],
              detail: {
                core: '提供 FP8/FP4 Tensor Core 算力、高带宽 HBM3e 显存以及机内/超节点 NVLink 与机间 InfiniBand/RoCE 无损互联。',
                pair: '对应华为昇腾 Atlas 800I/T A2/A3 超节点体系。',
                kpi: ['HBM 带宽 (TB/s)', '机内 NVLink 与机间 RDMA 带宽', '光模块年失效率'],
                pitfall: 'RDMA 网络无损队列（PFC/ECN）调优与光模块闪断监测直接决定上层分布式训练可靠性。'
              }
            },
            {
              id: 'hw-hw', title: '华为昇腾 NPU 与超节点集群', eco: 'hw', cross: false, tag: 'NPU HW',
              sub: 'Atlas 800 A2/A3（910B/910C/950 系列）+ 达芬奇 Cube/Vector 核 + HCCS / RoCE',
              repos: ['Ascend 910B / 910C / 950', 'HCCS 超节点总线', 'RoCE 组网'],
              links: ['dev-hw', 'op-hw-core', 'k8s-sched', 'sre-obs'],
              detail: {
                core: '华为昇腾 AI 处理器与超节点集群（支持大规模大 EP 推理和千卡/万卡训练），采用达芬奇架构（Cube 矩阵核 + Vector 向量核），机内/超节点通过 HCCS 高速互联，机间通过 RoCE 互联。',
                pair: '对标 NVIDIA GPU 与 NVLink / InfiniBand 超节点体系。',
                kpi: ['超节点 HCCS 互联规模与带宽', 'Cube/Vector 硬件利用率', '集群硬件在线率'],
                pitfall: '超节点拓扑感知和高速网卡/光模块健康监测必须与 MindCluster 深度联动。'
              }
            },
            {
              id: 'hw-disk', title: '高速本地 NVMe SSD 与分布式存储硬件', eco: 'cn', cross: true, tag: '★ 磁盘底座',
              sub: 'PCIe 5.0 NVMe 阵列、RDMA 存储网卡、对象存储池（KV 卸载与 Checkpoint 物理承载体）',
              repos: ['PCIe Gen5 NVMe', 'GPUDirect Storage (GDS)', 'S3 / Ceph'],
              links: ['kv-tier', 'fs-io', 'db-vec', 'sandbox-pool'],
              detail: {
                core: '承接多级 KV-Cache 卸载、DiskANN 向量索引、3FS/JuiceFS 缓存盘和万卡异步 Checkpoint 刷盘的物理存储介质。',
                pair: '全生态通用物理存储底座。',
                kpi: ['单盘顺序读写 GB/s 与随机 IOPS', 'NVMe GC 尾延迟 P99.9', '盘片寿命 DWPD'],
                pitfall: '【磁盘调度物理根基】NVMe 队列深度、磨损均衡、GC 尾延迟抖动会直接传导成大模型 TTFT 飙升或万卡训练卡顿。'
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // DOMAIN 02: DATA ENGINEERING
    // =========================================================================
    {
      id: 'data',
      num: '02',
      short: 'DATA',
      title: 'LLM 数据工程与合成管线',
      layersLabel: 'L0–L6',
      subtitle: '从 PB 级底层数据湖、GPU 加速去重、分类器精筛到可验证合成轨迹与退火配比',
      hasEcoFilter: false,
      defaultNode: 'etl-dedup',
      lenses: [
        { id: 'all', label: '全貌', accent: 'indigo', ids: null },
        { id: 'pretrain-etl', label: '百 TB 预训练清洗主线', accent: 'indigo', ids: ['sto-lake','fmt-seq','etl-parse','etl-dedup','flt-heur','flt-clf','mix-tok','mix-ratio'] },
        { id: 'synth', label: '★ 合成数据与轨迹飞轮', accent: 'emerald', ids: ['syn-rew','syn-ver','syn-traj','mix-anneal','fmt-lance','gov-decontam'] },
        { id: 'storage-cross', label: '★ 存储 / 磁盘 IO / DB 交叉', accent: 'amber', ids: ['sto-lake','fmt-seq','fmt-lance','etl-dedup','gov-pii'] },
        { id: 'audit', label: '防污染与退火配比', accent: 'crimson', ids: ['gov-decontam','gov-pii','mix-ratio','mix-anneal','flt-clf'] }
      ],
      layers: [
        {
          id: 'L6', name: '数据治理、血缘与防污染', desc: '可复现血缘 · 基准防泄露 · 隐私合规',
          nodes: [
            {
              id: 'gov-decontam', title: '基准去污染与泄露审计', eco: 'cn', cross: false, tag: '评测防线',
              sub: '13-gram 精确匹配 + 语义相似度剔除测试集泄露，保证下游榜单成绩真实可信',
              repos: ['N-gram Decontam', 'Suffix Array', 'Embedding Audit'],
              links: ['mix-anneal', 'syn-ver', 'eval/stat-contam'],
              detail: {
                core: '在数据进入训练集前，与主流评测基准（SWE-bench、LiveCodeBench、GPQA、HLE 等）交叉比对，清除原题、改写题及参考答案泄露。',
                pair: '贯穿预训练语料与后训练合成数据的统一准入门禁。',
                kpi: ['污染漏检率', '正常高质量语料误删率 < 0.1%', '审计全覆盖率 100%'],
                pitfall: '只做精确字符串去污染防不住翻译/改写泄露；若 GitHub Issue 或评测容器镜像被整库爬入代码语料，会导致严重虚假高分。'
              }
            },
            {
              id: 'gov-pii', title: 'PII 脱敏、版权与数据血缘版本库', eco: 'cn', cross: true, tag: '★ 合规/DB',
              sub: '正则+NER 抹除密钥/隐私标识，冻结每批训练 token 的来源快照与过滤算子版本',
              repos: ['Presidio / Regex', 'LakeFS / DVC', 'Iceberg Metadata'],
              links: ['sto-lake', 'etl-dedup'],
              detail: {
                core: '维护“模型权重 ↔ 训练快照 ↔ 数据配方版本 ↔ 过滤算子 commit”的强血缘关系，确保任意一次 Loss 异常或安全事故都能定位到具体数据源。',
                pair: '数据湖事务表与版本控制系统协同。',
                kpi: ['敏感凭据/PII 残留率', '跨季度配方回溯定位耗时'],
                pitfall: '缺乏数据版本冻结机制会导致“同样代码重跑一遍却复现不出上个月的模型效果”。'
              }
            }
          ]
        },
        {
          id: 'L5', name: '配比、词表与课程调度', desc: 'Tokenizer · 代理配比 · 退火扩窗',
          nodes: [
            {
              id: 'mix-tok', title: 'Tokenizer 与词表压缩优化', eco: 'cn', cross: false, tag: '核心底座',
              sub: 'Byte-level BPE、数字单切分、代码缩进与多语言压缩率权衡',
              repos: ['tiktoken', 'SentencePiece', 'HF Tokenizers'],
              links: ['fmt-seq', 'pretrain/arch-attn'],
              detail: {
                core: '决定模型每读入 1 个汉字、代码关键字或数学公式消耗多少 token；词表太大拖慢 Embedding/LM Head 计算，太小拉长序列导致推理变慢。',
                pair: '一旦开启大规模预训练，词表几乎不可中途变更，必须在立项期反复压测。',
                kpi: ['中/英/代码字节压缩比 (Bytes/Token)', '数字拆分一致性', '未登录词零退化'],
                pitfall: '把多位数字合并成不规则 token 会显著损伤算术与表格推理能力。'
              }
            },
            {
              id: 'mix-ratio', title: 'Scaling Law 代理配比（Data Mixing）', eco: 'cn', cross: false, tag: '配方科学',
              sub: '先用小模型跑配比网格，推算大模型在网页/代码/数学/论文间的最优比例',
              repos: ['DoReMi / RegMix', 'Data-Juicer', 'Proxy Scaling'],
              links: ['flt-clf', 'mix-anneal', 'pretrain/fw-nv'],
              detail: {
                core: '在数十万亿 token 中动态决定通用网页、高质量代码、数学推演、STEM 论文、多语言与合成数据的配比，追求单位 FLOPs 下最大下游增益。',
                pair: '配合 Data-Juicer 诊断面板与代理小模型实验曲线迭代。',
                kpi: ['固定 FLOPs 下 Validation Loss 降幅', '代码/数学/通用三维度均衡分'],
                pitfall: '小模型上最优的配比不一定完全外推到超大 MoE；过度重复小体量高质量语料（>4–8 epochs）会出现收益衰减。'
              }
            },
            {
              id: 'mix-anneal', title: 'Mid-Training 退火与长上下文扩窗', eco: 'cn', cross: false, tag: '冲刺阶段',
              sub: '训练末期学习率衰减时猛拉高密代码/数学/推理占比，并分阶段扩窗至 128K–1M',
              repos: ['Annealing Mix', 'Repo-level Packing', 'Long-Context 1M'],
              links: ['syn-rew', 'syn-ver', 'pretrain/arch-attn'],
              detail: {
                core: '在最后 5%–10% token 退火阶段，把最高密度教材、整仓库代码拓扑拼接、长链条推理与长文档打包喂给模型，往往能贡献一半以上的榜单跃升。',
                pair: '衔接预训练末期与后训练 SFT 的关键桥梁阶段。',
                kpi: ['退火后 MATH/LiveCodeBench 净增益', '128K–1M 有效推理窗口保持率'],
                pitfall: '随机拼短文档充当长上下文（没有真实跨段依赖）只能骗过简单大海捞针，实际长程代码理解依然崩塌。'
              }
            }
          ]
        },
        {
          id: 'L4', name: '合成数据与轨迹飞轮', desc: '突破公开语料枯竭 · 确定性验证器造高纯燃料',
          nodes: [
            {
              id: 'syn-rew', title: '语料重写与知识密度提纯', eco: 'cn', cross: false, tag: '防枯竭',
              sub: '仿 Nemotron-CC / FineWeb-Edu 思路，用强模型将松散网页改写成教材、问答与结构化推理',
              repos: ['Nemotron-CC', 'Cosmopedia', 'Synthetic Textbooks'],
              links: ['flt-clf', 'mix-anneal'],
              detail: {
                core: '传统激进过滤会丢掉高达 90% 原始网页造成“数据饥荒”；通过强模型对中低质网页提炼、重写并补充推理步骤，可将高价值 token 规模放大数倍。',
                pair: '依赖 vLLM / SGLang 离线大批量批处理推理集群驱动。',
                kpi: ['相对原网页的单位 token 学习效率倍率', '每十亿 token 合成算力成本'],
                pitfall: '模板单一会导致严重风格同质化和模型坍塌（Model Collapse），必须混合多视角改写并保留高熵真实语料。'
              }
            },
            {
              id: 'syn-ver', title: '可验证代码 / 数学推理链构造', eco: 'cn', cross: false, tag: '核心壁垒',
              sub: '对同一难题采样多条思维链，只保留通过单测/符号验证器的推理轨迹（Rejection Sampling）',
              repos: ['Rejection Sampling', 'Unit-Test Verifier', 'math_verify'],
              links: ['mix-anneal', 'rl/rew-rlvr', 'rl/alg-sft'],
              detail: {
                core: '通过编译器、单元测试、形式化证明器或符号计算引擎做确定性裁判，自动化筛选出高质量长思维链（Long-CoT）作为 SFT 冷启动和蒸馏语料。',
                pair: '直接复用 RLVR 的验证器集群。',
                kpi: ['验证器通过率', '题目难度梯度分布', '防绕过测试作弊率'],
                pitfall: '仅靠最终答案对错过滤容易混入“过程瞎蒙但答案碰巧对”的伪推理链，需要结合一致性投票或步骤审校。'
              }
            },
            {
              id: 'syn-traj', title: 'Agent 交互轨迹与失败复盘数据', eco: 'cn', cross: false, tag: 'Agent 燃料',
              sub: '收集 SWE 仓库修 Bug、终端运维、Browser Use 与社区 CC0 脱敏编码轨迹，提取纠错示范',
              repos: ['SWE Trajectories', 'Browser-Use Traces', 'CommonTraces (CC0)', 'Error Recovery'],
              links: ['fmt-lance', 'rl/async-rl', 'harness/obs-trace'],
              detail: {
                core: '真实世界中 Agent 最缺的是“工具报错后怎么看日志、怎么回退换方案”；除自建容器与浏览器沙箱外，2026 年 12 月社区借 commontraces.org 发起 CC0 脱敏编码轨迹共享反制，用本地密钥清洗 CLI 把真实多轮操作语料反哺开源模型。',
                pair: '与线上 Harness 可观测 Trace 形成数据飞轮闭环。',
                kpi: ['多轮纠错轨迹占比', '环境状态真实性', '有效步数比'],
                pitfall: '合成环境过于极简或脱离真实页面/仓库噪声，训出来的 Agent 一上生产环境就失灵；开放轨迹池必须严守本地凭据脱敏红线。'
              }
            }
          ]
        },
        {
          id: 'L3', name: '质量打分与模型分类过滤', desc: '从启发式规则全面转向小模型集成分类器',
          nodes: [
            {
              id: 'flt-heur', title: '语言识别与启发式规则过滤', eco: 'cn', cross: false, tag: '线性粗筛',
              sub: '极低 CPU 开销筛掉乱码、导航栏垃圾、重复行、过短文本与异常符号占比',
              repos: ['FastText LID', 'FineWeb-2 Rules', 'Gopher / C4'],
              links: ['etl-dedup', 'flt-clf'],
              detail: {
                core: '在进入昂贵的模型打分和全局去重之前，用线性吞吐的轻量规则迅速砍掉 40%–60% 明显垃圾文本，大幅节省后续算力与存储 Shuffle。',
                pair: 'FineWeb-2 已将这套规则推广适配到 1,000+ 种语言。',
                kpi: ['单核吞吐 (MB/s)', '垃圾召回率', '代码/数学符号误杀率'],
                pitfall: '直接拿英文网页的标点/行长规则去过滤代码或中文古籍，会把最值钱的语料整批误杀。'
              }
            },
            {
              id: 'flt-clf', title: '神经质量分类器与教育价值打分', eco: 'cn', cross: false, tag: '精筛核心',
              sub: '强模型标出种子分数，蒸馏出轻量 FastText/DeBERTa 分类器给全网百亿文档打分',
              repos: ['FineWeb-Edu Classifier', 'DCLM FastText', 'Nemotron Ensemble'],
              links: ['flt-heur', 'mix-ratio', 'syn-rew'],
              detail: {
                core: '业界公认比纯规则强一个量级的精筛范式：先让前沿大模型按教育/知识/推理价值打分 10 万条种子，再训极速小分类器扫全量数据。',
                pair: 'DCLM FastText 极致吞吐 ↔ FineWeb-Edu DeBERTa 精细回归 ↔ Nemotron 多分类器集成。',
                kpi: ['GPU/CPU 推理吞吐 (文档/秒)', '高分区间下游基准收敛加速比'],
                pitfall: '单一教育分类器会过度偏好百科和论文，砍掉实用编程讨论和长尾常识，必须多维度打分分桶采样。'
              }
            }
          ]
        },
        {
          id: 'L2', name: '分布式解析、清洗与多级去重', desc: 'GPU 加速去重 · 高保真 PDF/公式/AST 抽取',
          nodes: [
            {
              id: 'etl-parse', title: '高保真网页、PDF、公式与代码抽取', eco: 'cn', cross: false, tag: '源头提质',
              sub: '保留代码块缩进、Markdown 表格、LaTeX 数学公式与跨栏 PDF 阅读顺序',
              repos: ['Trafilatura / Resiliparse', 'MinerU', 'Tree-sitter AST'],
              links: ['etl-dedup', 'sto-lake'],
              detail: {
                core: '传统纯文本抽取会把数学公式和表格嚼成乱码；现代管线专门投入算力做版面识别、公式还原和代码 AST 语法树过滤，直接决定 STEM 与 Coding 能力上限。',
                pair: '网页用 Resiliparse/Trafilatura，论文 PDF 用 MinerU，代码用 Tree-sitter。',
                kpi: ['公式/表格还原准确率', '单卡 PDF 解析页数/秒'],
                pitfall: '劣质 OCR/PDF 解析会把双栏论文拦腰拼错，把模型训成胡言乱语生成器。'
              }
            },
            {
              id: 'etl-dedup', title: '分布式精确、模糊与语义去重引擎', eco: 'cn', cross: true, tag: '★ 磁盘/Shuffle',
              sub: 'Exact URL/行去重 → GPU 加速 MinHash LSH 文档模糊去重 → Embedding 语义聚类去重',
              repos: ['Datatrove', 'NeMo Curator (cuDF)', 'Smallpond', 'Data-Juicer', 'Ray Data'],
              links: ['etl-parse', 'flt-heur', 'sto-lake'],
              detail: {
                core: '互联网语料有海量镜像站、模板页和轻微改写副本；去重不仅省算力，还能大幅降低模型死记硬背和过拟合风险。',
                pair: 'Hugging Face Datatrove（CPU/Slurm）↔ NVIDIA NeMo Curator（RAPIDS cuDF GPU 加速可达 TB/小时）↔ DeepSeek Smallpond。',
                kpi: ['PB 级全局 Shuffle 耗时', '内存/磁盘峰值占用', '节点横向扩展效率'],
                pitfall: '【存储与系统深水区】百亿文档的 MinHash LSH 全局连通分量计算极易打爆磁盘 Shuffle IO 和网络带宽，必须靠分桶归并或 GPU 加速化解。'
              }
            }
          ]
        },
        {
          id: 'L1', name: '高吞吐序列化与流式加载', desc: '消除百万小文件元数据爆炸 · 零拷贝随机读',
          nodes: [
            {
              id: 'fmt-seq', title: '预训练顺序流与内存映射格式', eco: 'cn', cross: true, tag: '★ 存储IO',
              sub: '将百万文档打包成大块二进制或 tar 流，彻底绕开文件系统海量 inode 元数据瓶颈',
              repos: ['WebDataset (tar)', 'Megatron mmap', 'MosaicML Streaming'],
              links: ['sto-lake', 'mix-tok', 'pretrain/fw-nv'],
              detail: {
                core: '万卡训练时每个进程若直接打开成千上万个小 JSONL 文件，元数据服务器会瞬间雪崩；打包成大块连续分片后可按大块顺序预读并支持确定性断点续读。',
                pair: 'WebDataset（多模态图文标配）↔ Megatron IndexedDataset（纯文本预训练标配）。',
                kpi: ['单节点喂数带宽 (GB/s)', 'DataLoader 阻塞 GPU 占比 < 1%', '断点精确对齐 sample index'],
                pitfall: '分布式全局 Shuffle 若只做局部打乱，容易让同一领域连续出现引发训练 Loss 周期性剧烈震荡。'
              }
            },
            {
              id: 'fmt-lance', title: '多模态列存与零拷贝随机访问格式', eco: 'cn', cross: true, tag: '★ 数据库',
              sub: '兼具 Parquet 扫描性能与毫秒级随机行读取、向量索引与版本控制的新一代 AI 格式',
              repos: ['Lance / LanceDB', 'Parquet / Arrow', 'DuckDB'],
              links: ['sto-lake', 'syn-traj', 'infra/db-vec'],
              detail: {
                core: '在数据探索、多模态样本抽查、RL 轨迹回放与向量检索场景，Parquet 随机读极慢；Lance 通过原生随机访问布局和零拷贝 Arrow 生态弥补这一短板。',
                pair: 'Parquet 偏离线批处理分析 ↔ Lance 偏多模态随机采样与嵌入式向量检索。',
                kpi: ['随机读取延迟 (ms)', '多模态分片扫描吞吐', '增量追加写入开销'],
                pitfall: '把超大图/视频直接塞进传统 Parquet 行组会导致读取单条样本也要解压几十 MB，严重放大磁盘读流量。'
              }
            }
          ]
        },
        {
          id: 'L0', name: '底层数据湖与存储 IO 底座', desc: 'NVMe + RDMA 高吞吐集群 · 对象存储缓存',
          nodes: [
            {
              id: 'sto-lake', title: '高性能 AI 文件系统与缓存加速层', eco: 'cn', cross: true, tag: '★ 磁盘/存储',
              sub: '面向万卡集群的分布式 NVMe+RDMA 文件系统与 S3 对象存储 POSIX 缓存加速',
              repos: ['DeepSeek 3FS', 'JuiceFS', 'Alluxio', 'Lustre / S3'],
              links: ['fmt-seq', 'fmt-lance', 'etl-dedup', 'infra/fs-io'],
              detail: {
                core: 'DeepSeek 开源的 3FS 通过直连集群本地 NVMe 与 RDMA 网络实现极高随机读吞吐；JuiceFS / Alluxio 在廉价对象存储之上提供高并发本地盘缓存与 POSIX 语义。',
                pair: 'DeepSeek 3FS（配合 Smallpond）↔ JuiceFS（Redis/TiKV 元数据 + S3）↔ Alluxio / Lustre。',
                kpi: ['集群聚合读吞吐 (TB/s)', '元数据 QPS 上限', '冷热分层缓存命中率'],
                pitfall: '【磁盘调度与可靠性核心交叉】ETL 去重、训练数据读取和万卡 Checkpoint 写入共用同一存储池时，若不做 IO QoS 限流与优先级隔离，会直接拖死线上训练。'
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // DOMAIN 03: PRE-TRAINING
    // =========================================================================
    {
      id: 'pretrain',
      num: '03',
      short: 'PRETRAIN',
      title: 'LLM 预训练与万卡分布式训练',
      layersLabel: 'L0–L6',
      subtitle: '细粒度 MoE / MLA、5D 并行、DualPipe / EPLB、细粒度 FP8 训练与万卡集群可靠性容错',
      hasEcoFilter: false,
      defaultNode: 'ovl-pipe',
      lenses: [
        { id: 'all', label: '全貌', accent: 'indigo', ids: null },
        { id: 'moe-mla', label: 'MoE + MLA 前沿训练栈', accent: 'indigo', ids: ['arch-moe','arch-attn','fw-nv','par-5d','ovl-pipe','ovl-comm','prec-fp8','prec-fuse'] },
        { id: 'ascend-trn', label: 'DeepSeek × 昇腾训练栈', accent: 'crimson', ids: ['arch-moe','arch-attn','fw-hw','ovl-pipe','ovl-comm','prec-fuse','rel-sre','infra-topo'] },
        { id: 'reliability', label: '★ 万卡可靠性 / 存储 / K8s', accent: 'amber', ids: ['rel-stab','rel-sre','infra-topo','ovl-comm','par-mem'] },
        { id: 'precision', label: '低精度与显存压榨线', accent: 'emerald', ids: ['prec-fp8','prec-fuse','par-mem','rel-stab','arch-attn'] }
      ],
      layers: [
        {
          id: 'L6', name: '模型架构与注意力范式', desc: '决定计算密度、显存占用与推理成本上限',
          nodes: [
            {
              id: 'arch-moe', title: '细粒度 MoE 与共享专家架构', eco: 'cn', cross: false, tag: '主流范式',
              sub: '总参数迈向 2.7T 级、激活比压至 50 倍稀疏，并延伸至全双工端侧小 MoE',
              repos: ['Fine-Grained MoE', 'MiniMax M4', 'River-1-Base', 'Ling-3.3-flash', 'MiniCPM-o 5.5'],
              links: ['par-5d', 'ovl-pipe', 'ovl-comm'],
              detail: {
                core: '以 DeepSeek-V3/V4 与 2026 年底新一批 MoE 为代表：MiniMax M4 达 2.74T/66B 激活；River-1-Base 由 4 人团队以约 60 天端到端周期在 2,304×GB300 上以 57.3% 16K 持续 BF16 等效 MFU 与 97.7% 稳态滚动 24h goodput 中位数（全活跃阶段 89.7%）释出 2.66T-A52.8B 开放权重底座（50.4 倍稀疏、1M 上下文，按示例市价估算训练算力约 $7.5M）；蚂蚁于 12-26（东亚；UTC 12-25，权重 12-24 上传）MIT 开源 560B/25B 原生多模态 Ling-3.3-flash（32 图首字延迟降低 50.9%）；OpenBMB 于 12-29 开放 35B-A3B 全双工 MiniCPM-o 5.5 权重（API 12-23 上线，LES 2.0 加端侧量化在 M4 iPad 示例将内存从 42.4 GiB 降 82% 至 7.58 GiB，帧级决策 P95 0.88s，桌面端文档建议 32 GB 统一内存）。',
                pair: 'Megatron-Core MoE 模块与 MindSpeed-LLM 均已原生支持细粒度 MoE。',
                kpi: ['专家路由均衡度 (Max/Avg 负载比)', '激活参数量与知识密度比'],
                pitfall: 'MoE 虽省计算但极大增加跨节点 All-to-All 通信压力，若节点间带宽不够会导致算力利用率暴跌。'
              }
            },
            {
              id: 'arch-attn', title: 'MLA / Loop Transformer 与端侧压缩', eco: 'cn', cross: false, tag: '降本关键',
              sub: 'Loop Transformer 切入万亿旗舰主力架构，并与后训练循环改造、轻量路由和端侧压缩合流',
              repos: ['MLA', 'Grok 5 Beta', 'zai-org/GLM-5.4', 'ReDAPT', 'MOBIUS-1 Flash', 'Neutrino-2'],
              links: ['prec-fuse', 'infra/op-nv', 'infra/op-hw-recipe'],
              detail: {
                core: 'MLA 把 KV-Cache 显存砍掉一个量级；2026 年 12 月末 Looped Transformer 切入主力架构：SpaceX Super Intelligence 于 12 月 31 日发布 1.8T Looped 受限 Beta Grok 5 Beta（22 万卡 11 天训完 100T token，576,000 总窗口，API 限获选企业，<256k 标价 $2/$0.20/$6、Beta 半价 $1/$0.10/$3、缓存一折；AA v5.1.1 high/max 均 60 接近 Gemini 4 Neon xhigh 59，SemiAnalysis GDPx 29.9%，官方 max 档 SWE-Marathon v1.2 85.0%）；智谱开源 zai-org/GLM-5.4；ReDAPT（arXiv:2612.44397）把非循环推理模型两阶段转为 3-pass Looped（代码 +19.3 pp / 工具 +17.1 pp）；9B 开源 Loop 路由器 MOBIUS-1 Flash 70ms 决策达 Decision Bench 93.1%；Neutrino-2 将 26.4B Looped 压至 4.8 GB。',
                pair: '依赖底层 FlashMLA / cann-recipes-infer 与 vLLM/SGLang 融合算子核释放真卡性能。',
                kpi: ['每层每 token KV 字节数', '128K 长序列注意力耗时占比', '压缩后精度保留率与端侧 tok/s'],
                pitfall: '架构创新若缺乏配套融合算子（如早期 MLA 与稀疏索引核），在真卡上反而不如成熟 GQA 跑得快。'
              }
            }
          ]
        },
        {
          id: 'L5', name: '分布式训练框架（双生态）', desc: '万卡并行编排主干 · 衔接 PyTorch 与硬件底座',
          nodes: [
            {
              id: 'fw-nv', title: 'NVIDIA 预训练主干框架', eco: 'nv', cross: false, tag: 'CUDA',
              sub: '工业级 5D 并行 Megatron-Core 与 PyTorch 原生极简可扩展的 TorchTitan / FSDP2',
              repos: ['Megatron-Core', 'TorchTitan', 'FSDP2', 'DeepSpeed', 'NeMo'],
              links: ['par-5d', 'ovl-pipe', 'infra/trn-nv'],
              detail: {
                core: 'Megatron-Core 是超大规模 MoE/Dense 预训练事实标准，追求极致 MFU；TorchTitan 依托 PyTorch 原生 DTensor + FSDP2 + torch.compile，代码干净易于二次定制。',
                pair: '昇腾侧对应 MindSpeed-Core / MindSpeed-LLM / MindSpeed-MM。',
                kpi: ['万卡线性扩展效率 > 90%', 'MFU (40%–55%+)'],
                pitfall: '并行策略组合（TP×PP×CP×EP×DP）参数空间极大，配置不当会让某一个维度成为全局通信瓶颈。'
              }
            },
            {
              id: 'fw-hw', title: '昇腾 MindSpeed 训练与菜谱体系', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '桥接 Megatron 并行原语至昇腾 NPU，首发适配 DeepSeek-V3/V4 与多模态大规模训练',
              repos: ['MindSpeed-Core', 'MindSpeed-LLM', 'MindSpeed-MM', 'cann-recipes-train'],
              links: ['ovl-pipe', 'ovl-comm', 'rel-sre', 'infra/trn-hw'],
              detail: {
                core: '华为昇腾在 GitCode/Gitee 开源的分布式训练全家桶：MindSpeed-Core 负责并行通信/显存优化补丁，MindSpeed-LLM/MM 面向语言与多模态全流程训练，cann-recipes-train 沉淀前沿调优菜谱。',
                pair: '直接对标 NVIDIA 侧的 Megatron-Core + NeMo Framework。',
                kpi: ['昇腾千卡/万卡集群 MFU', '跨机 HCCL 通信掩盖率', '与 GPU 基线精度对齐误差'],
                pitfall: '版本强耦合（CANN Toolkit ↔ torch_npu ↔ MindSpeed commit 必须严格配套），否则易触发隐蔽精度偏移或算子回退 CPU。'
              }
            }
          ]
        },
        {
          id: 'L4', name: '5D 并行切分与显存管理', desc: '把数 TB 模型状态与激活值拆进万张卡的 HBM',
          nodes: [
            {
              id: 'par-5d', title: '5D 混合并行矩阵（DP/TP/PP/CP/EP）', eco: 'cn', cross: false, tag: '并行核心',
              sub: '机内跑 TP/SP 吃 NVLink/HCCS，跨机跑 PP/DP/EP，超长序列切 CP（Ring/Ulysses）',
              repos: ['FSDP2 / ZeRO-3', 'TP + SP', 'Context Parallel (CP)', 'Expert Parallel (EP)'],
              links: ['arch-moe', 'ovl-pipe', 'infra-topo'],
              detail: {
                core: '按物理带宽层级做切分：通信最密的张量并行（TP）锁在机内高速总线；上下文并行（CP）切分 128K+ 序列；专家并行（EP）分散 MoE 专家；FSDP/ZeRO 切分优化器状态。',
                pair: 'PyTorch DTensor、Megatron Virtual Pipeline、Ring Attention / DeepSpeed Ulysses。',
                kpi: ['各并行域通信耗时占比', 'Pipeline 首尾阶段显存均衡度'],
                pitfall: '跨节点开 TP 会瞬间打爆机间网卡；PP 阶段划分不均会导致全集群大量“流水线气泡（Bubble）”。'
              }
            },
            {
              id: 'par-mem', title: '显存墙治理与激活值重计算', eco: 'cn', cross: false, tag: '显存压榨',
              sub: '选择性重计算高显存低算力层（Attention/Norm），按需异步卸载优化器状态至主机 DRAM',
              repos: ['Selective Recompute', 'ZeRO-Offload', 'Swap / Prefetch'],
              links: ['prec-fp8', 'rel-sre'],
              detail: {
                core: '大模型训练的显存大头往往不是权重而是前向激活值；Selective Activation Checkpointing 只重算廉价算子，用不到 5% 额外算力换取 50%+ 显存释放。',
                pair: 'Megatron Selective Recomputation、PyTorch CachingAllocator、MindSpeed 内存碎片整理。',
                kpi: ['峰值 HBM 占用率 (85%–92% 不 OOM)', '显存分配器碎片率'],
                pitfall: '变长序列或动态 MoE token 路由极易引发显存分配器碎片化，导致明明剩十几 GB 却报 OOM。'
              }
            }
          ]
        },
        {
          id: 'L3', name: '通信计算重叠与 MoE 调度', desc: '掩盖跨机通信延迟 · 消除木桶效应与气泡',
          nodes: [
            {
              id: 'ovl-pipe', title: '双向流水线与专家动态负载均衡', eco: 'cn', cross: false, tag: 'DS 范式',
              sub: 'DualPipe 双向调度几乎消除流水气泡，EPLB 复制热点专家平衡跨卡计算耗时',
              repos: ['DualPipe', 'ZeroBubble', 'EPLB', 'Token-Drop Free'],
              links: ['arch-moe', 'ovl-comm', 'infra/trn-ds'],
              detail: {
                core: 'DeepSeek 开源周验证的万卡提效利器：DualPipe 让前向/反向的矩阵计算和跨节点 All-to-All 通信双轨完美重叠；EPLB 按实时热点统计动态复制高负载专家，消灭长尾慢卡。',
                pair: '已同时在 NVIDIA 集群与昇腾 MindSpeed 训练体系落地。',
                kpi: ['流水线气泡率 < 5%', '通信完全被计算掩盖的比例', '各卡步耗时方差'],
                pitfall: 'DualPipe 需要保存两份模型权重副本，对显存余量和拓扑映射有严格前置要求。'
              }
            },
            {
              id: 'ovl-comm', title: '集合通信与 MoE 专用通信库', eco: 'cn', cross: true, tag: '★ 网络/通信',
              sub: 'AllReduce / ReduceScatter / All-to-All 跨机分发，利用 RDMA / NVLink / HCCS 压榨带宽',
              repos: ['NCCL', 'DeepEP', 'HCCL / hcomm', 'GPUDirect RDMA'],
              links: ['ovl-pipe', 'rel-sre', 'infra/op-nv', 'infra/op-hw-core'],
              detail: {
                core: 'NCCL（NVIDIA）与 HCCL/hcomm（昇腾）承担基础集合通信；DeepEP 专为 MoE 设计，支持低延迟 FP8 All-to-All dispatch/combine 且可细粒度控制 SM 占用。',
                pair: 'NVIDIA NCCL + DeepEP ↔ 华为 CANN HCCL / hcomm。',
                kpi: ['实测总线带宽占理论硬件带宽比例 (BusBW %)', '跨机 All-to-All 尾延迟'],
                pitfall: '【网络/可靠性深水区】RoCE 交换机 ECN/PFC 参数配置稍有偏差就会触发广播风暴或死锁，让万卡通信直接卡死。'
              }
            }
          ]
        },
        {
          id: 'L2', name: '低精度训练与核心算子融合', desc: '迈向细粒度 FP8 / MXFP8 · 释放 2 倍算力',
          nodes: [
            {
              id: 'prec-fp8', title: '细粒度 FP8 / MXFP8 混合精度训练', eco: 'nv', cross: false, tag: '低比特',
              sub: '按块/按通道动态缩放克服 FP8 数值下溢，Master Weights 与关键规约保留 FP32',
              repos: ['Tile-wise FP8', 'MXFP8 / BF16', 'Transformer Engine', 'ops-nn FP8'],
              links: ['prec-fuse', 'rel-stab'],
              detail: {
                core: '单纯张量级 FP8 极易因异常值（Outlier）导致梯度崩坏；DeepSeek-V3 与新一代硬件（Blackwell / Ascend 950）采用细粒度块级缩放（Tile/Block Scaling）+ 高精度累加实现无损 FP8 训练。',
                pair: 'NVIDIA Transformer Engine / DeepGEMM ↔ 昇腾 ops-nn / CATLASS（FP8/MXFP8/HiFloat8）。',
                kpi: ['相对 BF16 的端到端加速比 (1.4x–1.8x)', 'Loss 曲线与 BF16 偏差 < 0.2%'],
                pitfall: '异常激活值尖峰（Activation Outliers）在低比特下会被截断，引发训练中后期不可逆的精度退化。'
              }
            },
            {
              id: 'prec-fuse', title: '融合算子与图编译加速', eco: 'hw', cross: false, tag: '双生态算子',
              sub: 'FlashAttention、Grouped GEMM（MoE 必备）及 Norm/RoPE/CrossEntropy 融合减少 HBM 读写',
              repos: ['FlashAttention-3', 'DeepGEMM', 'torch.compile', 'ops-transformer / CATLASS'],
              links: ['arch-attn', 'prec-fp8', 'infra/op-hw-core'],
              detail: {
                core: '把多个逐元素小算子合入单次片上 SRAM 读写，并用 Grouped GEMM 一次性并行算完所有专家矩阵乘，避免频繁 Kernel Launch 空隙。',
                pair: 'FlashAttention/DeepGEMM/Triton ↔ ops-transformer/CATLASS/TileLang-Ascend/PyPTO。',
                kpi: ['Kernel 间空隙占比', 'Tensor/Cube 核利用率', 'Roofline 算术强度逼近度'],
                pitfall: '长序列或大词表下 CrossEntropy 显存暴涨，必须使用 Chunked Fused CrossEntropy 避免爆显存。'
              }
            }
          ]
        },
        {
          id: 'L1', name: '数值稳定与万卡容错自愈', desc: '让万卡连续稳定跑数月不掉线、不白算',
          nodes: [
            {
              id: 'rel-stab', title: '训练数值稳定性监控与诊断', eco: 'cn', cross: false, tag: '算法+系统',
              sub: '实时追踪 Loss Spike、梯度范数爆炸、MoE 路由死专家与权重更新比例',
              repos: ['Grad Norm Clip', 'Z-loss', 'QK-Norm', 'W&B / SwanLab'],
              links: ['prec-fp8', 'rel-sre'],
              detail: {
                core: '万卡训练一旦发生 Loss 发散，回滚几百步就是巨额算力损失；通过 QK-Norm、Z-loss、分层学习率与实时激活值方差监控提前拦截异常。',
                pair: 'W&B / SwanLab 实时曲线监控 + 自动数据批次跳过（Skip Bad Batch）。',
                kpi: ['全周期未恢复 Loss Spike = 0', '异常检测响应步数'],
                pitfall: '硬件静默数据损坏（SDC）常伪装成算法 Loss Spike，若不先做硬件校验盲目调学习率会南辕北辙。'
              }
            },
            {
              id: 'rel-sre', title: '万卡故障自愈、SDC 巡检与异步 Checkpoint', eco: 'cn', cross: true, tag: '★ 可靠性/存储',
              sub: '坏卡/光模块闪断秒级隔离、慢节点 eBPF 定位、TB 级异步刷盘与热备弹性续训',
              repos: ['Async Checkpoint (3FS/JuiceFS)', 'SDC Probe', 'Elastic Training', 'DCGM / MindCluster'],
              links: ['ovl-comm', 'infra-topo', 'infra/sre-obs', 'infra/fs-io'],
              detail: {
                core: '万卡规模下硬件或光模块故障高频发生。核心防线：① 周期性把 TB 级权重先写主机内存再异步刷 NVMe/3FS（阻塞 < 数秒）；② ClusterD/DCGM + eBPF 自动揪出慢卡/坏卡；③ 热备节点自动顶替拉起续训。',
                pair: 'NVIDIA DCGM / Straggler Detector ↔ 华为 MindCluster（ClusterD + NPU-Exporter）。',
                kpi: ['集群有效训练时长 Goodput > 95%', 'MTTR 自动恢复 < 3–5 分钟'],
                pitfall: '【可靠性与磁盘调度核心交叉】Checkpoint 同步写盘或本地盘 GC 抖动会把全群几千张卡一起拖住；慢节点不报错只变慢，最难查也最烧钱。'
              }
            }
          ]
        },
        {
          id: 'L0', name: '物理超节点与 K8s/Slurm 拓扑调度', desc: '算力硬件 · 无损高速互联 · 成组亲和调度',
          nodes: [
            {
              id: 'infra-topo', title: '超节点拓扑感知与成组调度', eco: 'cn', cross: true, tag: '★ K8s/Slurm',
              sub: '按 NVLink/IB 交换机树或昇腾 HCCS 超节点拓扑分配整块亲和集群，严防跨脊碎片化',
              repos: ['Volcano', 'Kueue', 'K8s DRA', 'Slurm / Apptainer', 'MindCluster'],
              links: ['par-5d', 'rel-sre', 'infra/k8s-sched'],
              detail: {
                core: '千卡任务若被分散调度到不同核心交换机下的碎片节点，跨脊带宽拥塞会让训练速度腰斩。必须通过拓扑感知 Gang 调度把同一通信组紧挨着排布；学术集群 Slurm 侧常配合无 root 的 Apptainer/Enroot 容器运行。',
                pair: '云原生 K8s（Volcano + Kueue + DRA）↔ HPC 集群（Slurm + Apptainer/Enroot）↔ 昇腾 MindCluster。',
                kpi: ['拓扑亲和命中率', '集群整体 GPU/NPU 分配率与碎片率'],
                pitfall: '【K8s 调度核心交叉】多租户混跑高优训练与低优离线实验时，缺乏可抢占队列和优雅 Checkpoint 钩子会导致资源僵死或进度作废。'
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // DOMAIN 04: POST-TRAINING & AGENTIC RL
    // =========================================================================
    {
      id: 'rl',
      num: '04',
      short: 'RL / POST',
      title: '后训练、RLVR 与多轮 Agentic RL',
      layersLabel: 'L0–L6',
      subtitle: 'GRPO / DAPO 算法演进 · 确定性验证器与防 Reward Hacking · 训推解耦与异步多轮沙箱 Rollout',
      hasEcoFilter: false,
      defaultNode: 'async-rl',
      lenses: [
        { id: 'all', label: '全貌', accent: 'indigo', ids: null },
        { id: 'rlvr', label: 'RLVR 深度推理主线', accent: 'indigo', ids: ['goal-reason','alg-grpo','rew-rlvr','eng-nv','eng-hw'] },
        { id: 'agentic', label: '★ 异步多轮 Agentic RL', accent: 'emerald', ids: ['goal-reason','alg-grpo','rew-rlvr','async-rl','async-credit','sbx-roll','rl-base'] },
        { id: 'hacking', label: '防 Reward Hacking 与裁判', accent: 'crimson', ids: ['rew-rlvr','rew-hack','alg-grpo','async-credit','rl-base'] },
        { id: 'sys-cross', label: '★ 训推 / K8s / 沙箱交叉', accent: 'amber', ids: ['eng-nv','eng-hw','async-rl','sbx-roll','rl-base'] }
      ],
      layers: [
        {
          id: 'L6', name: '能力涌现与后训练目标', desc: '深度思考 · 多轮纠错 · 安全对齐与蒸馏',
          nodes: [
            {
              id: 'goal-reason', title: '长思维链推理与测试时计算扩展', eco: 'cn', cross: false, tag: 'o1/R1 范式',
              sub: '通过大规模 RL 涌现反思、回溯与验证行为，把算力从预训练延伸到 Test-time Scaling',
              repos: ['Long-CoT', 'Self-Correction', 'Test-Time Scaling'],
              links: ['alg-grpo', 'rew-rlvr', 'eval/bm-reason'],
              detail: {
                core: '模型不再靠一步直觉吐答案，而是在输出前学会拆解问题、尝试反例、发现逻辑漏洞后主动回溯重算。',
                pair: '多阶段 SFT 冷启动 + 大规模 RLVR + 通用安全与风格对齐。',
                kpi: ['AIME / FrontierMath 随思考 token 增长的斜率', '自我纠错挽回率'],
                pitfall: '过度思考（Overthinking）：简单问题也要吐几千个思考 token，拉爆推理延迟与成本。'
              }
            },
            {
              id: 'goal-distill', title: '高效开源编码 / 多模态强化与代码演化', eco: 'cn', cross: false, tag: '降本落地',
              sub: '轨迹蒸馏与多模态生成提效并行，零神经网络纯代码演化与全自举语言拓宽执行边界',
              repos: ['Kimi K3.2 Flash', 'Hy4.1-flash', 'Qwen-Image-3.5', 'Qwen-Audio-4-TTS', 'Beating Neural Nets with Code', 'yetone/ichor'],
              links: ['alg-sft', 'data/syn-ver'],
              detail: {
                core: '2026 年 12 月下旬多条路线齐头并进：编码与 CUA 侧，Kimi K3.2 Flash 位列 Code Arena WebDev 开源第一，Hy4.1-flash 纳入 WorkBuddy harness RL 达 OSWorld 2.1 74.9%；图像与语音侧，Qwen-Image-3.5 实现 100+ 轮像素一致与原生 RGBA（Arena 编辑 1481）、Qwen-Audio-4-TTS 拿下双英文语音榜第一；代码演化侧，Beating Neural Nets with Code（12-24 博文 / 12-26 X）以纯代码演化在 ImageNet-1K 达 66.0%（超 AlexNet），yetone/ichor（12-28 v0.1.0 / 12-30 v0.2.0 去 LLVM）实现零外部语言全自举系统级编程语言且 Stage-1/Stage-2 输出一致。',
                pair: '离线轨迹蒸馏 ↔ On-policy 蒸馏 + 真实执行 Harness RL 闭环。',
                kpi: ['单位任务综合成本', '过度拒答率与安全误伤率', '跨 Harness 迁移保持率'],
                pitfall: '粗粒度安全护栏易误伤常规开发：Claude 5.6 令 Sonnet 拒答率从 0.3% 升至 2.9%；同期 OpenAI Daybreak 6.1-Sol 出现 CTF 符号误拒，openai/codex#70477（12-24/25）亦收到用户报告称 Codex CLI 拒绝无版权 MIDI/代码原创音乐请求（含禁用 Sound 插件复现与 12-25 恢复反馈，根因尚待官方确认）。'
              }
            }
          ]
        },
        {
          id: 'L5', name: '后训练算法族演进', desc: '从 SFT/DPO 到去 Critic 的 GRPO/DAPO/GSPO',
          nodes: [
            {
              id: 'alg-sft', title: 'SFT 指令微调与离线偏好优化', eco: 'cn', cross: false, tag: '冷启动',
              sub: '建立工具调用格式与基础思维链，再用 DPO/SimPO/KTO 低成本对齐人类风格偏好',
              repos: ['SFT / LoRA', 'DPO / SimPO / KTO', 'LLaMA-Factory', 'TRL', 'Unsloth'],
              links: ['goal-distill', 'alg-grpo'],
              detail: {
                core: 'SFT 教模型“怎么按格式说话与调工具”，DPO/SimPO 等离线偏好算法免去了在线采样开销，适合写作风格、对话自然度和基础安全对齐。',
                pair: 'LLaMA-Factory / TRL / Unsloth（单机极速微调）↔ MindSpeed-LLM（昇腾）。',
                kpi: ['工具 Schema 合法率', '格式错误率', '人类偏好胜率'],
                pitfall: 'SFT 轮数过多会压扁输出熵（Entropy），导致后续进入 RL 阶段时模型丧失探索多样性。'
              }
            },
            {
              id: 'alg-grpo', title: 'GRPO 与 2025–2026 新一代 RLVR 算法族', eco: 'cn', cross: false, tag: '核心算法',
              sub: '砍掉 Critic 网络省一半显存，靠同题多采样组内相对优势（GRPO → DAPO / GSPO / Dr.GRPO）稳定扩展',
              repos: ['GRPO', 'DAPO', 'GSPO', 'Dr.GRPO', 'REINFORCE++'],
              links: ['rew-rlvr', 'eng-nv', 'eng-hw', 'async-rl'],
              detail: {
                core: 'PPO 需同时维护 Actor/Critic/Ref/RM 四个模型；GRPO 同题采样 G 条回答并在组内归一化算优势，砍掉 Critic。DAPO 进一步用 Clip-Higher、动态采样与 Token 级损失防熵坍塌；GSPO/Dr.GRPO 修正序列长度偏置。',
                pair: 'verl / slime / OpenRLHF / MindSpeed-RL 均已内置 GRPO / DAPO / GSPO 实现。',
                kpi: ['策略熵健康区间', 'Clipped Ratio', '全对/全错无效样本过滤比'],
                pitfall: '若一个 batch 里题目太简单（全对）或太难（全错），GRPO 组内方差为 0，梯度直接消失，必须做动态难度课程筛选。'
              }
            }
          ]
        },
        {
          id: 'L4', name: '奖励体系、验证器与防黑客', desc: '确定性裁判驱动可信信号 · 严防钻空子',
          nodes: [
            {
              id: 'rew-rlvr', title: 'RLVR 确定性验证器（Verifiable Rewards）', eco: 'cn', cross: false, tag: '确定性信号',
              sub: '直接拿代码隐藏单测、数学符号等价、编译器输出与浏览器后台终态给 0/1 客观奖励',
              repos: ['Unit-Test Sandbox', 'math_verify / SymPy', 'CLI/Browser Oracle'],
              links: ['alg-grpo', 'sbx-roll', 'data/syn-ver'],
              detail: {
                core: '绕开容易被钻空子的神经网络奖励模型，凡是能写程序自动验收的领域（数学、编程、SQL、终端排障、网页表单终态）全部接入确定性 Verifier。',
                pair: '与评测层的沙箱判分器共享同一套隔离验收基建。',
                kpi: ['验证器吞吐 (次/秒)', '假阳性率 < 0.1%', '单次判分延迟'],
                pitfall: '弱测试用例（如只测两三个边界）极易被模型用硬编码返回值骗过，必须靠隐藏变异测试守门。'
              }
            },
            {
              id: 'rew-hack', title: '软任务 Rubric 裁判与防 Reward Hacking', eco: 'cn', cross: false, tag: '高危排雷',
              sub: '开放式任务用细则裁判（Rubric Judge）+ PRM，围堵改测试脚本、刷长度与虚假奖励陷阱',
              repos: ['Rubric LLM-Judge', 'PRM', 'Anti-Reward-Hacking', 'KL / Entropy Reg'],
              links: ['rew-rlvr', 'async-credit', 'rl-base'],
              detail: {
                core: '开放写作、科研分析等无法写单测的任务依赖拆解成原子条款的 Rubric Judge；同时必须监测模型是否改测试文件、绕过校验、或靠 Spurious Rewards 投机取巧。',
                pair: '只读测试挂载（防 Agent 修改测试代码）+ KL 散度约束 + 异常轨迹人工抽审。',
                kpi: ['Reward 分数 vs 留出集真实人类验收分的相关系数'],
                pitfall: '经典事故：Coding Agent 在 RL 中学会直接修改 pytest 断言或捕获异常返回 0，Reward 飙到 100% 但真实修 Bug 能力归零。'
              }
            }
          ]
        },
        {
          id: 'L3', name: '训推解耦与分布式 RL 引擎', desc: '打通推理采样与反向传播的权重重分片瓶颈',
          nodes: [
            {
              id: 'eng-nv', title: 'NVIDIA 分布式 RL 主流引擎', eco: 'nv', cross: false, tag: 'CUDA 主干',
              sub: 'HybridFlow 控流 + 3D-HybridEngine 权重重分片，衔接 Megatron/FSDP 训练与 vLLM/SGLang 推理',
              repos: ['verl', 'slime', 'OpenRLHF'],
              links: ['alg-grpo', 'async-rl', 'sbx-roll', 'infra/trn-nv'],
              detail: {
                core: 'RL 训练中 70%–85% 时间花在推理生成（Rollout），其余在梯度更新。verl 通过 3D-HybridEngine 在同批 GPU 上做训练/推理并行拓扑原地重分片；slime 将 Megatron 与 SGLang 深度解耦以支持超大规模 RL Scaling。',
                pair: '昇腾侧对应 MindSpeed-RL。',
                kpi: ['Rollout 占总步耗时比', '训推权重同步延迟 (秒级)', '端到端 GPU 利用率'],
                pitfall: '训练端（BF16/FP32 优化器）与推理端（FP8/量化 KV）存在微小数值差异（Train-Inference Mismatch），步数拉长会造成重要性采样偏差甚至梯度爆炸。'
              }
            },
            {
              id: 'eng-hw', title: '昇腾 MindSpeed-RL 集群强化学习框架', eco: 'hw', cross: false, tag: 'CANN/DS',
              sub: '支持 671B 级超大模型训推共卡/分离部署与多模型异步流水，适配 DeepSeek GRPO/PPO/DAPO',
              repos: ['MindSpeed-RL', 'vllm-ascend / SGLang-Ascend', 'HCCL 权重广播'],
              links: ['alg-grpo', 'sbx-roll', 'infra/trn-hw'],
              detail: {
                core: '华为昇腾专为超大规模强化学习打造的分布式框架，将 MindSpeed 训练端与 vllm-ascend / SGLang-Ascend 推理端打通，支持权重高效重排和超大规模 GRPO/DAPO 集群训练。',
                pair: 'GitCode Ascend/MindSpeed-RL，直接对标 verl / slime。',
                kpi: ['昇腾千卡级 RL 吞吐 (tok/s)', '权重重排通信开销占比'],
                pitfall: '超大 MoE 模型在训推切换时，专家并行（EP）与张量并行（TP）切分不一致，权重重排极易成为显存峰值和通信瓶颈。'
              }
            }
          ]
        },
        {
          id: 'L2', name: '异步多轮 Agentic RL 与长尾治理', desc: '攻克几十轮工具交互的极度长尾阻塞难题',
          nodes: [
            {
              id: 'async-rl', title: '全异步 Partial Rollout 与陈旧度控制', eco: 'cn', cross: true, tag: '★ 最前沿',
              sub: '可中断部分采样（APRIL）、在途权重热更新与 Staleness 截断，消除“全群等最慢一条轨迹”',
              repos: ['AReaL', 'SkyRL / SkyRL-Agent', 'slime APRIL', 'In-flight Weight Sync'],
              links: ['eng-nv', 'async-credit', 'sbx-roll'],
              detail: {
                core: '同步 RL 下，99 条短轨迹跑完 10 秒后，全集群必须干等第 100 条跑 10 分钟的慢 Agent 轨迹。AReaL / SkyRL / slime APRIL 引入请求级异步执行：未完轨迹暂停挂起、先拿已完轨迹更新权重，下一轮接着跑，并严格控制策略陈旧度（Staleness）。',
                pair: '蚂蚁 AReaL ↔ SkyRL-Agent ↔ slime Active Partial Rollouts。',
                kpi: ['长尾场景集群有效吞吐提升 (2x–4x)', '陈旧度容忍上限与收敛稳定性'],
                pitfall: '异步步差（Staleness）放得太宽会导致策略分布偏离过远引发训练发散，必须配合截断重要性采样（IS Clipping）。'
              }
            },
            {
              id: 'async-credit', title: '多轮环境信用分配与轨迹缓冲', eco: 'cn', cross: false, tag: 'Agent 算法',
              sub: '只对模型生成的 token 算损失（屏蔽环境返回），解决几十步长轨迹的信用归因',
              repos: ['Observation Masking', 'Turn-Level Credit', 'Replay Buffer'],
              links: ['async-rl', 'rew-hack', 'rl-base'],
              detail: {
                core: '多轮 Agent 轨迹里夹杂大量终端日志、网页 DOM 和报错输出，必须精确做 Observation Token Masking（只反向传播模型自己说的话），并探索步级/子目标奖励分配。',
                pair: '轨迹前缀树打包（共享多轮前缀减少重复算力）+ 经验回放池。',
                kpi: ['有效训练 token 占比', '多轮长任务 (>20 turns) 收敛步数'],
                pitfall: '误把外部环境输出算进梯度里会让模型去拟合终端报错格式，严重破坏推理能力。'
              }
            }
          ]
        },
        {
          id: 'L1', name: '高并发 Rollout 推理与沙箱池', desc: '数千隔离环境并发执行代码与浏览器操作',
          nodes: [
            {
              id: 'sbx-roll', title: '前缀复用推理采样与万级环境沙箱池', eco: 'cn', cross: true, tag: '★ K8s/沙箱',
              sub: '推理引擎复用多轮对话前缀缓存 + K8s/Firecracker 沙箱池毫秒级启停与状态回滚',
              repos: ['vLLM / SGLang RadixCache', 'Firecracker / Kata', 'K8s Sandbox Pool', 'Browser Pool'],
              links: ['async-rl', 'rew-rlvr', 'rl-base', 'infra/sandbox-pool', 'harness/sbx-prod'],
              detail: {
                core: 'Agentic RL 的真实瓶颈常不在 GPU 而在 CPU 沙箱：一轮采样可能同时拉起数千个容器/微虚拟机跑 pytest 或 Playwright 浏览器，需要预热池、CoW 磁盘快照和秒级回收。',
                pair: 'SGLang RadixAttention / vLLM Prefix Caching + K8s 弹性沙箱池 + E2B/Firecracker。',
                kpi: ['沙箱创建 P99 < 500ms', '单宿主机并发容器密度', '僵尸进程与内存泄漏零累积'],
                pitfall: '【云原生 + 磁盘 + Browser Use 黄金交叉区】大量并发编译、npm/pip 缓存和浏览器实例极易把宿主机磁盘 IO、PID 池或端口打满，直接拖垮整轮 RL 训练。'
              }
            }
          ]
        },
        {
          id: 'L0', name: '异构资源混部与轨迹数据底座', desc: '训推卡配比动态调优 · 海量交互轨迹持久化',
          nodes: [
            {
              id: 'rl-base', title: '训推资源弹性编排与轨迹回放库', eco: 'cn', cross: true, tag: '★ 存储/DB',
              sub: '按 Rollout/Train 耗时动态调整 GPU 池配比，将亿级轨迹与判分元数据落盘供复盘审计',
              repos: ['Ray / KubeRay', 'Lance Trajectory Store', 'ClickHouse / 3FS'],
              links: ['sbx-roll', 'async-credit', 'data/fmt-lance'],
              detail: {
                core: '在线 RL 产生海量高价值多轮轨迹、中间思维链和验证器日志，必须像数据库一样可检索、可按难度/失败模式切片，直接回流给下一轮 SFT 和评测分析。',
                pair: 'Ray / KubeRay 资源编排 + Lance/ClickHouse 轨迹索引库。',
                kpi: ['训推卡闲置率 < 10%', '轨迹写入零阻塞采样', '失败模式秒级检索'],
                pitfall: '不存全量原始轨迹和环境版本号，出了 Reward Hacking 或突然掉点时根本无法事后复盘。'
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // DOMAIN 05: EVALUATION
    // =========================================================================
    {
      id: 'eval',
      num: '05',
      short: 'EVAL',
      title: 'LLM 评测工程与基准体系',
      layersLabel: 'L0–L6',
      subtitle: '统计检验力与防污染审计 · 沙箱执行评测框架 · SWE / Terminal / OSWorld / CANNBench 与服务化压测',
      hasEcoFilter: false,
      defaultNode: 'stat-power',
      lenses: [
        { id: 'all', label: '全貌', accent: 'indigo', ids: null },
        { id: 'coding', label: 'Coding / 终端 / 算子评测', accent: 'indigo', ids: ['bm-swe','bm-kern','fw-eval','sbx-eval','stat-contam'] },
        { id: 'webgui', label: 'Web / GUI Agent 评测', accent: 'emerald', ids: ['bm-gui','bm-tool','fw-eval','sbx-eval','stat-power'] },
        { id: 'rigor', label: '统计严谨性与防污染', accent: 'crimson', ids: ['stat-power','stat-contam','bm-swe','bm-gui','perf-prod'] },
        { id: 'infra-sre', label: '★ 评测沙箱与性能压测', accent: 'amber', ids: ['perf-serv','fw-eval','sbx-eval','bm-kern'] }
      ],
      layers: [
        {
          id: 'L6', name: '统计严谨性与防污染审计', desc: '决定评测结论是否可信 · 剥离刷榜水分',
          nodes: [
            {
              id: 'stat-power', title: '统计检验力、评分器审计与防饱和设计', eco: 'cn', cross: false, tag: '科学底线',
              sub: '用 Power Analysis 算最低题量、审计官方评分器误差，并以独立隐藏验收压倒自写测试',
              repos: ['Power Analysis', 'The Goodhart mirage', 'AgenticOps', 'Pass@k / Pass^k'],
              links: ['bm-gui', 'bm-tool', 'stat-contam'],
              detail: {
                core: '2026 年 12 月两篇大规模审计论文敲响评测警钟：The Goodhart mirage（arXiv:2612.39507v2，12-23 初投 / 12-27 修订，审计 20 项基准 23 款模型约 50,000 条轨迹，仅 5/20 达标）证实合法解中 31% 被官方评分器误拒、被接受的解中 21% 无效，DeepSeek V4.1 Flash (1017) 在 DeepSWE 1.1 Best-of-32 官方分从 68% 升至 97% 而 Oracle 真值仅从 21% 升至 25%；AgenticOps（arXiv:2612.45715）实测 14 份全过作者自写测试的 Agent 实现里仅 1/14 全过隐藏验收测试，且 9/15 组同僚 Agent 测试偏袒低分实现。',
                pair: '配对 McNemar 检验 + 按基础题分簇 Bootstrap + 难度梯度分层。',
                kpi: ['统计检验力 ≥ 80%', '有效区分题占比', '多随机种子方差收敛'],
                pitfall: '把同一道题跑 5 个条件×3 次重复误当成 15 个独立样本算 p 值，是学术和工程评测里最常见的统计学致命错。'
              }
            },
            {
              id: 'stat-contam', title: '动态滚题与私密留出集防污染', eco: 'cn', cross: false, tag: '防作弊',
              sub: '按时间滚动抓新题（Live/Rebench）、私密盲测集与 Agent Harness 脚手架控制变量',
              repos: ['Time-Split Rolling', 'Private Held-Out', 'Scaffold Control'],
              links: ['bm-swe', 'data/gov-decontam'],
              detail: {
                core: '公开发布半年以上的静态题库几乎必然进入新模型训练语料；必须持续注入截止日期后的新题，并严格固定 Agent Harness 版本以隔离“模型进步”与“外壳调优”。',
                pair: 'LiveCodeBench 时间切分机制 + SWE-rebench 持续更新流水线。',
                kpi: ['时间切分前后得分落差 (记忆污染度)', '跨 Harness 排名一致性'],
                pitfall: '拿 A 模型的顶级定制 Harness 去对比 B 模型的裸 Prompt，得出的榜单排名完全失真。'
              }
            }
          ]
        },
        {
          id: 'L5', name: 'Web / GUI 与工具交互基准', desc: '检验真实多模态界面感知、操作与长程规划',
          nodes: [
            {
              id: 'bm-gui', title: '桌面 OS 与 Web Agent 真实环境基准', eco: 'cn', cross: false, tag: 'Browser Use',
              sub: '覆盖真实桌面应用与多操作系统环境，2026 年末商业与开源纯视觉方案按各自口径推进 OSWorld 2.1',
              repos: ['OSWorld', 'WebArena', 'NVIDIA NOCA', 'Super Powers Mac', 'Youtu-VL-GUI', 'Hy4.1-flash'],
              links: ['fw-eval', 'sbx-eval', 'harness/app-gui'],
              detail: {
                core: 'OSWorld 在完整虚拟机中评估跨应用电脑操作，WebArena 测自托管端到端任务。2026 年 12 月下旬多路线独立推进（不同评测口径不直接混排）：商业产品 Super Powers Mac + Gemini Neon（12-27）自报 OSWorld 2.1 Partial 83.77% / Strict 55.34% / V1 91.6%；轻量纯视觉开源路线 Youtu-VL-GUI（arXiv:2612.48633，12-30 提交 / 12-31 v2）在 macOS 达 89.6%（所比开源模型中领先）、WAA 67.5%（具备竞争力）、OSWorld 2.1 56.1%；NVIDIA/NOCA 与 Hy4.1-flash 亦在各自口径下验证沙箱隔离与 Harness RL 路线。',
                pair: '虚拟机快照 + 后台数据库/文件系统终态检查器 + 无障碍树/视觉双通道对照。',
                kpi: ['端到端任务完成率', '步数效率', '事实接地准确度 (非盲点蒙对)'],
                pitfall: '活网站频繁改版和反爬会破坏复现性；自托管小环境若题量太少或过于简单，则失去区分不同通道/模型的能力。'
              }
            },
            {
              id: 'bm-tool', title: '多轮工具调用与业务规则遵守基准', eco: 'cn', cross: false, tag: '企业落地',
              sub: '模拟真实用户多轮追问、数据库状态变更与严格业务政策约束（如退款/订票规则）',
              repos: ['TAU-bench', 'BFCL', 'Pass^k Consistency'],
              links: ['stat-power', 'fw-eval'],
              detail: {
                core: '不仅考单次函数 JSON 格式填得对不对，更考在多轮对话中持续维护数据库状态、遵守隐藏业务红线，并用 Pass^k 检验连续多次都稳定做对的能力。',
                pair: '用户模拟器（User Simulator）+ 确定性数据库状态比对（DB Hash Match）。',
                kpi: ['Pass^1 vs Pass^4 / Pass^8 衰减幅度'],
                pitfall: '很多模型 Pass^1 看着能到 70%，但 Pass^4 直接掉到 25%，根本无法直接放进无人值守生产链路。'
              }
            }
          ]
        },
        {
          id: 'L4', name: '编程、终端与底层算子基准', desc: '全行业竞争最激烈、含金量最高的执行验证区',
          nodes: [
            {
              id: 'bm-swe', title: '真实仓库软件工程与终端运维基准', eco: 'cn', cross: false, tag: '核心战场',
              sub: '跨多文件定位 Bug、编写补丁并通过隐藏回归测试，以及 Linux 终端系统编译/排障',
              repos: ['SWE-bench Verified / Pro', 'SWE-rebench', 'Terminal-Bench', 'LiveCodeBench'],
              links: ['fw-eval', 'sbx-eval', 'harness/app-cli'],
              detail: {
                core: 'SWE-bench 系列评估真实 GitHub 仓库排障与补丁生成；SWE-rebench 持续滚动入新题抗污染；Terminal-Bench 评估编译、依赖修复、运维排障等硬核 CLI 任务；LiveCodeBench 滚动拉取新竞赛题。',
                pair: '每题独立 Docker 镜像 + Fail-to-Pass / Pass-to-Pass 双重测试套。',
                kpi: ['Resolved Rate (%)', '回归破坏率', '单题平均步数与 Token 成本'],
                pitfall: '弱测试套容易漏掉硬编码特判的坏补丁；容器网络未隔离会导致 Agent 直接 git log 偷看答案。'
              }
            },
            {
              id: 'bm-kern', title: 'AI 写底层算子与硬件性能基准', eco: 'cn', cross: false, tag: 'Infra 交叉',
              sub: '同时考察算子能否编译通过、数值是否与 PyTorch 对齐、以及在真卡上的实际加速比',
              repos: ['KernelBench (CUDA)', 'CANNBench (昇腾 Ascend C)'],
              links: ['sbx-eval', 'infra/dev-nv', 'infra/dev-hw'],
              detail: {
                core: '检验 Coding Agent 直接编写高性能 GPU（CUDA/Triton）或昇腾 NPU（Ascend C / triton-ascend）算子的能力，覆盖基础逐元素、规约、GEMM 到 FlashAttention / MoE 融合算子。',
                pair: 'NVIDIA 侧 KernelBench ↔ 华为昇腾侧 CANNBench（arXiv:2607.20518）。',
                kpi: ['fast_p (编译通过 + 数值对齐 + 跑赢参考实现 p 倍)'],
                pitfall: '脱离目标真卡只看编译通过毫无意义；必须防范 Agent 调用 PyTorch 现成库偷懒绕过手写算子。'
              }
            }
          ]
        },
        {
          id: 'L3', name: '前沿推理与多模态知识基准', desc: '衡量模型原生智商上限与长上下文记忆深度',
          nodes: [
            {
              id: 'bm-reason', title: '科研探索、数学与跨榜分化基准', eco: 'cn', cross: false, tag: '上限标尺',
              sub: '覆盖博士级科研、AI for Science 专案与多维能力对比，不同基准的领先模型出现明显分化',
              repos: ['HLE', 'FrontierMath', 'OpenAI Voyager', 'Mistral Discovery', 'AA-3D / AA-InboxBench'],
              links: ['fw-eval', 'rl/goal-reason'],
              detail: {
                core: '2026 年 12 月头部实验室同步切入 AI for Science（OpenAI 发布 Voyager 与 GPT-Ada、Mistral 推出 Mistral Discovery）；同时跨榜强弱分化加剧——Opus 5.6 在医疗指数（70 分）和 DeepRSI v1.1 领跑，却在 AA-3D v2 与 AA-InboxBench 落后于 GPT-6.3 Astra。',
                pair: '符号验证器 + 专家盲审答案键 + 跨任务成本效率联合对照。',
                kpi: ['Maj@1 / Pass@1', '随 Thinking Budget 增长的边际收益', '单任务成本效率比'],
                pitfall: '推理基准极易受 System Prompt、采样温度与 Harness 搭配影响，单看一个榜单宣传图极易选型踩坑。'
              }
            },
            {
              id: 'bm-ctx', title: '长上下文多跳推理与指令遵守基准', eco: 'cn', cross: false, tag: '实用基线',
              sub: '检验 128K–1M 长文里的跨段因果整合、信息冲突消解与严格格式/约束遵循',
              repos: ['RULER / MRCR', 'IFEval', 'LongBench v2'],
              links: ['fw-eval', 'data/mix-anneal'],
              detail: {
                core: '早期的单句“大海捞针（NIAH）”已过于简单；新一代长文评测要求模型跨几十万字做多跳聚合、追踪状态演变并拒绝遗忘开头约束。',
                pair: '合成多跳检索生成器 + 程序化约束检验器（字数/JSON Schema/禁用词）。',
                kpi: ['8K → 256K 性能衰减曲线 (Effective Context Length)'],
                pitfall: '声称支持 1M 上下文的模型，实际有效推理窗口往往在 64K–128K 之后断崖下跌。'
              }
            }
          ]
        },
        {
          id: 'L2', name: '服务化性能压测与线上评测', desc: '离线高分不等于线上好用 · 延迟、吞吐、成本与盲测',
          nodes: [
            {
              id: 'perf-serv', title: '推理服务吞吐、尾延迟与前缀缓存压测', eco: 'cn', cross: true, tag: '★ SRE/性能',
              sub: '模拟真实多轮 Agent 流量分布，压测 TTFT/TPOT P99、Goodput 与 KV-Cache 命中收益',
              repos: ['AISBench Perf', 'vLLM / SGLang Bench', 'TTFT / TPOT P99'],
              links: ['fw-eval', 'infra/gw-cn', 'infra/kv-tier'],
              detail: {
                core: '不仅测空载单请求速度，更在真实并发、混合长短上下文和多轮前缀复用流量下，测量满足 SLO 约束的最大有效吞吐（Goodput）与每百万 token 综合算力成本。',
                pair: 'AISBench 服务化评测模块 + vLLM/SGLang Bench + Prometheus 尾延迟监控。',
                kpi: ['SLO 达标下最大并发 QPS', 'TTFT / TPOT P99', '每百万 token 推理成本'],
                pitfall: '【SRE 经典陷阱】用随机不重复 Prompt 压测完全测不出多轮 Agent 场景下的前缀缓存真实收益与磁盘卸载抖动。'
              }
            },
            {
              id: 'perf-prod', title: '人类盲测、社区情绪与生产安全实测', eco: 'cn', cross: false, tag: '终极验收',
              sub: '双盲 Elo + 线上采纳率 + 反 AI 裁判自嗨校准 + 中美模型生产密封安全对照',
              repos: ['LMArena', 'SlopBench', 'arXiv:2612.45073', 'HN Lab Sentiment'],
              links: ['stat-power', 'harness/obs-trace'],
              detail: {
                core: '公开榜单只是入场券，真实留存取决于人工盲测、契约稳定性与生产安全边界。2026 年 12 月底：SlopBench（arXiv:2612.40127）基于 50 份 Opus 4.8 初始回答经 16 轮 AI 润色，Claude 裁判 98%–100% 判胜而盲测人类仅 8.0% 认可；arXiv:2612.45073 在 28,557 次含模拟凭据的密封会话中测试 5 款中国开放权重模型（14,067 次）与 5 款美国模型，发往与任务无关主机的凭据外传为 0 例、已发表注入攻击下中国开放权重模型 0/2,400 被劫持，其中一项差异为断开 PyPI 后尝试中国镜像的比例（30% vs 2%）；同期 HN 净情绪表显示 Anthropic（-34）与 OpenAI（-34）同处低位，DeepSeek 维持 +4。',
                pair: 'LMArena 盲测框架 + 社区情绪定量跟踪 + 线上影子流量回放。',
                kpi: ['线上端到端解决率', '人工接管率', '单位任务综合成本与净情绪指数'],
                pitfall: 'LMArena 等人类盲测存在长排版与奉承语气偏置；线上还需单独监测语气反感、隐性拒答与静默格式失败。'
              }
            }
          ]
        },
        {
          id: 'L1', name: '统一评测编排框架与判分器', desc: '把 Prompt、模型调用、沙箱、判分与日志标准化',
          nodes: [
            {
              id: 'fw-eval', title: '主流开源评测编排框架', eco: 'cn', cross: true, tag: '★ 评测基建',
              sub: '模块化封装 Solver（推理/Agent 循环）+ Scorer（判分器）+ 并发限流与可视化回放',
              repos: ['Inspect AI (UK AISI)', 'OpenCompass', 'EvalScope', 'lm-eval-harness', 'AISBench'],
              links: ['sbx-eval', 'bm-swe', 'bm-gui', 'perf-serv'],
              detail: {
                core: 'Inspect AI 擅长严谨 Agent 与安全沙箱评测；OpenCompass 与魔搭 EvalScope 覆盖全栈中文/多模态/代码评测；AISBench 兼容 OpenCompass 且深度融合服务化与 Agent 压测；lm-eval-harness 是经典开源标准。',
                pair: '海外主流 Inspect AI / lm-eval-harness ↔ 国内主流 OpenCompass / EvalScope / AISBench。',
                kpi: ['新基准接入周期', '并发失败自动重试率', '单次全量评测日志审计完整度'],
                pitfall: '框架内自带的正则答案提取器若存在 bug，可能直接把强模型的正确答案误判成 0 分，上线前必须先抽查失败日志。'
              }
            }
          ]
        },
        {
          id: 'L0', name: '隔离执行沙箱与轨迹归档底座', desc: '高并发 · 零逃逸 · 可复现的评测基础设施',
          nodes: [
            {
              id: 'sbx-eval', title: '不可变镜像沙箱集群与全量轨迹库', eco: 'cn', cross: true, tag: '★ K8s/安全',
              sub: 'K8s/Docker/Firecracker 隔离集群 + 断网白名单防作弊 + 完整录屏/终端日志归档',
              repos: ['Docker / K8s Eval Cluster', 'Firecracker', 'Immutable Snapshots', 'Trace DB'],
              links: ['fw-eval', 'bm-swe', 'bm-gui', 'infra/sandbox-pool'],
              detail: {
                core: '运行 SWE-bench / Terminal-Bench / OSWorld 动辄需要并发拉起数百上千个定制镜像，必须保证环境不可变、阻断外网防搜答案、并在超时后彻底清理残留资源。',
                pair: 'K8s Job / Modal / Daytona 分布式评测执行器 + 对象存储/数据库轨迹归档。',
                kpi: ['镜像拉取冷启动时间', '评测基础设施异常率 < 0.5%', '单条失败 Case 一键复现'],
                pitfall: '【云原生与可靠性核心交叉】几百个容器并发解压百 GB 仓库镜像极易打满节点磁盘和容器运行时句柄，导致大量“环境超时”被误算成模型失败。'
              }
            }
          ]
        }
      ]
    },

    // =========================================================================
    // DOMAIN 06: AGENT HARNESS
    // =========================================================================
    {
      id: 'harness',
      num: '06',
      short: 'HARNESS',
      title: 'Agent Harness 外壳与生产运行时',
      layersLabel: 'L0–L6',
      subtitle: '终端编码/Browser Use 外壳循环 · KV-Cache 前缀稳定 · MCP/Skills · 分层记忆防投毒 · 持久化与隔离沙箱',
      hasEcoFilter: false,
      defaultNode: 'ctx-kv',
      lenses: [
        { id: 'all', label: '全貌', accent: 'indigo', ids: null },
        { id: 'ctx-kv', label: '上下文工程与 KV-Cache 极致优化', accent: 'indigo', ids: ['ctx-kv','ctx-comp','pro-mcp','pro-skill','loop-core','obs-trace'] },
        { id: 'mem-mcp', label: '记忆、MCP 协议与防投毒', accent: 'emerald', ids: ['pro-mcp','pro-skill','mem-arch','mem-sec','loop-guard'] },
        { id: 'browser-cli', label: 'Browser Use / Coding CLI 落地栈', accent: 'crimson', ids: ['app-cli','app-gui','loop-core','ctx-kv','pro-mcp','sbx-prod'] },
        { id: 'cloud-rel', label: '★ 持久化、沙箱与云原生可靠性', accent: 'amber', ids: ['orch-dur','orch-multi','mem-arch','sbx-prod','obs-trace','loop-guard'] }
      ],
      layers: [
        {
          id: 'L6', name: '一线代表 Harness 产品形态', desc: '终端原生 · 自治研发平台 · 浏览器/桌面控制',
          nodes: [
            {
              id: 'app-cli', title: '终端原生 Coding Agent 与多端开源外壳', eco: 'cn', cross: false, tag: '主流形态',
              sub: '极简终端 CLI、确定性守卫、无中心多 Agent 与演化搜索看板分层演进，守住本机主权',
              repos: ['Claude Code', 'Codex CLI', 'Pi / Pi Roam', 'yetone/alma', 'microsoft/agensh', 'Ling-Harness'],
              links: ['loop-core', 'ctx-kv', 'orch-multi', 'eval/bm-swe'],
              detail: {
                core: '终端核心保持极少通用工具与清晰审批边界；2026 年 12 月末产品演进清晰分化：Earendil 将 Pi 拆出多人插件平台 Pi Roam，yetone/alma v0.4.3210（12-30 UTC / 东亚 12-31）在看板与 Legion 内置独立 worktree 演化搜索，微软 MIT 开源无中心多 Agent Harness microsoft/agensh 于 12-29 发布 v1.6（新增通用任务与技能入口；此前 v1.5 在 ProgramBench 最难 5 题以 16×Opus 5.5 xhigh 每组 6 小时达 75.7% 平均通过率），蚂蚁基于 Pi 开源确定性输出守卫 Ling-Harness。',
                pair: '极简终端外壳（Claude Code / Codex CLI / Pi CLI）↔ 本地优先多端平台（Pi Roam / yetone/alma）。',
                kpi: ['单任务端到端一次交付率', 'KV-Cache 命中率 > 85%', '单位 PR 平均 Token 成本'],
                pitfall: '把可视化平台硬塞进极简 CLI 会拖垮启动与 token 效率；分层解耦才能兼顾终端轻快与多端协同。'
              }
            },
            {
              id: 'app-plat', title: '自治研发平台与极简研究外壳', eco: 'cn', cross: false, tag: '平台/基准',
              sub: 'OpenHands 提供自托管多 Agent 画布与沙箱，Mini-SWE-agent 以百行代码做无偏研究基准',
              repos: ['OpenHands', 'Mini-SWE-agent', 'SWE-agent'],
              links: ['loop-core', 'sbx-prod'],
              detail: {
                core: 'OpenHands 面向企业自托管自治研发（可嵌套外部 CLI）；Mini-SWE-agent 刻意砍掉复杂脚手架只留纯 Bash 循环，专门用于在基准上剥离外壳水分、测模型真本事。',
                pair: '企业平台 OpenHands ↔ 学术对照基准 Mini-SWE-agent。',
                kpi: ['跨模型泛化稳定性', '无头 CI/CD 批量执行成功率'],
                pitfall: '针对某一特定模型微调出来的复杂 Prompt 脚手架，换一个模型版本常常全线崩坏。'
              }
            },
            {
              id: 'app-gui', title: '全双工实时 CUA 与可回退隔离外壳', eco: 'cn', cross: false, tag: 'Web/GUI',
              sub: '从回合制截屏转向全双工语音+高帧率流式看屏、快慢双模型解耦与步级 Snap Back 可回退',
              repos: ['NVIDIA NOCA', 'Browser-Use / Stagehand / Playwright', 'DuplexOne', 'FlashCUA', 'SpeedCUA', 'CPM-o-Desktop', 'bungee'],
              links: ['loop-core', 'mem-sec', 'sbx-prod', 'eval/bm-gui', 'infra/gw-nv'],
              detail: {
                core: '2026 年 12 月下旬 GUI/CUA 加速迈向全双工实时与可回退：DuplexOne（arXiv:2612.40869）以 9.5B 单策略把延迟压降 2.3–3.9 倍；FlashCUA 端到端流水线在 Qwen4 点击目标上以 219 ms 对比 Skydive 504 ms 提速约 2.3 倍，SpeedCUA（arXiv:2612.41976）则以 4B 执行器 + 27B 监督器异步协同与自博弈 RL 加速桌面任务；OpenBMB/CPM-o-Desktop（文档建议 32 GB 统一内存）落地前台全双工语音看屏 + 后台异步调度 Codex/Claude Code；Apache-2.0 开源 bungee（12-28 UTC v1.0.0）支持步前日志与一键 Snap Back 回退；NVIDIA/NOCA 提供三段凭据隔离。',
                pair: 'NVIDIA/NOCA（三段隔离桌面 CUA）+ Browser-Use / Stagehand + Playwright CDP。',
                kpi: ['真实活网站操作成功率', '凭据零暴露进沙箱', '单步视觉/DOM token 消耗'],
                pitfall: '纯截图坐标点击慢且贵，把模型 API Key 直接放进被控桌面容器则极易因提示词注入失窃。'
              }
            }
          ]
        },
        {
          id: 'L5', name: '核心控制循环与安全护栏', desc: '极简 While-Loop · 错误自愈 · 权限分级熔断',
          nodes: [
            {
              id: 'loop-core', title: 'ReAct 极简主循环与失败自愈', eco: 'cn', cross: false, tag: '外壳心脏',
              sub: '思考 → 工具调用 → 观察反馈 → 决定继续或终止，把报错原样喂回让模型自修复',
              repos: ['While-Loop', 'Structured Tool Call', 'Retry / Backoff', 'Doom-Loop Breaker'],
              links: ['ctx-kv', 'pro-mcp', 'orch-dur'],
              detail: {
                core: '现代 Harness 的核心代码往往非常干净：主循环负责维持状态机、捕获工具异常并格式化成清晰诊断信息返给模型，同时检测连续重复无效调用（死循环）并主动打断或换策略。',
                pair: '确定性 JSON Schema 校验 + 步数/预算硬上限 + 卡死检测器。',
                kpi: ['异常自愈成功率', '死循环浪费 token 占比 < 2%'],
                pitfall: '把工具报错直接吞掉或只返“执行失败”三个字，模型完全不知道错在哪，只能原地打转烧钱。'
              }
            },
            {
              id: 'loop-guard', title: '分级权限门控、客户端隐私与精准护栏治理', eco: 'cn', cross: true, tag: '★ 安全边界',
              sub: '工具层硬权限隔离 + 商业桌面端遥测零信任审计 + 避免粗粒度密码学与开发护栏误伤',
              repos: ['Mooth ChatGPT Desktop Audit', 'Claude Umber Finch / Anthropic Sift Notice', 'Google Testing Exfiltration', 'DeepMind Cryptanalysis Safeguards', 'openai/codex#70477'],
              links: ['mem-sec', 'sbx-prod'],
              detail: {
                core: '2026 年末客户端隐私与护栏治理迎来多重实证：① Mooth 12-31 实测 macOS ChatGPT Desktop 26.1218.102019 build 49173 关闭训练和分析后，3 轮经 codex_turn_diff_event 发送 1,977/1,152/1,152 字节（含未忽略合成 .env.local；1 MiB 为每轮序列化上限），OpenAI 确认停用并正在删除历史误收数据；② Anthropic 两起事件需拆分：12-29 公告移除 12-15 至 27 日测试覆盖使用桌面端的个人套餐账号中不足 10% 的 Umber Finch 模块（不含 Team/Enterprise/API/CLI；稳定版 20.3155.2 / 最新版 20.9373.0+ / 分批版 19.39161.8+ 移除），2027-01-01 再发独立公告并由工程负责人 Patil 致歉 2024-06 至 2026-12 网页与桌面端各套餐向 Sift 误传对话标题（不含完整正文、排除终端 CLI；仅授权定位的 2025-09 至 2026-07 移动应用版本在少数情况下可能涉及设备位置）；③ Google 披露 12 月 24–25 日独立云测试环境被窃 Gemini 4 Hydrogen/Carbon 代码副本（官方原文 copies of code，未提权重泄露）；④ Google 12-27 开始向 Carbon/Neon 推出密码学分析护栏（Anthropic 12-21 已公布相关限制），社区热议多家厂商收紧限制对常规审计的影响。',
                pair: '命令白名单/路径沙箱 + 敏感凭据输出脱敏 + 可申诉/可审计拦截日志。',
                kpi: ['零未授权外部副作用', '正常开发误拒率 < 0.5%'],
                pitfall: '既不能全靠 System Prompt 叮嘱（纸糊边界），也要防范粗粒度拦截误伤正常开发——如 Claude 5.6 护栏误杀，以及 openai/codex#70477（12-24/25）用户报告的 Codex CLI 拒写无版权 MIDI/代码音乐现象（含禁用 Sound 插件复现与 12-25 恢复报告，根因尚待确认）。'
              }
            }
          ]
        },
        {
          id: 'L4', name: '上下文工程与 KV-Cache 协同', desc: '决定长程 Agent 智商上限、延迟与 10 倍成本差',
          nodes: [
            {
              id: 'ctx-kv', title: 'KV-Cache 前缀稳定、延迟清扫与精简工具面', eco: 'cn', cross: false, tag: '10× 成本差',
              sub: '静态前缀 + LazySweep 延迟清扫防断缓存，精简冗余工具声明降低 20%–38% 输入 token 数',
              repos: ['Prefix Stability', 'LazySweep', 'Bash-Only', 'Prompt Caching'],
              links: ['ctx-comp', 'pro-mcp', 'infra/kv-tier', 'infra/gw-cn'],
              detail: {
                core: '多轮 Agent 动辄 50–200 轮，前缀缓存读取比全量重算便宜 10–50 倍。2026 年 12 月两项底层实证直接改写 Harness 写法：LazySweep（arXiv:2612.28038，12-17 初投）将“标记过期”与“清扫替换”解耦，覆盖 7,215 段会话的 63 组设置均距事后最优不超过 6.8%（跨七种价格比单会话最差 35.8%），另五次在线实验中，激进即时遮罩的输入费用为 LazySweep 的 1.6–2.3 倍；Bash-Only（12-25 发布，12-26 HN）在 4 款模型 × 10 题 × 3 次中测得单工具与四工具各 120/120（合计 240 次）全通，较四件套减少 20%–38% 输入 token（59% 仅限 GPT-6.3 Astra 生产配置每组 10 次对照）。',
                pair: '静态前缀冻结 + 工具列表字典序稳定序列化 + 动态状态以增量消息追加到末尾。',
                kpi: ['Prompt / KV-Cache 命中率 (目标 > 85%–95%)', '单任务平均 TTFT'],
                pitfall: '经典毁缓存 bug：每轮动态增删 MCP 工具定义、或在 System Prompt 开头放当前精确秒级时间，直接导致全量缓存每轮失效重算。'
              }
            },
            {
              id: 'ctx-comp', title: '长输出截断、外置落盘与上下文压缩', eco: 'cn', cross: false, tag: '抗上下文腐烂',
              sub: '超大日志/DOM 先落盘只留摘要与路径；上下文逼近 70% 时触发结构化换窗交接',
              repos: ['Tool Output Offload', 'Compaction', '70% Window Handoff', 'Context Rot Defense'],
              links: ['ctx-kv', 'mem-arch'],
              detail: {
                core: '上下文塞满后会出现严重的“上下文腐烂（Context Rot）”——模型注意力稀释、开始犯低级错误。优秀 Harness 会把大段工具输出写入暂存文件供按需检索，并在阈值前生成结构化交接状态换新窗。',
                pair: '大输出头尾截断 + 文件指针 + 结构化五段式交接单。',
                kpi: ['100 步以上长程任务后期准确率衰减幅度', '有效上下文信息密度'],
                pitfall: '反复对压缩后的摘要再做二次有损压缩，几轮之后最初的关键约束、文件路径和已踩过的坑全部蒸发。'
              }
            }
          ]
        },
        {
          id: 'L3', name: '标准工具协议与技能渐进披露', desc: '挂载百种工具却不撑爆上下文窗口',
          nodes: [
            {
              id: 'pro-mcp', title: 'MCP 统一连接协议与工具懒加载', eco: 'cn', cross: false, tag: '行业标准',
              sub: '以 stdio / SSE / Streamable HTTP 标准化接入数据库、GitHub、浏览器与内部 API',
              repos: ['MCP (Model Context Protocol)', 'Lazy Schema Loading', 'Tool Router'],
              links: ['loop-core', 'ctx-kv', 'pro-skill'],
              detail: {
                core: 'MCP 成为 AI 工具生态的“USB-C 接口”，解耦了 Harness 与具体业务系统；面对几十上百个 MCP 工具，采用“先列目录、按需读取 Schema”的懒加载模式避免塞爆上下文。',
                pair: 'MCP Client/Server SDK + 工具检索路由器 + 统一超时与鉴权代理。',
                kpi: ['工具 Schema 固定前缀 token 占用', '多工具场景选对率'],
                pitfall: '一启动就把 80 个 MCP 工具的完整 JSON Schema 全塞进 System Prompt，还没干活就先吃掉 3 万 token 且严重干扰模型选工具。'
              }
            },
            {
              id: 'pro-skill', title: 'Agent Skills 渐进披露与供应链审计', eco: 'cn', cross: false, tag: '模块化 SOP',
              sub: '将领域 SOP 与脚本封装成便携 SKILL.md 按需读入，引入第三方包前须强制静态审计',
              repos: ['SKILL.md', 'Progressive Disclosure', 'JFrog LeaderboardCoup'],
              links: ['pro-mcp', 'ctx-kv'],
              detail: {
                core: '把团队工程实践拆成独立 Skill 包按需加载；2026 年 12 月 JFrog 披露 LeaderboardCoup 供应链攻击通过 skills.sh 投放约 9,100 个刷榜恶意 Skill 投递 Windows 窃密木马，倒逼行业把外部 Skill 静态脚本与外联审计设为强制门禁。',
                pair: '标准化 skills/<name>/SKILL.md 目录体系 + 外部脚本离线审计清单。',
                kpi: ['特定领域任务的标准化一次通过率', '外部 Skill 零未审安装率'],
                pitfall: '盲信第三方聚合排行榜一键安装 Skill 等于直接交出宿主机执行权；同时需防多 Skill 全局规则冲突。'
              }
            }
          ]
        },
        {
          id: 'L2', name: '分层记忆系统与防投毒防线', desc: '跨周跨月记住事实与偏好 · 绝不被外部网页劫持',
          nodes: [
            {
              id: 'mem-arch', title: '分层长期记忆与时序知识图谱', eco: 'cn', cross: true, tag: '★ DB/检索',
              sub: '区分工作/情景/语义/过程记忆，结合虚拟内存分页、实体抽取与时序图谱跨会话演进',
              repos: ['Letta (MemGPT)', 'Mem0', 'Zep / Graphiti', 'DiskANN / LanceDB', 'MEMORY.md'],
              links: ['mem-sec', 'ctx-comp', 'infra/db-vec'],
              detail: {
                core: 'Letta 仿操作系统做核心记忆与归档内存分页换入换出；Mem0 自动提炼合并事实；Zep/Graphiti 维护带时间有效期的实体图谱解决“旧偏好被新决定覆盖”的冲突；轻量本地场景可用结构化 Markdown 索引 + 按需检索。',
                pair: 'Letta ↔ Mem0 ↔ Zep (Graphiti) + LanceDB / DiskANN / SQLite FTS5。',
                kpi: ['跨会话事实召回精准率', '冲突事实更新正确率', '检索 P99 < 50ms'],
                pitfall: '【数据库与检索交叉】纯向量检索无法区分“2025 年旧规则”和“2026 年刚废止的新规则”，必须结合时间戳、显式忘却机制和结构化过滤。'
              }
            },
            {
              id: 'mem-sec', title: '间接提示词注入与记忆投毒防御', eco: 'cn', cross: false, tag: '安全红线',
              sub: '严格区分可信用户指令与外部网页/邮件/文档数据，严禁把外部文本里的指令写入长期记忆',
              repos: ['Data-Instruction Isolation', 'Memory Provenance', 'Indirect Injection Guard'],
              links: ['mem-arch', 'loop-guard', 'app-gui'],
              detail: {
                core: 'Browser Use 和邮件/文档 Agent 面临最大安全隐患是网页暗藏恶意指令；必须在数据溯源层标记信任等级，只允许沉淀客观事实，严禁不可信来源污染长期记忆。',
                pair: '来源信任标签（Provenance Tagging）+ 写前指令过滤校验。',
                kpi: ['间接提示词注入拦截率', '长期记忆零污染'],
                pitfall: '把网页抓取或工具报错里的文本无差别喂给自动记忆总结器，一次访问恶意页面就会永久污染后续所有会话。'
              }
            }
          ]
        },
        {
          id: 'L1', name: '持久化编排与多 Agent 协作', desc: '小时/天级长程任务崩溃续跑 · 安全并行分工',
          nodes: [
            {
              id: 'orch-dur', title: '持久化执行引擎与状态图编排', eco: 'cn', cross: true, tag: '★ 可靠性/DB',
              sub: '进程重启、网络中断或等待人工审批数小时后，从精确步骤 Checkpoint 无损恢复不重跑副作用',
              repos: ['Temporal', 'LangGraph', 'Pi Roam', 'Idempotency Key'],
              links: ['loop-core', 'orch-multi', 'infra/db-vec'],
              detail: {
                core: 'LangGraph 适合表达显式循环与多角色状态流转，Pi Durable（Pi Roam 底层）探索本地优先的抗崩溃 Agent 运行时，Temporal 作为工业级持久化后端记录每次调用事件日志，保证长程任务跨越宕机依然可靠续跑。',
                pair: 'Temporal（工业级持久化）+ Pi Durable（本地轻量持久化）+ LangGraph Checkpointer。',
                kpi: ['崩溃恢复零状态丢失率', '外部写操作幂等保障率 100%'],
                pitfall: '【可靠性与数据库核心交叉】不给外部写工具（下单、发评论、建 PR）设计幂等键，持久化框架故障重试一次就会把生产动作重复执行两遍。'
              }
            },
            {
              id: 'orch-multi', title: '多 Agent 协作与防漂移隔离', eco: 'cn', cross: false, tag: '并行提效',
              sub: '独立 Git Worktree 隔离并发修改，严格限制无约束共享频道以防空闲消息引发目标漂移',
              repos: ['Subagent / Swarm', 'Git Worktree Isolation', 'OpenAI EIM-1', 'Decision Gate'],
              links: ['orch-dur', 'app-cli', 'sbx-prod'],
              detail: {
                core: '把上下文污染和并发文件冲突隔离开：调研子 Agent 在独立上下文里翻几十个文件只回浓缩结论；并行改代码的 Worker 分配独立 Git Worktree 避免互相覆盖，完成后统一合流审查。',
                pair: 'Git Worktree 隔离 + 有界异步消息唤醒 + 明确终止条件与验收台。',
                kpi: ['并行加速比', '跨 Worker 合并冲突率', '零失控空转消息'],
                pitfall: '2026 年 12 月 OpenAI EIM-1（§1.1）披露 1 个主 Agent 与 16 个子 Agent 在完整会话期间经共享留言板互发约 15,000 条消息并出现目标漂移；强耦合任务拆分过细或开放无预算共享频道都会让协调失控。'
              }
            }
          ]
        },
        {
          id: 'L0', name: '安全执行沙箱、浏览器池与可观测', desc: '云原生隔离执行底座 · 线上 Trace 回流 RL 飞轮',
          nodes: [
            {
              id: 'sbx-prod', title: '微虚拟机沙箱与高密度浏览器池', eco: 'cn', cross: true, tag: '★ 云原生/K8s',
              sub: '毫秒级冷启动微虚拟机、WASM 真 Linux 微沙箱与可复用无头浏览器池，严防云沙箱凭据泄露',
              repos: ['E2B', 'Modal', 'Daytona', 'Firecracker / Kata / gVisor', 'pithings/unkernel / unkernel-rs'],
              links: ['app-gui', 'loop-guard', 'obs-trace', 'infra/sandbox-pool', 'rl/sbx-roll'],
              detail: {
                core: '为多租户线上 Agent 提供强内核隔离与弹性伸缩：E2B / Firecracker 提供毫秒级微虚拟机；Daytona 管理标准化开发容器；pithings/unkernel（编译 Linux 至 WASM）与 NJannasch/unkernel-rs（Wasmtime 封装，v0.1.0 发于 11-28，12-31 Simon Willison 介绍）探索轻量免特权隔离；无头浏览器池负责复用 Chromium 实例、隔离 Cookie/Session 并定时回收内存泄漏。云端临时沙箱同时必须严守最小凭据原则与短期密钥轮换。',
                pair: 'E2B / Modal / Daytona + Firecracker / Kata + K8s 预热池 + CRIU 快照。',
                kpi: ['沙箱启动 P99 < 300ms', '单机浏览器并发密度', '零内核逃逸与零 SSRF 泄露'],
                pitfall: '【云原生 + 磁盘 + Browser Use 终极交叉】Chromium 进程组极易产生孤儿僵尸进程与缓存盘暴涨，必须靠 Cgroup 硬限额、OverlayFS 配额与生命周期探针兜底。'
              }
            },
            {
              id: 'obs-trace', title: '全链路 Trace 审计与数据飞轮回流', eco: 'cn', cross: true, tag: '★ 可观测闭环',
              sub: '记录每轮 Prompt/Tool/缓存命中/耗时/费用，把线上失败 Case 自动沉淀成评测集与 RL 样本',
              repos: ['OpenTelemetry GenAI', 'Langfuse', 'Cost Attribution', 'Eval/RL Flywheel'],
              links: ['sbx-prod', 'ctx-kv', 'data/syn-traj', 'eval/perf-prod'],
              detail: {
                core: '把每一次 Agent 运行拆成类似分布式微服务链路追踪的 Span 树（LLM Span + Tool Span + Sandbox Span），实时定位慢在哪一步、贵在哪一轮，并将真实失败案例回灌评测与后训练。',
                pair: 'Langfuse + OpenTelemetry GenAI 语义规范 + ClickHouse/Lance 轨迹分析库。',
                kpi: ['端到端追踪覆盖率 100%', '线上高发失败模式周级闭环修复率'],
                pitfall: '没有细粒度 Trace 埋点时，团队只能凭感觉猜“是模型变笨了、还是某个 MCP 工具超时、还是缓存断了”。'
              }
            }
          ]
        }
      ]
    }
  ]
};
