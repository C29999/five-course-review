(() => {
  "use strict";
  if(location.origin!=="https://c29999.github.io" || !location.pathname.startsWith("/five-course-review/"))return;
  const fromLink=new URLSearchParams(location.hash.slice(1)).get("coach");
  if(fromLink)history.replaceState(null,"",location.pathname+location.search);
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  let access=null,notice="";
  function store(action,value){
    return new Promise((resolve,reject)=>{
      const r=indexedDB.open("five-course-tutor",1);
      r.onupgradeneeded=()=>r.result.createObjectStore("keys");
      r.onerror=()=>reject(Error("storage"));
      r.onblocked=()=>reject(Error("storage"));
      r.onsuccess=()=>{
        const db=r.result;
        const tx=db.transaction("keys",action==="get"?"readonly":"readwrite");
        const keys=tx.objectStore("keys");
        const result=action==="put"?keys.put(value,"access"):keys[action]("access");
        tx.oncomplete=()=>{db.close();resolve(result.result)};
        tx.onabort=()=>{db.close();reject(Error("storage"))};
      };
    });
  }
  const box=bytes(window.studyTutorBox);
  const enc=new TextEncoder();
  const open=key=>crypto.subtle.decrypt({name:"AES-GCM",iv:box.slice(0,12),additionalData:enc.encode("five-course:study-tutor:1")},key,box.slice(12));
  const ready=(async()=>{
    try{
      if(fromLink){
        if(!/^[\w-]{43}$/.test(fromLink))throw Error("invalid");
        const key=await crypto.subtle.importKey("raw",bytes(fromLink.replace(/_/g,"/").replace(/-/g,"+")+"="),"AES-GCM",false,["decrypt"]);
        await open(key);
        access=key;
        try{await store("put",key)}catch{notice="浏览器未保留配对，仅本次可用"}
      }else{
        const saved=await store("get");
        if(saved){await open(saved);access=saved}
      }
    }catch{if(fromLink)notice="问答配对失败，请重新打开专用入口"}
  })();
  async function ask(input,signal){
    const token=new TextDecoder().decode(await open(access));
    const response=await fetch("https://wetoken.shop/api/v1/responses",{
      method:"POST",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",redirect:"error",signal,
      headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
      body:JSON.stringify({model:"deepseek-v4.1-flash",input,instructions:window.studyTutorRules,store:false,stream:false,max_output_tokens:2000})
    });
    if(!response.ok)throw Error(response.status===429?"请求较多，请稍后再试":"服务返回 "+response.status+"，请检查问答配对与额度");
    const raw=await response.text();
    let answer="";
    if(raw.trim().startsWith("{")){
      const d=JSON.parse(raw);
      answer=d.output_text||d.output?.flatMap(v=>v.content||[]).filter(v=>v.type==="output_text").map(v=>v.text).join("\n");
    }else{
      for(const line of raw.split(/\r?\n/)){
        if(!line.startsWith("data:"))continue;
        let d;try{d=JSON.parse(line.slice(5))}catch{continue}
        if(d.type==="response.output_text.delta")answer+=d.delta;
      }
    }
    if(!answer?.trim())throw Error("模型没有返回正文，请重试");
    return answer.replaceAll(token,"[已隐藏]").slice(0,10000);
  }
  window.StudyAccess={ready,ask,fromLink:!!fromLink,paired:()=>!!access,notice:()=>notice,
    async disconnect(){await store("delete");access=null;notice=""}};
})();
