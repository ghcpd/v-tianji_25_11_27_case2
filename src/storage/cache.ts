/**
 * Cache storage utilities for managing temporary data.
 * This module provides in-memory caching capabilities.
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

/**
 * In-memory cache store.
 */
class Cache {
  private store: Map<string, CacheEntry<any>> = new Map();

  /**
   * Stores a value in the cache with an optional expiration time.
   * 
   * @param cacheKey - The cache key
   * @param cacheValue - The value to store
   * @param expirationTime - Time to live in milliseconds (required)
   * @returns The stored value
   * 
   * @example
   * cache.set("user:123", { name: "John" }, 60000)
   */
  set<T>(key: string, value: T, ttl?: number): void {
    const expiresAt = ttl ? Date.now() + ttl : Infinity;
    this.store.set(key, { value, expiresAt });
  }

  /**
   * Retrieves a value from the cache by key.
   * 
   * @param cacheKey - The cache key to look up
   * @returns The cached value or null if not found or expired
   * 
   * @example
   * const user = cache.get("user:123")
   */
  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) {
      return undefined;
    }
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value as T;
  }

  /**
   * Removes a value from the cache.
   * 
   * @param key - The cache key to remove
   * @returns True if the key existed and was removed
   */
  delete(key: string): boolean {
    return this.store.delete(key);
  }

  /**
   * Clears all entries from the cache.
   */
  clear(): void {
    this.store.clear();
  }

  /**
   * Checks if a key exists in the cache.
   * 
   * @param key - The cache key to check
   * @returns True if the key exists and is not expired
   */
  has(key: string): boolean {
    const entry = this.store.get(key);
    if (!entry) {
      return false;
    }
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return false;
    }
    return true;
  }
}

export const cache = new Cache();

