(() => {
  "use strict";
  const I=window.studyIcons;
  const md=window.markdownit({html:false,linkify:false,breaks:true,typographer:false,maxNesting:30});
  // Keep TeX together before Markdown splits escapes, subscript markers or emphasis.
  const delimiters=[["\\[","\\]",true],["\\(","\\)",false],["$$","$$",true],["$","$",false]];
  md.inline.ruler.before("escape","math",(s,silent)=>{
    if(!["\\","$"].includes(s.src[s.pos]))return false;
    const pair=delimiters.find(([start])=>s.src.startsWith(start,s.pos));
    if(!pair)return false;
    const [left,right,display]=pair,from=s.pos+left.length;
    let end=s.src.indexOf(right,from);
    while(end!==-1 && s.src[end-1]==="\\")end=s.src.indexOf(right,end+1);
    if(end<=from||end+right.length>s.posMax||end-from>3000)return false;
    const tex=s.src.slice(from,end).trim();
    if(!tex||(!display&&tex.includes("\n")))return false;
    if(!silent){const t=s.push("math","",0);t.content=tex;t.meta={display}}
    s.pos=end+right.length;
    return true;
  });
  md.renderer.rules.math=(tokens,i)=>{
    const t=tokens[i];
    try{return StudyMath.render(t.content,t.meta.display)||md.utils.escapeHtml(t.content)}
    catch{return md.utils.escapeHtml(t.content)}
  };
  md.renderer.rules.link_open=(t,i)=>{
    const href=t[i].attrGet("href")||"";
    if(!/^https?:\/\//i.test(href))return "<a>";
    return '<a target="_blank" rel="noreferrer noopener" href="'+md.utils.escapeHtml(href)+'">';
  };
  md.renderer.rules.table_open=()=>'<div class="ai-table" tabindex="0" aria-label="答案表格"><table>';
  md.renderer.rules.table_close=()=>'</table></div>';
  // Never fetch arbitrary image URLs suggested by a generated response.
  md.renderer.rules.image=(t,i)=>{
    const src=(t[i].attrGet("src")||"").replace(/^\.\//,"");
    const alt=md.utils.escapeHtml(t[i].content||"参考图");
    if(!/^calc-img\/\d+-\d+\.webp$/.test(src))return alt;
    return '<img loading="lazy" class="ai-image" alt="'+alt+'" src="'+(window.COMM_CALC_IMAGES?.[src.slice(9)]||src)+'">';
  };
  function format(target,text){
    try{target.innerHTML=md.render(text.replace(/\r\n/g,"\n").trim())}
    catch{target.textContent=text;return}
    for(const pre of target.querySelectorAll("pre")){
      const el=pre.querySelector("code");
      if(!el)continue;
      const title=document.createElement("div"),copy=document.createElement("button");
      title.className="ai-code-bar";
      title.append(el.className.replace(/^language-/,"")||"代码");
      copy.type="button";copy.title="复制代码";copy.setAttribute("aria-label",copy.title);copy.innerHTML=I.copy;
      copy.onclick=()=>copyText(el.textContent,el,copy);
      title.append(copy);pre.before(title);
    }
    for(const tr of target.querySelectorAll("table tr")){
      for(const cell of tr.children){
        if(cell.textContent.length>18)cell.classList.add("ai-cell-long");
      }
    }
  }
  async function copyText(text,el,button){
    let ok=false;
    try{await navigator.clipboard.writeText(text);ok=true}catch{
      const t=document.createElement("textarea");t.value=text;t.style.cssText="position:fixed;top:0;left:-999px";
      document.body.append(t);
      try{t.select();ok=document.execCommand("copy")}catch{}
      t.remove();
    }
    if(!ok){getSelection()?.selectAllChildren(el);return}
    const original=button.innerHTML;button.innerHTML=I.check;
    setTimeout(()=>button.innerHTML=original,1300);
  }
  function zoom(art){
    const dialog=document.createElement("dialog");dialog.className="ai-zoom";
    const close=document.createElement("button");
    close.innerHTML=I.x;close.title="关闭";close.setAttribute("aria-label","关闭");
    close.onclick=()=>dialog.close();
    dialog.addEventListener("close",()=>dialog.remove());
    const clone=art.cloneNode(true);
    dialog.append(close,clone);document.body.append(dialog);dialog.showModal();
  }
  function graphic(container,id,answer,question,seq){
    const item=window.CommPractice?.items.find(x=>x.id===id);
    if(!seq&&(!item||!/(画|波形|相位|频谱|示意图|框图|星座图|码型|ASK|DPSK|NRZ)/i.test(question+" "+answer)))return;
    const content=seq?window.studyNrz(seq):window.studyGraph?.(item);
    if(!content)return;
    const block=document.createElement("div");block.className="ai-figure";
    const title=document.createElement("div");title.className="ai-figure-bar";title.textContent="当前题图解";
    const b=document.createElement("button");b.type="button";b.title="放大图解";b.setAttribute("aria-label",b.title);b.innerHTML=I["zoom-in"]||I["maximize-2"];
    title.append(b);block.append(title);block.insertAdjacentHTML("beforeend",content);
    for(const im of block.querySelectorAll("img[data-asset]"))im.src=window.COMM_CALC_IMAGES?.[im.dataset.asset]||"calc-img/"+im.dataset.asset;
    const art=block.querySelector("figure");
    if(!art)return;
    art.onclick=b.onclick=()=>zoom(art);
    container.append(block);
  }
  function sizePanel(side,wide,mobile){
    const handle=document.createElement("div");
    handle.className="ai-resize";handle.role="separator";handle.tabIndex=0;handle.setAttribute("role","separator");
    side.prepend(handle);
    const root=document.documentElement;
    const load=(name,d)=>{try{return Number(localStorage.getItem("study.ai."+name))||d}catch{return d}};
    let width=load("width",474),height=load("height",0),drag=null;
    const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
    const h=()=>window.visualViewport?.height||innerHeight;
    const range=()=>mobile.matches?[Math.min(340,h()),h()]:[340,Math.min(innerWidth-30,1120)];
    function update(){
      const phone=mobile.matches;
      const [min,max]=range();
      const w=clamp(side.classList.contains("ai-expanded")?820:width,340,Math.min(innerWidth-30,1120));
      const v=phone?clamp(height||h(),min,max):w;
      root.style.setProperty("--coach-width",w+"px");side.style.setProperty("--coach-height",phone?v+"px":"100dvh");
      document.body.classList.toggle("coach-docked",!phone&&innerWidth-w>=770);
      handle.title=phone?"拖动调整高度，双击恢复":"拖动调整宽度，双击恢复";
      handle.setAttribute("aria-label",handle.title);
      handle.setAttribute("aria-orientation",phone?"horizontal":"vertical");
      for(const [k,n] of Object.entries({min,max,now:v}))handle.setAttribute("aria-value"+k,Math.round(n));
    }
    function persist(){
      try{localStorage.setItem("study.ai.width",width);localStorage.setItem("study.ai.height",height)}catch{}
    }
    function set(v){
      const next=clamp(v,...range());
      if(mobile.matches)height=next;else{
        width=next;side.classList.remove("ai-expanded");wide.innerHTML=I["maximize-2"];wide.title="展开阅读";wide.setAttribute("aria-label",wide.title);
      }
      update();
    }
    handle.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary)return;
      e.preventDefault();handle.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,w:side.offsetWidth,h:side.offsetHeight,id:e.pointerId};
      side.classList.add("is-sizing");
    };
    handle.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      set(mobile.matches?drag.h+drag.y-e.clientY:drag.w+drag.x-e.clientX);
    };
    handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=()=>{
      if(!drag)return;drag=null;side.classList.remove("is-sizing");persist()
    };
    handle.ondblclick=()=>{height=0;width=474;side.classList.remove("ai-expanded");if(!mobile.matches)set(474);update();persist()};
    handle.onkeydown=e=>{
      const phone=mobile.matches;
      const d={ArrowLeft:24,ArrowRight:-24,ArrowUp:24,ArrowDown:-24}[e.key];
      if(d){e.preventDefault();set((phone?side.offsetHeight:side.offsetWidth)+d);persist()}
    };
    wide.addEventListener("click",()=>requestAnimationFrame(update));
    window.addEventListener("resize",update);window.visualViewport?.addEventListener("resize",update);
    mobile.addEventListener("change",update);update();
  }
  window.TutorView={format,copyText,graphic,sizePanel,zoom};
})();
