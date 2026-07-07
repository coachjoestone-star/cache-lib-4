const assert = require('assert');
const LRUCache = require('../index');

// Test basic functionality
const cache = new LRUCache(2);
cache.set('a', 1);
cache.set('b', 2);
assert.strictEqual(cache.get('a'), 1);
cache.set('c', 3); // evicts 'b' (least recently used)
assert.strictEqual(cache.get('b'), undefined);
assert.strictEqual(cache.get('c'), 3);
assert.strictEqual(cache.size, 2);

// Test updating an existing key
cache.set('a', 10);
assert.strictEqual(cache.get('a'), 10);
assert.strictEqual(cache.size, 2);

// Test invalid capacity
assert.throws(() => new LRUCache(0), /capacity must be a positive integer/);
assert.throws(() => new LRUCache(-1), /capacity must be a positive integer/);
assert.throws(() => new LRUCache(1.5), /capacity must be a positive integer/);

// Test eviction with updates
const cache2 = new LRUCache(2);
cache2.set('a', 1);
cache2.set('b', 2);
cache2.set('a', 3); // update 'a', makes it most recent
cache2.set('c', 4); // should evict 'b'
assert.strictEqual(cache2.get('a'), 3);
assert.strictEqual(cache2.get('b'), undefined);
assert.strictEqual(cache2.get('c'), 4);

console.log('all tests passed');
