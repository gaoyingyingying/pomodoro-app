# Task Label and History Design

## Context

The existing Pomodoro app supports a 25-minute timer, start/pause/reset, completed count, and a break reminder. The new feature adds a lightweight task label flow so each completed Pomodoro can be associated with the work the user intended to do. Completed task records should be stored locally in the browser and surfaced only through a small corner history entry, preserving the minimalist main timer UI.

## Approved Behavior

- When the user clicks Start before a round begins, show a minimal task-name prompt instead of starting immediately.
- The prompt contains one text input plus Start and Cancel actions.
- If the user submits an empty or whitespace-only task name, the app uses `未命名任务`.
- After a valid prompt submission, the 25-minute timer starts.
- Pause and reset behavior remain unchanged.
- When the timer reaches 0, the app stores a history record in localStorage containing:
  - task name
  - completion timestamp
  - duration in seconds
- The page adds only one small history entry in the page corner.
- Clicking the history entry opens a compact history panel.
- The history panel lists locally stored completed Pomodoro records, newest first.
- No backend, user account, routing, database, or task-management workflow is added.

## Recommended Approach

Use a custom React modal/prompt rather than `window.prompt()` or a permanent inline input. This keeps the UI consistent with Tailwind styling, remains testable, and matches the requested “start-time minimal input” behavior without cluttering the main timer card.

## Architecture

### Timer state

Extend `usePomodoroTimer` to accept lifecycle callbacks/options rather than directly importing localStorage. The hook should remain responsible for countdown behavior, while `App` coordinates task labels and history persistence.

Recommended option shape:

- `onComplete?: (completedPomodoro: { taskName: string; completedAt: string; durationSeconds: number }) => void`

The hook should expose:

- `currentTaskName`
- `start(taskName?: string)`
- existing `pause()` and `reset()`

When `start()` receives an empty task name, normalize it to `未命名任务`.

### Storage

Add a small storage utility for localStorage:

- storage key: `pomodoro-history`
- read returns `PomodoroHistoryEntry[]`
- write overwrites the stored list
- append prepends the newest record
- corrupted or missing data returns an empty list

### UI

Add three focused components:

- `TaskPrompt`
  - controlled open/close from `App`
  - local input state
  - emits submitted task name

- `HistoryButton`
  - fixed in the page corner
  - shows a small “历史” entry and optional count

- `HistoryPanel`
  - compact popover/panel opened from the history button
  - lists records newest first
  - shows task name and completed time
  - shows an empty state if no records exist

`App` becomes the coordinator:

1. User clicks Start.
2. If the timer is not running and no active task should start yet, open `TaskPrompt`.
3. User submits task name.
4. `App` calls `timer.start(taskName)`.
5. Timer completes.
6. Hook calls `onComplete` with task name, timestamp, and duration.
7. `App` appends the record to localStorage and updates in-memory history state.
8. User can open history from the page corner.

## Error Handling

- If localStorage contains invalid JSON, ignore it and show empty history.
- If localStorage write fails, keep the app usable; the timer completion and break reminder still work.
- Empty task input becomes `未命名任务`.
- Reset clears the current active task and hides reminder, but does not delete history.

## Testing Plan

Add tests before implementation for:

1. Storage utility:
   - empty storage returns an empty list
   - appending a record persists it newest first
   - invalid stored JSON returns an empty list

2. Timer hook:
   - starting with a task name records the current task
   - completing a timer calls `onComplete` once with task name, timestamp, and duration
   - starting with whitespace uses `未命名任务`

3. App behavior:
   - clicking Start opens the task prompt
   - submitting a task starts the timer
   - completing a timer stores the task name in localStorage
   - the corner history entry opens a panel with the completed task

## Scope Notes

This feature intentionally avoids editing, deleting, filtering, tagging multiple tasks, exporting, cloud sync, or detailed analytics. It adds only task labeling at start and read-only local completion history.
