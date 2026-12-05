import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bodyOf } from './request-body.mjs';
test('Chinese and emoji survive every byte boundary', async () => {
  const value = {body:'中文书评🫧，hello'};
  const bytes = Buffer.from(JSON.stringify(value));
  for(let i=1;i<bytes.length;i++) {
    async function* chunks(){yield bytes.subarray(0,i);yield bytes.subarray(i)}
    assert.deepEqual(await bodyOf(chunks()),value);
  }
});
test('byte limit and malformed JSON fail without partial content', async()=>{
  async function* chunks(){yield Buffer.from('"中"')}
  await assert.rejects(bodyOf(chunks(),4),/过大/);
  await assert.rejects(bodyOf([Buffer.from('{')]),/格式/);
});
