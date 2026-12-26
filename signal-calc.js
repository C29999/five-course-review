window.createSignalCalc=function(nav){
 "use strict";
 const section=document.createElement("div");
 section.id="signal-calc";
 section.hidden=true;
 nav.after(section);
 const all=window.signalLessons, I=window.studyIcons;
 const example=all[0],variant={...example,
 prompt:example.prompt.replace('-2t-3','-2t+1'),
 first:'把括号里的表达式等于原图的时间 r，写成 $-2t+1=r$。',
 formula:'t=\\frac{1-r}{2}',
 steps:['旧位置 $r=-2$ 对应 $t=1.5$，原高度为 0。','旧折点 $r=0$ 对应 $t=0.5$，旧右端 $r=1$ 对应 $t=0$。','按新时间从小到大排列。先保持在高度 1，再斜降到零。'],
 answer:'$0<t\\le0.5$ 时为 1，$0.5<t\\le1.5$ 时为 $1.5-t$，其余为 0。',
 tip:'先把原来的三个横坐标全部换算。负号会让图形左右翻转。'}

 const $=s=>section.querySelector(s), $$=s=>Array.from(section.querySelectorAll(s))
 const tex=s=>katex.renderToString(s,{strict:"ignore",throwOnError:false,trust:false})
 const fmt=s=>s.replace(/\$([^$]+)\$/g,(_,m)=>tex(m))
 const draw=(i,step,t,practice=false,kind)=>window.signalFigure(all,i,step,practice,t,kind)
 const num=i=>String(i+1).padStart(2,"0")
 const photo=q=>q.fig.map(f=>`<button type="button" data-sg-pic="${f}">${I.image} 复习课件 · P${f.slice(1)}</button>`).join("")
 const chapters=["信号导论","时域变换","系统时域","信号频域","系统频域","拉普拉斯变换","Z 变换"]
 const labels={all:"全部",choice:"选择与判断",long:"大题与画图",fill:"填空",formula:"核心公式",map:"思维导图"}
 const fills=[
  [0,"把旧坐标 $r=0$ 代入 $-2t-3=r$，新坐标为 ____。","−1.5","两边加 3，再除以 −2。"],
  [1,"在 $t=-1$ 从 1 跳到 −1，导数的冲激系数为 ____。","−2","右极限减左极限。"],
  [2,"本题梯形的频谱在零频处取值为 ____。","8","梯形面积等于两矩形面积之积。"],
  [7,"$e^{-2t}u(t)$ 的双边变换收敛域为 ____。","$\\operatorname{Re}s>-2$","右边信号向右涂，边界不取。"],
  [10,"连续综合题中，系统函数的两个极点是 ____。","−1、−2","分母因式分解为 $(s+1)(s+2)$。"],
  [11,"离散综合题中，因果系统的收敛域为 ____。","$\\lvert z\\rvert>6$","因果系统的收敛域在最外极点圆以外。"]
 ]
 const items=[
  ...all.slice(3).map((q,i)=>({i:i+3,kind:"long",prompt:q.prompt})),
  ...all.map((q,i)=>({i,kind:"choice",prompt:q.ask})),
  ...fills.map(([i,prompt,answer,why])=>({i,prompt,kind:"fill",answer,why}))
 ]
 const count=k=>({all:items.length+3,formula:all.length,map:"7 章",long:all.length})[k]??items.filter(r=>r.kind===k).length
 const options=chapters.map((n,i)=>`<option value="${i+1}">第 ${i+1} 章 · ${n}</option>`).join("")
 section.innerHTML=`<div class="cc-heading"><h3>计算与画图</h3><p>按课堂纪要、复习课件和教材例题排序。星级为复习建议，分值以正式试卷为准。</p></div>
 <div class="sg-work">
 <div class="cc-modes" role="group" aria-label="练习类型">${Object.entries(labels).map(([k,v])=>`<button type="button" data-kind="${k}">${v}<small>${count(k)}</small></button>`).join("")}</div>
 <div class="cc-tools"><select aria-label="章节" id="sg-ch"><option value="">全部章节</option>${options}</select>
 <select aria-label="重要程度" id="sg-rank"><option value="">全部星级</option><option value="5">五星</option><option value="4">四星</option></select>
 <input type="search" id="sg-find" placeholder="搜索题目、公式" aria-label="搜索专项题"><button type="button" data-sg="reset" title="重置筛选" aria-label="重置筛选">${I["rotate-ccw"]}</button></div>
 <div class="cc-line"><output aria-live="polite"></output><button data-sg="expand">展开全部解析</button></div>
 <div id="sg-pager"><button data-sg="prev" aria-label="上一题">${I["chevron-left"]}上一题</button><select aria-label="选择大题"></select><button data-sg="next" aria-label="下一题">下一题${I["chevron-right"]}</button></div>
 <div id="sg-body"></div></div>`
 const stepNames=[["旧左端","换算折点和右端","从左向右连线"],["先画斜率","补向下的冲激","检查另外两个跳变"],["反折再平移","进入与重合","移出与归零","写矩形频谱","相乘并检查零频"]]
 function card(q,i,practice=false){
  return {
   id:["transform","derivative","convolution"][i],number:num(i),title:q.title,sub:q.src,label:practice?"x(−2t+1)":"x(−2t−3)",
   topic:q.first,steps:q.steps.map((s,j)=>[stepNames[i][j],s]),prompt:fmt(q.prompt),answer:q.answer,wrong:q.tip,
   mnemonic:[["记忆口诀",q.rule]],fig:q.fig,eqn:[q.formula,...[["t=\\frac{r-b}{a}"],["\\Delta x=x(t_i^+)-x(t_i^-)"],["Y(j\\omega)=8\\,\\mathrm{Sa}(2\\omega)\\mathrm{Sa}(\\omega/2)e^{-j\\omega/2}"]][i]],
   blank:["标出原图的三个拐点。","先把跳变位置投影到下方时间轴。","蓝色是原信号，红色是反折后的窄矩形。"][i],
   draw:(step,t)=>draw(i,step,t,practice),slider:i===2?[-3,-1,2,3,3,3]:null
  }
 }
 const finals=window.mountFinals(section,all.slice(0,3).map((q,i)=>card(q,i)),card(variant,0,true),
  {id:"sig-finals",format:fmt,source:photo,subtitle:"课堂纪要 · 波形 5 分 · 求导 5 分 · 频谱 10 分"})
 const pins=$$(".fr-card"),modeBar=$(".sg-work")
 let mode="all",current=3,selected=[],open=false
 const byRank=(a,b)=>all[b.i].rank-all[a.i].rank||a.i-b.i
 const clean=s=>s.normalize("NFKC").toLowerCase().replace(/\s/g,"")
 function matches(q,extra=""){
  return (!$("#sg-ch").value||q.ch===+$("#sg-ch").value)&&(!$("#sg-rank").value||q.rank===+$("#sg-rank").value)&&
   clean([q.title,q.prompt,q.formula,q.rule,q.answer,q.ask,extra].join(" ")).includes(clean($("#sg-find").value))
 }
 const link=i=>`<button type="button" data-sg-link="${i}">${num(i)} · ${all[i].title}</button>`
 const graph=(i,kind)=>`<div class="sg-graph">${draw(i,99,3,false,kind)}</div>`
 function longAnswer(q,i){
  const extra=i<6?graph(i):[7,8,10,11].includes(i)?graph(i,"roc")+(i>=10?graph(i,"diagram"):""):""
  const names=["系统函数","冲激或脉冲响应","零状态响应","零极点与稳定性","直接型框图"]
  return `<h5>第一步怎么写</h5>${fmt(q.first)}<div class="sg-eq">${tex(q.formula)}</div>
   <ol>${q.steps.map((s,j)=>`<li>${[10,11].includes(i)?`<b>${names[j]}　</b>`:""}${fmt(s)}</li>`).join("")}</ol>
   <h5>标准答案</h5>${fmt(q.answer)}${extra}<p class="sg-tip">易错点　${fmt(q.tip)}</p>`
 }
 function row(r){
  const {i,kind}=r,q=all[i],choice=kind==="choice",long=kind==="long"
  const answer=long?longAnswer(q,i):choice?`正确选项 ${"ABC"[+q.correct]}　${fmt(q.why)}`:`${fmt(r.answer)}　${fmt(r.why)}`
  return `<article data-sg-unit="${i}" data-sg-kind="${kind}"><div class="sg-meta"><b>${"★".repeat(q.rank)}</b>　第 ${q.ch} 章 · ${long?q.src:choice?"配套选择":"配套填空"}</div>
  <h4>${long?"大题 ":choice?"选择 ":"填空 "}${num(long||choice?i:fills.findIndex(x=>x[0]===i))}　${q.title}</h4>
  <p>${fmt(r.prompt)}</p>${choice?`<div class="sg-opts">${q.opt.map((s,k)=>`<button data-opt="${k}">${"ABC"[k]}　${fmt(s)}</button>`).join("")}</div><output role="status"></output>`:""}
  <details ${open?"open":""}><summary>查看解析</summary>${answer}</details><div class="fr-source">${photo(q)}</div></article>`
 }
 function present(){
  const sheet=mode==="formula", map=mode==="map", long=mode==="long"
  const pinsOn=mode==="all"||long
  pins.forEach((el,i)=>el.hidden=!pinsOn||!matches(all[i]))
  finals.section.hidden=pins.every(el=>el.hidden)
  $$(".fr-toc button").forEach((b,i)=>b.hidden=pins[i].hidden)
  if(finals.section.hidden)finals.pause()
  $$(".cc-modes button").forEach(b=>b.setAttribute("aria-pressed",String(mode===b.dataset.kind)))
  const list=all.map((q,i)=>({q,i})).filter(({q})=>matches(q)).sort(byRank)
  selected=items.filter(r=>(mode==="all"||mode===r.kind)&&matches(all[r.i],r.prompt)).sort(byRank)
  const pager=$("#sg-pager"),body=$("#sg-body"),show=$('[data-sg="expand"]')
  pager.hidden=!long||!selected.length
  show.hidden=sheet||map||!selected.length
  show.textContent=open?"收起解析":"展开全部解析"
  const n=sheet||map?list.length:selected.length+pins.filter(el=>!el.hidden).length
  $(".cc-line output").textContent=sheet||map?`${n} 个考点`:`共 ${n} 题`
  if(!n){body.innerHTML="<p>没有符合条件的题目。</p>";return}
  if(sheet){
   body.innerHTML=`<div class="sg-sheet"><table><thead><tr><th>复习顺序</th><th>考点与题目</th><th>核心公式</th><th>条件与易错点</th></tr></thead><tbody>${list.map(({q,i})=>`<tr><td>${"★".repeat(q.rank)}<br>第 ${q.ch} 章</td><td>${link(i)}</td><td>${tex(q.formula)}</td><td>${fmt(q.tip)}</td></tr>`).join("")}</tbody></table></div>`
  }else if(map){
   body.innerHTML='<div class="sg-tree"><strong>信号与系统</strong><div>'+chapters.map((name,k)=>{
    const branch=list.filter(({q})=>q.ch===k+1)
    return branch.length?`<details open><summary>${k+1}　${name}</summary>${branch.map(({q,i})=>`<div>${link(i)}<span>${tex(q.formula)}</span><p>${q.rule}</p></div>`).join("")}</details>`:""
   }).join("")+'</div></div>'
  }else if(long&&selected.length){
   if(!selected.some(r=>r.i===current))current=selected[0].i
   const idx=selected.findIndex(r=>r.i===current)
   $("#sg-pager select").innerHTML=selected.map(({i})=>`<option value="${i}">${num(i)}　${all[i].title}</option>`).join("")
   $("#sg-pager select").value=current
   $('[data-sg="prev"]').disabled=idx===0
   $('[data-sg="next"]').disabled=idx===selected.length-1
   body.innerHTML=row(selected[idx])
  }else body.innerHTML=selected.map(row).join("")
 }
 function reset(){
  $("#sg-ch").value=$("#sg-rank").value=$("#sg-find").value=""
  open=false
 }
 function pick(i){
  current=i;open=false;present()
  modeBar.scrollIntoView({block:"start"})
 }
 section.addEventListener("click",e=>{
  const b=e.target.closest("button")
  if(!b)return
  const d=b.dataset
  if(d.sgPic){
   const dlg=document.getElementById("cc-photo")
   dlg.querySelector("strong").textContent=b.textContent
   dlg.querySelector("p").hidden=true
   dlg.querySelector("img").src="signal-img/"+d.sgPic+".png"
   dlg.showModal()
  }else if(d.kind){
   mode=d.kind;open=false;present()
   modeBar.scrollIntoView({block:"start"})
  }else if(d.sgLink!==undefined){
   reset();mode="long";current=+d.sgLink;present()
   ;(current<3?pins[current]:modeBar).scrollIntoView({block:"start"})
  }else if(d.opt!==undefined){
   const el=b.closest("article"),q=all[+el.dataset.sgUnit]
   for(const opt of el.querySelectorAll("[data-opt]"))opt.setAttribute("aria-pressed",String(opt===b))
   el.querySelector("output").innerHTML=(q.correct===d.opt?"答对了。":"再算一次。")+fmt(q.why)
  }else if(d.sg==="reset"){reset();present()}
  else if(d.sg==="expand"){
   open=!open
   $$("#sg-body article details").forEach(el=>el.open=open)
   b.textContent=open?"收起解析":"展开全部解析"
  }else if(d.sg==="next"||d.sg==="prev"){
   const idx=selected.findIndex(r=>r.i===current)+(d.sg==="next"?1:-1)
   if(selected[idx])pick(selected[idx].i)
  }
 })
 $("#sg-pager select").onchange=e=>pick(+e.target.value)
 $("#sg-ch").onchange=$("#sg-rank").onchange=$("#sg-find").oninput=present
 present()
 return {section,pause:finals.pause}
};
