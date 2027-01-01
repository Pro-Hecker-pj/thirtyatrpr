// Draws the places behind the WhatsApp stickers, cut out of the campus, with their words: public/stickers/*.webp and list.json.
// Run it after changing a sticker in build/stickers.js or what one of these places looks like:  node build/stickers_bake.mjs  [ids]
import {spawn} from 'child_process';import fs from 'fs';import path from 'path';import http from 'http';
const root=decodeURI(path.dirname(path.dirname(new URL(import.meta.url).pathname))),only=process.argv.slice(2),PORT=8753;
const kind={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',ttf:'font/ttf',webp:'image/webp'};
const srv=http.createServer((q,r)=>{const f=root+decodeURI(q.url.split('?')[0]);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':kind[f.split('.').pop()]||'text/plain'});r.end(b)}})}).listen(PORT,'127.0.0.1');
const ids=[...fs.readFileSync(root+'/build/stickers.js','utf8').matchAll(/\{id:'([a-z-]+)',emo/g)].map(m=>m[1]).filter(i=>!only.length||only.includes(i)),out=root+'/public/stickers';fs.mkdirSync(out,{recursive:true});
const nap=t=>new Promise(r=>setTimeout(r,t));const boxes={};
async function work(list,port){
  const dir=root+'/build/launch/chrome-'+port;const p=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','about:blank'],{stdio:'ignore'});
  let ws,id=0;const wait={};for(let i=0;i<80&&!ws;i++){try{const t=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');if(t)ws=new WebSocket(t.webSocketDebuggerUrl)}catch{}await nap(150)}
  if(ws.readyState!==1)await new Promise(r=>ws.onopen=r);const cmd=(m,q={})=>new Promise(r=>{wait[++id]=r;ws.send(JSON.stringify({id,method:m,params:q}))});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){wait[m.id]?.(m);delete wait[m.id]}};
  await cmd('Page.enable');await cmd('Page.navigate',{url:`http://127.0.0.1:${PORT}/build/stickers_bake.html`});await nap(900);
  for(const i of list){const r=await cmd('Runtime.evaluate',{expression:`(async()=>{await ready;var b=bake(STICKERS.LIST.find(s=>s.id==='${i}'));return {box:b.box,back:b.back.toDataURL('image/webp',.88),top:b.top.toDataURL('image/webp',.9)}})()`,awaitPromise:true,returnByValue:true}),o=r.result?.result?.value;
    if(!o||!o.back){console.log(i,JSON.stringify(r.result?.exceptionDetails||r).slice(0,900));process.exitCode=1;continue}boxes[i]=o.box;fs.writeFileSync(`${out}/${i}.webp`,Buffer.from(o.back.split(',')[1],'base64'));fs.writeFileSync(`${out}/${i}-top.webp`,Buffer.from(o.top.split(',')[1],'base64'))}
  p.kill('SIGKILL');await nap(300);fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200})}
const n=Math.min(4,ids.length);await Promise.all([...Array(n)].map((_,k)=>work(ids.filter((_,i)=>i%n===k),9410+k)));
const f=out+'/list.json',old=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};fs.writeFileSync(f,JSON.stringify({...old,...boxes,v:(old.v||0)+1}));console.log(Object.keys(boxes).length,'places, set',(old.v||0)+1);srv.close();process.exit();
