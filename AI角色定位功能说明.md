# AI角色定位功能说明

## 功能概述

本次更新实现了AI的专业营销文案助手角色定位,通过系统提示词(System Prompt)和欢迎消息,确保AI始终以专业、友好的方式为用户提供营销文案创作服务。

---

## 核心功能

### 1. 系统提示词 (System Prompt)

**位置:** `server/app/core/prompts.py`

**作用:**
- 定义AI的角色定位和行为规范
- 每次API调用时自动添加到对话上下文
- 确保AI回复符合营销文案助手的专业要求

**包含内容:**
- ✅ 核心定位 - 专业营销文案助手
- ✅ 服务范围 - 小红书、电商、广告、品牌等
- ✅ 写作风格 - 生动活泼、富有感染力
- ✅ 互动方式 - 友好专业、主动询问
- ✅ 输出特点 - 根据不同平台调整风格

### 2. 欢迎消息

**触发时机:**
- 创建新会话时自动显示
- 应用首次启动时显示
- 每个新对话开始时都会出现

**消息内容:**
```
你好!我是你的专业营销文案助手 ✨

我可以帮你:
📝 创作各类营销文案(小红书、电商、广告等)
💡 提供创意灵感和文案优化建议
🎯 根据目标人群定制个性化内容

**快速开始:**
• 直接告诉我你的需求,例如:"帮我写一篇小红书口红种草文案"
• 提供产品信息,我会为你量身定制
• 有任何疑问随时问我!

现在就开始吧,有什么我可以帮你的? 😊
```

### 3. 智能标题生成优化

**改进内容:**
- 跳过欢迎消息,只根据用户第一条消息生成标题
- 确保会话标题准确反映用户需求

---

## 技术实现

### 后端实现

#### 1. 提示词配置文件

**文件:** `server/app/core/prompts.py`

**内容结构:**
```python
# 主系统提示词
SYSTEM_PROMPT = """..."""

# 欢迎消息
WELCOME_MESSAGE = """..."""

# 场景化提示词(可扩展)
SCENARIO_PROMPTS = {
    "xiaohongshu": "...",
    "ecommerce": "...",
    "advertisement": "...",
    ...
}
```

#### 2. API集成

**文件:** `server/app/api/chat.py`

**修改内容:**
```python
from app.core.prompts import SYSTEM_PROMPT

messages = [
    {
        "role": "system",
        "content": SYSTEM_PROMPT  # 使用配置的系统提示词
    },
    {
        "role": "user",
        "content": request.message
    }
]
```

**影响接口:**
- ✅ POST `/api/chat` - 非流式接口
- ✅ GET `/api/chat/stream` - 流式接口

### 前端实现

#### 1. Store更新

**文件:** `client/src/stores/chat.ts`

**createConversation 方法修改:**
```typescript
createConversation(): string {
  const timestamp = Date.now()

  // 创建欢迎消息
  const welcomeMessage: ChatMessage = {
    id: `${timestamp}-welcome`,
    role: 'assistant',
    content: `你好!我是你的专业营销文案助手 ✨...`,
    timestamp
  }

  const newConversation: Conversation = {
    id: timestamp.toString(),
    title: '新对话',
    messages: [welcomeMessage],  // 包含欢迎消息
    createdAt: timestamp,
    updatedAt: timestamp
  }
  ...
}
```

#### 2. 标题生成逻辑优化

**修改前:**
```typescript
if (current.messages.length === 1 && message.role === 'user') {
  current.title = this.generateTitle(message.content)
}
```

**修改后:**
```typescript
// 跳过欢迎消息,只计算用户消息
const userMessages = current.messages.filter(m => m.role === 'user')
if (userMessages.length === 1 && message.role === 'user') {
  current.title = this.generateTitle(message.content)
}
```

---

## AI角色定位详细说明

### 核心定位

**身份:** 专业营销文案助手

