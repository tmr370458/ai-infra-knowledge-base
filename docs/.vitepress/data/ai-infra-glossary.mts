export interface AiInfraGlossaryEntry {
  term: string
  aliases?: string[]
  definition: string
}

export const aiInfraGlossary: AiInfraGlossaryEntry[] = [
  {
    term: 'AI Infra',
    definition:
      '支撑大模型训练、推理与部署的系统工程，涵盖加速卡、互联、存储、调度与运行环境。',
  },
  {
    term: 'Token',
    aliases: ['token', 'tokens'],
    definition:
      '大模型处理文本的基本单位，通常对应词表中的一个词或词片段，计算量、显存和费用都按它计量。',
  },
  {
    term: '上下文长度',
    aliases: ['上下文长度', 'context length'],
    definition:
      '一次推理可读取的输入与历史 token 总长度，越长则注意力计算量和 KV 缓存越大。',
  },
  {
    term: 'Batch（批大小）',
    aliases: ['batch size', 'batch', '批大小'],
    definition:
      '一次并行处理的请求或样本数量；增大 batch 常能提高吞吐，但会增加等待时间与内存占用。',
  },
  {
    term: 'Attention（注意力机制）',
    aliases: ['Attention', '注意力机制', '注意力'],
    definition:
      '用查询与键的匹配分数对值做加权汇总，使每个 token 能读取上下文中的相关信息。',
  },
  {
    term: 'FFN（前馈网络）',
    aliases: ['FFN', '前馈网络'],
    definition:
      '对每个 token 独立做升维、非线性激活和降维的网络层，通常占模型参数与计算量的大部分。',
  },
  {
    term: 'KV 缓存（KV Cache）',
    aliases: ['KV Cache', 'KV 缓存', 'KV缓存'],
    definition:
      '自回归生成时缓存历史 token 的键和值，后续步骤直接复用，避免重复计算上下文。',
  },
  {
    term: 'Prefill（预填充）',
    aliases: ['Prefill', 'prefill', '预填充'],
    definition:
      '推理的首阶段，一次并行处理输入提示的所有 token，建立 KV 缓存并产生首个输出 token。',
  },
  {
    term: 'Decode（解码生成）',
    aliases: ['Decode', 'decode'],
    definition:
      '逐个生成输出 token 的阶段；每步读取权重与历史 KV，并依赖上一步输出，难以在单条请求内并行。',
  },
  {
    term: 'TTFT',
    aliases: ['TTFT'],
    definition:
      'Time To First Token，从请求发出到收到第一个输出 token 的时间，衡量首响速度。',
  },
  {
    term: 'TPOT',
    aliases: ['TPOT'],
    definition:
      'Time Per Output Token，生成阶段相邻输出 token 的平均时间间隔，影响阅读流畅度。',
  },
  {
    term: 'MFU',
    aliases: ['MFU'],
    definition:
      '模型 FLOPs 利用率：实际达到的模型计算吞吐占硬件理论峰值算力的比例。',
  },
  {
    term: 'MBU',
    aliases: ['MBU'],
    definition:
      '显存带宽利用率：实际数据搬运速率占加速器峰值显存带宽的比例。',
  },
  {
    term: 'Roofline',
    aliases: ['Roofline', 'roofline'],
    definition:
      '屋脊线分析模型：用峰值算力与带宽画出性能上界，判断负载受计算还是访存限制。',
  },
  {
    term: 'Amdahl 定律',
    aliases: ['Amdahl 定律', 'Amdahl定律', 'Amdahl'],
    definition:
      '部分环节加速后，整体加速比受其余未加速环节占比限制的定律。',
  },
  {
    term: '算术强度',
    aliases: ['算术强度', 'arithmetic intensity'],
    definition:
      '每搬运一字节数据所执行的浮点运算次数；越高越可能受计算能力而非带宽限制。',
  },
  {
    term: '计算受限',
    aliases: ['计算受限', 'compute-bound'],
    definition:
      '工作负载主要等待计算单元完成运算，提升算力或减少运算量更有效。',
  },
  {
    term: '访存受限',
    aliases: ['访存受限', 'memory-bound'],
    definition:
      '工作负载主要等待数据搬运，提升有效带宽或减少读写量更有效。',
  },
  {
    term: 'SLO',
    aliases: ['SLO'],
    definition:
      '服务等级目标：对延迟、吞吐或成功率等服务质量设定的可量化目标。',
  },
  {
    term: '有效吞吐（Goodput）',
    aliases: ['Goodput', 'goodput', '有效吞吐'],
    definition:
      '单位时间内满足时延等服务目标并成功完成的有效工作量，而不是只看发出了多少请求。',
  },
  {
    term: '尾延迟',
    aliases: ['尾延迟', 'tail latency'],
    definition:
      '高百分位请求的延迟（如 P95、P99），反映排队、抖动与长尾请求对用户体验的影响。',
  },
  {
    term: 'Continuous Batching（连续批处理）',
    aliases: ['Continuous Batching', '连续批处理'],
    definition:
      '推理调度策略：请求结束后立即移出并补入新请求，每一步重新组批，以提高设备利用率。',
  },
  {
    term: 'Chunked Prefill（分块预填充）',
    aliases: ['Chunked Prefill', '分块预填充'],
    definition:
      '把长输入切成若干块逐步做 prefill，使 prefill 计算能与 decode 步骤混合调度，控制首字延迟。',
  },
  {
    term: 'Token 预算',
    aliases: ['Token Budget', 'token 预算', 'token 预算'],
    definition:
      '调度器为每一轮迭代设定的 token 处理上限，用来在吞吐、首字延迟和生成间隔之间取舍。',
  },
  {
    term: 'PagedAttention',
    aliases: ['PagedAttention'],
    definition:
      '把 KV 缓存切成固定大小的块并按页表映射到显存，减少为连续预留空间造成的碎片。',
  },
  {
    term: 'FlashAttention',
    aliases: ['FlashAttention'],
    definition:
      '按块在片上存储中完成注意力计算并重算中间矩阵，减少 HBM 读写、提升速度与显存效率。',
  },
  {
    term: '推测解码（Speculative Decoding）',
    aliases: ['Speculative Decoding', '推测解码'],
    definition:
      '让草稿模型先猜出多个后续 token，再由目标模型一次并行验证，在不改变输出的前提下加速生成。',
  },
  {
    term: 'GQA',
    aliases: ['GQA'],
    definition:
      'Grouped-Query Attention，分组查询注意力：多个查询头共享一组键值头，在表达力与 KV 缓存大小之间折中。',
  },
  {
    term: 'MQA',
    aliases: ['MQA'],
    definition:
      'Multi-Query Attention，多查询注意力：所有查询头共享一组键值头，KV 缓存最小但表达力可能受限。',
  },
  {
    term: 'MLA',
    aliases: ['MLA'],
    definition:
      'Multi-head Latent Attention，多头潜在注意力：把键值压缩到低维潜在向量并缓存，显著压缩 KV 缓存。',
  },
  {
    term: '稀疏注意力',
    aliases: ['稀疏注意力', 'sparse attention'],
    definition:
      '只计算部分 token 对之间的注意力，减少长上下文下的计算量、访存量和显存占用。',
  },
  {
    term: 'MoE（混合专家）',
    aliases: ['MoE', '混合专家'],
    definition:
      'Mixture of Experts：每层用路由器为每个 token 只激活少数专家，在扩大总参数量时控制单 token 计算量。',
  },
  {
    term: 'Router（路由器）',
    aliases: ['Router', '路由器'],
    definition:
      'MoE 层中为每个 token 计算专家得分并选择要激活的专家的模块。',
  },
  {
    term: '张量并行（TP）',
    aliases: ['Tensor Parallelism', 'Tensor Parallel', 'TP', '张量并行'],
    definition:
      '把单个权重矩阵或张量切分到多张卡上计算，并通过层内集合通信汇总结果。',
  },
  {
    term: '数据并行（DP）',
    aliases: ['Data Parallelism', 'Data Parallel', 'DP', '数据并行'],
    definition:
      '每张卡保存完整模型副本并处理不同数据，训练时通过梯度归约保持各卡参数一致。',
  },
  {
    term: '流水并行（PP）',
    aliases: ['Pipeline Parallelism', 'Pipeline Parallel', 'PP', '流水并行', '流水线并行'],
    definition:
      '按层把模型切成若干阶段放到不同卡上，让多个微批像流水线一样依次通过各阶段。',
  },
  {
    term: '序列并行（SP）',
    aliases: ['Sequence Parallelism', 'Sequence Parallel', 'SP', '序列并行'],
    definition:
      '沿序列维度切分激活与中间结果，配合张量并行降低单卡显存与计算冗余。',
  },
  {
    term: '上下文并行（CP）',
    aliases: ['Context Parallelism', 'Context Parallel', 'CP', '上下文并行'],
    definition:
      '把长序列沿上下文维度切分到多张卡，每张卡只处理部分 token，用于长上下文训练或推理。',
  },
  {
    term: '专家并行（EP）',
    aliases: ['Expert Parallelism', 'Expert Parallel', 'EP', '专家并行'],
    definition:
      '把不同的 MoE 专家分布到不同加速卡，token 经 All-to-All 路由到对应专家并返回结果。',
  },
  {
    term: 'AllReduce',
    aliases: ['AllReduce', 'All-Reduce'],
    definition:
      '把各卡的数据归约（如求和），并把相同结果分发到每一张卡的集合通信操作。',
  },
  {
    term: 'AllGather',
    aliases: ['AllGather', 'All-Gather'],
    definition:
      '各卡把自己持有的分片发送给其他卡，使所有卡都得到完整数据的集合通信操作。',
  },
  {
    term: 'ReduceScatter',
    aliases: ['ReduceScatter', 'Reduce-Scatter'],
    definition:
      '对各卡的数据做归约后，把不同结果分片分别保留在对应卡上的集合通信操作。',
  },
  {
    term: 'All-to-All',
    aliases: ['All-to-All', 'AlltoAll', 'All to All'],
    definition:
      '每张卡向其他每张卡发送不同数据的集合通信，是 MoE 专家并行分发 token 的关键通信。',
  },
  {
    term: 'Ring AllReduce',
    aliases: ['Ring AllReduce', 'Ring All-Reduce', 'Ring 算法'],
    definition:
      '把各卡连成环，分归约与分发两阶段流水传输，使总通信量不随卡数增长。',
  },
  {
    term: 'ZeRO',
    aliases: ['ZeRO', 'Zero Redundancy Optimizer', '零冗余优化器'],
    definition:
      '零冗余优化器：在数据并行组内切分优化器状态、梯度和参数，避免每张卡保存完整副本。',
  },
  {
    term: 'FSDP',
    aliases: ['FSDP', 'Fully Sharded Data Parallel', '完全分片数据并行'],
    definition:
      '完全分片数据并行：参数、梯度与优化器状态全部分片存储，计算前按需聚合、计算后释放。',
  },
  {
    term: '激活重计算',
    aliases: ['激活重计算', 'activation checkpointing', '重计算'],
    definition:
      '前向时不保存全部中间激活，反向时按需重新计算，以额外计算换显存。',
  },
  {
    term: 'Checkpoint（检查点）',
    aliases: ['Checkpoint', 'checkpoint', '检查点'],
    definition:
      '训练或推理过程中保存的模型与优化器状态快照，用于故障恢复、续训或版本回退。',
  },
  {
    term: '优化器状态',
    aliases: ['优化器状态', 'optimizer state'],
    definition:
      'Adam 等优化器为每个参数维护的动量、方差等状态，训练时常占据与参数相当甚至更多的显存。',
  },
  {
    term: '卸载（Offload）',
    aliases: ['Offload', 'offload', '卸载'],
    definition:
      '把暂时不用的权重、KV 或优化器状态移到 CPU 内存等更便宜的存储，需要时再加载回加速器。',
  },
  {
    term: '量化（Quantization）',
    aliases: ['Quantization', 'quantization', '量化'],
    definition:
      '用更低比特表示权重或激活，减少存储、带宽和计算成本，同时尽量控制精度损失。',
  },
  {
    term: 'BF16',
    aliases: ['BF16'],
    definition:
      'Brain Floating Point 16，16 位脑浮点格式，保留与 FP32 相同的指数范围，适合大模型训练与推理。',
  },
  {
    term: 'FP8',
    aliases: ['FP8'],
    definition:
      '8 位浮点格式，用更少位宽加速矩阵计算并减少显存占用，需要配合缩放与精度控制。',
  },
  {
    term: 'FP32',
    aliases: ['FP32'],
    definition:
      '32 位单精度浮点格式，精度高但存储和带宽开销大，常用于累加和敏感计算。',
  },
  {
    term: 'FLOPs（浮点运算）',
    aliases: ['TFLOP/s', 'GFLOP/s', 'FLOP/s', 'TFLOPs', 'GFLOPs', 'FLOPs', 'FLOP'],
    definition:
      'FLOPs 指浮点运算次数，FLOP/s 指每秒浮点运算次数；TFLOP/s 即每秒万亿次浮点运算。',
  },
  {
    term: 'HBM',
    aliases: ['HBM'],
    definition:
      '高带宽显存：通过堆叠与宽接口为加速卡提供远高于 DDR 的容量带宽，但访问延迟也更高。',
  },
  {
    term: 'SRAM',
    aliases: ['SRAM'],
    definition:
      '静态随机存取存储器，速度快、可集成在芯片片上，常用于缓存与共享内存，但容量小、成本高。',
  },
  {
    term: 'Tensor Core',
    aliases: ['Tensor Core', 'Tensor Cores'],
    definition:
      '加速器中专用于矩阵乘加的张量计算单元，是衡量峰值算力的主要对象。',
  },
  {
    term: 'CUDA Core',
    aliases: ['CUDA Core', 'CUDA Cores'],
    definition:
      'NVIDIA GPU 中执行标量浮点与整数运算的通用计算单元，常与 Tensor Core 分工协作。',
  },
  {
    term: '共享内存（Shared Memory）',
    aliases: ['Shared Memory', 'shared memory', '共享内存'],
    definition:
      'GPU 每个流多处理器上可由线程块共同使用的片上存储，延迟低、容量有限，需要管理 bank 冲突。',
  },
  {
    term: 'Bank Conflict',
    aliases: ['Bank Conflict', 'bank conflict', 'bank 冲突'],
    definition:
      '多个线程同时访问同一共享内存 bank 的不同地址时，请求被串行化，造成额外延迟。',
  },
  {
    term: 'TMA',
    aliases: ['TMA'],
    definition:
      'Tensor Memory Accelerator，异步在全局内存与共享内存之间按块搬运张量的硬件单元，减少线程地址计算开销。',
  },
  {
    term: 'Warp',
    aliases: ['Warp', 'warp'],
    definition:
      'NVIDIA GPU 中一起调度、锁步执行的 32 个线程组成的小组，是讨论并行与访存的基本单位。',
  },
  {
    term: '双缓冲',
    aliases: ['Double Buffering', 'Double Buffer', '双缓冲'],
    definition:
      '为数据准备两组缓冲区，在计算当前块时异步预取下一块，让数据搬运与计算重叠。',
  },
  {
    term: '算子融合',
    aliases: ['operator fusion', 'Kernel Fusion', '算子融合'],
    definition:
      '把多个相邻算子合并到同一个 kernel 中执行，减少中间结果写回与读取显存的次数。',
  },
  {
    term: 'Tiling（分块）',
    aliases: ['Tiling', 'tiling'],
    definition:
      '把大矩阵或大循环切成能放进片上存储的小块，分块计算以提高数据复用、减少全局访存。',
  },
  {
    term: 'CUDA Graph',
    aliases: ['CUDA Graph', 'CUDA graph', 'CUDA 图'],
    definition:
      '把一串 kernel 启动与依赖预先录制成执行图，之后一次提交重复回放，降低主机端提交开销。',
  },
  {
    term: 'NVLink',
    aliases: ['NVLink'],
    definition:
      'NVIDIA 的高速卡间互联链路，让 GPU 之间直接交换数据，带宽高于 PCIe。',
  },
  {
    term: 'NVSwitch',
    aliases: ['NVSwitch'],
    definition:
      'NVIDIA 的 NVLink 交换芯片，将多张 GPU 以高带宽拓扑连接成更大的扩展域。',
  },
  {
    term: 'InfiniBand',
    aliases: ['InfiniBand'],
    definition:
      '面向高性能计算与 AI 集群的专用互联网络，原生支持 RDMA，常用于跨节点东西向流量。',
  },
  {
    term: 'RoCE',
    aliases: ['RoCE'],
    definition:
      'RDMA over Converged Ethernet，在以太网上提供 RDMA 语义，需要无损网络与拥塞控制配合。',
  },
  {
    term: 'RDMA',
    aliases: ['RDMA'],
    definition:
      '远程直接内存访问：网卡直接读写远端主机内存，绕过对端 CPU 与内核协议栈。',
  },
  {
    term: 'PCIe',
    aliases: ['PCIe'],
    definition:
      'CPU、内存与加速卡之间常用的高速外设总线，带宽通常低于卡间专用互联。',
  },
  {
    term: '超节点',
    aliases: ['超节点', 'Supernode'],
    definition:
      '通过高带宽卡间互联把多张加速卡紧密连接的系统域，可提供更大的统一计算与内存资源。',
  },
  {
    term: '内存池',
    aliases: ['memory pool', '内存池'],
    definition:
      '把多节点分散的空闲内存集中管理，借给本地容量不足的任务使用，提高整体内存利用率。',
  },
  {
    term: '收敛比',
    aliases: ['收敛比', 'oversubscription'],
    definition:
      '网络下层总带宽与上层链路带宽之比；越高表示共享上行链路上的流量竞争越激烈。',
  },
  {
    term: '带宽时延积',
    aliases: ['Bandwidth-Delay Product', '带宽时延积'],
    definition:
      '链路带宽与往返时延的乘积，表示管道中在途数据的总量，决定维持满带宽所需的窗口大小。',
  },
  {
    term: 'PFC',
    aliases: ['PFC'],
    definition:
      'Priority Flow Control，按优先级逐跳暂停上游发送的流控机制；使用不当时可能引发拥塞扩散与死锁。',
  },
  {
    term: 'PD 分离',
    aliases: ['PD 分离', 'PD分离'],
    definition:
      '把 Prefill 与 Decode 拆到不同实例或资源池，分别按计算受限与访存受限配置资源。',
  },
  {
    term: 'AF 分离',
    aliases: ['AF 分离', 'AF分离'],
    definition:
      '把 Attention 与 FFN 分到不同设备或实例执行，使计算与访存特征不同的部分各自匹配硬件。',
  },
  {
    term: 'Scaling Law',
    aliases: ['Scaling Law', 'scaling law'],
    definition:
      '描述模型损失随参数量、数据量与计算量变化的经验关系，用来预估规模扩展的收益。',
  },
  {
    term: '强化学习（RL）',
    aliases: ['Reinforcement Learning', 'RL', '强化学习'],
    definition:
      '让模型通过与环境交互获得的奖励信号学习策略；大模型训练中的 RL 阶段会反复生成样本并更新参数。',
  },
  {
    term: 'Rollout',
    aliases: ['Rollout', 'rollout'],
    definition:
      '强化学习训练中由当前策略生成一批样本轨迹的阶段，通常包含大量推理计算。',
  },
  {
    term: '流水线气泡',
    aliases: ['Pipeline Bubble', '流水线气泡', '气泡'],
    definition:
      '流水并行中因各阶段开始、结束时间错位或依赖等待而产生的空闲时间，会降低设备利用率。',
  },
  {
    term: '1F1B',
    aliases: ['1F1B'],
    definition:
      'One-Forward-One-Backward 调度：稳态下每个阶段交替执行前向与反向微批，减少在途微批数与显存占用。',
  },
  {
    term: 'micro-batch',
    aliases: ['micro-batch', 'micro batch', 'microbatch', '微批'],
    definition:
      '把一个全局批次切成更小的子批，流水线各阶段可分批处理并形成流水重叠。',
  },
  {
    term: '前缀共享',
    aliases: ['prefix caching', 'prefix sharing', '前缀共享', '前缀缓存'],
    definition:
      '多条请求复用相同输入前缀对应的 KV 缓存，避免重复计算，常见于多轮对话与系统提示。',
  },
  {
    term: '写时复制',
    aliases: ['Copy-on-Write', 'copy-on-write', '写时复制'],
    definition:
      '共享块在被修改前先复制出私有副本，使分叉请求既能复用前缀 KV 又互不干扰。',
  },
  {
    term: 'vLLM',
    aliases: ['vLLM'],
    definition:
      '开源大模型推理引擎，使用 PagedAttention、连续批处理等机制提高 KV 缓存与批处理效率。',
  },
  {
    term: 'SGLang',
    aliases: ['SGLang'],
    definition:
      '开源大模型推理与服务框架，提供结构化生成、前缀缓存和调度优化等能力。',
  },
]

export const aiInfraGlossaryByTerm: Record<string, string> = Object.fromEntries(
  aiInfraGlossary.map((entry) => [entry.term, entry.definition])
)
