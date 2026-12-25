(function(){
"use strict";
/*INCLUDE_MERGE*/
const SNAPSHOT_KEY="lan-first-local-copy";
const nativeSetItem=Storage.prototype.setItem,nativeGetItem=Storage.prototype.getItem;
  function localGet(key) {
    try { return nativeGetItem.call(localStorage, key); } catch (_) { return null; }
  }
  function localSet(key, value) {
    try { nativeSetItem.call(localStorage, key, value); } catch (_) {}
  }
  function collectRecords() {
    const records = {};
    try {
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (!key || !isTracked(key)) continue;
        const value = nativeGetItem.call(localStorage, key);
        if (value !== null) records[key] = value;
      }
    } catch (_) {}
    return records;
  }

  function applyRecords(records) {
    const before = collectRecords();
    if (canonical(before) === canonical(records)) return;
    if (Object.keys(before).length && !localGet(SNAPSHOT_KEY)) {
      localSet(SNAPSHOT_KEY, JSON.stringify({ updatedAt: Date.now(), records: before }));
    }
    try {
      for (const [key, value] of Object.entries(records)) {
        if (before[key] !== value) nativeSetItem.call(localStorage, key, value);
      }
    } catch (_) {
      throw new Error("本机存储空间不足，请导出备份");
    }
    window.dispatchEvent(new CustomEvent("review-records-merged"));
  }

let version=0,dirty=false,readyDone=false,running=null,pushTimer=0,lastError="",lastSynced=0,readyResolve;
const ready=new Promise(resolve=>readyResolve=resolve);
const supplied=new URLSearchParams(location.hash.slice(1)).get("lan");
const token=window.lanLocal || supplied || localGet("lan-auth");
if(supplied)history.replaceState(null,"",location.pathname);
const status=()=>({ready:readyDone,busy:!!running,shared:true,paired:!!token,lastError,lastSynced,dirty});
function notify(){window.dispatchEvent(new CustomEvent("review-sync-status",{detail:status()}))}
function schedule(){
 dirty=true;notify();
 clearTimeout(pushTimer);pushTimer=setTimeout(()=>run(),650);
}
function boot(){
 if(readyDone)return;readyDone=true;
 document.getElementById("lan-block")?.remove();readyResolve();
}
function blocked(){
 let el=document.getElementById("lan-block");
 if(!el){el=document.createElement("div");el.id="lan-block";document.body.append(el);}
 el.innerHTML='<main><h2>五科复习 · 局域网</h2><p></p><button>重新连接</button></main>';
 el.querySelector("p").textContent=lastError||"正在读取电脑上的进度…";
 el.querySelector("button").onclick=()=>run();
}
async function exchange(){
 if(!token)throw Error("请用手机相机扫描电脑上的局域网配对码");
 const before=collectRecords();
 const push=(dirty||!version)&&!!before[PROGRESS_KEY];
 const headers={Authorization:"Bearer "+token};
 const options={method:push?"POST":"GET",headers,cache:"no-store"};
 if(push){headers["Content-Type"]="application/json";options.body=JSON.stringify({records:before})}
 else if(version)headers["If-None-Match"]='"'+version+'"';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
 options.signal=controller.signal;
 try{
  const r=await fetch("/progress",options);
  if(r.status===401)throw Error("配对码已失效，请重新扫描电脑上的局域网码");
  if(r.status===304){lastError="";lastSynced=Date.now();return}
  if(!r.ok)throw Error("保存未完成，请重试（"+r.status+"）");
  const data=await r.json(), records=checkedRecords(data);
  if(!records[PROGRESS_KEY])throw Error("未取得完整记录");
  if(supplied)localSet("lan-auth",token);
  const local=collectRecords();
  const pending=canonical(before)!==canonical(local);
  applyRecords(pending?mergeAll(local,records,true):records);
  version=data.updatedAt;
  lastSynced=Date.now();lastError="";dirty=pending;
 }finally{clearTimeout(timer)}
}
function run(manual=false){
 if(running)return running;
 clearTimeout(pushTimer);
 running=exchange().catch(err=>{
 lastError=err.name==="AbortError"||err instanceof TypeError?"未连上电脑，检查同一 Wi-Fi 和电脑服务":err.message;
 }).finally(()=>{
 running=null;
 if(!lastError||localGet(PROGRESS_KEY))boot();else blocked();
 notify();if(!lastError&&dirty)schedule();
 });
 if(manual||dirty)notify();
 return running;
}
Storage.prototype.setItem=function(key,value){
 const name=String(key),prior=nativeGetItem.call(this,name);
 const result=nativeSetItem.call(this,name,value);
 if(this===window.localStorage && isTracked(name) && prior!==String(value))schedule();
 return result;
};
window.ReviewCloudSync={ready,getStatus:status,flush:run,
 previewMerge(records){return mergeAll(collectRecords(),checkedRecords({records}),true)},
 async syncNow(){await run(true);if(dirty&&!lastError)await run(true);if(lastError)throw Error(lastError);return status()},
 exportBackup(){const records=collectRecords();checkedRecords({records});return JSON.stringify({updatedAt:Date.now(),records},null,2)},
 importBackup(text){
 const imported=checkedRecords(parse(text,null));applyRecords(mergeAll(collectRecords(),imported,true));schedule();
 }};
window.addEventListener("online",()=>run());
window.addEventListener("storage",e=>{if(e.key===PROGRESS_KEY)window.dispatchEvent(new CustomEvent("review-records-merged"))});
document.addEventListener("visibilitychange",()=>{if(!document.hidden||dirty)run()});
if(document.body)blocked();
run();
setInterval(()=>{if(!document.hidden)run()},4000);
})();
