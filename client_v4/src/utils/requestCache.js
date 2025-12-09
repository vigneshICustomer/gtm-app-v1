class RequestCache {
  constructor(maxSize = 50, ttl = 5 * 60 * 1000) { // 5 minutes TTL by default
    this.cache = new Map();
    this.maxSize = maxSize;
    this.ttl = ttl;
  }

  generateKey(params) {
    const { startRow, endRow, filterModel, sortModel, table_id } = params;
    return JSON.stringify({
      startRow,
      endRow,
      filterModel,
      sortModel,
      table_id
    });
  }

  set(key, value) {
    if (this.cache.size >= this.maxSize) {
      // Remove oldest entry
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, {
      value,
      timestamp: Date.now()
    });
  }

  get(key) {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const now = Date.now();
    if (now - entry.timestamp > this.ttl) {
      // Entry has expired
      this.cache.delete(key);
      return null;
    }

    return entry.value;
  }

  clear() {
    this.cache.clear();
  }

  // Clear expired entries
  cleanup() {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > this.ttl) {
        this.cache.delete(key);
      }
    }
  }
}

// Create a singleton instance
export const requestCache = new RequestCache();

// Run cleanup every minute
setInterval(() => requestCache.cleanup(), 60 * 1000);
