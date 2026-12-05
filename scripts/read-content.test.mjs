import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readContent}from './read-content.mjs';
import {readDashboard}from './content-manager.mjs';
import {mkdtemp,rm}from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
 test('transient provider errors retry but permanent errors do not',async()=>{
 let calls=0;assert.equal(await readContent('fixture','utf8',async()=>{if(++calls<3)throw Object.assign(Error(),{errno:-11});return '正文'}),'正文');assert.equal(calls,3);
 calls=0;await assert.rejects(readContent('fixture','utf8',async()=>{calls++;throw Object.assign(Error('bad'),{code:'EACCES'})}),/bad/);assert.equal(calls,1);
 });
 test('unavailable dashboard groups are explicit, strict reads still reject',async()=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'jianji-read-'));try{const data=await readDashboard(root,{tolerant:true});assert(data.errors.posts);assert(data.errors.books);assert.deepEqual(data.books,[]);await assert.rejects(readDashboard(root));}finally{await rm(root,{recursive:true,force:true})}
 });
