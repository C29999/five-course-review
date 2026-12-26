/* Questions use stable source IDs. Ranking and answers here do not modify the practice log. */
(() => {
  "use strict";
  const nav = document.querySelector("#course2 .subnav");
  if (!nav || !window.CommPractice) return;
  const {items,groupNames,formulas}=window.CommPractice;
  const icon=window.reviewIcons||{};
  const pane=document.createElement("div");
  pane.id="comm-calc";
  pane.dataset.pane="calc";
  pane.hidden=true;
  nav.after(pane);
  const $=s=>pane.querySelector(s);
  const normalize=s=>s.normalize("NFKC").toLowerCase().replace(/[\s_]/g,"");
  const chapters=["通信基础","信号分析","信道与噪声","模拟调制","模拟信号数字化","数字基带传输","数字频带传输","现代数字调制","差错控制编码"];
  const opts=list=>list.map(([v,t])=>`<option value="${v}">${t}</option>`).join("");
  const labels={all:"全部",choice:"选择与判断",long:"大题与画图",fill:"填空",formula:"核心公式"};
  const stars=n=>n?"★".repeat(n):"补充";
  const tier=n=>({5:"优先掌握",4:"重点练习",3:"巩固提高",2:"拓展练习",0:"基础补充"})[n];
  const pic=(file,label)=>file?`<button type="button" class="cc-original" data-pic="${file}">${icon.image||""}${label}</button>`:"";
  const modes=Object.entries(labels).map(([k,v])=>`<button type="button" data-kind="${k}" aria-pressed="false">${v}<small>${k==="formula"?formulas.length:k==="all"?items.length:items.filter(q=>q.kind===k).length}</small></button>`).join("");
  const types={choice:"选择",long:"大题",fill:"填空"};
  const byId=new Map(items.map(q=>[q.id,q]));
  function wave(type){
    const nrz=type==="nrz";
    const bits=nrz?[1,0,1,1,0]:[1,0,1,1,0,1];
    const names=nrz?["NRZ"]:["2ASK","2FSK","2PSK","2DPSK"];
    const x=i=>76+80*i, height=38+names.length*74;
    let s=`<svg class="cc-wave" role="img" aria-label="${bits.join("")} 的${names.join("、")}波形" viewBox="0 0 ${x(bits.length)+15} ${height}">`;
    for(let i=0;i<=bits.length;i++){
      s+=`<path d="M${x(i)},26 V${height-6}" stroke="#99b3ae" stroke-dasharray="4 4"/>`;
      if(i<bits.length)s+=`<text x="${x(i)+40}" y="21" text-anchor="middle">${bits[i]}</text>`;
    }
    names.forEach((name,row)=>{
      const y=67+74*row;
      s+=`<text x="4" y="${y+5}">${name}</text><path d="M76 ${nrz?y+20:y} H${x(bits.length)}" stroke="#b5c7cc"/>`;
      let phase=0;
      const points=[];
      bits.forEach((bit,i)=>{
        phase^=bit;
        const sign=[bit,1,bit?1:-1,phase?-1:1][row];
        const periods=row===1&&!bit?2:1;
        for(let j=0;j<=80;j++){
          const value=nrz?y+20-bit*44:y-25*sign*Math.sin(2*Math.PI*periods*j/80);
          points.push((x(i)+j)+","+value.toFixed(1));
        }
      });
      s+=`<polyline points="${points.join(" ")}" stroke="#0a6956" stroke-width="2.3" fill="none"/>`;
    });
    return s+"</svg>";
  }
  function question(q,i){
    const multi=q.key?.length>1;
    const choice=q.options?`<fieldset><legend>${q.name}</legend>
      ${q.options.map((op,j)=>`<label><input type="${multi?"checkbox":"radio"}" name="cc-${q.id}" value="${"ABCD"[j]}"><span>${op}</span></label>`).join("")}
      <div class="cc-grade"><button type="button" data-cc-grade disabled>核对答案</button><span role="status"></span></div></fieldset>`:"";
    const prompt=q.options?`<h4>${q.prompt}</h4>`:`<h4>${q.name}</h4><p>${q.prompt}</p>`;
    return `<article data-card data-qid="${q.id}" data-chapter-no="${q.chapter}" data-rank="${q.stars}">
      <div class="cc-meta"><b>${String(i+1).padStart(2,"0")}</b><span aria-label="${q.stars}星">${stars(q.stars)}</span>
        <small>${q.options?q.name:types[q.kind]} · ${q.source}</small>
        ${pic(q.image,"课件原图")}</div>
      ${prompt}
      <div class="cc-ref">${q.review?"总复习 PPT 第 "+q.review+" 页":""}${/^\d+$/.test(q.id)?"　原讲义 "+q.id:""}</div>
      ${choice}
      <details><summary>解题过程与答案</summary>
        ${q.formula?'<div class="cc-eq">'+q.formula+'</div>':""}
        <p>${q.steps}</p>${q.plot?wave(q.plot):""}
        ${q.answer?'<p class="cc-answer">'+q.answer+'</p>':""}
        ${q.tip?'<p class="cc-tip"><b>易错点</b>'+q.tip+'</p>':""}
        ${q.diagram && q.diagram!==q.image?'<aside>'+pic(q.diagram,"题组图解")+'<span>'+q.caption+'</span></aside>':""}
      </details></article>`;
  }
  const units=[5,4,3,2,0].map(rank=>`<section class="cc-unit">
    <h3>${tier(rank)}<small>${stars(rank)}</small></h3>
    ${items.map((q,i)=>q.stars===rank?question(q,i):"").join("")}</section>`).join("");
  const table=formulas.map(([rank,ch,name,expr,condition,links])=>`
    <tr><td><b>${stars(rank)}</b><small>第 ${ch} 章</small></td>
    <th scope="row">${name}</th><td class="cc-expression">${expr}</td><td>${condition}</td>
    <td>${links.split(" ").map(key=>`<button type="button" data-to="${key}" title="${byId.get(key).name}">${types[byId.get(key).kind]} ${String(items.indexOf(byId.get(key))+1).padStart(2,"0")}</button>`).join("")}</td></tr>`).join("");
  pane.innerHTML=`
    <div class="cc-heading"><h3>计算与画图</h3><p>复习优先级综合课程重难点、总复习 PPT 与往年卷分值。专项练习单独核对，不计入刷题统计。</p></div>
    <div class="cc-modes" role="group" aria-label="练习类型">${modes}</div>
    <div class="cc-tools">
      <select id="cc-chapter" aria-label="章节"><option value="">全部章节</option>${opts(chapters.map((n,i)=>[i+1,"第 "+(i+1)+" 章 · "+n]))}</select>
      <select id="cc-rank" aria-label="重要程度"><option value="">全部星级</option>${opts([[5,"五星"],[4,"四星"],[3,"三星"],[2,"二星"],[0,"补充"]])}</select>
      <select id="cc-group" aria-label="题组"><option value="">全部题组</option>${opts(groupNames.map((n,i)=>[i+1,n]))}</select>
      <input id="cc-find" type="search" placeholder="搜索题目、公式" aria-label="搜索题目、公式">
      <button type="button" id="cc-reset" title="重置筛选" aria-label="重置筛选">${icon["rotate-ccw"]||"重置"}</button>
    </div>
    <div class="cc-line"><output aria-live="polite"></output><button type="button" id="cc-reveal">展开全部解析</button></div>
    <p class="cc-empty" hidden>没有符合条件的内容</p>
    <div id="cc-sheet" hidden><table aria-label="核心公式重要程度表"><thead><tr>
      <th>重要程度</th><th>考点</th><th>核心公式</th><th>适用条件与易错点</th><th>对应题目</th></tr></thead>
      <tbody>${table}</tbody></table></div>
    <div id="cc-questions">${units}</div>`;
  const filterFields=[$("#cc-chapter"),$("#cc-rank"),$("#cc-group"),$("#cc-find")];
  const reveal=$("#cc-reveal");
  const list=Array.from(pane.querySelectorAll(".cc-unit"),node=>({
    node,rows:Array.from(node.querySelectorAll("article"),el=>{
      const q=byId.get(el.dataset.qid);
      return {el,q,detail:el.querySelector("details"),index:normalize(groupNames[q.group-1]+el.textContent+chapters[q.chapter-1])};
    })
  }));
  const formulaRows=Array.from(pane.querySelectorAll("tbody tr"),(el,i)=>({
    el,stars:formulas[i][0],chapter:formulas[i][1],index:normalize(el.textContent)
  }));
  const modeParam=new URLSearchParams(location.search).get("calc");
  let mode=Object.hasOwn(labels,modeParam)?modeParam:"all";
  let visible=[],globalQuery="",lastFormula=null;
  function refreshLabel(){
    reveal.textContent=visible.length && visible.every(d=>d.open)?"收起全部解析":"展开全部解析";
    reveal.disabled=!visible.length;
  }
  function apply(){
    const [chapter,rank,group,word]=filterFields.map(f=>f.value);
    const query=normalize(globalQuery||word);
    const sheet=mode==="formula"&&!globalQuery;
    const matches=(c,r)=>!!globalQuery||((!chapter||+chapter===c)&&(!rank||+rank===r));
    for(const b of pane.querySelectorAll("[data-kind]"))b.setAttribute("aria-pressed",String(b.dataset.kind===mode));
    $(".cc-tools").hidden=$(".cc-modes").hidden=!!globalQuery;
    $("#cc-group").hidden=sheet;
    $("#cc-rank").querySelector('option[value="0"]').disabled=sheet;
    $(".cc-tools").classList.toggle("cc-formula-filter",sheet);
    $("#cc-sheet").hidden=!sheet;
    $("#cc-questions").hidden=reveal.hidden=sheet;
    visible=[];
    let count=0;
    for(const {node,rows} of list){
      const prior=visible.length;
      for(const {el,q,detail,index} of rows){
        el.hidden=sheet||!matches(q.chapter,q.stars)||!index.includes(query)||
          (!globalQuery && ((mode!=="all"&&mode!==q.kind)||!!group&&+group!==q.group));
        if(!el.hidden)visible.push(detail);
      }
      node.hidden=visible.length===prior;
    }
    if(sheet){
      for(const row of formulaRows){
        row.el.hidden=!matches(row.chapter,row.stars)||!row.index.includes(query);
        if(!row.el.hidden)count++;
      }
    }else count=visible.length;
    $(".cc-empty").hidden=!!count;
    $("output").textContent=sheet?"共 "+count+" 组公式":"共 "+count+" 道题";
    refreshLabel();
    return count;
  }
  function switchMode(next){
    mode=next;
    filterFields.forEach(f=>f.value="");
    apply();
    const url=new URL(location.href);
    if(mode==="all")url.searchParams.delete("calc");else url.searchParams.set("calc",mode);
    try{history.replaceState(history.state,"",url)}catch{}
  }
  for(const f of filterFields)f.addEventListener("input",apply);
  $("#cc-reset").onclick=()=>{filterFields.forEach(f=>f.value="");apply()};
  reveal.onclick=()=>{
    const open=visible.some(d=>!d.open);
    for(const d of visible)d.open=open;
    refreshLabel();
  };
  pane.addEventListener("toggle",refreshLabel,true);
  const back=document.createElement("button");
  back.type="button";
  back.className="cc-back";
  back.innerHTML=(icon["chevron-left"]||"")+"返回公式表";
  back.onclick=()=>{
    if(!lastFormula)return;
    const {button,filters}=lastFormula;
    back.remove();
    switchMode("formula");
    filterFields.forEach((f,i)=>f.value=filters[i]);
    apply();
    button.focus({preventScroll:true});
    button.scrollIntoView({block:"center"});
  };
  function assess(article,submit){
    const box=article.querySelector("fieldset");
    const q=byId.get(article.dataset.qid);
    const answer=Array.from(box.querySelectorAll("input:checked"),el=>el.value).join("");
    box.querySelector("[data-cc-grade]").disabled=!answer;
    const status=box.querySelector('[role="status"]');
    status.textContent=submit?(answer===q.key?"回答正确":"再想一想，答案为 "+q.key):"";
    status.classList.toggle("cc-wrong",submit&&answer!==q.key);
    for(const input of box.querySelectorAll("input")){
      input.parentElement.classList.toggle("cc-yes",submit&&q.key.includes(input.value));
      input.parentElement.classList.toggle("cc-no",submit&&input.checked&&!q.key.includes(input.value));
    }
    article.querySelector("details").open=submit;
  }
  pane.addEventListener("change",e=>{
    if(e.target.matches("fieldset input"))assess(e.target.closest("article"),false);
  });
  pane.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b)return;
    if(b.dataset.kind){
      back.remove();
      switchMode(b.dataset.kind);
    }else if(b.dataset.to){
      lastFormula={button:b,filters:filterFields.map(f=>f.value)};
      switchMode("all");
      const target=$('[data-qid="'+b.dataset.to+'"]');
      target.prepend(back);
      target.scrollIntoView({block:"start"});
      back.focus({preventScroll:true});
    }else if(b.hasAttribute("data-cc-grade"))assess(b.closest("article"),true);
  });
  const dialog=document.createElement("dialog");
  dialog.id="cc-photo";
  dialog.setAttribute("aria-labelledby","cc-photo-title");
  dialog.innerHTML='<div><strong id="cc-photo-title"></strong><button type="button" title="关闭" aria-label="关闭">'+
    (icon.x||"关闭")+'</button></div><img alt="课件原图"><p hidden>图片未能加载，请检查网络后重试。</p>';
  document.body.append(dialog);
  const img=dialog.querySelector("img");
  img.onerror=()=>{dialog.querySelector("p").hidden=false};
  dialog.querySelector("button").onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  pane.addEventListener("click",e=>{
    const pic=e.target.closest("[data-pic]")?.dataset.pic;
    if(!pic)return;
    const [ch,p]=pic.split(".")[0].split("-");
    dialog.querySelector("strong").textContent=(ch==="0"?"总复习 PPT · 第 "+p+" 页":"课件第 "+ch+" 章 · 第 "+p+" 页");
    dialog.querySelector("p").hidden=true;
    img.src=window.COMM_CALC_IMAGES?.[pic]||"calc-img/"+pic;
    dialog.showModal();
  });
  apply();
  window.CommCalc = {
    search(q) {
      if (globalQuery!==q) {
        globalQuery=q;
        apply();
      }
      return q?visible.length:0;
    }
  };
})();
