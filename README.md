# cache-lib-4

A small CommonJS LRU (least-recently-used) cache.

```js
const LRUCache = require('./index');
const cache = new LRUCache(2);
cache.set('a', 1);
```
