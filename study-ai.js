(() => {
  "use strict";
  const icons=window.studyIcons;
  const launcher=document.createElement("button");
  launcher.type="button";launcher.id="st-ask";
  launcher.innerHTML=icons["messages-square"]+"<span>AI 问答</span>";
  launcher.setAttribute("aria-label","AI 问答");
  launcher.setAttribute("aria-controls","st-ai");
  const side=document.createElement("section");
  side.id="st-ai";side.hidden=true;side.setAttribute("aria-label","AI 问答");
  const local=!!window.fcrLanMode;
  const pc=local&&!!window.lanLocal;
  const settings=pc?'<button id="ai-settings" title="更新本机密钥" aria-label="更新本机密钥">'+icons["settings-2"]+'</button>':"";
  side.innerHTML='<div class="ai-top"><strong>AI 问答</strong>'+settings+'<button id="ai-clear" aria-label="清空对话" title="清空对话">'+icons["trash-2"]+'</button><button id="ai-close" title="关闭" aria-label="关闭">'+icons.x+'</button></div>'+
    '<form id="ai-config" hidden><input aria-label="新密钥" autocomplete="off" type="password" placeholder="更新 wetoken.shop 密钥"><button>保存到本机</button></form>'+
    '<div id="ai-chat" role="log" aria-live="polite"></div>'+
    '<div id="ai-quote" hidden><span></span><button id="ai-drop" title="移除引用" aria-label="移除引用">'+icons.x+'</button></div>'+
    '<div id="ai-hint" role="status"></div><form id="ai-form"><textarea aria-label="提问" rows="3" maxlength="1800" placeholder="想问哪一步？"></textarea><div><small>发送至 wetoken.shop</small>'+
    '<button id="ai-send" title="发送" aria-label="发送">'+icons.send+'</button></div></form>';
  document.body.append(launcher,side);
  launcher.title="AI 问答";
  const mobile=matchMedia("(max-width:700px)");
  function place(){
    if(mobile.matches)document.getElementById("print").after(launcher);
    else document.body.append(launcher);
  }
  mobile.addEventListener("change",place);
  place();
  const $=s=>side.querySelector(s),input=$("textarea"),log=$("#ai-chat"),hint=$("#ai-hint"),quote=$("#ai-quote"),send=$("#ai-send");
  let pending=null,history=[],lastQuote="";
  function capture(){
    const selected=getSelection();
    if(selected&&!selected.isCollapsed&&!side.contains(selected.anchorNode))return selected.toString().trim().slice(0,1400);
    const current=Array.from(document.querySelectorAll('#comm-calc article:not([hidden]),#le-card:not([hidden]),.focus-item[open],.course-note:not([hidden]),.studycard:not([hidden]),#cc-sheet tbody tr')).filter(e=>{
      const r=e.getBoundingClientRect();
      return r.height && r.top<innerHeight && r.bottom>Math.min(220,innerHeight/3);
    })[0];
    if(current?.dataset.qid){
      const q=window.CommPractice.items.find(t=>t.id===current.dataset.qid);
      if(q)return [q.name,q.prompt,...(q.options||[]),...(current.querySelector("details").open?[q.formula,q.steps,q.answer]:[])].filter(Boolean).join("\n").replace(/<[^>]+>/g,"").slice(0,1400);
    }
    return (current?.innerText||"").trim().slice(0,1400);
  }
  function attach(value){
    lastQuote=value;quote.hidden=!value;
    quote.querySelector("span").textContent=value;
    quote.querySelector("span").title=value;
  }
  function open(on){
    if(on)attach(capture());
    side.hidden=!on;launcher.hidden=on;
    if(on)input.focus({preventScroll:true});else launcher.focus({preventScroll:true});
  }
  launcher.onclick=()=>open(true);
  $("#ai-close").onclick=()=>open(false);
  if(!local){
    const go=document.createElement("a");
    go.style.cssText="color:#146652;font-size:14px;text-decoration:underline";
    go.textContent="在电脑本机打开 AI 问答";
    go.href="http://127.0.0.1:18736/?tutor=1";
    go.target="_blank";go.rel="noreferrer noopener";
    go.onclick=()=>{
      const dest=new URL("http://127.0.0.1:18736/?tutor=1");
      const q=document.querySelector('#comm-calc:not([hidden]) article:not([hidden])');
      if(q&&q.getClientRects().length&&q.querySelector("details")&&
         document.querySelector('#comm-calc [data-kind="long"][aria-pressed="true"]')){
        dest.searchParams.set("calc","long");dest.searchParams.set("question",q.dataset.qid);
        dest.hash="comm-calc";
      }
      go.href=dest.href;
    };
    hint.after(go);
  }else if(new URLSearchParams(location.search).get("tutor")==="1"){
    window.addEventListener("load",async()=>{
      await window.ReviewCloudSync.ready;
      setTimeout(()=>{
        const q=document.querySelector('#comm-calc:not([hidden]) article:not([hidden])');
        if(q)q.scrollIntoView({block:"center"});
        open(true);
      },180);
    });
  }
  $("#ai-drop").onclick=()=>attach("");
  $("#ai-clear").onclick=()=>{pending?.abort();history=[];log.replaceChildren();hint.textContent="";attach("")};
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!side.hidden)open(false)});
  document.addEventListener("click",e=>{
    if(!side.hidden&&!side.contains(e.target)&&!launcher.contains(e.target)&&!pending)
      setTimeout(()=>attach(capture()),150);
  });
  function message(role,text){
    const row=document.createElement("div");row.className="ai-item ai-"+role;
    if(role==="me")row.textContent=text;
    else{
      const regex=/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
      let start=0;
      for(const m of text.matchAll(regex)){
        row.append(text.slice(start,m.index));
        const node=document.createElement("span");
        try{node.innerHTML=StudyMath.render(m[1]||m[2]||m[3]||m[4],!!(m[1]||m[3]))}catch{node.textContent=m[0]}
        row.append(node);start=m.index+m[0].length;
      }
      row.append(text.slice(start));
    }
    log.append(row);log.scrollTop=log.scrollHeight;
  }
  function headers(){
    const h={"Content-Type":"application/json"};
    if(local)h.Authorization="Bearer "+(window.lanLocal||localStorage.getItem("lan-auth")||"");
    else h["X-Review-Client"]="five-course";
    return h;
  }
  if(pc){
    const panel=$("#ai-config");
    $("#ai-settings").onclick=()=>{panel.hidden=!panel.hidden;panel.reset()};
    panel.onsubmit=async ev=>{
      ev.preventDefault();const key=panel.querySelector("input").value.trim();
      panel.reset();panel.hidden=true;
      try{
        const r=await fetch("/tutor/config",{method:"POST",headers:headers(),body:JSON.stringify({key})});
        hint.textContent=r.ok?"已更新本机密钥":"保存失败，请检查密钥";
      }catch{hint.textContent="本机服务暂不可用"}
    };
  }
  input.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&!pending){e.preventDefault();$("#ai-form").requestSubmit()}};
  $("#ai-form").onsubmit=async e=>{
    e.preventDefault();
    if(pending){pending.abort();return}
    const question=input.value.trim();if(!question)return;
    if(/sk-[A-Za-z0-9_-]{16,}/.test(question+lastQuote)){hint.textContent="请移除内容中的密钥";return}
    const material=lastQuote?"参考内容\n"+lastQuote+"\n":"";
    const prompt=history.join("\n").slice(-3700)+"\n"+material+"问题\n"+question;
    pending=new AbortController();
    let timeout=false;
    const timer=setTimeout(()=>{timeout=true;pending.abort()},72000);
    message("me",question);input.value="";
    hint.textContent="正在解答…";send.innerHTML=icons.square;send.title="停止生成";send.setAttribute("aria-label",send.title);
    try{
      const r=await fetch((local?"":"http://127.0.0.1:18736")+"/tutor",{method:"POST",headers:headers(),redirect:"error",referrerPolicy:"no-referrer",body:JSON.stringify({input:prompt}),signal:pending.signal});
      const data=await r.json().catch(()=>({}));
      if(!r.ok||!data.answer)throw Error(data.error||(r.status===429?"请求较多，请稍后重试":"请确认电脑已启动新版局域网服务"));
      message("reply",data.answer);hint.textContent="";
      history.push("问题 "+question,"答复 "+data.answer);history=history.slice(-6);
    }catch(err){
      const stopped=err.name==="AbortError";
      hint.textContent=stopped?(timeout?"等待超时，请重试":"已停止"):err instanceof TypeError?
        (local?"连接失败，请检查电脑和 Wi-Fi":"未连到本机服务。手机和平板请从电脑局域网配对码进入，电脑请启动同步服务。"):err.message;
      if(!input.value)input.value=question;
    }finally{
      clearTimeout(timer);pending=null;send.innerHTML=icons.send;send.title="发送";send.setAttribute("aria-label","发送");
    }
  };
})();
