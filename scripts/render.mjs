// Renders banner.html to PNG frames with headless Chrome.
// node scripts/render.mjs <outDir> [fps] [t1,t2,...]   (times = stills only)
import {spawn} from "node:child_process";import http from "node:http";import fs from "node:fs";import path from "node:path";import os from "node:os";
const [out,fps="20",times]=process.argv.slice(2),dir=import.meta.dirname;fs.mkdirSync(out,{recursive:true});
const chrome=process.env.CHROME||"C:/Program Files/Google/Chrome/Application/chrome.exe";
const srv=http.createServer((q,r)=>{const f=path.join(dir,path.basename(q.url));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":f.endsWith("html")?"text/html":f.endsWith("svg")?"image/svg+xml":"application/json"});r.end(fs.readFileSync(f))}).listen(0,"127.0.0.1");
await new Promise(r=>srv.on("listening",r));
const prof=fs.mkdtempSync(path.join(os.tmpdir(),"banner-"));
const p=spawn(chrome,["--headless=new","--remote-debugging-port=0","--user-data-dir="+prof,"--window-size=1200,430","--hide-scrollbars","--force-device-scale-factor=1","about:blank"]);
const port=await new Promise(r=>{let s="";p.stderr.on("data",d=>{s+=d;const m=s.match(/ws:\/\/127\.0\.0\.1:(\d+)/);if(m)r(m[1])})});
const tab=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type=="page");
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const w={};ws.onmessage=m=>{const d=JSON.parse(m.data);w[d.id]?.(d)};
const c=(method,params={})=>new Promise((ok,no)=>{const i=++id;w[i]=d=>d.error||d.result.exceptionDetails?no(new Error(JSON.stringify(d))):ok(d.result);ws.send(JSON.stringify({id:i,method,params}))});
const ev=x=>c("Runtime.evaluate",{expression:x,awaitPromise:true,returnByValue:true}).then(r=>r.result.value);
await c("Emulation.setDeviceMetricsOverride",{width:1200,height:430,deviceScaleFactor:1,mobile:false});
await c("Page.navigate",{url:`http://127.0.0.1:${srv.address().port}/banner.html`});
for(let i=0;i<100&&!(await ev("!!window.ready").catch(()=>0));i++)await new Promise(r=>setTimeout(r,100));
await ev("window.ready");const total=await ev("TOTAL");
const ts=times?times.split(",").map(Number):Array.from({length:Math.round(total*fps)},(_,i)=>i/fps);
for(let i=0;i<ts.length;i++){await ev(`seek(${ts[i]})`);const s=await c("Page.captureScreenshot",{format:"png"});fs.writeFileSync(path.join(out,String(i).padStart(4,"0")+".png"),Buffer.from(s.data,"base64"))}
console.log(ts.length+" frames");ws.close();p.kill();srv.close();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true})}catch{}process.exit()},800);
