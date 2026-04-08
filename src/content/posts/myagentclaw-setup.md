---
title: MyAgentClaw 部署记录 - 使用 Kimi 模型
date: 2026-04-08
description: 从下载 51 万行泄露源码到成功运行，并配置 Kimi 模型替代默认模型的完整记录。
category: 实践记录
tags: [MyAgentClaw, Claude Code, 泄露源码, Kimi, Moonshot, 逆向工程]
---

# MyAgentClaw 部署记录 - 使用 Kimi 模型

> ⚠️ **免责声明**：本文仅用于技术研究目的，源码来自泄露渠道，请谨慎使用并遵守相关法律法规。

## 项目背景

MyAgentClaw 是基于泄露的 Claude Code CLI 源码（约 51 万行）的一个 Fork 版本：

- **原始仓库**：https://github.com/eiruc/MyAgentClaw
- **源码规模**：约 510,000+ 行代码
- **主要功能**：逆向工程后的 Claude Code CLI 实现

## 1. 下载源码

### 克隆仓库

```bash
git clone https://github.com/eiruc/MyAgentClaw.git
cd MyAgentClaw
```

### 目录结构概览

```
MyAgentClaw/
├── src/                    # 主要源码目录
├── dist/                   # 构建输出
├── node_modules/           # 依赖（安装后）
├── package.json           # 项目配置
├── cli.js                 # CLI 入口文件
└── ...（约 51 万行代码）
```

## 2. 安装依赖

### 检查环境要求

```bash
# 检查 Node.js 版本（需要 v18+）
node --version

# 检查 npm 版本
npm --version
```

### 安装依赖

```bash
npm install
```

如果遇到网络问题，可以使用镜像：

```bash
# 使用淘宝镜像
npm install --registry=https://registry.npmmirror.com

# 或者使用 Yarn
yarn install
```

### 安装过程注意事项

由于代码量巨大（51万行），安装依赖可能需要较长时间：

```bash
# 如果安装卡住，可以尝试
npm install --force

# 或者清理缓存后重试
npm cache clean --force
rm -rf node_modules
npm install
```

## 3. 配置 Kimi 模型

### 获取 Moonshot API Key

