import { NextRequest, NextResponse } from 'next/server'
import { getCachedVolumeData } from '@/lib/services/volume-cache'
import { getPoolVolume24h } from '@/lib/services/graphql-service'

const pools = {
  '0x18FB67eDCf8c0ED21fD11E4FCdCaE23ab429EE6D': {
    name: 'PW/FLF',
    tokenA: 'PW',
    tokenB: 'FLF'
  },
  '0x2C118062c46fb61FBF4458460C648388d22fdf87': {
    name: 'PW/DDL',
    tokenA: 'PW',
    tokenB: 'DDL'
  },
  '0x0000000000000000000000000000000000000000': {
    name: 'FLF/DDL',
    tokenA: 'FLF',
    tokenB: 'DDL'
  }
}

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ poolId: string }> }
) {
  try {
    const { poolId } = await params
    
    if (!poolId) {
      return NextResponse.json(
        { error: 'Pool ID is required' },
        { status: 400 }
      )
    }

    // First try to get from Redis cache
    // 首先尝试从Redis缓存获取
    const cachedData = await getCachedVolumeData(poolId)
    
    if (cachedData) {
      const poolInfo = pools[poolId as keyof typeof pools]
      return NextResponse.json({
        poolId,
        poolName: poolInfo?.name || 'Unknown',
        tokenA: poolInfo?.tokenA || 'Unknown',
        tokenB: poolInfo?.tokenB || 'Unknown',
        volume24h_a: cachedData.volume24h_a,
        volume24h_b: cachedData.volume24h_b,
        timestamp: cachedData.timestamp,
        source: 'cache'
      })
    }

    // If cache miss, try to get from GraphQL/database
    // 如果缓存未命中，尝试从GraphQL/数据库获取
    const poolData = await getPoolVolume24h(poolId)
    
    if (poolData && pools[poolId as keyof typeof pools]) {
      const poolInfo = pools[poolId as keyof typeof pools]
      return NextResponse.json({
        poolId,
        poolName: poolInfo.name,
        tokenA: poolInfo.tokenA,
        tokenB: poolInfo.tokenB,
        volume24h_a: parseFloat(poolData.volume_24h_a),
        volume24h_b: parseFloat(poolData.volume_24h_b),
        timestamp: new Date(poolData.last_updated).getTime(),
        source: 'database'
      })
    }

    // If no data found, return zero volume
    // 如果没有找到数据，返回零交易量
    const poolInfo = pools[poolId as keyof typeof pools]
    return NextResponse.json({
      poolId,
      poolName: poolInfo?.name || 'Unknown',
      tokenA: poolInfo?.tokenA || 'Unknown',
      tokenB: poolInfo?.tokenB || 'Unknown',
      volume24h_a: 0,
      volume24h_b: 0,
      timestamp: Date.now(),
      source: 'default'
    })

  } catch (error) {
    console.error('Error getting pool volume:', error)
    return NextResponse.json(
      { error: 'Failed to get pool volume' },
      { status: 500 }
    )
  }
}
