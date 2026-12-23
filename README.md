# Прогресс задачи через SSE

Практическое задание 4.3. FastAPI отправляет события `progress` и `complete`, а React показывает прогресс через EventSource.

## Запуск

Нужны Python 3.10+ и Node.js 20.19+ (или 22.12+).

В первом терминале

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Во втором терминале

```bash
cd frontend
npm install
npm run dev
```

Откройте http://localhost:5173 и нажмите «Запустить задачу». Backend доступен на http://localhost:8000. Vite передаёт запрос `/api/progress` на `/progress` сервера.

Сервер отправляет пять событий с шагом в одну секунду, затем событие завершения. При разрыве соединения интерфейс показывает сообщение и предлагает повторить запуск.
