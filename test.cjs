const assert = require('node:assert/strict');
const model = require('./model');
const first={id:'a',delta:2};
assert.equal(model([first,first,{id:'b',delta:-1}]),1);
assert.throws(()=>model([{}]));
