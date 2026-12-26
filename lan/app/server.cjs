"use strict";
const fs=require("node:fs"), path=require("node:path"), os=require("node:os"), http=require("node:http");
const crypto=require("node:crypto"),cp=require("node:child_process"), z=require("node:zlib");
const {checkedRecords,mergeAll,canonical,PROGRESS_KEY}=require("./records.cjs");
const root=path.dirname(__dirname);
const db=path.join(root,"data");
const state=path.join(db,"progress.json");
const tokenFile=path.join(db,"pair.key");
const port=Number(process.env.FCR_LAN_TEST_PORT || 18736);
const network=Object.entries(os.networkInterfaces()).flatMap(([name,list])=>list.map(e=>({...e,name})))
  .find(e=>e.family==="IPv4" && !e.internal && /^(WLAN|Wi-Fi|无线局域网)$/i.test(e.name) &&
    /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(e.address));
if(!network)throw Error("请先连接 Wi-Fi，再启动局域网同步。");
const addr=network.address;
const host="127.0.0.1";
const local="http://"+host+":"+port;
const mask=ip=>ip.split(".").reduce((r,n)=>(r<<8)+Number(n),0);
const sameLAN=ip=>(mask(ip)&mask(network.netmask))===(mask(addr)&mask(network.netmask));
function writeFile(file,contents){
  const tmp=file+"."+process.pid+".tmp";
  fs.writeFileSync(tmp,contents,{flush:true});
  fs.renameSync(tmp,file);
}
function load(file) {
  const s=JSON.parse(fs.readFileSync(file,"utf8"));
  const records=checkedRecords(s);
  if(!records[PROGRESS_KEY]||!Number.isSafeInteger(s.updatedAt))throw Error("进度文件损坏");
  return s;
}
let current=load(state);
if(!fs.existsSync(tokenFile))fs.writeFileSync(tokenFile,crypto.randomBytes(32).toString("base64url"),{flag:"wx"});
const token=fs.readFileSync(tokenFile,"utf8").trim();
if(!/^[\w-]{43}$/.test(token))throw Error("配对信息无效");
const baseUrl="http://"+addr+":"+port;
const template=fs.readFileSync(path.join(__dirname,"review.html"),"utf8");
const desktop=template.replace("/*LOCAL_AUTH*/","window.lanLocal="+JSON.stringify(token)+";");
const pages=[template,desktop].map(t=>z.gzipSync(t,{level:6}));
const headers={"Cache-Control":"no-store","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer",
  "X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; font-src data:; img-src blob: data: 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"};
function send(res,code,data,type="application/json; charset=utf-8",more={}){
  res.writeHead(code,{...headers,"Content-Type":type,...more});res.end(data);
}
function save(incoming) {
  const localRecords=checkedRecords(incoming);
  const records=mergeAll(localRecords,current.records,false);
  if(canonical(records)===canonical(current.records))return;
  checkedRecords({records});
  const next={updatedAt:Math.max(Date.now(),current.updatedAt+1),records};
  const prev=JSON.stringify(current);
  const day=path.join(db,"backup-"+new Date().toISOString().slice(0,10)+".json");
  if(!fs.existsSync(day))fs.writeFileSync(day,prev,{flag:"wx"});
  writeFile(path.join(db,"previous.json"),prev);
  writeFile(state,JSON.stringify(next));
  current=next;
}
async function handle(req,res) {
  const pc=req.socket.localAddress===host;
  const expected=pc?local:baseUrl;
  const ip=req.socket.remoteAddress;
  const tutorPath=req.url.split("?")[0];
  // Only this device's loopback bridge accepts the site origin. Never expose config or records cross-origin.
  if(pc&&ip===host&&"http://"+req.headers.host===local&&tutorPath==="/tutor"&&
     req.headers.origin==="https://c29999.github.io"){
    res.setHeader("Access-Control-Allow-Origin",req.headers.origin);
    res.setHeader("Vary","Origin");
    if(req.method==="OPTIONS"){
      res.setHeader("Access-Control-Allow-Methods","POST");
      res.setHeader("Access-Control-Allow-Headers","Content-Type,X-Review-Client");
      res.setHeader("Access-Control-Allow-Private-Network","true");
      return send(res,204);
    }
    if(req.headers["x-review-client"]!=="five-course")return send(res,403);
    return require("./tutor.cjs").handle(req,res,send,false,tutorPath);
  }
  if((pc?ip!==host:!sameLAN(ip))||"http://"+req.headers.host!==expected ||
     (req.headers.origin&&req.headers.origin!==expected))return send(res,403);
  const route=req.url.split("?")[0];
  if(req.method==="GET"&&route==="/")return send(res,200,pages[pc?1:0],"text/html; charset=utf-8",{"Content-Encoding":"gzip"});
  if(req.method==="GET"&&pc&&route==="/pair.png")return send(res,200,fs.readFileSync(path.join(root,"pair.png")),"image/png");
  if(req.method==="GET"&&pc&&route==="/health")return send(res,200,JSON.stringify({service:"review-lan",address:addr}));
  if(!["/progress","/stop","/tutor","/tutor/config"].includes(route))return send(res,404);
  if(req.headers.authorization!=="Bearer "+token)return send(res,401);
  if(route.startsWith("/tutor"))return require("./tutor.cjs").handle(req,res,send,pc,route);
  if(pc&&route==="/stop"&&req.method==="POST"){
    send(res,200,"{}");setTimeout(()=>process.exit(0),150);return;
  }
  if(route!=="/progress")return send(res,403);
  if(req.method==="POST") {
    if(!/^application\/json\b/.test(req.headers["content-type"]||""))return send(res,415);
    let size=0;const parts=[];
    for await(const part of req){size+=part.length;if(size>8000000)return send(res,413);parts.push(part);}
    try{save(JSON.parse(Buffer.concat(parts).toString("utf8")));}catch(e){return send(res,e.code?500:400);}
  }else if(req.method!=="GET")return send(res,405);
  if(req.method==="GET"&&req.headers["if-none-match"]==='"'+current.updatedAt+'"')return send(res,304);
  return send(res,200,z.gzipSync(JSON.stringify(current)),"application/json; charset=utf-8",{"Content-Encoding":"gzip","ETag":'"'+current.updatedAt+'"'});
}
async function start(){
  const servers=[];
  for(const ip of [host,addr]){
    const server=http.createServer({requestTimeout:15000,headersTimeout:10000},(req,res)=>handle(req,res).catch(()=>res.destroy()));
    await new Promise((resolve,reject)=>server.once("error",reject).listen(port,ip,resolve));
    servers.push(server);
  }
  const qr=cp.spawnSync("python",[path.join(__dirname,"pair.py")],{input:baseUrl+"/#lan="+token,windowsHide:true,timeout:15000});
  if(qr.status!==0)throw Error("二维码生成失败，请确认 Python 环境可用。");
  writeFile(path.join(root,"pair.png"),qr.stdout);
  writeFile(path.join(root,"电脑入口.html"),'<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url='+local+'/"><a href="'+local+'/">打开五科复习</a>');
  console.log("Ready",local,addr);
}
start().catch(err=>{fs.writeFileSync(path.join(db,"startup-error.txt"),err.message);console.error(err.message);process.exit(1)});
