class LRUCache {
  constructor(capacity = 5) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key) {
    if (!this.cache.has(key)) {
      return null;
    }
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }
  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    if (this.cache.size >= this.capacity) {
      const oldKeys = this.cache.keys().next().value;
      this.cache.delete(oldKeys);
    }
    this.cache.set(key, value);
  }
}

export default LRUCache;
