// A small CommonJS LRU (least-recently-used) cache.

/**
 * A small CommonJS LRU (least-recently-used) cache.
 */
class LRUCache {
  /**
   * Creates an instance of LRUCache.
   * @param {number} capacity - The maximum number of items the cache can hold.
   * @throws {Error} If capacity is not a positive integer.
   */
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error('capacity must be a positive integer');
    }
    this.capacity = capacity;
    this.map = new Map();
  }

  /**
   * Retrieves an item from the cache.
   * @param {*} key - The key of the item to retrieve.
   * @returns {*} The value associated with the key, or undefined if not found.
   */
  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  /**
   * Adds or updates an item in the cache.
   * @param {*} key - The key of the item.
   * @param {*} value - The value of the item.
   */
  set(key, value) {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
    this.map.set(key, value);
  }

  /**
   * Returns the number of items currently in the cache.
   * @returns {number} The current size of the cache.
   */
  get size() {
    return this.map.size;
  }
}

module.exports = LRUCache;
