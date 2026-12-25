/* Communication exercises are study material. Keep them outside the quiz progress store. */
(() => {
  "use strict";
  const groups = window.COMM_CALC_GROUPS;
  const nav = document.querySelector("#course2 .subnav");
  if (!nav || !groups?.length) return;
  const icon = window.reviewIcons || {};
  const pane = document.createElement("div");
  pane.id = "comm-calc";
  pane.dataset.pane = "calc";
  pane.hidden = true;
  nav.after(pane);
  const pad = n => String(n).padStart(2,"0");
  const normalize = s => s.normalize("NFKC").toLowerCase().replace(/\s+/g,"");
  const chapters = ["通信基础","信号分析","信道与噪声","模拟调制","模拟信号数字化",
    "数字基带传输","数字频带传输","现代数字调制","差错控制编码"];
  const opts = list => list.map(([value,text])=>'<option value="'+value+'">'+text+'</option>').join("");
  const picture = (img, label) => '<button type="button" class="cc-original" data-pic="'+img+'">'+
    (icon.image || "")+label+'</button>';
  let number = 0;
  const exercise = q => `
    <article data-card data-chapter-no="${q.chapter}" data-rank="${q.stars}">
      <div class="cc-meta"><b>${pad(++number)}</b><span aria-label="${q.stars ? q.stars+"星" : "补充"}">${"★".repeat(q.stars)||"补充"}</span>
        <small>第 ${q.chapter} 章 · 第 ${q.pages} 页</small>${picture(q.image,"课件原图")}</div>
      <h4>${q.name}</h4><p>${q.prompt}</p>
      <details><summary>解题过程与答案</summary>
        <div class="cc-eq">${q.formula}</div><p>${q.steps}</p>
        <p class="cc-answer">${q.answer}</p><p class="cc-tip"><b>易错点</b>${q.tip}</p>
      </details>
    </article>`;
  const units = groups.map((g,i)=>`
    <section class="cc-unit">
      <h3><small>题组 ${pad(i+1)}</small>${g.title}</h3>
      ${g.items.map(exercise).join("")}
      <aside>${picture(g.diagram,"题组图解")}<span>${g.caption}</span></aside>
    </section>`).join("");
  pane.innerHTML = `
    <div class="cc-heading"><h3>计算与画图</h3><p>第 1 至 9 章 · ${groups.length} 个题组 · 星级依据《通信原理-课程重难点》</p></div>
    <div class="cc-tools">
      <select id="cc-chapter" aria-label="筛选章节"><option value="">全部章节</option>
      ${opts(chapters.map((n,i)=>[i+1,"第 "+(i+1)+" 章 · "+n]))}</select>
      <select id="cc-rank" aria-label="筛选星级"><option value="">全部星级</option>
      ${opts([[5,"五星"],[4,"四星"],[3,"三星"],[2,"二星"],[0,"补充"]])}</select>
      <select id="cc-group" aria-label="选择题组"><option value="">全部题组</option>
      ${opts(groups.map((g,i)=>[i+1,pad(i+1)+"  "+g.title]))}</select>
      <input id="cc-find" type="search" placeholder="搜索题目、公式" aria-label="搜索题目、公式">
      <button type="button" id="cc-reset" title="清除筛选" aria-label="清除筛选">${icon["rotate-ccw"]||"重置"}</button>
    </div>
    <div class="cc-line"><output aria-live="polite"></output>
      <button type="button" id="cc-reveal">展开全部解析</button></div>
    <p class="cc-empty" hidden>没有符合条件的题目</p>
    ${units}`;
  const $ = s => pane.querySelector(s);
  const list = Array.from(pane.querySelectorAll(".cc-unit"),(node,i)=>({
    node, rows:Array.from(node.querySelectorAll("article"),el=>({
      el,detail:el.querySelector("details"),
      index:normalize(groups[i].title+" "+el.textContent+" "+chapters[el.dataset.chapterNo-1])
    }))
  }));
  const filters = [$("#cc-chapter"),$("#cc-rank"),$("#cc-group"),$("#cc-find")];
  const reveal = $("#cc-reveal");
  let visible = [], globalQuery = "";
  function refreshLabel(){
    const expanded = visible.length>0 && visible.every(d=>d.open);
    reveal.textContent=expanded?"收起全部解析":"展开全部解析";
    reveal.disabled=!visible.length;
  }
  function apply(){
    let [chapter,rank,group,word]=filters.map(f=>f.value);
    const query=normalize(globalQuery||word);
    visible=[];
    list.forEach(({node,rows},i)=>{
      const prior=visible.length;
      for(const {el,detail,index} of rows){
        const data=el.dataset;
        el.hidden = !index.includes(query) || (!globalQuery &&
          ((chapter && chapter!==data.chapterNo)||(rank && rank!==data.rank)||(group && +group!==i+1)));
        if(!el.hidden)visible.push(detail);
      }
      node.hidden=visible.length===prior;
      node.querySelector("aside").hidden=visible.length-prior!==rows.length;
    });
    $(".cc-tools").hidden=!!globalQuery;
    $(".cc-empty").hidden=!!visible.length;
    $("output").textContent="共 "+visible.length+" 道题";
    refreshLabel();
    return visible.length;
  }
  for(const f of filters)f.addEventListener("input",apply);
  $("#cc-reset").onclick=()=>{filters.forEach(f=>f.value="");apply()};
  reveal.onclick=()=>{
    const open=visible.some(d=>!d.open);
    for(const d of visible)d.open=open;
    refreshLabel();
  };
  pane.addEventListener("toggle",refreshLabel,true);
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
    dialog.querySelector("strong").textContent="课件第 "+ch+" 章 · 第 "+p+" 页";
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
