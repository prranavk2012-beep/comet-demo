import { createClient } from 'redis';
import { logger } from '../utils/logger';

let redisClient: ReturnType<typeof createClient> | null = null;

export async function connectRedis(): Promise<void> {
  if (!process.env.REDIS_HOST) {
    logger.info('Redis not configured, skipping');
    return;
  }

  try {
    redisClient = createClient({
      socket: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379'),
      },
      password: process.env.REDIS_PASSWORD || undefined,
    });

    redisClient.on('error', (err) => logger.error('Redis Client Error', err));
    await redisClient.connect();
    logger.info('✅ Redis connected');
  } catch (error) {
    logger.warn('⚠️  Redis connection failed, caching will be disabled');
    redisClient = null;
  }
}

export function getRedisClient() {
  return redisClient;
}

export async function getCache(key: string): Promise<string | null> {
  if (!redisClient) return null;
  try {
    return await redisClient.get(key);
  } catch (error) {
    logger.error('Cache get error:', error);
    return null;
  }
}

export async function setCache(key: string, value: string, ttl?: number): Promise<void> {
  if (!redisClient) return;
  try {
    await redisClient.set(key, value, { EX: ttl || 3600 });
  } catch (error) {
    logger.error('Cache set error:', error);
  }
}

export async function deleteCache(key: string): Promise<void> {
  if (!redisClient) return;
  try {
    await redisClient.del(key);
  } catch (error) {
    logger.error('Cache delete error:', error);
  }
}

export async function deleteCachePattern(pattern: string): Promise<void> {
  if (!redisClient) return;
  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) {
      await redisClient.del(keys);
    }
  } catch (error) {
    logger.error('Cache pattern delete error:', error);
  }
}
