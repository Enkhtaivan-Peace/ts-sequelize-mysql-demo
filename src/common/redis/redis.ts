import { Redis } from 'ioredis'

export const redis = new Redis()

interface ISetCache {
  cacheKey: string;
  data: any;
  time?: number;
}

export const RedisCache = {
    getCachedData: async (cacheKey: string) => {
        const data = await redis.get(cacheKey)
        return data ? JSON.parse(data) : null
    },
    setCacheData: async ({ cacheKey, data, time = 3600 }: ISetCache) => {
        await redis.set(cacheKey, JSON.stringify(data), 'EX', time)
    },
}

export const CACHE_KEYS = {
    TODOS: 'todos',
}
