# Debug 工具文件夹

这个文件夹包含了用于测试和调试 PyroWingSwap API 的所有工具。

## 文件说明

### API 测试文件
- **`api-tests.http`**: 完整的 API 测试文件，包含所有接口
- **`quick-test.http`**: 快速测试文件，包含最常用的 5 个接口

### VSCode 配置
- **`.vscode/settings.json`**: REST Client 插件配置

## 使用方法

### 使用 VSCode REST Client（推荐）
1. 安装 REST Client 插件
2. 打开 `api-tests.http` 或 `quick-test.http`
3. 点击 "Send Request" 按钮

### 使用 curl 命令
```bash
# 基础 URL
BASE_URL="http://localhost:3000/api"

# 1. 环境检查
curl -X GET "$BASE_URL/check-env"

# 2. 查看缓存信息
curl -X GET "$BASE_URL/clear-cache"

# 3. 获取管理员统计
curl -X GET "$BASE_URL/admin/volume-stats"

# 4. 获取池子交易量（替换为实际池子地址）
curl -X GET "$BASE_URL/pool-volume/0x2c118062c46fb61fbf4458460c648388d22fdf87"

# 5. 同步交易数据
curl -X POST "$BASE_URL/sync-trades"

# 6. 清除缓存
curl -X POST "$BASE_URL/clear-cache"

# 7. 测试连接
curl -X GET "$BASE_URL/test-connections"

# 8. 调试 GraphQL
curl -X GET "$BASE_URL/debug-graphql"
```

### 使用 jq 格式化输出
```bash
# 安装 jq (macOS)
brew install jq

# 格式化输出示例
curl -s -X GET "$BASE_URL/check-env" | jq '.'
curl -s -X GET "$BASE_URL/admin/volume-stats" | jq '.'
```

## 环境要求
- 开发服务器运行中 (`bun run dev`)
- 环境变量配置正确
- 数据库连接正常

## 故障排除

### 超时错误
如果遇到 `TimeoutError` 错误：
1. **检查网络连接**: 确保可以访问 Infura RPC
2. **检查环境变量**: 确保 `INFURA_RPC_URL` 配置正确
3. **重试机制**: 代码已添加重试逻辑，会自动重试 3 次
4. **增加超时时间**: 已配置 60 秒超时时间

### 常见错误
- **500 错误**: 检查环境变量和数据库连接
- **404 错误**: 确保服务器正在运行
- **超时错误**: 检查网络连接和 RPC 配置
