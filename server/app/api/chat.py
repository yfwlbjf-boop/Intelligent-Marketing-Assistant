from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from app.models.schemas import ChatRequest, ChatResponse, ErrorResponse
from app.services.deepseek_client import deepseek_client
from app.core.prompts import SYSTEM_PROMPT

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """非流式聊天接口"""
    try:
        messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": request.message
            }
        ]

        content = await deepseek_client.chat_completion(messages)

        return ChatResponse(
            content=content,
            model=deepseek_client.model
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/chat/stream")
async def chat_stream(message: str):
    """流式聊天接口 (SSE)"""
    try:
        messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": message
            }
        ]

        async def generate():
            try:
                async for chunk in deepseek_client.chat_stream(messages):
                    # 构造SSE格式的数据
                    yield f"data: {{'content': '{chunk}'}}\n\n"
                yield "data: [DONE]\n\n"
            except Exception as e:
                yield f"data: {{'error': '{str(e)}'}}\n\n"

        return StreamingResponse(
            generate(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no"
            }
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
