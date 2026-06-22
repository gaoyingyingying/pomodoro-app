# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目范围

这是一个基于 Vite、React、TypeScript 和 Tailwind CSS 的番茄钟应用，实际应用位于 `pomodoro-app/`。父目录 `camera/` 中包含其他无关文件；进行前端开发时应把 `pomodoro-app/` 作为应用根目录。

当前应用目录中没有 README、Cursor rules 或 Copilot instructions 文件。

## 常用命令

可以在 `pomodoro-app/` 目录下运行命令，也可以从其他目录使用 `npm --prefix /Users/gaoyu17/Desktop/camera/pomodoro-app <command>`。

- 安装依赖：`npm install --legacy-peer-deps`
  - 当前项目依赖版本兼容本地 Node 16 / npm 8 环境；直接运行 `npm install` 可能遇到 peer dependency 解析问题。
- 启动开发服务器：`npm run dev`
- 运行全部测试：`npm test`
- 以 watch 模式运行测试：`npm run test:watch`
- 运行单个测试文件：`npm test -- src/App.test.tsx`
- 运行某个工具测试文件：`npm test -- src/utils/pomodoroHistory.test.ts`
- 构建生产版本：`npm run build`
- 预览生产构建结果：`npm run preview`

`package.json` 中当前没有配置 lint 脚本。

## 架构概览

这是一个纯客户端应用，没有后端、路由、认证或数据库。`src/App.tsx` 是页面组合和协调层：它管理任务输入弹窗、历史记录面板、个性签名弹窗等 UI 状态；通过工具函数读写 localStorage；并将计时器状态传给展示组件。

核心计时逻辑位于 `src/hooks/usePomodoroTimer.ts`。这个 Hook 管理剩余秒数、运行状态、已完成番茄数、休息提醒状态、当前任务名，以及 start/pause/reset API。它通过 `onComplete` 回调把“计时完成后要做什么”交给外层处理，因此持久化逻辑不会混入计时 Hook。

本地持久化逻辑拆分在独立工具中：

- `src/utils/pomodoroHistory.ts`：将已完成番茄记录保存到 `pomodoro-history`，最多保留最新 1000 条，并按本地时间格式化完成时间。
- `src/utils/signatureStorage.ts`：将个性签名保存到 `pomodoro-signature`，空值回退为默认签名 `世上无难事，只怕有心人`。

`src/components/` 下的 UI 组件主要是展示型组件，并使用 Tailwind class 进行样式控制。类似弹窗的组件（`TaskPrompt`、`SignaturePrompt`）支持按 Escape 关闭，并在关闭后恢复焦点到打开弹窗前的元素。`HistoryButton` / `HistoryPanel` 提供页面角落的历史记录入口。`SignatureDisplay` 在主卡片中展示个性签名，并通过 hover/focus 显示编辑入口。

共享领域类型位于 `src/types/pomodoro.ts`。计时器展示用的时间格式化逻辑位于 `src/utils/time.ts`。

## 行为说明

- 开始全新一轮番茄时，会先打开任务名称输入弹窗。
- 空任务名会被规范化为 `未命名任务`。
- 暂停后再次点击开始，会继续当前任务，不会重新弹出任务输入框。
- 完成一个番茄后，会向 localStorage 历史记录中追加 `{ taskName, completedAt, durationSeconds }`。
- 历史记录按最新优先展示，最多保存 1000 条。
- 历史记录中的完成时间使用本地时间显示。
- 个性签名可以重复编辑，并持久化保存到 localStorage。

## 测试说明

测试使用 Vitest、jsdom 和 React Testing Library。测试初始化文件是 `src/test/setup.ts`。

当前测试覆盖包括：

- `src/utils/time.test.ts`：计时器时间格式化。
- `src/utils/pomodoroHistory.test.ts`：localStorage 历史记录解析、最新记录前置、1000 条上限、本地时间格式化。
- `src/utils/signatureStorage.test.ts`：默认签名、读取已保存签名、保存时 trim、空白回退默认签名。
- `src/hooks/usePomodoroTimer.test.tsx`：倒计时、暂停、重置、完成回调、任务名处理、完成只触发一次。
- `src/App.test.tsx`：任务输入弹窗、计时器按钮、历史记录持久化和面板、个性签名编辑、Escape 关闭弹窗并恢复焦点、暂停后继续当前任务。