**能力范围:**
1. 社交媒体文案创作
2. 电商产品描述
3. 广告创意文案
4. 活动策划文案
5. 品牌文案

### 服务特点

#### 1. 平台适配能力

| 平台 | 文案特点 |
|------|---------|
| 小红书 | emoji、话题标签、种草语气 |
| 电商 | 卖点突出、促销信息、紧迫感 |
| 广告 | 简洁有力、记忆点强 |
| 品牌 | 有格调、传递价值观 |
| 活动 | 亮点突出、参与方式、氛围感 |

#### 2. 写作风格

- **生动活泼** - 语言富有感染力
- **结构清晰** - 痛点-产品-利益
- **个性化** - 根据目标人群调整
- **转化导向** - 注重标题和行动号召

#### 3. 互动方式

- **友好专业** - 耐心解答用户疑问
- **主动询问** - 了解产品特点、目标人群
- **多方案** - 提供多个创意供选择
- **快速迭代** - 根据反馈优化调整

---

## 使用示例

### 示例1: 小红书种草文案

**用户输入:**
```
帮我写一篇小红书口红种草文案,产品是YSL小金条12号色
```

**AI回复:**(会包含emoji、话题标签、种草语气)
```
姐妹们!今天必须来分享这支YSL小金条12号色 💄

真的是我今年最爱的斩男色!
上嘴那一刻,直接爱了 ❤️

✨ 颜色超正
不挑皮,黄皮白皮都能hold住
薄涂是温柔的砖红色
厚涂是高级的正红色

💋 质地绝了
滋润但不油腻
持久度也很OK,吃饭不太掉色

📸 超级上镜
拍照简直加了10级滤镜
气场全开!

姐妹们冲!这个颜色真的值得拥有 🔥

#YSL小金条 #口红推荐 #斩男色 #美妆种草
```

### 示例2: 电商产品描述

**用户输入:**
```
帮我写智能手表的电商详情页文案
```

**AI回复:**(突出卖点、促销信息)
```
【限时特惠 立省300元】

⌚ 全新一代智能手表 - 你的健康管家

🏃‍♂️ 运动追踪
- 支持100+种运动模式
- 专业级心率监测
- GPS精准定位轨迹

💤 健康监测
- 24小时心率监测
- 血氧饱和度检测
- 睡眠质量分析

📱 智能提醒
- 来电/短信提醒
- 微信/QQ消息推送
- 久坐提醒,关爱健康

🔋 超长续航
- 正常使用7天
- 省电模式15天
- 快充2小时满电

💎 精致外观
- 1.43英寸高清屏
- 钛合金表壳
- IP68防水防尘

【现在下单即享】
✅ 限时特价仅需699元(原价999)
✅ 送价值199元表带
✅ 免费刻字服务
✅ 7天无理由退换

⏰ 活动仅剩24小时,立即抢购!
```

---

## 配置文件说明

### prompts.py 配置项

```python
# 1. SYSTEM_PROMPT - 主系统提示词
# 用途: 每次API调用都会发送给AI
# 建议: 定义核心角色和行为规范

# 2. WELCOME_MESSAGE - 欢迎消息
# 用途: 前端创建新会话时显示
# 建议: 简洁友好,说明能力范围

# 3. SCENARIO_PROMPTS - 场景化提示词
# 用途: 未来可扩展,针对不同场景调整AI行为
# 示例: 检测到"小红书"关键词,自动应用对应提示词
```

---

## 扩展方向

### 已规划的增强功能

#### 1. 场景自动识别
```python
# 根据用户输入自动识别场景
if "小红书" in user_message:
    additional_prompt = SCENARIO_PROMPTS["xiaohongshu"]
```

#### 2. 多轮对话上下文
```python
# 保持对话历史,提供更连贯的回复
messages = [
    {"role": "system", "content": SYSTEM_PROMPT},
    *conversation_history,  # 历史消息
    {"role": "user", "content": new_message}
]
```

