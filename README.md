<div align="center">

# Ruflo

**Claude Code 与 Codex 的智能体元框架**

</div>

跨机器、团队和信任边界编排 100+ 个专业智能体。Ruflo 为 Claude Code 与 Codex 加了一层执行层：协调集群、自学习记忆、联邦通信和企业级安全。

> **智能体 = 模型 + 载体。** 模型负责写，载体给它工具、记忆、循环、沙箱和控制，它才能真正干活。Ruflo 就是这层载体。所以智能体不只是运行，而是协作。

> 本站是上游 [ruvnet/ruflo](https://github.com/ruvnet/ruflo) 的中文翻译，内容跟随上游 `main` 分支。原文以英文 README 为准。

---

## 运行第一个任务

在你的项目目录里运行：

```bash
npx ruflo@latest init
```

然后在同一目录打开 Claude Code，给它一个真实任务，例如：

```text
Use a ruflo swarm to review this repo: find the riskiest module, write tests for it, and summarise what you changed.
```

`init` 会把 Ruflo 的智能体、钩子、记忆和 MCP 服务器写进项目，Claude Code 下次启动就能用上。Codex 和其他 MCP 客户端也可以用：把它指向 `npx -y ruflo@latest mcp start`。

**检查结果。** 让智能体说出它选的模块、贴出它加的测试，并报告测试命令和结果。然后自己看一遍项目里的 diff。

### 其他安装方式

有**两条很不一样的安装路径**，按需要选：

| | **Claude Code 插件** | **CLI 安装（`npx ruflo init`）** |
|---|---|---|
| 给你什么 | 斜杠命令 + 少量技能 + 每个插件自己的智能体定义 | 完整的 Ruflo 循环——98 个智能体、60+ 命令、30 个技能、MCP 服务器、钩子、守护进程 |
| 写进工作区的文件 | **零** | `.claude/`、`.claude-flow/`、`CLAUDE.md`、辅助脚本、设置 |
| 注册 MCP 服务器 | 只有装了 `ruflo-core` 才会（它自带 `.mcp.json`），其他插件多数不会 | 会 |
| 安装钩子 | 不会 | 会 |
| 适合谁 | 想试某个插件的命令，不想做完整安装 | 生产使用——所有功能按文档工作 |

**只用 Claude Code 插件。** 这条路装核心工具、可视化控制台和运行时 mod，不往项目里加文件。需要 Claude Code **2.1.287 或更高版本**。在 Claude Code 里运行：

```text
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-core@ruflo
/plugin install ruflo-console@ruflo
/plugin install ruflo-mods@ruflo
/reload-plugins
/ruflo
```

在 Claude Code 2.1.292 或更高版本的终端里：`claude plugin install ruflo-core@ruflo --marketplace ruvnet/ruflo`。mod 以你的账号权限运行，装之前请先看代码。

**Codex 或其他 MCP 客户端，不做项目初始化。** 配置命令 `npx`，参数 `["-y", "ruflo@latest", "mcp", "start"]`。要交互式初始化项目，运行 `npx ruflo@latest init wizard`。

**纯终端。** 控制台也可以单独跑，不需要 Claude Code：`npx ruflo tui`。加 `--plain` 只打印一帧，方便脚本使用。

`ruflo-core` 会注册自己的 MCP 服务器，它的工具用 `mcp__plugin_ruflo-core_ruflo__` 前缀。

### CLI 安装

**macOS / Linux / WSL / Git-Bash：**

```bash
# 一行安装（只支持 POSIX shell，Windows 见下）
curl -fsSL https://cdn.jsdelivr.net/gh/ruvnet/ruflo@main/scripts/install.sh | bash
```

**所有平台（包括原生 Windows PowerShell / cmd）：**

```bash
# 交互式安装向导，各平台行为一致
npx ruflo@latest init wizard

# 快速非交互初始化
# npx ruflo@latest init

# 或全局安装
npm install -g ruflo@latest
```

> 💡 **Windows 用户：** `curl ... | bash` 需要 POSIX shell（Git-Bash、WSL、MSYS）。`npx ruflo@latest init wizard` 在 PowerShell 和 cmd 里原生可用。如果报 `'bash' is not recognized`，改用 `npx` 那行，两者最后跑的是同一个 init 流程。

### MCP 服务器

```bash
# 在 Claude Code 中添加 Ruflo 作为 MCP 服务器
claude mcp add claude-flow -- npx ruflo@latest mcp start
```

要静态检查本地应用和二进制文件，见 [ruRE 插件指南](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-rure/README.md)。

**Grok Build：** `npx ruflo init --grok` 只写项目里的宿主界面（`.grok/`、团队总线、操作手册），不写项目外的任何东西；加 `--dry-run` 可以先预览。

**Google Antigravity（agy）：** `npx ruflo init --antigravity` 往 `.agents/hooks.json` 写一套 ruflo 钩子，加上钩子脚本、`.agents/rules/ruflo.md` 和 `.agents/skills/` 里的 12 个核心技能；文件里已有的钩子会保留。加 `--antigravity-mcp` 注册 MCP 服务器（agy 按用户存，不按项目存）。

---

## Mission Control

在 Claude Code 打开 `/ruflo`，监控智能体工作、检查一次运行，或者让 Claude 获得操作控制台的权限。

| 任务 | 你能做什么 |
| --- | --- |
| 监控工作 | 跟踪工作流、智能体、模型、token 用量和成本 |
| 检查运行 | 搜索日志与结果、分流失败、重放一次运行、对比不同结果 |
| 定制控制台 | 预览 Orbital、在六套配色间切换、保存主题或导入主题 JSON |
| 控制 Claude 的权限 | 在**设置 → Claude 控制**里选权限级别和审批模式，每个动作都在实时日志里 |

### 安装并打开控制台

用 Claude Code **2.1.287 或更高版本**。mod 以你的账号权限运行，装之前请先看代码。

```text
/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-console@ruflo
/plugin install ruflo-mods@ruflo
/reload-plugins
```

打开 `/plugin` 检查启用的 mod，再打开 `/ruflo` 启动控制台。如果项目是用 CLI 初始化的，先运行 `npx ruflo init`，重启 Claude Code，再打开 `/ruflo`。

<details>
<summary>控制台 mod 与目录</summary>

| Mod | 作用 |
| --- | --- |
| `ruflo-console` | 在 Claude Code 旁边打开控制台 |
| `ruflo-mods` | 在进程内路由提示并执行策略 |
| `ruflo-swarm` | 增加一个显示集群的面板 |
| `ruflo-ruos` | 增加 ruOS 状态段 |

打开 `/ruflo market` 查看插件、mod 和技能。目录在安装、启用、停用或更新前都会先确认。

</details>

### 用 Claude 创建一个任务

默认是**读取 + 询问**。可选级别是 `read`、`write`、`manage`、`full`，审批是 `ask` 或 `auto`。高于所选级别的动作会被拒绝。网络、花钱和破坏性动作即使在 `auto` 下也要确认。

1. 在**设置 → Claude 控制**里选 **write + ask**。
2. 让 Claude「创建一个加暗色模式开关的 mission，把 mission 和状态给我看」。
3. 确认待批准的创建请求。在 **Missions** 看目标，在 **Overview** 看动作日志。这样就验证了 mission 真的建好了。
4. 选 **Take back control**，再让 Claude 做一个控制台动作。在你恢复权限之前，控制台应该会拒绝。

---

## 手机连接器

把 RuFlo 或 Orca 手机 App 通过局域网或 Tailscale 配到这台电脑。链路端到端加密，不需要桌面端、中继或账号。连接器是可选组件（`@claude-flow/phone-host`），只在运行 setup 时安装：

```bash
ruflo phone setup                 # 装到 ~/.ruflo/phone-host
ruflo phone daemon start --full   # 去掉 --full 是只读手机
ruflo phone pair --full           # 显示二维码，配对一台手机
```

- **默认只读。** 手机能看到共享工作区和状态，不改任何东西。
- **加 `--full`**，可以打开终端，以及以你身份运行的 Claude、Codex 等智能体标签，还有 Claude 和 Codex 的聊天视图。
- **配对码就是密码。** 用 `ruflo phone devices` 查看，用 `ruflo phone revoke <id>` 移除手机。

---

## 能力一览

| 能力 | 描述 |
| --- | --- |
| **100+ 智能体** | 用于编码、测试、安全、文档、架构的专业智能体 |
| **通信层** | 零信任联邦——跨机器/组织的智能体安全地发现、认证和交换工作 |
| **集群协调** | 分层、网状和自适应拓扑，带共识机制 |
| **自学习** | SONA 神经模式、ReasoningBank、轨迹学习 |
| **向量记忆** | HNSW 索引的 AgentDB。实测在 N=2 万时约快 1.9x，N=5 千时约快 3.2x–4.7x（recall@10 约 0.99）；小数据量下 ANN 的优势会消失甚至打平 |
| **后台工作器** | 12 个自动触发的工作器（审计、优化、测试缺口等） |
| **插件市场** | 48 个原生 Claude Code 插件 + 14 个仓库内 npm 插件 |
| **多提供商** | Claude、GPT、Gemini、Cohere、Ollama，带智能路由 |
| **安全** | AIDefence、输入验证、CVE 修复、路径遍历防护 |
| **智能体联邦** | 跨安装的智能体协作，零信任安全 |
| **MetaHarness** | 上线前审计智能体配置：就绪度打分（1-100）、扫描工具配置的安全问题、快照对比回归、按仓库匹配模板。`ruflo eject` 可把项目变成独立命名的工具箱 |

<details>
<summary><strong>🔌 全部 48 个插件</strong>（另有 3 个外部插件）</summary>

#### 核心与编排

| 插件 | 作用 |
| --- | --- |
| **ruflo-core** | 基础——服务器、健康检查、插件发现 |
| **ruflo-swarm** | 把多个智能体当作一个团队协调 |
| **ruflo-autopilot** | 让智能体在循环里自主运行 |
| **ruflo-loop-workers** | 按定时器调度后台任务 |
| **ruflo-workflows** | 可复用的多步骤任务模板 |
| **ruflo-federation** | 不同机器上的智能体安全协作 |
| **ruflo-console** | Claude Code 里的驾驶舱，以及 `/ruflo` 命令 |
| **ruflo-mods** | 进程内 Claude Code mod——路由、学习信号、策略检查 |
| **ruflo-ai-team** | 租户隔离的团队，分工并交付证据 |
| **ruflo-agntcy** | AGNTCY/Outshift 传输与按意图限定工具授权 |
| **ruflo-bbs-federation** | AgentBBS 房间，让不同主机上的智能体协调 |
| **ruflo-chatgpt-federation** | ChatGPT 联邦发布端，带独立签名密钥 |
| **ruflo-x-gateway** | 签名的联邦消息、频道与工作认领 |
| **ruflo-business-pods** | 业务域 pod 模板与试运行 tick 运行器 |

#### 记忆与知识

| 插件 | 作用 |
| --- | --- |
| **ruflo-agentdb** | 用于智能体记忆的快速向量数据库 |
| **ruflo-rag-memory** | 智能检索——混合搜索、图跳转、多样性排序 |
| **ruflo-rvf** | 跨会话保存和恢复智能体记忆 |
| **ruflo-ruvector** | `ruvector`——GPU 加速搜索、Graph RAG、103 个工具 |
| **ruflo-knowledge-graph** | 构建和遍历实体关系图 |

#### 智能与学习

| 插件 | 作用 |
| --- | --- |
| **ruflo-intelligence** | 智能体从过去的成功中学习，越用越强 |
| **ruflo-graph-intelligence** | 次线性图推理——PageRank、增量更新、复杂度感知执行 |
| **ruflo-daa** | 动态智能体行为与认知模式 |
| **ruflo-ruvllm** | 运行本地 LLM（Ollama 等）并智能路由 |
| **ruflo-goals** | 把大目标拆成计划并跟踪进度 |
| **ruflo-deepseek-harness** | 面向 DeepSeek 工作流的智能体、命令和技能 |

#### 代码质量与测试

| 插件 | 作用 |
| --- | --- |
| **ruflo-testgen** | 找出缺失的测试并自动生成 |
| **ruflo-browser** | 用 Playwright 做浏览器测试 |
| **ruflo-jujutsu** | 分析 git diff、给风险打分、建议审查者 |
| **ruflo-rure** | 对你有权研究的本地 JS/Electron 应用做静态分析，带文件与行号证据 |
| **ruflo-docs** | 自动生成和维护文档 |

#### 安全与合规

| 插件 | 作用 |
| --- | --- |
| **ruflo-security-audit** | 扫描漏洞和 CVE |
| **ruflo-aidefence** | 拦截提示注入、检测 PII、安全扫描 |
| **ruflo-protector** | 可选看守——对无人值守的智能体学习、通知或强制执行 |

#### 架构与方法论

| 插件 | 作用 |
| --- | --- |
| **ruflo-adr** | 用活记录跟踪架构决策 |
| **ruflo-ddd** | 脚手架领域驱动设计——上下文、聚合、事件 |
| **ruflo-sparc** | 带质量门的 5 阶段开发方法论 |
| **ruflo-metaharness** | 给你的智能体配置打分、扫描工具配置的安全风险、跟踪变化 |
| **ruflo-arena** | 竞争式 ruliology——让智能体策略互相比赛，爬坡并共同进化 |

#### DevOps 与可观测性

| 插件 | 作用 |
| --- | --- |
| **ruflo-migrations** | 安全管理数据库结构变更 |
| **ruflo-observability** | 结构化日志、链路追踪和指标集中在一处 |
| **ruflo-cost-tracker** | 跟踪 token 用量、设预算、成本告警 |
| **ruflo-ruos** | 在自己的 ruOS 云桌面上跑集群智能体 |

#### 可扩展性

| 插件 | 作用 |
| --- | --- |
| **ruflo-agent** | 跑智能体——本地 WASM 沙箱（rvagent）+ Anthropic Claude 托管智能体（云），可选的受限动态工作流 |
| **ruflo-plugin-creator** | 脚手架、验证并发布你自己的插件 |

#### 领域专用

| 插件 | 作用 |
| --- | --- |
| **ruflo-iot-cognitum** | IoT 设备管理——信任评分、异常检测、设备群 |
| **ruflo-neural-trader** | `neural-trader`——AI 交易，4 个智能体、回测、112+ 工具 |
| **ruflo-market-data** | 摄取行情数据、把 OHLCV 向量化、检测模式 |
| **ruflo-music** | 通过 Cognitum Music 账号作曲和生成音乐 |

</details>

## Ruflo 怎么工作

### 下一次运行能复用什么？

有用的轨迹和任务反馈可以指导后续工作。结果取决于配置的记忆、学习组件和反馈质量。

<sub>概念性的学习循环。本地向量检索和对比更新不需要 LLM；嵌入和配置好的学习模块仍然必需。</sub>

### 两个团队怎么交换工作？

Slack 给团队提供了频道。联邦给智能体同样的东西——**跨信任边界的共享工作空间**，不同机器、组织或云区域的智能体可以互相发现、证明身份并协作。

区别在于：有些频道可信，有些不可信。`@claude-flow/plugin-agent-federation` 自动处理这件事。你的智能体加入联邦，通过 mTLS + ed25519 验证，然后开始交换工作——任何东西离开你的节点前 PII 已被剥离，每条消息都可审计。不受信任的智能体仍能以较低权限参与：它们看到发现信息，不是你的记忆。随着它们证明可靠，信任会升级。行为不端就立刻降级，不用人工介入。

你不需要配置握手或管理证书。`federation init`、`federation join`，智能体就开始对话。协议管身份，PII 管道管数据安全，审计链管合规。

<details>
<summary><strong>联邦能力</strong></summary>

| | 能力 | 怎么做到 |
| --- | --- | --- |
| 🔒 | **零信任联邦** | 远端智能体一开始不受信任。用 mTLS + ed25519 挑战-响应证明身份。无 API 密钥，无共享密钥 |
| 🛡️ | **PII 门控数据流** | 14 类检测管道扫描每条出站消息。按信任级别 BLOCK、REDACT、HASH 或 PASS。自适应校准减少误报 |
| 📊 | **行为信任评分** | 公式（0.4×成功率 + 0.2×在线率 + 0.2×威胁 + 0.2×完整性）持续评估对等方。升级要历史，降级是即时的 |
| 📋 | **内置合规** | HIPAA、SOC2、GDPR 审计链作为合规模式。每个联邦事件都产生可通过 HNSW 搜索的结构化记录 |
| 🤝 | **9 个 MCP 工具 + 10 个 CLI 命令** | 完整生命周期：`federation_init`、`federation_send`、`federation_trust`、`federation_audit` 等 |

</details>

<details>
<summary><strong>示例：两个团队共享欺诈信号，不共享客户数据</strong></summary>

```bash
# 团队 A：初始化联邦并生成密钥对
npx claude-flow@latest federation init

# 团队 A：加入团队 B 的联邦端点
npx claude-flow@latest federation join wss://team-b.example.com:8443

# 团队 A：发任务——离开前 PII 会自动剥离
npx claude-flow@latest federation send --to team-b --type task-request \
  --message "Analyze transaction patterns for account anomalies"

# 团队 A：查看对等方信任级别和会话健康
npx claude-flow@latest federation status
```

</details>

```bash
# Claude Code 插件
/plugin install ruflo-federation@ruflo

# 或者用 CLI
npx claude-flow@latest plugins install @claude-flow/plugin-agent-federation
```

<details>
<summary><strong>Claude Code：有 Ruflo vs 没有</strong></summary>

| 能力 | 仅 Claude Code | + Ruflo |
| --- | --- | --- |
| 智能体协作 | 孤立，无共享上下文 | 带共享记忆和共识的集群 |
| 协调 | 手动编排 | 女王主导的层级（Raft、拜占庭、Gossip） |
| 记忆 | 仅会话 | HNSW 向量记忆，亚毫秒检索 |
| 学习 | 静态行为 | SONA 自学习，带模式匹配 |
| 任务路由 | 你决定 | 智能路由（89% 准确率） |
| 后台工作器 | 无 | 12 个自动触发的工作器 |
| LLM 提供商 | 仅 Anthropic | 5 家提供商，带故障转移 |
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
    (AgentDB、HNSW、SONA、ReasoningBank)
          |
          v
    LLM 提供商
    (Claude、GPT、Gemini、Cohere、Ollama)
```

</details>

## 探索生态

| 项目 | 它加了什么 | 怎么开始 |
| --- | --- | --- |
| [ruOS](https://ruos.cognitum.one) | 一台通过 MCP 连到 Claude 或 ChatGPT 的桌面 | 连到 `https://ruos.cognitum.one/mcp` |
| [RuVector](https://github.com/ruvnet/ruvector) | 给智能体的本地向量搜索与持久上下文 | 运行 `npx ruvector` |
| [Cognitum](https://cognitum.one) | 面向环境智能的边缘基础设施 | 了解 Cognitum One |

## 文档

| 文档 | 什么时候看 |
| --- | --- |
| [状态](https://github.com/ruvnet/ruflo/blob/main/docs/STATUS.md) | 看现在什么能用——能力数量、测试基线、最近的修复、下一步 |
| [用户指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md) | 日常参考——每条命令、每个配置项、每个插件 |
| [框架对比](https://github.com/ruvnet/ruflo/blob/main/docs/compare.md) | 在 Ruflo、Claude Code 内置智能体、CrewAI、LangGraph、AutoGen 之间选 |
| [MetaHarness 指南](https://github.com/ruvnet/ruflo/blob/main/docs/metaharness-user-guide.md) | 给配置打分、扫描配置安全、检测两次运行之间的变化、把项目 eject 成独立工具箱 |
| [基准](https://gist.github.com/ruvnet/298f8c668c8859b369f91734a0e9cbbe) | v3.8.0 SOTA 矩阵，对比 LangGraph / AutoGen / CrewAI |
| [验证](https://github.com/ruvnet/ruflo/blob/main/verification/README.md) | 用 `ruflo verify` 证明你装的字节和签名见证一致 |
| [Ruflo 详解](https://github.com/ruvnet/ruflo/blob/main/docs/ruflo-explained.md) | 14 章指南：从基本想法到第一个有用的任务，再到记忆、智能体团队、插件、成本和验证 |

<details>
<summary><strong>📖 背景——名字从哪来</strong></summary>

> Claude Flow 现在叫 Ruflo——[`rUv`](https://ruv.io) 起的名字，他喜欢 Rust、心流状态，以及做那些感觉非做不可的东西。「Ru」是 rUv，「flo」是干到凌晨三点。底层由 [Cognitum.One](https://cognitum.one) 的智能体架构驱动，跑一个强化过的 Rust 引擎、嵌入、记忆和插件系统。

</details>

## 支持

| 资源 | 链接 |
| --- | --- |
| 文档 | [用户指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md) |
| 问题与缺陷 | [GitHub Issues](https://github.com/ruvnet/claude-flow/issues) |
| 企业版 | [ruv.io](https://ruv.io) |
| 社区 | [Agentics Foundation Discord](https://discord.com/invite/dfxmpwkG2D) |
| 技术支持 | [Cognitum.one](https://cognitum.one) |

## 许可证

MIT - [RuvNet](https://github.com/ruvnet)

---

> 汉化自 [ruvnet/ruflo](https://github.com/ruvnet/ruflo)
