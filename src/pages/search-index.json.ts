import { getCollection } from 'astro:content';
import catalog from '../data/catalog.json';
export async function GET(){
 const [posts,albums,moments]=await Promise.all([getCollection('posts'),getCollection('albums'),getCollection('moments')]);
 const plain=(body:string)=>body.replace(/<[^>]*>/g,' ').replace(/!\[[^\]]*\]\([^)]*\)/g,' ').replace(/[#*`>]/g,'');
 const entries=[
 ...posts.filter(p=>!p.data.draft).map(p=>({title:p.data.title,text:plain(p.body||''),url:`/posts/${p.id}/`,kind:'文章'})),
 ...albums.map(p=>({title:p.data.title,text:plain(p.body||''),url:`/music/albums/${p.id}/`,kind:'专辑'})),
 ...moments.filter(p=>p.body?.trim()).map(p=>({title:'日常 · '+new Date(p.data.pubDate).toISOString().slice(0,10),text:plain(p.body||''),url:`/moments/#${p.id}`,kind:'日常'})),
 ...(['books','films'] as const).flatMap(kind=>catalog[kind].map(p=>({title:p.title,text:[p.subtitle,p.note].filter(Boolean).join('\n'),url:`/${kind==='books'?'shelf':'films'}/${p.id}/`,kind:kind==='books'?'书籍':'影视'})))
 ];
 return Response.json(entries);
}
