@echo off
chcp 65001
echo 正在激活虚拟环境...
call venv\Scripts\activate.bat

echo.
echo 正在配置pip镜像源(清华大学)...
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple

echo.
echo 正在安装依赖...
pip install fastapi uvicorn httpx python-dotenv pydantic pydantic-settings python-multipart

echo.
echo 安装完成!
echo.
echo 按任意键退出...
pause
