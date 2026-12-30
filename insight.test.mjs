import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Area retained by iteration',()=>{
  assert.equal(inspect([[1,1],[3,8]])[1][2],8/9);
  assert.match(inspect([[1,1]])[0][1],/0 empty/);
});
