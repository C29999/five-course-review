"use strict";
const cp=require("node:child_process");
const fs=require("node:fs");
const path=require("node:path");
const base="https://wetoken.shop/api/v1";
const model=process.env.FCR_AI_MODEL||"deepseek-v4.1-flash";
const file=path.join(process.env.LOCALAPPDATA||__dirname,"FiveCourseReview","tutor.bin");
function protect(input){
 const code="Add-Type -AssemblyName System.Security; $p=Join-Path $env:LOCALAPPDATA 'FiveCourseReview\\tutor.bin'; "+
 (input?"[void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($p)); [IO.File]::WriteAllBytes($p,[Security.Cryptography.ProtectedData]::Protect([Text.Encoding]::UTF8.GetBytes([Console]::ReadLine()),$null,'CurrentUser'))":
 "[Console]::Write([Text.Encoding]::UTF8.GetString([Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($p),$null,'CurrentUser')))");
 const cmd=cp.spawnSync("powershell.exe",["-NoProfile","-NonInteractive","-Command",code],{windowsHide:true,input:input?input+"\n":undefined,timeout:8000});
 if(cmd.status!==0||cmd.stderr?.length)throw Error("config");
 return cmd.stdout.toString().trim();
}
let saved;
function getKey(){
 if(!saved)saved=process.env.FCR_AI_KEY||(fs.existsSync(file)?protect():"");
 return saved;
}
const instruction=require("../../tutor-rules.js");
async function ask(input,signal){
 const key=getKey();
 if(!key)throw Error("config");
 const res=await fetch(base+"/responses",{
   method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},
   signal:AbortSignal.any([signal,AbortSignal.timeout(65000)]),redirect:"error",
   body:JSON.stringify({model,input,instructions:instruction,store:false,stream:false,max_output_tokens:2000})
 });
 if(!res.ok){await res.body?.cancel();throw Error(String(res.status))}
 const type=res.headers.get("content-type")||"";
 const raw=await res.text();
 let answer="";
 if(type.includes("event-stream")||raw.startsWith("event:")){
   for(const line of raw.split(/\r?\n/)){
     if(!line.startsWith("data:"))continue;
     let d;
     try{d=JSON.parse(line.slice(5))}catch{continue}
     if(d.type==="response.output_text.delta")answer+=d.delta;
   }
 }else{
   const d=JSON.parse(raw);
   answer=d.output_text||d.output?.flatMap(v=>v.content||[]).filter(v=>v.type==="output_text").map(v=>v.text).join("\n");
 }
 if(!answer?.trim())throw Error("empty");
 return answer.replaceAll(key,"[已隐藏]").slice(0,9000);
}
function validInput(input){
 const text=s=>typeof s==="string"&&s.length<=11000&&s.trim().length>0;
 if(text(input))return true;
 if(!Array.isArray(input)||input.length!==1||input[0]?.role!=="user")return false;
 const parts=input[0].content;
 if(!Array.isArray(parts)||parts.length<2||parts.length>4||parts[0]?.type!=="input_text"||!text(parts[0].text))return false;
 return parts.slice(1).every(p=>p?.type==="input_image"&&typeof p.image_url==="string"&&
   p.image_url.length<=1600000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(p.image_url));
}
const recent=[];
let busy=0;
async function handle(req,res,send,pc,route){
 if(req.method!=="POST"||!/^application\/json\b/.test(req.headers["content-type"]||""))return send(res,400,"{}");
 let raw="",size=0;
 req.setEncoding("utf8");
 for await(const part of req){size+=part.length;if(size>(route==="/tutor/config"?12000:4900000))return send(res,413,"{}");raw+=part}
 let body;try{body=JSON.parse(raw)}catch{return send(res,400,"{}")}
 if(route==="/tutor/config"){
   if(!pc||!/^sk-[A-Za-z0-9_-]{20,200}$/.test(body?.key||""))return send(res,403,"{}");
   try{protect(body.key);saved=body.key;return send(res,200,"{}")}catch{return send(res,500,"{}")}
 }
 if(!validInput(body?.input))return send(res,400,"{}");
 // Only pass the supported fields through to the configured service.
 const input=typeof body.input==="string"?body.input:[{role:"user",content:body.input[0].content.map((p,i)=>
   i?{type:"input_image",image_url:p.image_url}:{type:"input_text",text:p.text})}];
 const now=Date.now();
 while(recent.length&&recent[0]<now-60000)recent.shift();
 if(busy>=3||recent.length>=12)return send(res,429,"{}");
 recent.push(now);busy++;
 const controller=new AbortController();
 res.once("close",()=>controller.abort());
 try{return send(res,200,JSON.stringify({answer:await ask(input,controller.signal)}))}
 catch(e){
   const status=Number(e.message);
   return send(res,status===401||status===403?502:status===429?429:503,
      JSON.stringify({error:status===401||status===403?"上游鉴权失败，请在电脑端更新密钥":e.message==="config"?"请在电脑端配置问答密钥":"问答暂不可用，请稍后重试"}));
 }finally{busy--}
}
module.exports={handle,ask};
