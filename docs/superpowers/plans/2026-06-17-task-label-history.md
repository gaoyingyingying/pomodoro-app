# Task Label History Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a start-time task-name prompt and localStorage-backed Pomodoro completion history with a small corner history entry.

**Architecture:** Keep timer mechanics in `usePomodoroTimer`, but let `App` coordinate the prompt and localStorage history. Add a storage utility for history persistence and focused presentational components for the prompt/history UI.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, Vite, Vitest, React Testing Library.

## Global Constraints

- Blank or whitespace-only task names become `未命名任务`.
- History storage key is `pomodoro-history`.
- Completed records include task name, completion timestamp, and duration in seconds.
- History is read-only in the UI and opened from a small page-corner entry.
- No backend, routing, editing, deleting, filtering, exporting, or analytics.

---

## File Structure

- Create `src/utils/pomodoroHistory.ts` for localStorage read/append helpers and timestamp formatting helpers.
- Modify `src/types/pomodoro.ts` to define task/history types and update `start(taskName?: string)`.
- Modify `src/hooks/usePomodoroTimer.ts` to track `currentTaskName` and call `onComplete` once.
- Create `src/components/TaskPrompt.tsx` for the minimal modal.
- Create `src/components/HistoryButton.tsx` and `src/components/HistoryPanel.tsx` for the corner entry and popover.
- Modify `src/App.tsx` to coordinate prompt, timer start, history state, and persistence.
- Extend tests in `src/hooks/usePomodoroTimer.test.tsx` and `src/App.test.tsx`; create `src/utils/pomodoroHistory.test.ts`.

## Tasks

### Task 1: History storage utility

**Files:**
- Create: `src/utils/pomodoroHistory.ts`
- Test: `src/utils/pomodoroHistory.test.ts`

**Interfaces:**
- Produces: `POMODORO_HISTORY_STORAGE_KEY`, `readPomodoroHistory()`, `appendPomodoroHistory(entry)`, `formatHistoryTimestamp(isoString)`.

- [ ] Write failing tests for empty storage, invalid JSON, newest-first append, and timestamp display.
- [ ] Run `npm test -- src/utils/pomodoroHistory.test.ts` and confirm red.
- [ ] Implement the utility with safe localStorage access.
- [ ] Run the storage utility test and confirm green.

### Task 2: Timer hook task metadata

**Files:**
- Modify: `src/types/pomodoro.ts`
- Modify: `src/hooks/usePomodoroTimer.ts`
- Test: `src/hooks/usePomodoroTimer.test.tsx`

**Interfaces:**
- Consumes: existing `formatSeconds()`.
- Produces: `usePomodoroTimer({ onComplete? })`, `currentTaskName`, `start(taskName?: string)`.

- [ ] Add failing hook tests for named task start, blank-name fallback, and completion callback payload.
- [ ] Run hook tests and confirm red.
- [ ] Update types and hook implementation.
- [ ] Run hook tests and confirm green.

### Task 3: Prompt and history UI integration

**Files:**
- Create: `src/components/TaskPrompt.tsx`
- Create: `src/components/HistoryButton.tsx`
- Create: `src/components/HistoryPanel.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes: `usePomodoroTimer({ onComplete })`, `readPomodoroHistory()`, `appendPomodoroHistory()`.
- Produces: Start opens prompt, submit starts timer, completion persists history, corner history panel displays records.

- [ ] Add failing app tests for prompt-open, submit-start, localStorage persistence, and history-panel display.
- [ ] Run app tests and confirm red.
- [ ] Implement components and App orchestration with a restrained popover/modal design.
- [ ] Run app tests and confirm green.

### Task 4: Full verification

**Files:**
- All changed source and tests.

**Interfaces:**
- Verifies the complete feature.

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Report exact passing output and any caveats.

## Self-Review

- Spec coverage: task prompt, blank-name fallback, localStorage history, corner history entry, and read-only panel are covered.
- Placeholder scan: no placeholders or deferred behavior.
- Type consistency: `PomodoroHistoryEntry`, `PomodoroCompletion`, and `start(taskName?: string)` are used consistently across tasks.
