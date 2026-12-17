// Fails if any visible text renders at x<16 at 1440px on any sitemap route or 404.
// Serve the repo PARENT so pages live under /previews/, e.g. BASE=http://localhost:8124/previews/ node standard-site-build/check_edges.js
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const urls=[];
for(const s of ['standard-site-previews/jt-burke-roofing','standard-site-previews/elite-heating-air','standard-site-previews/first-choice-lawn-tree']){const x=fs.readFileSync(require('path').join(__dirname,'..',s)+'/sitemap.xml','utf8');for(const m of x.matchAll(/<loc>[^<]*?previews\/([^<]*)<\/loc>/g))urls.push(m[1]);urls.push(s+'/404.html')}
const p=await b.newPage({viewport:{width:1440,height:900}});let bad=0;
for(const u of urls){await p.goto((process.env.BASE||'http://localhost:8124/previews/')+u,{waitUntil:'networkidle'});
const r=await p.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.textContent.trim())continue;const e=n.parentElement;if(e.closest('[hidden],[aria-hidden=true],.skip,.f-skip,script,style'))continue;const cs=getComputedStyle(e);if(cs.visibility=='hidden'||cs.display=='none')continue;const rg=document.createRange();rg.selectNodeContents(n);for(const q of rg.getClientRects()){if(q.width&&q.left<16){out.push(e.tagName+'.'+e.className+' "'+n.textContent.trim().slice(0,50)+'" x='+Math.round(q.left));break}}}return out});
if(r.length){bad++;console.log(u,r.slice(0,5))}}
console.log('edge bad',bad,'of',urls.length);process.exitCode=bad?1:0;await b.close()})()
