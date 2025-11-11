# 智能营销文案助手

基于 DeepSeek API 的 AI 驱动营销文案生成工具

## 技术栈

### 前端
- Vue 3 + TypeScript
- Vite
- Tailwind CSS
- Pinia (状态管理)
- Axios (HTTP客户端)

### 后端
- Python 3.11+
- FastAPI
- Uvicorn
- httpx
- Pydantic

## 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd 智能营销文案助手
```

### 2. 后端设置

```bash
cd server

# 创建虚拟环境
python -m venv venv

# 激活虚拟环境
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 安装依赖
pip install -r requirements.txt

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件,填入你的 DeepSeek API Key

# 启动后端服务
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

后端服务将运行在 `http://localhost:8000`
- API文档: `http://localhost:8000/docs`
- 健康检查: `http://localhost:8000/health`

### 3. 前端设置

新开一个终端:

```bash
cd client

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端应用将运行在 `http://localhost:5173`

## 项目结构

```
智能营销文案助手/
├── client/                 # 前端项目
│   ├── src/
│   │   ├── components/    # Vue组件
│   │   │   └── chat/      # 聊天相关组件
│   │   ├── views/         # 页面组件
│   │   ├── stores/        # Pinia状态管理
│   │   ├── api/           # API接口
│   │   ├── types/         # TypeScript类型定义
│   │   └── router/        # 路由配置
│   ├── package.json
│   └── vite.config.ts
│
└── server/                # 后端项目
    ├── app/
    │   ├── api/          # API路由
    │   ├── services/     # 业务逻辑
    │   ├── models/       # 数据模型
    │   ├── core/         # 核心配置
    │   └── main.py       # 应用入口
    └── requirements.txt
```

## API接口

### POST /api/chat
非流式聊天接口

请求体:
```json
{
  "message": "帮我写一篇小红书文案"
}
```

响应:
```json
{
  "content": "生成的文案内容...",
  "model": "deepseek-chat"
}
```

### GET /api/chat/stream
流式聊天接口 (SSE)

查询参数:
- `message`: 用户消息

响应: Server-Sent Events 流

## 开发指南

### 添加新的API路由
1. 在 `server/app/api/` 下创建新的路由文件
2. 在 `server/app/main.py` 中注册路由

### 添加新的Vue组件
1. 在 `client/src/components/` 下创建组件
2. 在需要的地方导入使用

### 状态管理
使用 Pinia 管理全局状态,在 `client/src/stores/` 下创建新的 store

## 部署

### 前端部署 (Vercel)
```bash
cd client
npm run build
# 将 dist/ 目录部署到 Vercel
```

### 后端部署 (Render)
1. 连接 GitHub 仓库
2. 设置启动命令: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
3. 配置环境变量

## 许可证

MIT
