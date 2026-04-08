---
title: Claude Code CLI 使用记录
date: 2026-04-08
description: 从下载源码到运行 Claude Code CLI 的完整记录，包括环境变量设置、模型配置和常见问题解决。
category: 实践记录
tags: [Claude Code, CLI, 环境配置, 使用教程]
---

# Claude Code CLI 使用记录

本文记录从下载 Claude Code CLI 源码到成功运行的完整过程，包括遇到的问题和解决方案。

## 1. 下载源码

首先，从 GitHub 下载 Claude Code CLI 的源代码：

```bash
# 克隆仓库
git clone https://github.com/anthropics/claude-code-cli.git

# 或者下载 ZIP 文件后解压
```

下载完成后，进入项目目录：

```bash
cd claude-code-cli
```

## 2. 安装依赖

在项目根目录下安装所需的依赖：

```bash
npm install
```

或者使用其他包管理器：

```bash
# 使用 Yarn
yarn install

# 使用 pnpm
pnpm install
```

## 3. 设置环境变量

Claude Code CLI 需要配置 Anthropic API Key 才能正常工作。

### 方法一：临时设置（当前终端会话）

```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

### 方法二：永久设置（推荐）

**Linux/macOS:**

编辑 `~/.bashrc` 或 `~/.zshrc`：

```bash
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.bashrc
source ~/.bashrc
```

**Windows (PowerShell):**

```powershell
[Environment]::SetEnvironmentVariable("ANTHROPIC_API_KEY", "your-api-key-here", "User")
```

**Windows (CMD):**

```cmd
setx ANTHROPIC_API_KEY "your-api-key-here"
```

### 验证环境变量

```bash
echo $ANTHROPIC_API_KEY  # Linux/macOS
echo %ANTHROPIC_API_KEY% # Windows CMD
```

## 4. 绕过默认模型设置

如果需要使用特定的模型或绕过默认设置，可以通过环境变量或配置文件实现：

### 使用环境变量指定模型

```bash
export CLAUDE_MODEL="claude-sonnet-4-6"
```

### 可用的模型选项

- `claude-opus-4-6` - 最强推理能力
- `claude-sonnet-4-6` - 平衡性能和速度（默认）
- `claude-haiku-4-5` - 快速响应

### 创建本地配置文件

在项目根目录创建 `.claude-code` 配置文件：

```json
{
  "model": "claude-sonnet-4-6",
  "maxTokens": 4096,
  "temperature": 0.7
}
```

## 5. 运行 CLI

### 正确的运行路径

**重要**：需要在项目根目录下运行 `cli.js`：

```bash
# 正确 - 在项目根目录
node cli.js

# 或使用完整路径
node /path/to/claude-code-cli/cli.js
```

### 创建全局命令（可选）

为了方便使用，可以创建全局命令：

```bash
# 创建软链接
ln -s $(pwd)/cli.js /usr/local/bin/claude-code

# 或者在 package.json 中添加
npm link
```

### 使用 npx 运行

```bash
npx claude-code
```

## 6. 常见问题和解决方案

### 问题 1："Cannot find module"

**原因**：依赖未正确安装或 Node.js 版本不兼容

**解决方案**：

```bash
# 清理并重新安装
rm -rf node_modules package-lock.json
npm install

# 检查 Node.js 版本（需要 v18+）
node --version
```

### 问题 2：API Key 未设置

**错误信息**：`ANTHROPIC_API_KEY environment variable is required`

**解决方案**：

确保环境变量已正确设置并导出：

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

### 问题 3：权限错误

**解决方案**：

```bash
# 添加执行权限
chmod +x cli.js

# 或者使用 node 显式运行
node cli.js
```

### 问题 4：模型不可用

**错误信息**：`Model not available or rate limited`

**解决方案**：

1. 检查 API Key 是否有权限访问该模型
2. 切换到其他可用模型：

```bash
CLAUDE_MODEL="claude-haiku-4-5" node cli.js
```

## 7. 快捷启动脚本

创建一个启动脚本简化操作：

```bash
#!/bin/bash
# save as: start-claude.sh

export ANTHROPIC_API_KEY="your-api-key"
export CLAUDE_MODEL="claude-sonnet-4-6"

cd /path/to/claude-code-cli
node cli.js "$@"
```

然后：

```bash
chmod +x start-claude.sh
./start-claude.sh
```

## 8. Windows 环境特别提示

在 Windows 上运行时需要注意：

1. **使用 Git Bash 或 PowerShell**：避免 CMD 的兼容性问题
2. **路径格式**：使用正斜杠或双反斜杠

```powershell
# PowerShell
$env:ANTHROPIC_API_KEY="your-api-key"
node cli.js
```

3. **Windows Terminal**：推荐使用 Windows Terminal 获得更好的体验

## 总结

关键步骤回顾：

1. ✅ 下载源码并解压
2. ✅ 在项目根目录运行 `npm install`
3. ✅ 设置 `ANTHROPIC_API_KEY` 环境变量
4. ✅ 可选：设置 `CLAUDE_MODEL` 指定模型
5. ✅ 在项目根目录运行 `node cli.js`

---

*本文基于实际使用经验整理，如有更新请以官方文档为准。*