1. 访问 [Moonshot 开放平台](https://platform.moonshot.cn/)
2. 注册账号并创建 API Key
3. 复制生成的 API Key

### 设置环境变量

**Linux/macOS:**

```bash
# 临时设置（当前终端）
export MOONSHOT_API_KEY="your-moonshot-api-key"
export ANTHROPIC_BASE_URL="https://api.moonshot.cn/v1"
export CLAUDE_MODEL="moonshot-v1-8k"

# 永久设置
echo 'export MOONSHOT_API_KEY="your-moonshot-api-key"' >> ~/.bashrc
echo 'export ANTHROPIC_BASE_URL="https://api.moonshot.cn/v1"' >> ~/.bashrc
echo 'export CLAUDE_MODEL="moonshot-v1-8k"' >> ~/.bashrc
source ~/.bashrc
```

**Windows (PowerShell):**

```powershell
$env:MOONSHOT_API_KEY="your-moonshot-api-key"
$env:ANTHROPIC_BASE_URL="https://api.moonshot.cn/v1"
$env:CLAUDE_MODEL="moonshot-v1-8k"
```

**Windows (CMD):**

```cmd
set MOONSHOT_API_KEY=your-moonshot-api-key
set ANTHROPIC_BASE_URL=https://api.moonshot.cn/v1
set CLAUDE_MODEL=moonshot-v1-8k
```

### 可选的 Kimi 模型

| 模型名称 | 上下文长度 | 适用场景 |
|---------|-----------|---------|
| moonshot-v1-8k | 8K | 短对话、快速响应 |
| moonshot-v1-32k | 32K | 中等长度文档 |
| moonshot-v1-128k | 128K | 长文档分析 |

## 4. 修改源码适配 Kimi

某些情况下需要修改源码以完全兼容 Kimi API：

### 修改 API 调用文件

找到 `src/api/` 或类似目录下的 Claude API 调用文件：

```javascript
// 原代码可能是
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// 修改为适配 Kimi
const client = new Anthropic({
  apiKey: process.env.MOONSHOT_API_KEY,
  baseURL: process.env.ANTHROPIC_BASE_URL || "https://api.moonshot.cn/v1",
});
```

### 创建配置文件

在项目根目录创建 `.env` 文件：

```env
# Kimi / Moonshot 配置
MOONSHOT_API_KEY=your-moonshot-api-key-here
ANTHROPIC_BASE_URL=https://api.moonshot.cn/v1
CLAUDE_MODEL=moonshot-v1-8k

# 可选：代理设置
HTTP_PROXY=http://127.0.0.1:7890
HTTPS_PROXY=http://127.0.0.1:7890
```

然后安装 dotenv：

```bash
npm install dotenv
```

在 cli.js 开头添加：

```javascript
require('dotenv').config();
```

## 5. 运行 CLI

### 正确的运行方式

**必须在项目根目录下运行：**

```bash
# 正确方式
cd /path/to/MyAgentClaw
node cli.js

# 或者指定完整路径
node /path/to/MyAgentClaw/cli.js
```

### 创建启动脚本

创建 `start-kimi.sh`：

```bash
#!/bin/bash

# 设置 Kimi 环境变量
export MOONSHOT_API_KEY="your-moonshot-api-key"
export ANTHROPIC_BASE_URL="https://api.moonshot.cn/v1"
export CLAUDE_MODEL="moonshot-v1-8k"

# 可选：设置代理
# export HTTPS_PROXY=http://127.0.0.1:7890

# 进入项目目录并运行
cd "$(dirname "$0")"
node cli.js "$@"
```

赋予执行权限：

```bash
chmod +x start-kimi.sh
./start-kimi.sh
```

Windows 版本 `start-kimi.bat`：

```batch
@echo off
set MOONSHOT_API_KEY=your-moonshot-api-key
set ANTHROPIC_BASE_URL=https://api.moonshot.cn/v1
set CLAUDE_MODEL=moonshot-v1-8k

node cli.js %*
```

## 6. 验证配置

启动后，观察输出信息确认使用了 Kimi：

```bash
$ ./start-kimi.sh

[MyAgentClaw] 初始化中...
[模型] moonshot-v1-8k
[API] https://api.moonshot.cn/v1
[状态] 已连接

> 
```

如果出现 API 错误，检查：

```bash
# 测试 API 连通性
curl https://api.moonshot.cn/v1/models \
  -H "Authorization: Bearer $MOONSHOT_API_KEY"
```

## 7. 常见问题

### 问题 1：模型不兼容错误

**错误**：`model not found` 或 `unsupported model`

**解决**：确保使用正确的模型名称：

```bash
export CLAUDE_MODEL="moonshot-v1-8k"
# 不是 claude-sonnet-4-6
```

### 问题 2：API 返回格式错误

**原因**：Kimi API 响应格式与 Claude API 略有不同

**解决**：修改响应解析代码，找到 `src/` 下的响应处理文件：

```javascript
// 可能需要调整的代码
const response = await client.messages.create({
  model: process.env.CLAUDE_MODEL,
  messages: messages,
  // 移除或修改 Claude 特有参数
  // max_tokens: 4096,  // Kimi 可能使用不同参数名
});
```

### 问题 3：流式输出不工作

Kimi 支持流式输出，但参数可能不同：

```javascript
// 检查 stream 参数
const stream = await client.messages.create({
  model: model,
  messages: messages,
  stream: true,  // 确保启用流式
});
```

### 问题 4：51万行代码导致启动慢

**优化建议**：

```bash
# 使用 Node.js 的 --max-old-space-size 增加内存
node --max-old-space-size=4096 cli.js

# 或者使用构建版本（如果有）
npm run build
node dist/cli.js
```

## 8. 高级配置

### 代理设置

如果需要代理访问 Moonshot API：

```bash
# Linux/macOS
export HTTPS_PROXY=http://127.0.0.1:7890

# Windows PowerShell
$env:HTTPS_PROXY="http://127.0.0.1:7890"
```

### 多模型切换脚本

创建 `switch-model.sh`：

```bash
#!/bin/bash

case "$1" in
  kimi)
    export MOONSHOT_API_KEY="your-key"
    export ANTHROPIC_BASE_URL="https://api.moonshot.cn/v1"
    export CLAUDE_MODEL="moonshot-v1-8k"
    echo "已切换到 Kimi 模型"
    ;;
  claude)
    export ANTHROPIC_API_KEY="your-key"
    unset ANTHROPIC_BASE_URL
    export CLAUDE_MODEL="claude-sonnet-4-6"
    echo "已切换到 Claude 模型"
    ;;
  *)
    echo "用法: $0 {kimi|claude}"
    exit 1
    ;;
esac

node cli.js
```

## 9. 安全提醒

⚠️ **重要提示**：

1. **泄露源码风险**：本项目基于泄露代码，存在潜在安全风险
2. **API Key 安全**：不要将 API Key 提交到 Git 仓库
3. **网络环境**：建议使用代理保护真实 IP
4. **账号安全**：使用独立 API Key，避免主账号风险

### .gitignore 配置

确保敏感信息不被提交：

```gitignore
.env
*.key
start-kimi.sh
start-claude.sh
node_modules/
dist/
```

## 总结

### 关键步骤回顾

1. ✅ `git clone https://github.com/eiruc/MyAgentClaw.git`
2. ✅ `cd MyAgentClaw && npm install`
3. ✅ 设置 `MOONSHOT_API_KEY` 和 `ANTHROPIC_BASE_URL`
4. ✅ 在项目根目录运行 `node cli.js`

### 环境变量速查

```bash
export MOONSHOT_API_KEY="your-key"
export ANTHROPIC_BASE_URL="https://api.moonshot.cn/v1"
export CLAUDE_MODEL="moonshot-v1-8k"
```

---

**注意**：本文仅供技术学习参考，请遵守相关法律法规和服务条款。
