(() => {
  "use strict";
  const I=window.studyIcons;
  const local=!!window.fcrLanMode,pc=local&&!!window.lanLocal;
  const access=window.StudyAccess;
  const V=window.TutorView;
  const launcher=document.createElement("button");
  launcher.type="button";launcher.id="st-ask";
  launcher.innerHTML=I["messages-square"]+"<span>AI 问答</span>";
  launcher.title="AI 问答";launcher.setAttribute("aria-label","AI 问答");
  launcher.setAttribute("aria-controls","st-ai");
  const side=document.createElement("aside");
  side.id="st-ai";side.hidden=true;side.setAttribute("aria-label","五科复习助教");
  const button=(id,icon,title)=>'<button type="button" id="ai-'+id+'" title="'+title+'" aria-label="'+title+'">'+I[icon]+'</button>';
  side.innerHTML=`
    <div class="ai-top">
      <div class="ai-brand">${I["sparkles"]}</div>
      <div class="ai-name"><strong>复习助教</strong><small id="ai-state">AI 问答</small></div>
      ${button("clear","square-pen","新对话")}${button("settings","settings-2","问答设置")}
      ${button("wide","maximize-2","展开阅读")}${button("close","x","关闭问答")}
    </div>
    <div id="ai-settings-panel" hidden>
      <small id="ai-offline-info" hidden>题库讲解 · 五科资料</small><p>服务提供方　wetoken.shop</p><p>模型　deepseek-v4.1-flash</p>
      ${pc?'<form id="ai-config"><input aria-label="新密钥" type="password" autocomplete="off" placeholder="更新本机密钥"><button>保存</button></form>':""}
      <button type="button" id="ai-disconnect" hidden>退出本机问答授权</button>
      <a id="ai-local" href="http://127.0.0.1:18736/?tutor=1" target="_blank" rel="noopener noreferrer" hidden>在电脑本机打开 AI 问答</a>
    </div>
    <div id="ai-chat" role="log" aria-live="polite"></div>
    <div id="ai-quick"></div>
    <div id="ai-hint" role="status"></div>
    <div class="ai-compose">
    <div class="ai-scopes" hidden role="group" aria-label="提问范围">
      <button type="button" data-scope="site" aria-pressed="true">${I.network}全站检索</button>
      <button type="button" data-scope="page" aria-pressed="false">${I["book-open"]}当前内容</button>
      <button type="button" data-scope="plain" aria-pressed="false">仅提问</button>
    </div>
    <div id="ai-context">
      <details id="ai-quote"><summary><span></span>${I["chevron-down"]}</summary><div></div></details>
      ${button("drop","x","移除当前引用")}
    </div>
    <form id="ai-form">
      <input id="ai-files" type="file" accept="image/*" multiple hidden>
      <div id="ai-attachments" hidden></div>
      <textarea rows="2" maxlength="1800" placeholder="问这道题、公式或其他课程…" aria-label="提问"></textarea>
      <div class="ai-bottom">${button("attach","image","添加图片")}<button type="button" id="ai-scope" aria-expanded="false" aria-label="提问范围">${I.network}全站检索${I["chevron-down"]}</button><small>wetoken.shop</small><button id="ai-send" aria-label="发送" title="发送">${I["arrow-up"]}</button></div>
    </form></div>`;
  document.body.append(launcher,side);
  const mobile=matchMedia("(max-width:700px)");
  function place(){if(mobile.matches)document.getElementById("print").after(launcher);else document.body.append(launcher)}
  mobile.addEventListener("change",place);place();
  const $=s=>side.querySelector(s),input=$("textarea"),log=$("#ai-chat"),hint=$("#ai-hint"),send=$("#ai-send");
  const panel=$("#ai-settings-panel"),context=$("#ai-context"),quote=$("#ai-quote");
  let pending=null,history=[],scope="site",focus=null,removed=false,cycle=0;
  V.sizePanel(side,$("#ai-wide"),mobile);
  const toggleScope=on=>{$(".ai-scopes").hidden=!on;$("#ai-scope").setAttribute("aria-expanded",String(on))};
  $("#ai-scope").onclick=()=>toggleScope($(".ai-scopes").hidden);
  document.addEventListener("pointerdown",e=>{if(!e.target.closest(".ai-scopes,#ai-scope"))toggleScope(false)});
  const handheld=()=>/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  let unavailable=false;
  const useBank=()=>!access?.paired()&&!local&&(handheld()||unavailable);
  const picker=$("#ai-files"),tray=$("#ai-attachments"),attach=$("#ai-attach");
  const bankNotice="当前是题库讲解，无法识图。请使用已授权的个人问答或局域网版。";
  let images=[],processing=false;
  function thumbnail(src,index){
    const img=document.createElement("img");
    img.src=src;img.className="ai-image";img.alt="题图 "+(index+1);
    img.tabIndex=0;
    img.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();V.zoom(img)}};
    return img;
  }
  function previews(){
    tray.replaceChildren();
    tray.hidden=!images.length;
    attach.disabled=processing||!!pending||images.length>=3;
    send.disabled=processing;
    images.forEach((src,i)=>{
      const box=document.createElement("div"),img=thumbnail(src,i),remove=document.createElement("button");
      img.onclick=()=>V.zoom(img);
      remove.type="button";remove.title="移除题图 "+(i+1);remove.setAttribute("aria-label",remove.title);
      remove.innerHTML=I.x;
      remove.onclick=()=>{images.splice(i,1);hint.textContent="";previews()};
      box.append(img,remove);tray.append(box);
    });
  }
  async function compress(file){
    if(!/^image\/(?:png|jpeg|webp|gif|avif|heic|heif|bmp)$/i.test(file.type))throw Error("请选择照片或截图。");
    if(file.size>20*1024*1024)throw Error("单张图片不能超过 20 MB。");
    const url=URL.createObjectURL(file),img=new Image();
    try{
      img.src=url;
      await img.decode();
      const c=document.createElement("canvas");
      let scale=Math.min(1,2048/Math.max(img.naturalWidth,img.naturalHeight));
      for(let i=0;i<6;i++){
        c.width=Math.max(1,Math.round(img.naturalWidth*scale));
        c.height=Math.max(1,Math.round(img.naturalHeight*scale));
        const ctx=c.getContext("2d");
        ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);
        ctx.drawImage(img,0,0,c.width,c.height);
        const data=c.toDataURL("image/jpeg",.9);
        if(data.startsWith("data:image/jpeg;base64,/9j/")&&data.length<=1600000)return data;
        scale*=.8;
      }
    }catch{}finally{URL.revokeObjectURL(url)}
    throw Error("无法读取图片，请换用 JPG 或 PNG 截图。");
  }
  async function addFiles(files){
    if(pending||processing||!files.length)return;
    const id=cycle;
    const warnings=[];
    processing=true;previews();hint.textContent="正在处理图片…";
    for(const file of files){
      if(images.length>=3){warnings.push("一次最多 3 张。");break}
      try{
        const src=await compress(file);
        if(id!==cycle)return;
        images.push(src);
      }catch(err){warnings.push(err.message)}
      if(id!==cycle)return;
    }
    processing=false;previews();
    hint.textContent=warnings[0]||(useBank()?bankNotice:"");
  }
  attach.onclick=()=>picker.click();
  picker.onchange=()=>{const files=Array.from(picker.files);picker.value="";addFiles(files)};
  side.addEventListener("paste",e=>{
    const files=Array.from(e.clipboardData?.files||[]);
    if(files.length&&!panel.contains(e.target)){e.preventDefault();addFiles(files)}
  });
  side.addEventListener("dragover",e=>{if(e.dataTransfer.types.includes("Files"))e.preventDefault()});
  side.addEventListener("drop",e=>{
    if(!e.dataTransfer.files.length)return;
    e.preventDefault();addFiles(Array.from(e.dataTransfer.files));
  });
  function status(){
    const paired=access?.paired();
    $("#ai-state").textContent=paired?"在线 · 个人问答":local?"在线 · 局域网":useBank()?"题库讲解":"电脑问答";
    $(".ai-bottom small").textContent=useBank()?"本机题库":"wetoken.shop";
    $("#ai-disconnect").hidden=!paired;
    $("#ai-local").hidden=local||paired||handheld();
    $("#ai-settings-panel").querySelectorAll("p").forEach(n=>n.hidden=useBank());
    $("#ai-offline-info").hidden=!useBank();
  }
  function welcome(){
    log.innerHTML='<div class="ai-intro">'+I["sparkles"]+'<strong>想弄懂哪一步？</strong></div>';
    const quick=$("#ai-quick");quick.replaceChildren();
    for(const [text,prompt] of [["分步讲解","结合当前题目，分步骤讲解。请把公式写完整，标明单位。"],["梳理考点","梳理当前内容和其他章节的关联考点，按重要性排序。"],["出一道同类题","照当前考点出一道换数据的同类题，先不给答案。"]]){
      const b=document.createElement("button");b.type="button";b.innerHTML=I[["book-open","network","square-pen"][quick.childElementCount]];b.append(text);b.onclick=()=>{input.value=prompt;input.focus()};quick.append(b);
    }
  }
  function syncQuote(force=false){
    if(scope==="plain"||removed||side.hidden){context.hidden=true;return}
    const selected=StudyContext.capture();
    if(!force&&selected?.title===focus?.title&&selected?.text===focus?.text)return;
    focus=selected;
    context.hidden=!focus;
    quote.open=false;
    quote.querySelector("span").textContent=focus?.title||"";
    quote.querySelector("div").textContent=focus?.text?.slice(0,2100)||"";
  }
  function open(on){
    side.hidden=!on;launcher.hidden=on;launcher.setAttribute("aria-expanded",String(on));
    document.body.classList.toggle("study-side",on);
    if(on){
      syncQuote(true);status();
      if(!mobile.matches)input.focus({preventScroll:true});
    }else{
      panel.hidden=true;$("#ai-config")?.reset();
      launcher.focus({preventScroll:true});
    }
  }
  launcher.onclick=()=>open(true);
  $("#ai-close").onclick=()=>open(false);
  $("#ai-wide").onclick=e=>{
    const wide=side.classList.toggle("ai-expanded");
    const b=e.currentTarget;b.innerHTML=I[wide?"minimize-2":"maximize-2"];
    b.title=wide?"还原侧栏":"展开阅读";b.setAttribute("aria-label",b.title);
  };
  $("#ai-settings").onclick=()=>{panel.hidden=!panel.hidden;$("#ai-config")?.reset()};
  $("#ai-drop").onclick=()=>{removed=true;focus=null;context.hidden=true};
  $("#ai-clear").onclick=()=>{
    cycle++;pending?.abort();pending=null;history=[];input.value="";hint.textContent="";
    images=[];processing=false;previews();running(false);welcome();removed=false;syncQuote(true);
  };
  $("#ai-disconnect").onclick=async()=>{
    try{await access.disconnect();status();hint.textContent="已退出本机问答授权"}catch{hint.textContent="无法清除本机配对，请检查浏览器存储"}
  };
  const scopes=side.querySelectorAll("[data-scope]");
  for(const b of scopes)b.onclick=()=>{
    scope=b.dataset.scope;
    $("#ai-scope").innerHTML=b.innerHTML+I["chevron-down"];
    toggleScope(false);
    for(const t of scopes)t.setAttribute("aria-pressed",String(t===b));
    removed=false;focus=null;syncQuote(true);
  };
  let timer;
  function delayedRefresh(){
    if(side.hidden||removed||scope==="plain"||focus?.tag==="选段")return;
    clearTimeout(timer);timer=setTimeout(()=>syncQuote(),170);
  }
  for(const name of ["click","change","toggle"])document.addEventListener(name,e=>{
    if(!side.contains(e.target)&&!launcher.contains(e.target)){
      if(name==="click")focus=null;
      delayedRefresh();
    }
  },true);
  window.addEventListener("scroll",delayedRefresh,{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!side.hidden)open(false)});
  $("#ai-local").onclick=e=>{
    const dest=new URL("http://127.0.0.1:18736/?tutor=1");
    if(focus?.el?.dataset.qid&&focus.el.getClientRects().length){
      dest.searchParams.set("calc","long");dest.searchParams.set("question",focus.el.dataset.qid);dest.hash="comm-calc";
    }
    e.currentTarget.href=dest.href;
  };
  function headers(){
    const h={"Content-Type":"application/json"};
    if(local)h.Authorization="Bearer "+(window.lanLocal||localStorage.getItem("lan-auth")||"");
    else h["X-Review-Client"]="five-course";
    return h;
  }
  if(pc)$("#ai-config").onsubmit=async e=>{
    e.preventDefault();const form=e.currentTarget,key=form.querySelector("input").value.trim();
    form.reset();panel.hidden=true;
    try{
      const r=await fetch("/tutor/config",{method:"POST",headers:headers(),body:JSON.stringify({key})});
      hint.textContent=r.ok?"已更新本机密钥":"保存失败，请检查密钥";
    }catch{hint.textContent="本机服务暂不可用"}
  };
  function message(role,text,sources=[],question="",qid="",guide=null,pictures=[]){
    log.querySelector(".ai-intro")?.remove();
    const row=document.createElement("div");row.className="ai-item ai-"+role;
    if(role==="me"){
      row.textContent=text;
      if(pictures.length){
        const gallery=document.createElement("div");gallery.className="ai-gallery";
        pictures.forEach((src,i)=>gallery.append(thumbnail(src,i)));
        row.append(gallery);
      }
    }
    else{
      const body=document.createElement("div");body.className="ai-body";
      const mark=document.createElement("div");mark.className="ai-author";mark.innerHTML=guide?I["book-open"]+"题库讲解":I.sparkles+"复习助教";row.append(mark);
      V.format(body,text);row.append(body);V.graphic(row,guide?guide.qid:qid,text,question,guide?.seq);
      const foot=document.createElement("div");foot.className="ai-foot";
      const details=document.createElement("details");
      if(sources.length){
        const title=document.createElement("summary");
        title.textContent="参考资料 · "+sources.length;details.append(title);
        for(const s of sources){
          const d=document.createElement("details"),h=document.createElement("summary"),p=document.createElement("div");p.className="ai-source";
          h.textContent="["+s.id+"] "+s.来源;V.format(p,s.材料);
          d.append(h,p);details.append(d);
        }
      }
      const copy=document.createElement("button");copy.type="button";copy.title="复制回答";
      copy.innerHTML=I.copy;copy.setAttribute("aria-label",copy.title);
      copy.onclick=()=>V.copyText(text,body,copy);
      const retry=document.createElement("button");retry.type="button";retry.title="重新回答";retry.setAttribute("aria-label",retry.title);retry.innerHTML=I["refresh-cw"];
      retry.className="ai-retry";retry.onclick=()=>{
        if(pending||processing||images.length||input.value.trim())return;
        images=pictures.slice();previews();
        if(qid&&focus?.el?.dataset.qid!==qid){input.value=question;resizeInput();return}
        const prior=row.previousElementSibling;
        if(prior?.classList.contains("ai-me"))prior.remove();
        row.remove();history.splice(-2);input.value=question;$("#ai-form").requestSubmit();
      };
      foot.append(details,copy,retry);row.append(foot);
    }
    log.append(row);
    log.scrollTop=role==="me"?log.scrollHeight:Math.max(0,row.offsetTop-12);
  }
  function resizeInput(){
    input.style.height="auto";input.style.height=Math.min(140,Math.max(48,input.scrollHeight))+"px";
  }
  input.addEventListener("input",resizeInput);
  log.addEventListener("click",e=>{if(e.target.matches("img.ai-image"))V.zoom(e.target)});
  function running(on){
    resizeInput();previews();
    log.setAttribute("aria-busy",String(on));
    log.querySelector(".ai-pending")?.remove();
    if(on){
      const loading=document.createElement("div");loading.className="ai-pending";
      loading.innerHTML=I["loader-circle"]+"正在解答";
      log.append(loading);log.scrollTop=log.scrollHeight;
    }
    send.innerHTML=on?I.square:I["arrow-up"];send.title=on?"停止生成":"发送";
    send.setAttribute("aria-label",send.title);
    $("#ai-quick").hidden=on||history.length>0;
    if(on)hint.textContent="";
  }
  side.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key==="Escape")e.stopPropagation();if(e.key==="Escape"){if(!$(".ai-scopes").hidden)toggleScope(false);else open(false)}});
  input.onkeydown=e=>{
    if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&!pending&&!mobile.matches){
      e.preventDefault();$("#ai-form").requestSubmit()
    }
  };
  $("#ai-form").onsubmit=async e=>{
    e.preventDefault();
    if(pending){pending.abort();return}
    if(processing)return;
    const pictures=images.slice(),draft=input.value.trim();
    const question=draft||(pictures.length?"请识别题图中的题目，给出核心知识点、公式和解题步骤。":"");
    if(!question)return;
    if(pictures.length&&useBank()){hint.textContent=bankNotice;return}
    if(/sk-[A-Za-z0-9_-]{16,}/.test(question)){hint.textContent="请移除问题中的密钥";return}
    if(focus?.tag!=="选段"&&!removed)syncQuote();
    const qid=scope!=="plain"?focus?.el?.dataset.qid:"";
    const pack=StudyContext.compose(question,scope,focus,history);
    if(pack.input.length>11000){hint.textContent="问题或引用过长，请缩短后再试";return}
    const payload=pictures.length?[{role:"user",content:[
      {type:"input_text",text:pack.input},...pictures.map(image_url=>({type:"input_image",image_url}))
    ]}]:pack.input;
    const originalFocus=focus,originalScope=scope;
    const id=++cycle;
    const ctl=new AbortController();pending=ctl;
    let timeout=false;
    const stop=setTimeout(()=>{timeout=true;ctl.abort()},70000);
    images=[];message("me",question,[],"","",null,pictures);
    const sent=log.lastElementChild;
    input.value="";running(true);
    try{
      if(access)await Promise.race([access.ready,new Promise(resolve=>setTimeout(resolve,1800))]);
      if(cycle!==id)return;
      ctl.signal.throwIfAborted();
      let answer,guide=null;
      const explain=()=>{
        guide=StudyHelp.answer(question,originalFocus,originalScope,pack);
        return guide.answer;
      };
      status();
      try{
      if(useBank())answer=explain();
      else if(access?.paired())answer=await access.ask(payload,ctl.signal);
      else{
        const r=await fetch((local?"":"http://127.0.0.1:18736")+"/tutor",{method:"POST",headers:headers(),redirect:"error",referrerPolicy:"no-referrer",body:JSON.stringify({input:payload}),signal:ctl.signal});
        const data=await r.json().catch(()=>({}));
        if(!r.ok||!data.answer)throw Error(data.error||(r.status===429?"请求较多，请稍后再试":"请检查电脑端服务"));
        answer=data.answer;
      }
      }catch(error){
        if(ctl.signal.aborted||cycle!==id||guide||pictures.length)throw error;
        if(!local&&!access?.paired())unavailable=true;
        status();
        answer=explain();
      }
      if(cycle!==id)return;
      log.querySelector(".ai-pending")?.remove();
      message("reply",answer,guide?guide.sources:pack.sources,question,qid,guide,pictures);
      hint.textContent=guide&&!useBank()?"在线服务暂不可用，已显示题库讲解。":"";
      history.push("问 "+question,"答 "+answer);history=history.slice(-6);
    }catch(err){
      if(cycle!==id)return;
      hint.textContent=err.name==="AbortError"?(timeout?"等待超时，请重试":"已停止"):err instanceof TypeError?
        "暂时无法处理这次提问，请重试":err.message;

      if(pictures.length){
        sent.remove();images=pictures;
        if(err.name!=="AbortError"){
          const bridge=!local&&!access?.paired()&&err instanceof TypeError;
          hint.textContent=bridge
            ?"题图已保留。请确认电脑问答服务已启动，并在浏览器的网站权限中允许本地网络访问。"
            :"题图已保留。"+(err instanceof TypeError?"无法连接在线问答服务。":err.message);
        }
      }
      if(!input.value)input.value=draft;
    }finally{clearTimeout(stop);if(cycle===id){pending=null;running(false)}}
  };
  mobile.addEventListener("change",status);
  welcome();status();
  // A shared exercise link can show a local explanation. Never send a prompt on navigation.
  if(new URLSearchParams(location.search).get("explain")==="1" && location.hash==="#comm-calc"){
    window.addEventListener("load",()=>{
      const current=StudyContext.capture();
      const qid=current?.el?.dataset.qid;
      if(!qid||qid!==new URLSearchParams(location.search).get("question")||log.querySelector(".ai-item"))return;
      open(true);
      const question="分步讲解";
      const pack=StudyContext.compose(question,"page",current,[]);
      const guide=StudyHelp.answer(question,current,"page",pack);
      message("reply",guide.answer,guide.sources,question,qid,guide);
      $("#ai-quick").hidden=true;
    },{once:true});
  }
  access?.ready.then(()=>{
    status();
    if(access.fromLink){
      open(true);hint.textContent=access.notice()||"";
    }
  });
  if(local&&new URLSearchParams(location.search).get("tutor")==="1"){
    window.addEventListener("load",async()=>{
      await window.ReviewCloudSync.ready;setTimeout(()=>open(true),180);
    });
  }
})();
