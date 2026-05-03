<div align="center">

[![Ruflo Banner](https://raw.githubusercontent.com/ruvnet/ruflo/main/ruflo/assets/ruflo-small.jpeg)](https://flo.ruv.io/)

[![✨ Try the UI Beta — flo.ruv.io](https://img.shields.io/badge/✨_Try_the_UI_Beta-flo.ruv.io-6366f1?style=for-the-badge&logoColor=white&logo=svelte)](https://flo.ruv.io/)
[![🎯 Goal Planner — goal.ruv.io](https://img.shields.io/badge/🎯_Goal_Planner-goal.ruv.io-8b5cf6?style=for-the-badge&logoColor=white&logo=react)](https://goal.ruv.io/)
[![🤖 Live Agents — goal.ruv.io/agents](https://img.shields.io/badge/🤖_Live_Agents-goal.ruv.io%2Fagents-10b981?style=for-the-badge&logoColor=white&logo=react)](https://goal.ruv.io/agents)

[![Star on GitHub](https://img.shields.io/github/stars/ruvnet/claude-flow?style=for-the-badge&logo=github&color=gold)](https://github.com/ruvnet/claude-flow)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Plugin-green?style=for-the-badge&logo=anthropic)](https://github.com/ruvnet/claude-flow)

# Ruflo

**Claude Code 的多智能体 AI 编排框架**

</div>

跨机器、团队和信任边界编排 100+ 个专业 AI 智能体。Ruflo 为 Claude Code 增加了协调集群、自学习记忆、联邦通信和企业级安全——让智能体不只是运行，而是协作。

### 为什么选择 Ruflo？

> Claude Flow 现在更名为 Ruflo——由 rUv 命名，他热爱 Rust、心流状态，以及构建那些感觉必然会发生的事物。"Ru" 代表 Ruv，"flo" 代表 flow。底层由 Rust 编写的 WASM 内核驱动策略引擎、嵌入向量和证明系统。


### Ruflo 能做什么

一个 `init` 命令就能让 Claude Code 拥有神经系统：智能体自组织成集群，从每个任务中学习，跨会话记忆，并且——通过联邦——安全地与其他机器上的智能体通信，而不会泄露数据。你继续写代码，Ruflo 处理协调。

```
自学习 / 自优化智能体架构

用户 --> Ruflo (CLI/MCP) --> 路由器 --> 集群 --> 智能体 --> 记忆 --> LLM 提供商
                          ^                           |
                          +---- 学习循环 <-------------+
```

> **Ruflo 新手？** 你不需要学习 314 个 MCP 工具或 26 个 CLI 命令。`init` 之后，只需正常使用 Claude Code——钩子系统会自动路由任务、从成功模式中学习，并在后台协调智能体。

---

[![Ruflo Plugins](https://raw.githubusercontent.com/ruvnet/ruflo/main/ruflo-plugins.gif)](https://github.com/ruvnet/ruflo/blob/main/ruflo-plugins.gif)

## 快速开始

### Claude Code 插件（推荐）

将 Ruflo 作为原生 Claude Code 插件安装——直接添加技能、命令、智能体和 MCP 工具：

```bash
# 添加市场
/plugin marketplace add ruvnet/ruflo

# 安装核心 + 所需的插件
/plugin install ruflo-core@ruflo
/plugin install ruflo-swarm@ruflo
/plugin install ruflo-autopilot@ruflo
/plugin install ruflo-federation@ruflo
```

<details>
<summary><strong>全部 32 个插件</strong></summary>

#### 核心与编排

| 插件 | 功能 |
|--------|-------------|
| **ruflo-core** | 基础——服务器、健康检查、插件发现 |
| **ruflo-swarm** | 将多个智能体作为团队协调 |
| **ruflo-autopilot** | 让智能体在循环中自主运行 |
| **ruflo-loop-workers** | 定时调度后台任务 |
| **ruflo-workflows** | 可复用的多步骤任务模板 |
| **ruflo-federation** | 不同机器上的智能体安全协作 |

#### 记忆与知识

| 插件 | 功能 |
|--------|-------------|
| **ruflo-agentdb** | 用于智能体记忆的快速向量数据库 |
| **ruflo-rag-memory** | 智能检索——混合搜索、图跳转、多样性排序 |
| **ruflo-rvf** | 跨会话保存和恢复智能体记忆 |
| **ruflo-ruvector** | [`ruvector`](https://npmjs.com/package/ruvector) — GPU 加速搜索、Graph RAG、103 个工具 |
| **ruflo-knowledge-graph** | 构建和遍历实体关系图 |

#### 智能与学习

| 插件 | 功能 |
|--------|-------------|
| **ruflo-intelligence** | 智能体从过去的成功中学习并变得更聪明 |
| **ruflo-daa** | 动态智能体行为和认知模式 |
| **ruflo-ruvllm** | 运行本地 LLM（Ollama 等）并智能路由 |
| **ruflo-goals** | 将大目标分解为计划并跟踪进度 |

#### 代码质量与测试

| 插件 | 功能 |
|--------|-------------|
| **ruflo-testgen** | 发现缺失的测试并自动生成 |
| **ruflo-browser** | 使用 Playwright 自动化浏览器测试 |
| **ruflo-jujutsu** | 分析 git diff、评估风险、建议审查者 |
| **ruflo-docs** | 自动生成和维护文档 |

#### 安全与合规

| 插件 | 功能 |
|--------|-------------|
| **ruflo-security-audit** | 扫描漏洞和 CVE |
| **ruflo-aidefence** | 阻止提示注入、检测 PII、安全扫描 |

#### 架构与方法论

| 插件 | 功能 |
|--------|-------------|
| **ruflo-adr** | 用活记录跟踪架构决策 |
| **ruflo-ddd** | 脚手架领域驱动设计——上下文、聚合、事件 |
| **ruflo-sparc** | 带质量门的引导式 5 阶段开发方法论 |

#### DevOps 与可观测性

| 插件 | 功能 |
|--------|-------------|
| **ruflo-migrations** | 安全管理数据库架构变更 |
| **ruflo-observability** | 结构化日志、追踪和指标一站式 |
| **ruflo-cost-tracker** | 跟踪 token 使用、设置预算、获取成本警报 |

#### 可扩展性

| 插件 | 功能 |
|--------|-------------|
| **ruflo-wasm** | 运行沙盒化的 WebAssembly 智能体 |
| **ruflo-plugin-creator** | 脚手架、验证和发布你自己的插件 |

#### 领域专用

| 插件 | 功能 |
|--------|-------------|
| **ruflo-iot-cognitum** | IoT 设备管理——信任评分、异常检测、设备群 |
| **ruflo-neural-trader** | [`neural-trader`](https://npmjs.com/package/neural-trader) — AI 交易，4 个智能体、回测、112+ 工具 |
| **ruflo-market-data** | 摄取市场数据、向量化 OHLCV、检测模式 |

</details>

### CLI 安装

```bash
# 一键安装
curl -fsSL https://cdn.jsdelivr.net/gh/ruvnet/ruflo@main/scripts/install.sh | bash

# 或通过 npx
npx ruflo@latest init --wizard

# 或全局安装
npm install -g ruflo@latest
```

### MCP 服务器

```bash
# 在 Claude Code 中添加 Ruflo 作为 MCP 服务器
claude mcp add ruflo -- npx -y @claude-flow/cli@latest
```

---

## 你将获得

| 能力 | 描述 |
|------------|-------------|
| 🤖 **100+ 智能体** | 用于编码、测试、安全、文档、架构的专业智能体 |
| 📡 **通信层** | 零信任联邦——跨机器/组织的智能体安全地发现、认证和交换工作 |
| 🐝 **集群协调** | 分层、网状和自适应拓扑，带共识机制 |
| 🧠 **自学习** | SONA 神经模式、推理库、轨迹学习 |
| 💾 **向量记忆** | HNSW 索引的 AgentDB，搜索速度提升 150x-12,500x |
| ⚡ **后台工作器** | 12 个自动触发的工作器（审计、优化、测试缺口等） |
| 🧩 **插件市场** | 32 个原生 Claude Code 插件 + 21 个 npm 插件 |
| 🔌 **多提供商** | Claude、GPT、Gemini、Cohere、Ollama，带智能路由 |
| 🛡️ **安全** | AIDefence、输入验证、CVE 修复、路径遍历防护 |
| 🌐 **智能体联邦** | 跨安装的智能体协作，零信任安全 |
| 💬 **[Web UI 测试版](https://flo.ruv.io/)** | flo.ruv.io 上的多模型聊天，支持并行 MCP 工具调用和浏览器内 WASM 工具库 |
| 🎯 **[RuFlo 研究](httpsgoal.ruv.io/)** | goal.ruv.io 上的 GOAP A* 规划器——自然语言目标 → 可执行智能体计划，[/agents](https://goal.ruv.io/agents) 上有实时智能体仪表板 |

<p align="center">
  <a href="https://flo.ruv.io/">
    <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/v3/docs/assets/ruVocal.png" alt="RuFlo Web UI 在 flo.ruv.io 执行并行 MCP 工具调用——ruflo__memory_store 和 ruflo__memory_search 在单个模型回合中同时触发，显示'步骤 1 — 2 个工具已完成'并行执行指示器，思考过程面板可见，Qwen 3.6 Max 为活动模型。多智能体 AI 聊天，支持模型上下文协议 (MCP) 工具调用、通过 AgentDB + HNSW 实现持久向量记忆、集群协调，以及包括 Claude Sonnet 4.6、Gemini 2.5 Pro 和通过 OpenRouter 的 OpenAI 在内的 6 个前沿模型。" width="100%" />
  </a>
</p>

### Web UI（测试版）——可自托管，托管演示在 [flo.ruv.io](https://flo.ruv.io/)

**RuFlo 的 Web UI 是一个内置模型上下文协议 (MCP) 工具调用的多模型 AI 聊天。** 与 Qwen、Claude、Gemini 或 OpenAI 交谈，同时 RuFlo 调用 CLI 使用的相同 MCP 工具——智能体编排、持久记忆、集群协调、代码审查、GitHub 操作——直接从聊天中完成。无需安装，无需 API 密钥即可试用。

| | 它是什么 | 为什么重要 |
|---|------------|----------------|
| 🧠 | **任何模型，本地或远程** | 开箱即用的 6 个精选前沿模型——Qwen 3.6 Max（默认）、Claude Sonnet 4.6、Claude Haiku 4.5、Gemini 2.5 Pro、Gemini 2.5 Flash、OpenAI——通过 OpenRouter。添加你自己的：任何 OpenAI 兼容端点（vLLM、Ollama、LM Studio、Together、Groq、自托管）。 |
| 🦾 | **ruvLLM 自学习 AI** | 原生支持 [ruvLLM](https://github.com/ruvnet/RuVector/tree/main/examples/ruvLLM)（位于 `ruvnet/RuVector/examples/ruvLLM`）——RuFlo 的自我改进本地模型层。路由到 MicroLoRA 适配器，通过 SONA 从你的轨迹学习，并保持在你的机器上。可与云模型配对或完全离线运行。 |
| 🛠️ | **~210 个工具，随时可调用** | 5 个服务器组（核心、智能、智能体、记忆、开发工具）加上一个完全在浏览器中运行的 18 工具库——支持离线。 |
| 🔌 | **自带 MCP 服务器** | 点击聊天输入框中的 **MCP (n)** 药丸 → *添加服务器* 并粘贴任何 MCP 端点（HTTP、SSE 或 stdio）。你的工具会加入 RuFlo 的原生工具，在同一个并行执行流中运行。在 `localhost:3000` 上运行本地 MCP 服务器，它就能工作。 |
| ⚡ | **工具并行运行** | 一个模型响应可以同时触发 4-6+ 个工具。UI 将它们显示为带有 *步骤 1 — 2 个工具已完成* 徽章的卡片，让你清楚看到运行了什么。 |
| 💾 | **持久记忆** | 说*"记住我最喜欢的颜色是靛蓝色"*，几周后再问——RuFlo 会记起来。由 AgentDB + HNSW 向量搜索支持（比暴力搜索快 ≥150×）。 |
| 📘 | **内置功能导览** | 点击侧边栏的问号图标——会打开一个"RuFlo 功能"模态框，包含完整工具列表、模型优势、架构和键盘快捷键。 |
| 🏠 | **可自托管** | Web UI 以 Docker 形式发布（`ruflo/src/ruvocal/Dockerfile`），内嵌 Mongo。部署到你自己的 Cloud Run / Fly / Kubernetes / docker-compose。托管的 [flo.ruv.io](https://flo.ruv.io/) 演示是一个选项；运行你自己的完全受支持。 |
| 🚀 | **零安装试用** | 打开托管 URL，选择模型，输入问题。这就是全部入门流程。 |

**试用托管演示：** [https://flo.ruv.io/](https://flo.ruv.io/) ——无需账号，无需 API 密钥。**运行你自己的：** 源码位于 [`ruflo/src/ruvocal/`](https://github.com/ruvnet/ruflo/tree/main/ruflo/src/ruvocal)，带有多阶段 Dockerfile（`INCLUDE_DB=true` 构建时包含 MongoDB）和用于 Google Cloud Run 的 `cloudbuild.yaml`。参见 [ADR-033](https://github.com/ruvnet/ruflo/blob/main/ruflo/docs/adr/ADR-033-RUVOCAL-WASM-MCP-INTEGRATION.md) 了解架构，参见 [issue #1689](https://github.com/ruvnet/ruflo/issues/1689) 了解路线图。

<p align="center">
  <a href="https://goal.ruv.io/agents">
    <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/v3/docs/assets/goal.png" alt="goal.ruv.io/agents — RuFlo 面向目标的行动规划 (GOAP) UI，用于自主 AI 智能体。可视化目标分解、状态空间中的 A* 搜索、多智能体任务分配和实时智能体遥测。" width="100%" />
  </a>
</p>

### 目标规划器 UI——自主智能体在 [goal.ruv.io](https://goal.ruv.io/)

**将高层目标转化为可执行的智能体计划。** `goal.ruv.io` 是 RuFlo 托管的面向目标行动规划 (GOAP) 前端——用自然语言描述一个结果，观看 RuFlo 将其分解为前置条件、动作和状态空间中的 A* 路径，然后将工作分派给 [`/agents`](https://goal.ruv.io/agents) 上的实时智能体。

| | 它是什么 | 为什么重要 |
|---|------------|----------------|
| 🎯 | **自然语言目标** | 输入*"完成身份验证重构，包含测试和 PR"*——RuFlo 提取成功标准、约束和隐含的前置条件。无需 JSON，无需 DSL。 |
| 🧭 | **GOAP A* 规划器** | 经典游戏 AI 规划移植到软件工作：通过具有前置条件/效果的动作进行状态空间搜索，找到最短可行路径。状态变化时实时重新规划。 |
| 🤖 | **实时智能体仪表板** | [goal.ruv.io/agents](https://goal.ruv.io/agents) 显示每个衍生的智能体——角色、当前步骤、记忆命名空间、token 预算、状态。点击检查轨迹、终止失控工作器或重新分配。 |
| 🌳 | **可视化计划树** | 目标渲染为可折叠的动作树，进度、阻塞分支和回滚高亮显示。*精确*查看智能体选择路径的原因——没有不透明的思维链。 |
| ♻️ | **自适应重新规划** | 当动作失败或新信息到达时，规划器从当前状态重新运行 A*，而不是重新开始。失败变成学习，而不是循环。 |
| 🧠 | **共享记忆 + SONA** | 计划、轨迹和结果流入 AgentDB。未来计划通过 HNSW 检索过去的解决方案——规划器每次运行都变得更聪明。 |
| 🔓 | **连接 MCP 工具** | 每个动作节点映射到一个工具调用（RuFlo 的 ~210 个 MCP 工具、你的自定义服务器或 shell）。规划器在依赖图允许的地方并行调度它们。 |
| 🚀 | **零安装试用** | 打开 [goal.ruv.io](https://goal.ruv.io/)，描述一个目标，观看它运行。源码位于 [`v3/goal_ui/`](https://github.com/ruvnet/ruflo/tree/main/v3/goal_ui) —— Vite + Supabase，可自托管。 |

**试用：** [https://goal.ruv.io/](https://goal.ruv.io/) 用于目标 · [https://goal.ruv.io/agents](https://goal.ruv.io/agents) 用于实时智能体。**运行你自己的：** 克隆 `goal` 分支并 `cd v3/goal_ui && npm install && npm run dev`。

### 智能体联邦——智能体的 Slack

```
你的智能体 --> [ 移除密钥 ] --> [ 签名消息 ] --> [ 加密通道 ]
                 邮箱、社保号、       证明它来自        传输过程中
                 密钥已剥离          你                 无人可读
                                                                |
                                                                v
他们的智能体 <-- [ 阻止攻击 ] <-- [ 检查身份 ] <------+
                 阻止提示注入        拒绝伪造

                          两侧都有审计追踪。
                  信任随时间建立。不良行为 = 立即降级。
```

Slack 为团队提供了频道。联邦为智能体提供了同样的东西——**跨信任边界的共享工作空间**，不同机器、组织或云区域上的智能体可以相互发现、证明身份并协作完成任务。

区别在于：有些频道是受信任的，有些不是。[`@claude-flow/plugin-agent-federation`](https://github.com/ruvnet/ruflo/issues/1669) 自动处理这个问题。你的智能体加入联邦，通过 mTLS + ed25519 验证，开始交换工作——在任何内容离开你的节点之前 PII 已被剥离，每条消息都可审计。不受信任的智能体仍然可以以较低权限参与：他们看到发现信息，而不是你的记忆。随着他们证明可靠，信任会升级。如果他们行为不端，会立即被降级——无需人工干预。

你不需要配置握手或管理证书。你 `federation init`、`federation join`，你的智能体就开始通信。协议处理身份，PII 管道处理数据安全，审计追踪处理合规。

<details>
<summary><strong>联邦能力</strong></summary>

| | 能力 | 工作原理 |
|---|---|---|
| 🔒 | **零信任联邦** | 远程智能体初始不受信任。通过 mTLS + ed25519 挑战-响应证明身份。无 API 密钥，无共享密钥。 |
| 🛡️ | **PII 门控数据流** | 14 类型检测管道扫描每条出站消息。按信任级别策略：阻止、编辑、哈希或通过。自适应校准减少误报。 |
| 📊 | **行为信任评分** | 公式（`0.4×成功率 + 0.2×正常运行时间 + 0.2×威胁 + 0.2×完整性`）持续评估对等方。升级需要历史记录；降级是即时的。 |
| 📋 | **内置合规** | HIPAA、SOC2、GDPR 审计追踪作为合规模式。每个联邦事件产生可通过 HNSW 搜索的结构化记录。 |
| 🤝 | **9 个 MCP 工具 + 10 个 CLI 命令** | 完整生命周期：`federation_init`、`federation_send`、`federation_trust`、`federation_audit` 等。 |

</details>

<details>
<summary><strong>示例：两个团队共享欺诈信号而不共享客户数据</strong></summary>

```bash
# 团队 A：初始化联邦并生成密钥对
npx claude-flow@latest federation init

# 团队 A：加入团队 B 的联邦端点
npx claude-flow@latest federation join wss://team-b.example.com:8443

# 团队 A：发送任务——PII 在离开前自动剥离
npx claude-flow@latest federation send --to team-b --type task-request \
  --message "分析账户异常的交易模式"

# 团队 A：检查对等方信任级别和会话健康
npx claude-flow@latest federation status
```

</details>

参见 [issue #1669](https://github.com/ruvnet/ruflo/issues/1669) 了解完整架构、信任模型和实施路线图。

```bash
# Claude Code 插件
/plugin install ruflo-federation@ruflo

# 或通过 CLI
npx claude-flow@latest plugins install @claude-flow/plugin-agent-federation
```

<details>
<summary><strong>Claude Code：有 Ruflo vs 没有 Ruflo</strong></summary>

| 能力 | 仅 Claude Code | + Ruflo |
|------------|-------------------|---------|
| 智能体协作 | 孤立，无共享上下文 | 带共享记忆和共识的集群 |
| 协调 | 手动编排 | 女王主导的层级（Raft、拜占庭、Gossip） |
| 记忆 | 仅会话 | HNSW 向量记忆，亚毫秒检索 |
| 学习 | 静态行为 | SONA 自学习，带模式匹配 |
| 任务路由 | 你决定 | 智能路由（89% 准确率） |
| 后台工作器 | 无 | 12 个自动触发的工作器 |
| LLM 提供商 | 仅 Anthropic | 5 个提供商，带故障转移 |
| 安全 | 标准 | CVE 加固，带 AIDefence |

</details>

<details>
<summary><strong>架构概览</strong></summary>

```
用户 --> Claude Code / CLI
          |
          v
    编排层
    (MCP 服务器、路由器、27 个钩子)
          |
          v
    集群协调
    (女王、拓扑、共识)
          |
          v
    100+ 专业智能体
    (编码器、测试器、审查员、架构师、安全...)
          |
          v
    记忆与学习
    (AgentDB、HNSW、SONA、推理库)
          |
          v
    LLM 提供商
    (Claude、GPT、Gemini、Cohere、Ollama)
```

</details>

---

## 文档

完整文档包括架构、配置、CLI 参考、API 使用、插件开发和高级主题：

**[用户指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md)** ——完整参考文档

| 部分 | 主题 |
|---------|--------|
| [快速开始](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#quick-start) | 安装、先决条件、安装配置 |
| [核心功能](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-core-features) | MCP 工具、智能体、记忆、神经学习 |
| [智能与学习](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-intelligence--learning) | 钩子、工作器、SONA、模型路由 |
| [集群与协调](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-swarm--coordination) | 拓扑、共识、蜂巢思维 |
| [安全](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#%EF%B8%8F-security) | AIDefence、CVE 修复、验证 |
| [生态系统](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-ecosystem--integrations) | RuVector、agentic-flow、Flow Nexus |
| [配置](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#%EF%B8%8F-configuration--reference) | 环境变量、配置架构 |
| [插件市场](https://ruvnet.github.io/ruflo) | 浏览和安装插件 |

---

## 支持

| 资源 | 链接 |
|----------|------|
| 文档 | [用户指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md) |
| 问题与错误 | [GitHub Issues](https://github.com/ruvnet/claude-flow/issues) |
| 企业版 | [ruv.io](https://ruv.io) |
| 社区 | [Agentics Foundation Discord](https://discord.com/invite/dfxmpwkG2D) |
| 技术支持 | [Cognitum.one](https://cognitum.one)

## 许可证

MIT - [RuvNet](https://github.com/ruvnet)

---

> 汉化自 https://github.com/ruvnet/ruflo