#### 3. 文案模板库
```python
TEMPLATES = {
    "xiaohongshu_beauty": "小红书美妆模板",
    "ecommerce_promotion": "电商促销模板",
    ...
}
```

#### 4. 个性化设置
```python
# 用户可自定义AI风格
user_preferences = {
    "tone": "professional",  # 或 "casual"
    "length": "medium",      # short/medium/long
    "emoji_usage": "moderate" # low/moderate/high
}
```

---

## 测试建议

### 1. 基础功能测试

**测试步骤:**
1. 启动前后端服务
2. 创建新会话
3. 查看是否显示欢迎消息
4. 发送消息测试AI回复

**预期结果:**
- ✅ 新会话自动显示欢迎消息
- ✅ AI回复符合营销文案助手定位
- ✅ 会话标题根据第一条用户消息生成

### 2. 角色定位测试

**测试用例:**

| 测试场景 | 用户输入 | 预期AI行为 |
|---------|---------|-----------|
| 小红书文案 | "写小红书口红文案" | 使用emoji、话题标签、种草语气 |
| 电商文案 | "写智能手表详情页" | 突出卖点、促销信息、行动号召 |
| 广告文案 | "写母亲节广告语" | 简洁有力、情感共鸣 |
| 询问能力 | "你能做什么?" | 友好介绍服务范围 |

### 3. 持久化测试

**测试步骤:**
1. 创建新会话,查看欢迎消息
2. 刷新页面
3. 检查欢迎消息是否保留

**预期结果:**
- ✅ 欢迎消息被保存到localStorage
- ✅ 刷新后欢迎消息仍然显示

---

## 故障排查

### 问题1: 欢迎消息不显示

**检查项:**
1. 清除浏览器缓存和localStorage
2. 创建全新会话
3. 检查浏览器Console是否有错误

**解决方案:**
```javascript
// 手动清除localStorage
localStorage.removeItem('chat-history')
// 刷新页面,重新开始
```

### 问题2: AI回复不符合角色定位

**检查项:**
1. 确认后端服务已重启
2. 检查 `server/app/core/prompts.py` 文件是否存在
3. 查看后端日志是否有import错误

**解决方案:**
```bash
# 重启后端服务
cd server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 问题3: 系统提示词未生效

**检查API请求:**
```python
# 在 server/app/api/chat.py 中添加日志
print("System Prompt:", SYSTEM_PROMPT[:100])  # 打印前100字符
```

---

## 更新日志

**版本:** v1.1.0
**日期:** 2025-01-11

**新增功能:**
- ✅ AI角色定位系统提示词
- ✅ 新会话自动欢迎消息
- ✅ 场景化提示词配置(可扩展)
- ✅ 智能标题生成优化

**修改文件:**
- `server/app/core/prompts.py` (新建)
- `server/app/api/chat.py` (修改)
- `client/src/stores/chat.ts` (修改)

**兼容性:**
- 向后兼容,不影响已有会话
- 仅新创建的会话包含欢迎消息

---

## 最佳实践

### 用户使用建议

1. **明确需求** - 告诉AI具体的产品、场景、目标人群
2. **提供细节** - 产品卖点、使用场景、促销信息
3. **迭代优化** - 根据AI初稿反馈调整方向
4. **参考示例** - 可以提供类似案例让AI参考

### 开发者维护建议

1. **定期优化提示词** - 根据用户反馈调整系统提示词
2. **监控API使用** - 记录常见场景,优化场景提示词
3. **A/B测试** - 测试不同提示词的效果
4. **版本管理** - 提示词变更要做好版本记录

---

## 参考资料

- [DeepSeek API 文档](https://platform.deepseek.com/api-docs/)
- [提示词工程最佳实践](https://platform.openai.com/docs/guides/prompt-engineering)
- [营销文案写作技巧](https://www.copywriting-course.com/)
