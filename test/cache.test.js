const assert = require('assert');
const LRUCache = require('../index');

const cache = new LRUCache(2);
cache.set('a', 1);
cache.set('b', 2);
assert.strictEqual(cache.get('a'), 1);
cache.set('c', 3); // evicts 'b' (least recently used)
assert.strictEqual(cache.get('b'), undefined);
assert.strictEqual(cache.get('c'), 3);
assert.strictEqual(cache.size, 2);

console.log('all tests passed');
