# PyroWingSwap API 接口文档

## 基础信息
- **本地开发服务器**: `http://localhost:3000`
- **API 基础路径**: `http://localhost:3000/api`

## API 接口列表

### 1. 环境检查接口
**GET** `/api/check-env`

检查环境变量配置状态

```bash
curl -X GET http://localhost:3000/api/check-env
```

**响应示例**:
```json
{
  "success": true,
  "environment": {
    "supabaseUrl": true,
    "supabaseAnonKey": true,
    "supabaseServiceKey": true,
    "redisUrl": true,
    "redisToken": true,
    "sepoliaRpcUrl": true,
    "cronSecret": true,
    "factoryAddress": "0x7a8d0232d306fbd0aa24a67c8aa9a6db88ebc522",
    "routerAddress": "0xe6d9806164180eb95489800c4b6ff5972f10c533"
  },
  "missingVariables": [],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. 池子交易量接口
**GET** `/api/pool-volume/[poolId]`

获取指定池子的 24 小时交易量数据

```bash
# 替换 [poolId] 为实际的池子地址
curl -X GET http://localhost:3000/api/pool-volume/0x2c118062c46fb61fbf4458460c648388d22fdf87
```

**响应示例**:
```json
{
  "poolId": "0x2c118062c46fb61fbf4458460c648388d22fdf87",
  "volume24h_a": 1000.5,
  "volume24h_b": 2000.3,
  "timestamp": 1704067200000,
  "source": "cache"
}
```

### 3. 交易数据同步接口
**POST** `/api/sync-trades`

同步链上交易数据到数据库

```bash
curl -X POST http://localhost:3000/api/sync-trades
```

**响应示例**:
```json
{
  "success": true,
  "message": "Trade data synced successfully"
}
```

### 4. 缓存管理接口

#### 4.1 清除缓存
**POST** `/api/clear-cache`

清除所有交易量缓存数据

```bash
curl -X POST http://localhost:3000/api/clear-cache
```

**响应示例**:
```json
{
  "success": true,
  "message": "Cleared 3 cache entries",
  "clearedKeys": [
    "pool:0x2c118062c46fb61fbf4458460c648388d22fdf87:volume24h",
    "pool:0x3d118062c46fb61fbf4458460c648388d22fdf88:volume24h"
  ]
}
```

#### 4.2 查看缓存信息
**GET** `/api/clear-cache`

获取所有缓存键和数据

```bash
curl -X GET http://localhost:3000/api/clear-cache
```

**响应示例**:
```json
{
  "success": true,
  "cacheKeys": [
    "pool:0x2c118062c46fb61fbf4458460c648388d22fdf87:volume24h"
  ],
  "cacheData": [
    {
      "key": "pool:0x2c118062c46fb61fbf4458460c648388d22fdf87:volume24h",
      "data": "{\"volume24h_a\":1000.5,\"volume24h_b\":2000.3,\"timestamp\":1704067200000}",
      "isValid": true
    }
  ]
}
```

### 5. 管理员接口

#### 5.1 交易量统计
**GET** `/api/admin/volume-stats`

获取所有池子的交易量统计信息

```bash
curl -X GET http://localhost:3000/api/admin/volume-stats
```

**响应示例**:
```json
{
  "cache": {
    "totalCachedPools": 3,
    "cacheHitRate": 0.85,
    "oldestCache": "2024-01-01T00:00:00.000Z",
    "newestCache": "2024-01-01T01:00:00.000Z"
  },
  "pools": {
    "total": 3,
    "recent": 2,
    "totalVolume24h_a": 5000.5,
    "totalVolume24h_b": 8000.3
  },
  "poolsData": [
    {
      "id": "0x2c118062c46fb61fbf4458460c648388d22fdf87",
      "pair": "PW-FLF",
      "volume24h_a": 1000.5,
      "volume24h_b": 2000.3,
      "lastUpdated": "2024-01-01T01:00:00.000Z"
    }
  ],
  "timestamp": "2024-01-01T01:00:00.000Z"
}
```

### 6. 定时任务接口

#### 6.1 同步交易量
**POST** `/api/cron/sync-volumes`

定时同步交易量数据（需要 cron secret）

```bash
curl -X POST http://localhost:3000/api/cron/sync-volumes \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

### 7. 测试接口

#### 7.1 测试连接
**GET** `/api/test-connections`

测试各种服务的连接状态

```bash
curl -X GET http://localhost:3000/api/test-connections
```

#### 7.2 测试池子交易量
**GET** `/api/test-pool-volume`

测试池子交易量获取功能

```bash
curl -X GET http://localhost:3000/api/test-pool-volume
```

#### 7.3 调试 GraphQL
**GET** `/api/debug-graphql`

调试 GraphQL 查询

```bash
curl -X GET http://localhost:3000/api/debug-graphql
```

#### 7.4 调试 GraphQL Schema
**GET** `/api/debug-graphql-schema`

获取 GraphQL Schema 信息

```bash
curl -X GET http://localhost:3000/api/debug-graphql-schema
```

## 快速开始

### 使用 VSCode REST Client（推荐）
1. 打开 `debug/api-tests.http` 文件
2. 点击每个请求上方的 "Send Request" 按钮
3. 响应会在新标签页中显示

### 使用 curl 命令
```bash
# 环境检查
curl -X GET http://localhost:3000/api/check-env

# 查看缓存信息
curl -X GET http://localhost:3000/api/clear-cache

# 获取管理员统计
curl -X GET http://localhost:3000/api/admin/volume-stats
```

## VSCode REST Client 插件使用指南

### 安装插件
1. 在 VSCode 中打开扩展面板 (Ctrl+Shift+X)
2. 搜索 "REST Client" 并安装 `humao.rest-client`
3. 重启 VSCode

### 使用方法
1. 打开 `debug/api-tests.http` 或 `debug/quick-test.http` 文件
2. 确保开发服务器正在运行 (`bun run dev`)
3. 点击每个请求上方的 "Send Request" 按钮
4. 响应会在新标签页中显示

### 环境配置
项目已配置了开发和生产环境变量：
- **开发环境**: `http://localhost:3000/api`
- **生产环境**: `https://your-production-domain.com/api`

### 快捷键
- `Ctrl+Alt+R`: 发送请求
- `Ctrl+Alt+S`: 保存响应到文件
- `Ctrl+Alt+N`: 发送下一个请求

### 高级功能
- **变量支持**: 使用 `@variable = value` 定义变量
- **环境切换**: 在 VSCode 底部状态栏切换环境
- **响应保存**: 自动保存响应到文件
- **批量测试**: 使用 `---` 分隔多个请求

## 文件结构
```
debug/
├── api-tests.http          # 完整的 API 测试文件
├── quick-test.http         # 快速测试文件
├── README.md              # 使用说明
└── .vscode/
    └── settings.json      # REST Client 配置
```

## 注意事项

1. **启动服务器**: 确保先运行 `bun run dev` 启动开发服务器
2. **环境变量**: 确保所有必要的环境变量都已配置
3. **数据库连接**: 确保 Supabase 和 Redis 连接正常
4. **权限**: 某些管理员接口可能需要特殊权限
5. **Cron Secret**: 定时任务接口需要正确的 CRON_SECRET

## 错误处理

如果遇到错误，检查：
- 服务器是否正在运行
- 环境变量是否正确配置
- 数据库连接是否正常
- 网络连接是否正常
