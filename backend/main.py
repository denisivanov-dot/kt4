import asyncio
import json

from fastapi import FastAPI
from sse_starlette.sse import EventSourceResponse

app = FastAPI(title="Task progress API")


@app.get("/progress")
async def task_progress():
    async def events():
        for percent in (20, 40, 60, 80, 100):
            await asyncio.sleep(1)
            yield {
                "event": "progress",
                "data": json.dumps({"percent": percent}),
            }
        yield {
            "event": "complete",
            "data": json.dumps({"message": "Task completed"}),
        }

    return EventSourceResponse(events())
