import assert from 'node:assert/strict';
import test from 'node:test';
import { grade } from '../dist/server/grade.js';

test('boundary evaluates the submitted rule at 17, 18 and 19', () => {
  assert.equal(grade('boundary', '{"op":"gte","threshold":18}').passed, true);
  assert.equal(grade('boundary', '{"op":"gt","threshold":18}').passed, false);
  assert.equal(grade('boundary', '{"op":"gte","threshold":17}').passed, false);
});

test('ordering preserves ties and requires exactly the three identifiers', () => {
  assert.equal(grade('ordering', '["A","C","B"]').passed, true);
  for (const value of ['["C","A","B"]', '["A","C","B","B"]', '{"ids":["A","C","B"]}']) {
    assert.equal(grade('ordering', value).passed, false);
  }
});

test('malformed JSON, null values and extra fields fail safely', () => {
  for (const value of ['{', 'null', 'true', '{"op":"constructor","threshold":18}',
    '{"op":"gte","threshold":18,"extra":true}', '{"op":"gte","threshold":"18"}']) {
    assert.equal(grade('boundary', value).passed, false);
  }
  assert.match(grade('ordering', '```json\n["A","C","B"]\n```').message, /valid JSON/);
});
