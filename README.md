# 番茄钟应用

一个基于 **Vite + React + TypeScript + Tailwind CSS** 构建的纯前端番茄钟应用。应用支持为每轮番茄钟设置任务名称、暂停与继续计时、记录完成历史，并可自定义页面中的个性签名。

## 功能特性

- 开始新一轮番茄钟前输入当前任务名称
- 空任务名自动保存为“未命名任务”
- 支持开始、暂停、继续和重置计时
- 完成番茄钟后自动保存历史记录
- 历史记录按最新优先展示，并保存在浏览器本地
- 支持编辑个性签名，并持久化保存
- 基于 Tailwind CSS 的简洁响应式界面
- 使用 Vitest 和 React Testing Library 覆盖核心逻辑与交互

## 界面预览

![界面预览](docs/photo/1782098647670.png)
## 技术栈

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

## 快速开始

### 安装依赖

```bash
npm install --legacy-peer-deps
```

> 当前项目依赖版本兼容本地 Node 16 / npm 8 环境；直接运行 `npm install` 可能遇到 peer dependency 解析问题。

### 启动开发服务器

```bash
npm run dev
```

启动后，根据终端输出访问本地开发地址。

## 常用命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建结果
npm run preview

# 运行全部测试
npm test

# 以 watch 模式运行测试
npm run test:watch
```

## 项目结构

```text
src/
├── App.tsx                 # 页面组合与主要 UI 状态协调
├── components/             # 展示组件与弹窗组件
├── hooks/                  # 番茄钟计时 Hook
├── types/                  # 共享领域类型
├── utils/                  # 时间格式化与 localStorage 工具
└── test/                   # 测试初始化配置
```

核心计时逻辑位于 `src/hooks/usePomodoroTimer.ts`。历史记录和个性签名等本地持久化逻辑位于 `src/utils/`。

## 本地数据说明

本应用是纯客户端应用，没有后端服务、数据库、路由或认证逻辑。数据通过浏览器 `localStorage` 保存：

- `pomodoro-history`：已完成番茄钟历史记录，最多保留最新 1000 条
- `pomodoro-signature`：用户自定义个性签名

如果清除浏览器站点数据，历史记录和个性签名也会被清除。

## 测试

项目使用 Vitest、jsdom 和 React Testing Library。运行全部测试：

```bash
npm test
```

运行单个测试文件示例：

```bash
npm test -- src/App.test.tsx
npm test -- src/utils/pomodoroHistory.test.ts
```
