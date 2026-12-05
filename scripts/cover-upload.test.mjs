import {test}from 'node:test';import assert from 'node:assert/strict';
import {cleanEntry}from './content-manager.mjs';
import catalog from '../src/data/catalog.json'with{type:'json'};
 test('book and film covers accept existing paths and uploaded media, never arbitrary file paths',()=>{
 for(const kind of ['books','films']){
  const entry={...catalog[kind][0],cover:'/personal-media/'+ 'a'.repeat(64)+'.webp'};
  assert.equal(cleanEntry(kind,entry).cover,entry.cover);
  assert.throws(()=>cleanEntry(kind,{...entry,cover:'/etc/passwd'}),/网址/);
  assert.throws(()=>cleanEntry(kind,{...entry,cover:'javascript:alert(1)'}),/公开网页/);
 }
 });
