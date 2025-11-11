@echo off
chcp 65001
echo 正在激活虚拟环境...
call venv\Scripts\activate.bat

echo.
echo 正在启动服务器...
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

pause
