<div align="center">

<a href="https://cognitum.one/rupro?utm_source=github&utm_medium=readme&utm_campaign=ruflo-readme-rupro-neon"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/ruflo/assets/ruflo-neon-flicker.gif" alt="Ruflo 霓虹灯动画招牌" width="100%"></a>

<a href="https://cognitum.one/rupro?utm_source=github&utm_medium=readme&utm_campaign=ruflo-readme-rupro-workspace"><picture><source media="(max-width: 760px)" srcset="https://raw.githubusercontent.com/ruvnet/ruflo/6f847a38ebc8594c627bd834b967fe0c238a1623/docs/assets/readme/rupro-workspace-mobile.svg"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/c474dba4b590914a585ac95cd7fed7dd1d49b954/docs/assets/readme/rupro-workspace.svg" alt="ruPro 工作区导览：项目智能体、提供商终端、证据审查和业务仪表盘" width="100%"></picture></a>

<p align="center">
<a href="https://cognitum.one/rupro?utm_source=github&utm_medium=readme&utm_campaign=ruflo-readme-rupro-explore"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/c474dba4b590914a585ac95cd7fed7dd1d49b954/docs/assets/readme/rupro-explore.svg" alt="探索 ruPro" width="300" height="76"></a>
<a href="https://cognitum.one/?utm_source=github&utm_medium=readme&utm_campaign=ruflo-readme-rupro-demo#demo=welcome"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/1f421a1dce9634b5dc5960070cd96abaff9aaf08/docs/assets/readme/rupro-demo.svg" alt="试用交互式演示" width="300" height="76"></a>
</p>

**Claude Code 与 Codex 的智能体元框架（agent meta-harness）。**

