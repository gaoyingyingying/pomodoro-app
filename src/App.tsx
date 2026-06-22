import { useCallback, useState } from 'react';
import { BreakReminder } from './components/BreakReminder';
import { HistoryButton } from './components/HistoryButton';
import { HistoryPanel } from './components/HistoryPanel';
import { Layout } from './components/Layout';
import { PomodoroCounter } from './components/PomodoroCounter';
import { SignatureDisplay } from './components/SignatureDisplay';
import { SignaturePrompt } from './components/SignaturePrompt';
import { TaskPrompt } from './components/TaskPrompt';
import { TimerControls } from './components/TimerControls';
import { TimerDisplay } from './components/TimerDisplay';
import { WORK_DURATION_SECONDS, usePomodoroTimer } from './hooks/usePomodoroTimer';
import type { PomodoroCompletion, PomodoroHistoryEntry } from './types/pomodoro';
import { appendPomodoroHistory, readPomodoroHistory } from './utils/pomodoroHistory';
import { readSignature, saveSignature } from './utils/signatureStorage';

function App() {
  const [isTaskPromptOpen, setIsTaskPromptOpen] = useState(false);
  const [isSignaturePromptOpen, setIsSignaturePromptOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<PomodoroHistoryEntry[]>(() => readPomodoroHistory());
  const [signature, setSignature] = useState(() => readSignature());

  const handleComplete = useCallback((completion: PomodoroCompletion) => {
    setHistory(appendPomodoroHistory(completion));
  }, []);

  const timer = usePomodoroTimer({ onComplete: handleComplete });

  function handleStartClick() {
    if (timer.isRunning) {
      return;
    }

    if (timer.remainingSeconds > 0 && timer.remainingSeconds < WORK_DURATION_SECONDS) {
      timer.start();
      return;
    }

    setIsTaskPromptOpen(true);
  }

  function handleTaskSubmit(taskName: string) {
    setIsTaskPromptOpen(false);
    timer.start(taskName);
  }

  function handleSignatureSave(nextSignature: string) {
    setSignature(saveSignature(nextSignature));
    setIsSignaturePromptOpen(false);
  }

  return (
    <>
      <HistoryButton
        count={history.length}
        isOpen={isHistoryOpen}
        onClick={() => setIsHistoryOpen((current) => !current)}
      />
      <HistoryPanel isOpen={isHistoryOpen} history={history} />

      <Layout>
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-tomato-100 px-4 py-1 text-sm font-semibold text-tomato-700">
            🍅 Pomodoro Focus
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">番茄钟</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            25 分钟专注，一次只做一件重要的事。
          </p>
          <SignatureDisplay signature={signature} onEdit={() => setIsSignaturePromptOpen(true)} />
          {timer.isRunning ? (
            <p className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              正在专注：{timer.currentTaskName}
            </p>
          ) : null}
        </div>

        <TimerDisplay time={timer.formattedTime} />

        <TimerControls
          isRunning={timer.isRunning}
          onStart={handleStartClick}
          onPause={timer.pause}
          onReset={timer.reset}
        />

        <PomodoroCounter count={timer.completedPomodoros} />
        <BreakReminder show={timer.showBreakReminder} />
      </Layout>

      <TaskPrompt
        isOpen={isTaskPromptOpen}
        onCancel={() => setIsTaskPromptOpen(false)}
        onSubmit={handleTaskSubmit}
      />
      <SignaturePrompt
        initialSignature={signature}
        isOpen={isSignaturePromptOpen}
        onCancel={() => setIsSignaturePromptOpen(false)}
        onSave={handleSignatureSave}
      />
    </>
  );
}

export default App;
