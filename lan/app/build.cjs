"use strict";
const fs=require('node:fs'),path=require('node:path');
const root=path.dirname(__dirname);
const get=n=>fs.readFileSync(path.resolve(root,"..",n),"utf8");
const dest=path.join(root,'data');
fs.mkdirSync(dest,{recursive:true});
const jsonFile=path.join(dest,'progress.json');
if(!fs.existsSync(jsonFile)){
  const start={updatedAt:Date.now(),records:{"learning-exam-progress-v2":"{}"}};
  fs.writeFileSync(jsonFile,JSON.stringify(start),{flag:"wx"});
}
const init='<style>#lan-block{position:fixed;inset:0;background:#f5f9f8;color:#173a36;display:grid;place-items:center;z-index:2147483647;padding:24px;text-align:center}#lan-block button{background:#0a6c58;color:#fff;border:0;border-radius:6px;padding:12px 16px}#lan-block h2{font-size:20px}#lan-block main{max-width:425px}#lan-pair{font-size:14px;color:#0a6c58;font-weight:600}#le-sync-status{font-variant-numeric:tabular-nums}</style><script>window.fcrLanMode=true;/*LOCAL_AUTH*/</script>';
let html=get("index.html").replace(/<head>/i,m=>m+init).replace(/<title>[^<]+<\/title>/,"<title>五科期末复习 · 局域网版</title>")
.replace(/<link rel="stylesheet" href="([a-z-]+\.css)[^"]*">/g,(_,name)=>'<style>'+get(name)+'</style>')
.replace(/<script src="([a-z0-9.-]+\.js)[^"]*"><\/script>/g,(_,name)=>{
 if(["sync-seed.js","tutor-data.js","tutor-access.js"].includes(name))return "";
 if(name==="comm-calc-data.js"){
   const folder=path.resolve(root,"..","calc-img");
   const images=Object.fromEntries(fs.readdirSync(folder).filter(n=>/^\d+-\d+\.webp$/.test(n))
     .map(n=>[n,"data:image/webp;base64,"+fs.readFileSync(path.join(folder,n)).toString("base64")]));
   return "<script>window.COMM_CALC_IMAGES="+JSON.stringify(images)+";"+get(name)+"</script>";
 }
 let js=name==="records-sync.js"?get(path.join(__dirname,"client.js")).replace("/*INCLUDE_MERGE*/",()=>get(path.join(__dirname,"records.cjs"))):get(name);
 if(name==="exam-drawer.js")js=js.replaceAll("同步云端记录","同步局域网").replaceAll("已同步 · ","局域网已同步 · ").replaceAll("云端","局域网");
 return '<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>';
})
.replace("复习记录保存在本机。已配对的设备共用一份加密进度。","局域网版 · 记录保存在电脑和当前设备。")
.replace('</body>',()=>`<script>window.addEventListener('load',async()=>{await window.ReviewCloudSync.ready;await new Promise(resolve=>setTimeout(resolve,0));if(location.hash==='#comm-calc')return;document.querySelector('nav button[data-n="2"]').click();await new Promise(resolve=>requestAnimationFrame(resolve));document.querySelector('#course2 .subnav [data-part="bank"]').click();requestAnimationFrame(()=>window.scrollTo(0,0))})</script></body>`);


if(html.includes("fcrSealedSeed")||html.includes("restful-api.dev")||html.includes("sync-seed.js")||!html.includes("设备配对码"))throw Error('bundle mismatch');
fs.writeFileSync(path.join(root,'app','review.html'),html);
