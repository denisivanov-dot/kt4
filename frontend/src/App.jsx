import { useEffect, useState } from 'react';

export default function App() {
  const [run, setRun] = useState(0);
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (run === 0) return;

    const eventSource = new EventSource('/api/progress');

    function onProgress(event) {
      const data = JSON.parse(event.data);
      setPercent(data.percent);
    }

    function onComplete() {
      setPercent(100);
      setStatus('complete');
      eventSource.close();
    }

    eventSource.addEventListener('progress', onProgress);
    eventSource.addEventListener('complete', onComplete);
    eventSource.onerror = () => {
      setError('Соединение с сервером прервано. Проверьте, запущен ли backend, и попробуйте снова.');
      setStatus('error');
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [run]);

  function startTask() {
    setPercent(0);
    setError('');
    setStatus('running');
    setRun((value) => value + 1);
  }

  return (
    <main className="card">
      <h1>Прогресс задачи</h1>
      <p>Запустите задачу и наблюдайте за событиями сервера в реальном времени.</p>
      <div className="progress-label">
        <label htmlFor="task-progress">Выполнено</label>
        <strong>{percent}%</strong>
      </div>
      <progress id="task-progress" value={percent} max="100">{percent}%</progress>
      <div className="status" role="status" aria-live="polite">
        {status === 'idle' && 'Ожидание запуска'}
        {status === 'running' && 'Задача выполняется'}
        {status === 'complete' && 'Задача завершена'}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button onClick={startTask} disabled={status === 'running'}>
        {status === 'complete' || status === 'error' ? 'Запустить снова' : 'Запустить задачу'}
      </button>
    </main>
  );
}
