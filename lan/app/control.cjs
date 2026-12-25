const fs=require("node:fs"),cp=require("node:child_process"),path=require("node:path");
const base="http://127.0.0.1:18736";
const server=path.join(__dirname,"server.cjs");
const dir=path.join(__dirname,"../data");
async function online(){try{const r=await fetch(base+"/health",{signal:AbortSignal.timeout(1200)});return (await r.json()).service==="review-lan"}catch{return false}}
(async()=>{
 if(process.argv[2]==="stop"){
   if(!await online())return;
   const result=await fetch(base+"/stop",{method:"POST",headers:{Authorization:"Bearer "+fs.readFileSync(path.join(dir,"pair.key"),"utf8").trim()}});
   if(!result.ok)throw Error("停止失败");
   return;
 }
 if(!await online()){
   require("./build.cjs");
   fs.rmSync(path.join(dir,"startup-error.txt"),{force:true});
   cp.spawn(process.execPath,[server],{windowsHide:true,detached:true,stdio:"ignore",cwd:__dirname}).unref();
   for(let i=0;i<60;i++){
     await new Promise(r=>setTimeout(r,250));
     if(await online()&&fs.existsSync(path.join(dir,"../pair.png")))break;
   }
   if(!await online())throw Error("请检查电脑的 Wi-Fi 连接和端口 18736");
 }
 if(process.argv[2]!=="silent")cp.spawn("explorer.exe",[base+"/"],{windowsHide:true,detached:true,stdio:"ignore"}).unref();
})().catch(e=>{console.error(e.message);process.exitCode=1});
