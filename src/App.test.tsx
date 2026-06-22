import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { POMODORO_HISTORY_STORAGE_KEY } from './utils/pomodoroHistory';
import { SIGNATURE_STORAGE_KEY } from './utils/signatureStorage';

function completeCurrentPomodoro() {
  act(() => {
    vi.advanceTimersByTime(25 * 60 * 1000);
  });
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useRealTimers();
  });

  it('renders the initial pomodoro timer screen', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: '番茄钟' })).toBeInTheDocument();
    expect(screen.getByText('世上无难事，只怕有心人')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '编辑个性签名' })).toBeInTheDocument();
    expect(screen.getByText('25:00')).toBeInTheDocument();
    expect(screen.getByText('已完成 0 个番茄')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '开始' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '暂停' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '历史 0' })).toBeInTheDocument();
    expect(screen.queryByText('番茄完成，休息一下吧！')).not.toBeInTheDocument();
  });

  it('edits and saves the personal signature', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '编辑个性签名' }));

    expect(screen.getByRole('dialog', { name: '编辑个性签名' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('个性签名'), {
      target: { value: '先完成，再完美' },
    });
    fireEvent.click(screen.getByRole('button', { name: '保存签名' }));

    expect(screen.queryByRole('dialog', { name: '编辑个性签名' })).not.toBeInTheDocument();
    expect(screen.getByText('先完成，再完美')).toBeInTheDocument();
    expect(localStorage.getItem(SIGNATURE_STORAGE_KEY)).toBe('先完成，再完美');
  });

  it('loads a saved personal signature from localStorage', () => {
    localStorage.setItem(SIGNATURE_STORAGE_KEY, '每天进步一点点');

    render(<App />);

    expect(screen.getByText('每天进步一点点')).toBeInTheDocument();
  });

  it('opens a minimal task prompt before starting a new pomodoro', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '开始' }));

    expect(screen.getByRole('dialog', { name: '这轮专注做什么？' })).toBeInTheDocument();
    expect(screen.getByLabelText('任务名称')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '开始专注' })).toBeInTheDocument();
    expect(screen.getByText('25:00')).toBeInTheDocument();
  });

  it('starts the timer after submitting a task name and still supports pause and reset', () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '开始' }));
    fireEvent.change(screen.getByLabelText('任务名称'), { target: { value: '写项目计划' } });
    fireEvent.click(screen.getByRole('button', { name: '开始专注' }));

    expect(screen.queryByRole('dialog', { name: '这轮专注做什么？' })).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByText('24:57')).toBeInTheDocument();
    expect(screen.getByText('正在专注：写项目计划')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '暂停' })).not.toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: '暂停' }));

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByText('24:57')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '重置' }));

    expect(screen.getByText('25:00')).toBeInTheDocument();
    expect(screen.getByText('已完成 0 个番茄')).toBeInTheDocument();
  });

  it('stores the completed task in localStorage and shows it in the corner history panel', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-17T08:00:00.000Z'));
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '开始' }));
    fireEvent.change(screen.getByLabelText('任务名称'), { target: { value: '阅读论文' } });
    fireEvent.click(screen.getByRole('button', { name: '开始专注' }));

    completeCurrentPomodoro();

    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(screen.getByText('已完成 1 个番茄')).toBeInTheDocument();
    expect(screen.getByText('番茄完成，休息一下吧！')).toBeInTheDocument();

    expect(JSON.parse(localStorage.getItem(POMODORO_HISTORY_STORAGE_KEY) ?? '[]')).toEqual([
      {
        taskName: '阅读论文',
        completedAt: '2026-06-17T08:25:00.000Z',
        durationSeconds: 1500,
      },
    ]);

    fireEvent.click(screen.getByRole('button', { name: '历史 1' }));

    expect(screen.getByRole('region', { name: '番茄历史记录' })).toBeInTheDocument();
    expect(screen.getByText('阅读论文')).toBeInTheDocument();
    expect(screen.getByText('2026-06-17 16:25')).toBeInTheDocument();
    expect(screen.getByText('25 分钟')).toBeInTheDocument();
  });

  it('closes the task prompt with Escape and restores focus to the start button', () => {
    render(<App />);
    const startButton = screen.getByRole('button', { name: '开始' });

    startButton.focus();
    fireEvent.click(startButton);

    expect(screen.getByRole('dialog', { name: '这轮专注做什么？' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('dialog', { name: '这轮专注做什么？' })).not.toBeInTheDocument();
    expect(startButton).toHaveFocus();
  });

  it('continues a paused task without asking for a new task name', () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '开始' }));
    fireEvent.change(screen.getByLabelText('任务名称'), { target: { value: '写项目计划' } });
    fireEvent.click(screen.getByRole('button', { name: '开始专注' }));

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    fireEvent.click(screen.getByRole('button', { name: '暂停' }));
    fireEvent.click(screen.getByRole('button', { name: '开始' }));

    expect(screen.queryByRole('dialog', { name: '这轮专注做什么？' })).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('24:56')).toBeInTheDocument();
    expect(screen.getByText('正在专注：写项目计划')).toBeInTheDocument();
  });

  it('closes the signature prompt with Escape and restores focus to the edit button', () => {
    render(<App />);
    const editButton = screen.getByRole('button', { name: '编辑个性签名' });

    editButton.focus();
    fireEvent.click(editButton);

    expect(screen.getByRole('dialog', { name: '编辑个性签名' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('dialog', { name: '编辑个性签名' })).not.toBeInTheDocument();
    expect(editButton).toHaveFocus();
  });
});
