import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanPostBody} from './clean-post-body.mjs';
test('只移除首行分类和末尾小红书日期链接',()=>{
 for(const url of ['https://www.xiaohongshu.com/discovery/item/123?source=share','http://xhslink.com/o/123','http://xhslink.cn/o/123 '])
  assert.equal(cleanPostBody(`\n#mind/connection \n\n正文。\n\n2026.11.3\n\n[小红书链接](${url})\n`),'正文。');
});
test('正文内的日期、普通链接、段落和Markdown不受影响',()=>{
 const body='## 一段记录\n\n2026.11.3\n\n这是正文中的日期。\n\n[阅读](https://example.com)\n\n![图](/image.png)';
 assert.equal(cleanPostBody(body),body);
 assert.equal(cleanPostBody('正文\n\n2026.11.3'),'正文\n\n2026.11.3');
 assert.equal(cleanPostBody('#mind/self\n\n正文'),'正文');
});