<!-- 试试 Ruflo —— 新访客真正会点的那 3 个徽章 -->
[![npm 版本 (ruflo)](https://img.shields.io/npm/v/ruflo?label=npx%20ruflo&style=for-the-badge&logo=npm&color=cb3837)](https://www.npmjs.com/package/ruflo)
[![MIT 许可证](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![在 GitHub 上点星](https://img.shields.io/github/stars/ruvnet/ruflo?style=for-the-badge&logo=github&color=gold)](https://github.com/ruvnet/ruflo)
[![在 X 上关注 @rUv](https://img.shields.io/badge/Follow-@rUv-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/rUv)

<p align="center">
<a href="https://github.com/ruvnet/ruflo/blob/main/docs/harness-origins.md"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/1f421a1dce9634b5dc5960070cd96abaff9aaf08/docs/assets/readme/badges/first-commit.svg" width="300" height="76" alt="Claude Flow 血统：2025 年 6 月 2 日由 rUv 提交首个 commit；可查看证据"></a>
<a href="https://github.com/ruvnet/ruvnet/blob/main/data/ecosystem-running-totals.json"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/badges/downloads.svg" width="300" height="76" alt="自 2025 年 10 月 1 日起，在 429 个包上观测到 1.2095 亿次 npm 下载事件。核实于 2026 年 11 月 16 日。这是下限；不等于独立用户数或历史总下载量。"></a>
<br>
<a href="https://github.com/ruvnet/claude-flow"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/1f421a1dce9634b5dc5960070cd96abaff9aaf08/docs/assets/readme/badges/claude.svg" width="300" height="76" alt="Claude Code 插件"></a>
<a href="https://claude.ai/customize/plugins/id/e74b8927-3c53-4082-b0d9-fe82bf1235ce%40anthropic-plugin-directory"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/badges/claude-directory.svg" width="300" height="76" alt="在 Claude 插件目录中查看插件条目"></a>
<a href="https://www.npmjs.com/package/@claude-flow/codex"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/1f421a1dce9634b5dc5960070cd96abaff9aaf08/docs/assets/readme/badges/codex.svg" width="300" height="76" alt="Codex 插件"></a>
<a href="https://chatgpt.com/plugins/plugin_asdk_app_6ab674ff53c48191bb37040c343e31f3"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/badges/chatgpt.svg" width="300" height="76" alt="ChatGPT 插件：RuFlo Federation"></a>
</p>

</div>

<div align="center">

### ruOS 桌面

<a href="https://ruos.cognitum.one/dashboard/?signup=1&utm_source=github&utm_medium=readme&utm_campaign=ruflo-readme-ruos-banner"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/ruflo/assets/ruos-animated.svg" alt="ruOS —— 一台自己干活的桌面。免费获取 ruOS" width="100%"></a>

**[免费获取 ruOS →](https://ruos.cognitum.one/dashboard/?signup=1&utm_source=github&utm_medium=readme&utm_campaign=ruflo-readme-ruos-cta)** · 通过 MCP 连到 ChatGPT 或 Claude：`https://ruos.cognitum.one/mcp`

</div>

<a id="start-here"></a>
<a id="quick-start"></a>
<a id="get-started-in-one-command"></a>

## 运行你的第一个任务

在你的项目目录里运行：

```bash
npx ruflo@latest init
```

然后在同一目录打开 Claude Code，给它一个真实任务，例如：

```text
Use a ruflo swarm to review this repo: find the riskiest module, write tests for it, and summarise what you changed.
```

`init` 会把 ruflo 的智能体、钩子、记忆和 MCP 服务器写进项目，Claude Code 下次启动就会用上它们。Codex 和其他 MCP 客户端也能用：把它们指向 `npx -y ruflo@latest mcp start`。

**检查结果。** 让智能体说出它选的模块、贴出它加的测试，并报告测试命令和结果。然后自己看一遍项目里的 diff。

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/ruflo-console-tour.gif" width="720" alt="循环录屏：ruflo 控制台在示例项目里的总览、集群视图和任务"></p>

[第一个任务走查](https://github.com/ruvnet/ruflo/blob/main/docs/ruflo-explained.md) · [在 Mission Control 里检查一次运行](#mission-control) · [其他安装方式](#install-options)

<a id="install-options"></a>

<details>
<summary>其他安装方式</summary>

有**两条很不一样的安装路径**，覆盖的范围差别很大。按你的需要选（#1744）：

| | **Claude Code 插件** | **CLI 安装（`npx ruflo init`）** |
|---|---|---|
| 给你什么 | 斜杠命令 + 少量技能 + 每个插件自己的智能体定义 | 完整的 Ruflo 循环——98 个智能体、60+ 命令、30 个技能、MCP 服务器、钩子、守护进程 |
| 写进工作区的文件 | **零** | `.claude/`、`.claude-flow/`、`CLAUDE.md`、辅助脚本、设置 |
| 注册 MCP 服务器 | 只有装了 `ruflo-core` 才会（它自带 `.mcp.json`）——其他插件多数不会 | 会 |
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

**纯终端。** 控制台也可以单独跑，不需要 Claude Code：`npx ruflo tui`。加 `--plain` 只打印一帧，方便脚本使用。见[终端 UI 指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#terminal-ui-optional)。

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/ruflo-tui-compact.svg" width="640" alt="循环录屏：可选的 ruflo 终端 UI 及其画面——Classic BBS 风格的 Overview、带旋转地球的 Orbital 风格，以及示例项目里的 Swarm 图"></p>

`ruflo-core` 会注册自己的 MCP 服务器。它的工具用 `mcp__plugin_ruflo-core_ruflo__` 前缀。

### <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/terminal.svg" width="28" height="28" alt=""> CLI 安装

**macOS / Linux / WSL / Git-Bash：**

```bash
# 一行安装（只支持 POSIX shell——Windows 见下面的说明）
curl -fsSL https://cdn.jsdelivr.net/gh/ruvnet/ruflo@main/scripts/install.sh | bash
```

**所有平台（包括原生 Windows PowerShell / cmd）：**

```bash
# 交互式安装向导——各平台行为一致
npx ruflo@latest init wizard

# 快速非交互初始化
# npx ruflo@latest init

# 或全局安装
npm install -g ruflo@latest
```

> 💡 **Windows 用户：** `curl ... | bash` 这种写法需要 POSIX shell（Git-Bash、WSL、MSYS）。`npx ruflo@latest init wizard` 在 PowerShell 和 cmd 里原生可用。如果报 `'bash' is not recognized`，改用 `npx` 那行——两条路最后跑的是同一个 init 流程。

### <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/network.svg" width="28" height="28" alt=""> MCP 服务器

```bash
# 在 Claude Code 中添加 Ruflo 作为 MCP 服务器
claude mcp add claude-flow -- npx ruflo@latest mcp start
```

要静态检查本地应用和二进制文件，见 [ruRE 插件指南](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-rure/README.md)。

---

**Grok Build：** `npx ruflo init --grok` 只写项目里的宿主界面（`.grok/`、团队总线、操作手册），不写项目外的任何东西；加 `--dry-run` 可以先预览。安装方法、`spawn_subagent` 契约、可选的状态行，以及 Grok 更新后要重新检查什么：[Grok 操作手册](https://github.com/ruvnet/ruflo/blob/main/v3/%40claude-flow/cli/templates/grok/docs/README.md)。

**Google Antigravity（agy）：** `npx ruflo init --antigravity` 往 `.agents/hooks.json` 写一套 ruflo 钩子，加上钩子脚本、`.agents/rules/ruflo.md` 和 `.agents/skills/` 里的 12 个核心技能；文件里已有的钩子会保留。加 `--antigravity-mcp` 注册 MCP 服务器（agy 按用户存，不按项目存）。详情：[USERGUIDE — Google Antigravity CLI](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md)。

</details>

## Mission Control

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/console.svg" alt="Mission Control 控制台总览" width="100%"></p>

在 Claude Code 打开 `/ruflo`，监控智能体工作、检查一次运行，或者让 Claude 获得操作控制台的权限。

如果你用控制台，打开智能体的日志，把它的动作和你第一个任务的 diff 与测试结果对一遍。

| 任务 | 你能做什么 |
| --- | --- |
| 监控工作 | 跟踪工作流、智能体、模型、token 用量和成本。[带示例数据的工作流演示](https://github.com/ruvnet/ruflo/blob/main/docs/assets/ruflo-console-workflows.svg) |
| 检查运行 | 搜索日志与结果、分流失败、重放一次运行、对比不同结果。 |
| 定制控制台 | 预览 Orbital、在六套配色间切换、保存主题、导入主题 JSON。[38 秒渲染回放](https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/ruflo-console-theme-compact.svg) · [Theme Studio 指南](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-console/README.md) |
| 控制 Claude 的权限 | 在**设置 → Claude 控制**里选权限级别和审批模式。每个动作都在实时日志里。[权限细节](https://github.com/ruvnet/ruflo/blob/main/v3/docs/adr/ADR-444-claude-controls-the-console.md) |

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
| `ruflo-console` | 在 Claude Code 旁边打开控制台。 |
| `ruflo-mods` | 在进程内路由提示并执行策略。 |
| `ruflo-swarm` | 增加一个显示集群的面板。 |
| `ruflo-ruos` | 增加 ruOS 状态段。 |

打开 `/ruflo market` 查看插件、mod 和技能。目录在安装、启用、停用或更新前都会先确认。

</details>

<a id="console-walkthrough"></a>

### 用 Claude 创建一个任务

默认是**读取 + 询问**。可选级别是 `read`、`write`、`manage`、`full`，审批是 `ask` 或 `auto`。高于所选级别的动作会被拒绝。网络、花钱和破坏性动作即使在 `auto` 下也要确认。

1. 在**设置 → Claude 控制**里选 **write + ask**。
2. 让 Claude「创建一个加暗色模式开关的 mission，把 mission 和状态给我看」。
3. 确认待批准的创建请求。在 **Missions** 看目标，在 **Overview** 看动作日志。这样就验证了 mission 真的建好了。
4. 选 **Take back control**，再让 Claude 做一个控制台动作。在你恢复权限之前，控制台应该会拒绝。

[看录下来的 Claude Haiku 会话](https://github.com/ruvnet/ruflo/blob/main/docs/assets/ruflo-console-claude-control.gif)：创建 mission、翻页、一次被拒绝的集群停止，以及收回控制权。录像用的是 `write + auto`。第 1 步用 `ask`，这样创建请求由你自己批准。[录制的测试发现](https://github.com/ruvnet/ruflo/blob/main/v3/docs/adr/ADR-444-claude-controls-the-console.md) · [复现脚本](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-console/scripts/e2e-control.sh)

<a id="phone-connector"></a>

## 手机连接器

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/phone.svg" alt="把手机和 ruflo CLI 配对：手机上的终端、Claude 和 Codex 标签，端到端加密" width="100%"></p>

把 RuFlo 或 Orca 手机 App 通过局域网或 Tailscale 配到这台电脑。链路端到端加密，不需要桌面端、中继或账号。连接器是可选组件（`@claude-flow/phone-host`），只在运行 setup 时安装：

```bash
ruflo phone setup                 # 装到 ~/.ruflo/phone-host
ruflo phone daemon start --full   # 去掉 --full 是只读手机
ruflo phone pair --full           # 显示二维码，配对一台手机
```

- **默认只读。** 手机能看到共享工作区和状态，不改任何东西。
- **加 `--full`**，可以打开终端，以及以你身份运行的 Claude、Codex 等智能体标签，还有 Claude 和 Codex 的聊天视图。
- **配对码就是密码。** 用 `ruflo phone devices` 查看，用 `ruflo phone revoke <id>` 移除手机。

[安装、访问级别与安全](https://github.com/ruvnet/ruflo/blob/main/phone-host/README.md)

<a id="what-you-get"></a>

## 选择你的下一个能力

<table>
<tr><td width="50%"><a href="https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-swarm/README.md"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/card-swarm.svg" width="100%" alt="智能体团队"></a></td><td width="50%"><a href="https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-rag-memory/README.md"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/card-memory.svg" width="100%" alt="持久记忆"></a></td></tr>
<tr><td width="50%"><a href="https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-intelligence/README.md"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/card-learning.svg" width="100%" alt="学习循环"></a></td><td width="50%"><a href="https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-security-audit/README.md"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/card-security.svg" width="100%" alt="安全控制"></a></td></tr>
<tr><td width="50%"><a href="https://ruvnet.github.io/ruflo"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/card-plugins.svg" width="100%" alt="插件市场"></a></td><td width="50%"><a href="https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-ruvllm/README.md"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/card-routing.svg" width="100%" alt="模型与路由"></a></td></tr>
</table>

<details>
<summary>能力数量与实现细节</summary>

| 能力 | 描述 |
|------------|-------------|
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/agents.svg" width="28" height="28" alt=""> **100+ 智能体** | 用于编码、测试、安全、文档、架构的专业智能体 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/network.svg" width="28" height="28" alt=""> **通信层** | 零信任联邦——跨机器/组织的智能体安全地发现、认证和交换工作 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/swarm.svg" width="28" height="28" alt=""> **集群协调** | 分层、网状和自适应拓扑，带共识机制 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/learning.svg" width="28" height="28" alt=""> **自学习** | SONA 神经模式、ReasoningBank、轨迹学习 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/memory.svg" width="28" height="28" alt=""> **向量记忆** | HNSW 索引的 AgentDB——实测 N=2 万时比暴力检索快约 1.9x，N=5 千时快约 3.2x–4.7x（recall@10 约 0.99）；超过交叉点后 ANN 占优，小数据量下打平或落后。见[审计](https://github.com/ruvnet/ruflo/blob/main/docs/reviews/intelligence-system-audit-2026-05-29.md)和 [`scripts/benchmark-intelligence.mjs`](https://github.com/ruvnet/ruflo/blob/main/scripts/benchmark-intelligence.mjs) |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/workers.svg" width="28" height="28" alt=""> **后台工作器** | 12 个自动触发的工作器（审计、优化、测试缺口等） |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/plugins.svg" width="28" height="28" alt=""> **插件市场** | 48 个原生 Claude Code 插件 + 14 个仓库内 npm 插件 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/routing.svg" width="28" height="28" alt=""> **多提供商** | Claude、GPT、Gemini、Cohere、Ollama，带智能路由 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/security.svg" width="28" height="28" alt=""> **安全** | AIDefence、输入验证、CVE 修复、路径遍历防护 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/federation.svg" width="28" height="28" alt=""> **智能体联邦** | 跨安装的智能体协作，零信任安全 |
| <img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/icons/audit.svg" width="28" height="28" alt=""> **[MetaHarness](https://github.com/ruvnet/ruflo/blob/main/docs/metaharness-user-guide.md)** | 上线前审计你的 AI 智能体配置。给就绪度打分（1-100）、扫描工具配置的安全问题、给整个项目做快照以发现随时间出现的回归、找到匹配你仓库的模板。`ruflo eject` 把 ruflo 项目变成独立命名的智能体工具箱。[完整指南](https://github.com/ruvnet/ruflo/blob/main/docs/metaharness-user-guide.md)。 |

</details>

<details>
<summary><strong>🔌 全部 48 个插件</strong>（另有 3 个外部插件）</summary>

#### 核心与编排

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-core**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-core/README.md) | 基础——服务器、健康检查、插件发现 |
| [**ruflo-swarm**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-swarm/README.md) | 把多个智能体当作一个团队协调 |
| [**ruflo-autopilot**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-autopilot/README.md) | 让智能体在循环里自主运行 |
| [**ruflo-loop-workers**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-loop-workers/README.md) | 按定时器调度后台任务 |
| [**ruflo-workflows**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-workflows/README.md) | 可复用的多步骤任务模板 |
| [**ruflo-federation**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-federation/README.md) | 不同机器上的智能体安全协作 |
| [**ruflo-console**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-console/README.md) | Claude Code 里的驾驶舱，以及给 ruflo mod 用的 `/ruflo` 命令 |
| [**ruflo-mods**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-mods/README.md) | 进程内 Claude Code mod——路由、学习信号、策略检查 |
| [**ruflo-ai-team**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-ai-team/README.md) | 租户隔离的团队，分工并交付证据 |
| [**ruflo-agntcy**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-agntcy/README.md) | AGNTCY/Outshift 传输与按意图限定工具授权 |
| [**ruflo-bbs-federation**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-bbs-federation/README.md) | AgentBBS 房间，让不同主机上的智能体协调 |
| [**ruflo-chatgpt-federation**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-chatgpt-federation/README.md) | ChatGPT 联邦发布端，带独立签名密钥 |
| [**ruflo-x-gateway**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-x-gateway/README.md) | 签名的联邦消息、频道与工作认领 |
| [**ruflo-business-pods**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-business-pods/README.md) | 业务域 pod 模板与试运行 tick 运行器 |

#### 记忆与知识

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-agentdb**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-agentdb/README.md) | 用于智能体记忆的快速向量数据库 |
| [**ruflo-rag-memory**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-rag-memory/README.md) | 智能检索——混合搜索、图跳转、多样性排序 |
| [**ruflo-rvf**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-rvf/README.md) | 跨会话保存和恢复智能体记忆 |
| [**ruflo-ruvector**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-ruvector/README.md) | [`ruvector`](https://npmjs.com/package/ruvector)——GPU 加速搜索、Graph RAG、103 个工具 |
| [**ruflo-knowledge-graph**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-knowledge-graph/README.md) | 构建和遍历实体关系图 |

#### 智能与学习

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-intelligence**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-intelligence/README.md) | 智能体从过去的成功中学习，越用越强 |
| [**ruflo-graph-intelligence**](https://github.com/ruvnet/ruflo/tree/main/plugins/ruflo-graph-intelligence/) | 次线性图推理——PageRank、增量更新、复杂度感知执行（ADR-123） |
| [**ruflo-daa**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-daa/README.md) | 动态智能体行为与认知模式 |
| [**ruflo-ruvllm**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-ruvllm/README.md) | 运行本地 LLM（Ollama 等）并智能路由 |
| [**ruflo-goals**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-goals/README.md) | 把大目标拆成计划并跟踪进度 |
| [**ruflo-deepseek-harness**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-deepseek-harness/README.md) | 面向 DeepSeek 工作流的智能体、命令和技能 |

#### 代码质量与测试

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-testgen**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-testgen/README.md) | 找出缺失的测试并自动生成 |
| [**ruflo-browser**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-browser/README.md) | 用 Playwright 自动化浏览器测试 |
| [**ruflo-jujutsu**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-jujutsu/README.md) | 分析 git diff、给风险打分、建议审查者 |
| [**ruflo-rure**](https://github.com/ruvnet/ruflo/tree/main/plugins/ruflo-rure/) | 对你有权研究的本地 JS/Electron 应用做静态分析，带文件和行号证据 |
| [**ruflo-docs**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-docs/README.md) | 自动生成和维护文档 |
| [**agentic-qe-fleet**](https://github.com/proffesor-for-testing/agentic-qe/tree/v3.15.17/plugins/agentic-qe-fleet) | 外部插件，由 [Agentic QE](https://github.com/proffesor-for-testing/agentic-qe) 维护：11 个 QE 智能体、测试生成、覆盖率、混沌与 TDD 技能、`agentic-qe` MCP 服务器，以及保护 AQE 学习数据的看守（`/plugin install agentic-qe-fleet@ruflo`）。只从一个市场安装，`agentic-qe` 或 `ruflo`：两边都启用时，它的 mod 和命令会加载两次 |
| [**agentdb**](https://github.com/ruvnet/agentdb/tree/plugin-v3.2.0/plugins/agentdb) | 外部插件，由 [ruvnet/agentdb](https://github.com/ruvnet/agentdb) 维护：agentdb 自己的 MCP 服务器（锁定 `agentdb@3.2.0`：关键词 + 向量混合搜索，可选的 cross-encoder 重排）、一个记忆专家智能体、向量记忆 / 学习 / 诊断技能、`/agentdb-status`，以及一个看守：把密钥挡在记忆之外，未获允许时拒绝删除或重置（`/plugin install agentdb@ruflo`）。想通过 ruflo 的服务器使用 AgentDB，就用 `ruflo-agentdb`；两者可以共存。只从一个市场安装，`agentdb` 或 `ruflo` |
| [**agentic-flow**](https://github.com/ruvnet/agentic-flow/tree/plugin-v3.1.0/plugins/agentic-flow) | 外部插件，由 [ruvnet/agentic-flow](https://github.com/ruvnet/agentic-flow) 维护：agentic-flow MCP 服务器（锁定 `agentic-flow@3.1.0`，默认 `readonly` 配置，不预先批准任何东西）、ReasoningBank 与模型路由器智能体、路由 / 学习 / 自动驾驶技能、`/agentic-flow-status`，以及针对 `agentic_flow_agent` 的看守（`/plugin install agentic-flow@ruflo`）。只从一个市场安装，`agentic-flow` 或 `ruflo` |

#### 安全与合规

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-security-audit**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-security-audit/README.md) | 扫描漏洞和 CVE |
| [**ruflo-aidefence**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-aidefence/README.md) | 拦截提示注入、检测 PII、安全扫描 |
| [**ruflo-protector**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-protector/README.md) | 可选看守——对无人值守的智能体学习、通知或强制执行 |

#### 架构与方法论

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-adr**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-adr/README.md) | 用活记录跟踪架构决策 |
| [**ruflo-ddd**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-ddd/README.md) | 脚手架领域驱动设计——上下文、聚合、事件 |
| [**ruflo-sparc**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-sparc/README.md) | 带质量门的 5 阶段开发方法论 |
| [**ruflo-metaharness**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-metaharness/README.md) | 给你的智能体配置打分、扫描工具配置的安全风险、跟踪随时间的变化（[指南](https://github.com/ruvnet/ruflo/blob/main/docs/metaharness-user-guide.md)） |
| [**ruflo-arena**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-arena/README.md) | 竞争式 ruliology——让智能体策略在锦标赛里互相比拼，爬山并共同进化出赢家（ADR-147/148） |

#### DevOps 与可观测性

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-migrations**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-migrations/README.md) | 安全管理数据库结构变更 |
| [**ruflo-observability**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-observability/README.md) | 结构化日志、链路追踪和指标集中在一处 |
| [**ruflo-cost-tracker**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-cost-tracker/README.md) | 跟踪 token 用量、设预算、收到成本告警 |
| [**ruflo-ruos**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-ruos/README.md) | 在自己的 ruOS 云桌面上跑集群智能体 |

#### 可扩展性

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-agent**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-agent/README.md) | 跑智能体——本地 WASM 沙箱（rvagent）+ Anthropic Claude 托管智能体（云），可选的受限动态工作流、带门控的会话控制和经过验证的咨询式学习 |
| [**ruflo-plugin-creator**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-plugin-creator/README.md) | 脚手架、验证并发布你自己的插件 |

#### 领域专用

| 插件 | 作用 |
|--------|-------------|
| [**ruflo-iot-cognitum**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-iot-cognitum/README.md) | IoT 设备管理——信任评分、异常检测、设备群 |
| [**ruflo-neural-trader**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-neural-trader/README.md) | [`neural-trader`](https://npmjs.com/package/neural-trader)——AI 交易，4 个智能体、回测、112+ 工具 |
| [**ruflo-market-data**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-market-data/README.md) | 摄取行情数据、把 OHLCV 向量化、检测模式 |
| [**ruflo-music**](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-music/README.md) | 通过 Cognitum Music 账号作曲和生成音乐 |

</details>

## Ruflo 怎么工作

> **智能体 = 模型 + 载体。** 模型负责写；载体给它工具、记忆、循环、沙箱和控制，它才能真正干活。**Ruflo 就是这层载体**——Claude Code 与 Codex 之外的执行层，加上 100+ 专业智能体、协调好的集群、自学习记忆、跨机器的联邦通信和企业级安全护栏。所以智能体不只是运行，而是协作。

### 下一次运行能复用什么？

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/learning-flow.svg" width="100%" alt="回忆、执行、评估、存储、适应、复用：一个示意性的智能体学习循环。"></p>

有用的轨迹和任务反馈可以指导后续工作。结果取决于配置的记忆、学习组件和反馈质量。[学习插件](https://github.com/ruvnet/ruflo/blob/main/plugins/ruflo-intelligence/README.md)。

[看学习走查](https://github.com/ruvnet/ruflo/blob/main/docs/assets/readme/learning-cinematic-compact.svg) · [本地 RVF 搜索做法](https://github.com/ruvnet/ruflo/blob/main/docs/recipes/rvf-mcp-search.md)

<sub>概念性的学习循环。本地向量检索和对比更新不需要 LLM；嵌入和配置好的学习模块仍然必需。见 <a href="https://github.com/ruvnet/ruflo/blob/main/v3/%40claude-flow/cli/src/services/ruvector-training.ts">RuVector 训练集成</a>和 <a href="https://github.com/ruvnet/ruflo/blob/main/v3/%40claude-flow/neural/src/modes/balanced.ts">轨迹对比学习</a>。</sub>

<a id="agent-federation--slack-for-agents"></a>

### 两个团队怎么交换工作？

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/federation-flow.svg" width="100%" alt="出站智能体、数据过滤、签名与加密、身份验证、输入检查、接收智能体。"></p>

Slack 给团队提供了频道。联邦给智能体同样的东西——**跨信任边界的共享工作空间**，不同机器、组织或云区域的智能体可以互相发现、证明身份并协作完成任务。

区别在于：有些频道可信，有些不可信。[`@claude-flow/plugin-agent-federation`](https://github.com/ruvnet/ruflo/issues/1669) 自动处理这件事。你的智能体加入联邦，通过 mTLS + ed25519 验证，然后开始交换工作——任何东西离开你的节点前 PII 已被剥离，每条消息都可审计。不受信任的智能体仍能以较低权限参与：它们看到发现信息，不是你的记忆。随着它们证明可靠，信任会升级。行为不端就立刻降级，不用人工介入。

你不需要配置握手或管理证书。你 `federation init`、`federation join`，智能体就开始对话。协议管身份，PII 管道管数据安全，审计链管合规。

> **📘 完整用户指南：** [`docs/federation/`](https://github.com/ruvnet/ruflo/tree/main/docs/federation/)——安装、MCP 工具、信任级别、熔断器，以及（可选的）WireGuard 网状层：把数据包层的可达性和联邦信任绑在一起。ADR-111 深入解读见 [`docs/federation/phase7-mesh-bringup.md`](https://github.com/ruvnet/ruflo/blob/main/docs/federation/phase7-mesh-bringup.md)。

<details>
<summary><strong>联邦能力</strong></summary>

| | 能力 | 怎么做到 |
|---|---|---|
| 🔒 | **零信任联邦** | 远端智能体一开始不受信任。用 mTLS + ed25519 挑战-响应证明身份。无 API 密钥，无共享密钥。 |
| 🛡️ | **PII 门控数据流** | 14 类检测管道扫描每条出站消息。按信任级别定策略：BLOCK、REDACT、HASH 或 PASS。自适应校准减少误报。 |
| 📊 | **行为信任评分** | 公式（`0.4×成功率 + 0.2×在线率 + 0.2×威胁 + 0.2×完整性`）持续评估对等方。升级要历史，降级是即时的。 |
| 📋 | **内置合规** | HIPAA、SOC2、GDPR 审计链作为合规模式。每个联邦事件都产生可通过 HNSW 搜索的结构化记录。 |
| 🤝 | **9 个 MCP 工具 + 10 个 CLI 命令** | 完整生命周期：`federation_init`、`federation_send`、`federation_trust`、`federation_audit` 等。 |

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

完整架构、信任模型和实施路线图见 [issue #1669](https://github.com/ruvnet/ruflo/issues/1669)。

```bash
# Claude Code 插件
/plugin install ruflo-federation@ruflo

# 或者用 CLI
npx claude-flow@latest plugins install @claude-flow/plugin-agent-federation
```

<details>
<summary><strong>Claude Code：有 Ruflo vs 没有</strong></summary>

| 能力 | 仅 Claude Code | + Ruflo |
|------------|-------------------|---------|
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
| [ruOS](https://ruos.cognitum.one) | 一台通过 MCP 连到 Claude 或 ChatGPT 的桌面。 | 连到 `https://ruos.cognitum.one/mcp` |
| [RuVector](https://github.com/ruvnet/ruvector) | 给智能体的本地向量搜索与持久上下文。 | 运行 `npx ruvector` |
| [Cognitum](https://cognitum.one) | 面向环境智能的边缘基础设施。 | [了解 Cognitum One](https://cognitum.one) |

[看 ruOS 桌面](https://github.com/ruvnet/ruflo/blob/main/ruflo/assets/ruos-animated.svg) · [看 RuVector 介绍](https://github.com/ruvnet/ruflo/blob/main/docs/assets/readme/ruvector-promo-depth.svg) · [Ruvnet 生态](https://ruv.io)

## 文档

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/documentation.svg" alt="指南、架构与验证" width="100%"></p>

[English](https://github.com/ruvnet/ruflo/blob/main/README.md) · [简体中文](README.md)

**[📖 RuFlo 详解——建一支会规划、记忆、测试、改进的 AI 团队](https://github.com/ruvnet/ruflo/blob/main/docs/ruflo-explained.md)**
14 章指南：从基本想法到第一个有用的任务，再到记忆、智能体团队、插件、成本和验证。

| 文档 | 什么时候看 |
|-----|-----------------|
| **[状态](https://github.com/ruvnet/ruflo/blob/main/docs/STATUS.md)** | 看现在什么能用——能力数量、测试基线、最近的修复、下一步。就是那份*能不能用*文档。 |
| **[用户指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md)** | 日常参考——每条命令、每个配置项、每个插件。就是那份*怎么用*文档。 |
| **[框架对比](https://github.com/ruvnet/ruflo/blob/main/docs/compare.md)** | 在 Ruflo、Claude Code 内置智能体、CrewAI、LangGraph、AutoGen 之间选。就是那份*哪个适合我*文档。 |
| **[MetaHarness 指南](https://github.com/ruvnet/ruflo/blob/main/docs/metaharness-user-guide.md)** | 怎么给智能体配置打分、扫描工具配置的安全问题、检测两次运行之间的变化、把项目 eject 成独立工具箱。就是那份*审计我的配置*文档。 |
| **[基准](https://gist.github.com/ruvnet/298f8c668c8859b369f91734a0e9cbbe)** | v3.8.0 SOTA 矩阵，在 darwin-arm64 + linux-x64 上对比 LangGraph / AutoGen / CrewAI。ruflo 在冷启动、单轮、RSS 上以 1.3×–1953× 胜出。就是那份*快不快*文档。 |
| **[验证](https://github.com/ruvnet/ruflo/blob/main/verification/README.md)** | 用密码学证明你装的字节和签名见证一致——`ruflo verify`。就是那份*信任但要验证*文档。 |
| **[团队网关清单](https://github.com/ruvnet/ruflo/blob/main/docs/TEAM-GATEWAY-CHECKLIST.md)** | 合并前的门、双模式交接、记忆命名空间共享，以及每次合并的见证清单条目。就是那份*更安全的团队流程*文档。 |

基准内部细节（用于复现）：[`sota-workload-spec.md`](https://github.com/ruvnet/ruflo/blob/perf/sota-comparator-benchmarks/docs/benchmarks/sota-workload-spec.md) · [`SOTA-PROGRESS.md`](https://github.com/ruvnet/ruflo/blob/perf/sota-comparator-benchmarks/docs/benchmarks/SOTA-PROGRESS.md) · [原始矩阵 JSON：darwin](https://github.com/ruvnet/ruflo/blob/perf/sota-comparator-benchmarks/docs/benchmarks/sota-matrix.json) · [linux](https://github.com/ruvnet/ruflo/blob/perf/sota-comparator-benchmarks/docs/benchmarks/sota-matrix-linux.json)

<details>
<summary>用户指南章节索引</summary>

| 指南章节 | 主题 |
| --- | --- |
| [快速开始](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#quick-start) | 安装、前提条件、安装配置 |
| [核心功能](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-core-features) | MCP 工具、智能体、记忆、神经学习 |
| [智能与学习](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-intelligence--learning) | 钩子、工作器、SONA、模型路由 |
| [集群与协调](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-swarm--coordination) | 拓扑、共识、蜂群思维 |
| [安全](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#%EF%B8%8F-security) | AIDefence、CVE 修复、验证 |
| [生态](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#-ecosystem--integrations) | RuVector、agentic-flow、Flow Nexus |
| [配置](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md#%EF%B8%8F-configuration--reference) | 环境变量、配置模式 |
| [插件市场](https://ruvnet.github.io/ruflo) | 浏览和安装插件 |

</details>

<details>
<summary><strong>📖 背景——名字从哪来</strong></summary>

> Claude Flow 现在叫 Ruflo——名字由 [`rUv`](https://ruv.io) 起的，他喜欢 Rust、心流状态，以及做那些感觉非做不可的东西。「Ru」是 rUv。「flo」是干到凌晨三点。底层由 [`Cognitum.One`](https://cognitum.one/?RuFlo) 的智能体架构驱动，跑一个强化过的 Rust 引擎、嵌入、记忆和插件系统。

</details>

## 支持

<p align="center"><img src="https://raw.githubusercontent.com/ruvnet/ruflo/main/docs/assets/readme/support.svg" alt="和 Ruflo 社区一起构建" width="100%"></p>

| 资源 | 链接 |
|----------|------|
| 文档 | [用户指南](https://github.com/ruvnet/ruflo/blob/main/docs/USERGUIDE.md) |
| 问题与缺陷 | [GitHub Issues](https://github.com/ruvnet/claude-flow/issues) |
| 企业版 | [ruv.io](https://ruv.io) |
| 社区 | [Agentics Foundation Discord](https://discord.com/invite/dfxmpwkG2D) |
| 技术支持 | [Cognitum.one](https://cognitum.one) |

## 许可证

MIT - [RuvNet](https://github.com/ruvnet)
