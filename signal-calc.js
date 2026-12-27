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
 const fills=[
  [0,"把旧坐标 $r=0$ 代入 $-2t-3=r$，新坐标为 ____。","−1.5","两边加 3，再除以 −2。"],
  [1,"在 $t=-1$ 从 1 跳到 −1，导数的冲激系数为 ____。","−2","右极限减左极限。"],
  [2,"两个矩形面积分别为 4 和 2，它们卷积后的频谱在零频处取值为 ____。","8","梯形面积等于两矩形面积之积。"],
  [7,"$e^{-2t}u(t)$ 的双边变换收敛域为 ____。","$\\operatorname{Re}s>-2$","右边信号向右涂，边界不取。"],
  [10,"$H(s)=(4s+3)/(s^2+3s+2)$ 的极点是 ____。","−1、−2","分母因式分解为 $(s+1)(s+2)$。"],
  [11,"因果系统 $H(z)=z(2z-1)/[(z-6)(z+1)]$ 的收敛域为 ____。","$\\lvert z\\rvert>6$","因果系统的收敛域在最外极点圆以外。"]
 ]
 const formulas=window.signalFormulas
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))
 const priority=[7,8,9,6,10,11,16,2,0,1,12,13,14,15,17,3,4,5]
 const deck=[]
 function push(i,kind,prompt,answer,options=[],correct=-1){
  const q=all[i]
  deck.push({id:kind+i,i,kind,ch:q.ch,rank:q.rank,title:q.title,prompt,answer,options,correct})
 }
 all.forEach((q,i)=>{
  push(i,"choice",q.ask,q.why,q.opt,+q.correct)
  if(i>=6)push(i,"long",q.prompt.replace("画出","写出").replace("画零极点及收敛域，判断稳定性并画直接型框图","写出零极点与收敛域并判断稳定性"),q.answer)
 })
 fills.forEach(([i,p,a,w])=>push(i,"fill",p,a+"。"+w))
 for(const exam of window.LEARNING_EXAM_BANK.exams){
  for(const q of exam.questions){
   if(q.type!=="single")continue
   const focus=window.SIGNAL_FOCUS_MAP.get(q.signalFocusId)
   const ch=q.signalChapter
   const i=ch===7?11:ch===6?10:16
   deck.push({id:exam.id+"-"+q.id,i,ch,rank:focus?.stars||3,kind:"exam",title:q.focusLabel||focus?.title||chapters[ch-1],
    prompt:esc(q.stem),answer:esc(q.analysis||""),options:q.options.map(s=>esc(s.replace(/^[A-F][.、．]\s*/,""))),
    correct:"ABCDEF".indexOf(q.answer),focus:q.signalFocusId})
  }
 }
 deck.sort((a,b)=>b.rank-a.rank||priority.indexOf(a.i)-priority.indexOf(b.i))
 const labels={deck:"按星级抽卡",formula:"核心公式",map:"思维导图",draw:"画图专项"}
 const types={choice:"专项选择",exam:"学习通",long:"计算与简答",fill:"填空"}
 const storage="signals-cards-v1"
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(storage))||{}}catch{}
 const again=new Set(Array.isArray(saved.again)?saved.again:[])
 let current=saved.current,mode="deck",queue=[],picked=-1,shown=false
 function save(){
  try{localStorage.setItem(storage,JSON.stringify({current,again:[...again]}))}catch{}
 }
 const options=chapters.map((n,i)=>`<option value="${i+1}">第 ${i+1} 章 · ${n}</option>`).join("")
 section.innerHTML=`<div class="cc-heading"></div>
 <div class="sg-work">
 <div class="cc-modes" role="group" aria-label="复习内容">${Object.entries(labels).map(([k,v],i)=>`<button type="button" data-kind="${k}">${I[["list-checks","sigma","network","pencil"][i]]}${v}<small>${[deck.length,formulas.length,"7 章",3][i]}</small></button>`).join("")}</div>
 <div class="cc-tools">
 <select id="sg-type" aria-label="题型"><option value="">全部题型</option>${Object.entries(types).map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}<option value="again">只看再练</option></select>
 <select aria-label="章节" id="sg-ch"><option value="">全部章节</option>${options}</select>
 <select aria-label="重要程度" id="sg-rank"><option value="">全部星级</option><option value="5">五星</option><option value="4">四星</option></select>
 <input type="search" id="sg-find" placeholder="搜索题目、公式" aria-label="搜索专项题"><button type="button" data-sg="reset" title="重置筛选" aria-label="重置筛选">${I["rotate-ccw"]}</button></div>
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
 const graph=(i,kind)=>`<div class="sg-graph">${draw(i,99,3,false,kind)}</div>`
 function longAnswer(q,i){
  const extra=[7,8,10,11].includes(i)?graph(i,"roc")+(i>=10?graph(i,"diagram"):""):""
  const names=["系统函数","冲激或脉冲响应","零状态响应","零极点与稳定性","直接型框图"]
  return `<h5>第一步怎么写</h5>${fmt(q.first)}<div class="sg-eq">${tex(q.formula)}</div>
   <ol>${q.steps.map((s,j)=>`<li>${[10,11].includes(i)?`<b>${names[j]}　</b>`:""}${fmt(s)}</li>`).join("")}</ol>
   <h5>标准答案</h5>${fmt(q.answer)}${extra}<p class="sg-tip">易错点　${fmt(q.tip)}</p>`
 }

 const body=$("#sg-body")
 $(".sg-work").after(finals.section)
 const clean=s=>s.normalize("NFKC").toLowerCase().replace(/\s/g,"")
 const equations=q=>q.eq.map(s=>`<div class="sc-equation">${tex(s)}</div>`).join("")
 const names=["信号导论","时域变换","系统时域","傅里叶变换","系统频域","拉普拉斯变换","Z 变换"]
 const prompts=["周期能否重复，能量是否有限？","什么时候发生变化，跳了多少？","已知输入和响应，怎么求输出？","频率成分和带宽如何变化？","经过系统后会失真吗？","积分在哪个半平面收敛？","极点在单位圆内还是圆外？"]
 function match(q){
  return (!$("#sg-ch").value||Number(q.ch)===+$("#sg-ch").value)&&(!$("#sg-rank").value||q.rank===+$("#sg-rank").value)&&
   clean([q.name,q.title,q.prompt,q.answer,q.use,q.tip,q.eq,...(q.options||[])].join(" ")).includes(clean($("#sg-find").value))
 }
 const badge=q=>`<b class="sc-rank">${"★".repeat(q.rank)}</b>　第 ${q.ch} 章 · ${chapters[q.ch-1]}`
 function sheet(list){
  return `<div class="sg-sheet"><table><thead><tr><th>重要程度</th><th>考点</th><th>核心公式</th><th>什么时候用 / 易错点</th></tr></thead><tbody>${list.map(q=>`<tr><td>${badge(q)}</td><td>${q.name}</td><td>${equations(q)}</td><td>${q.use}<p>${q.tip}</p></td></tr>`).join("")}</tbody></table></div>`
 }
 function mind(list){
  const groups=[["时域分析",[1,2,3]],["频域分析",[4,5]],["变换域与系统",[6,7]]]
  const branch=ch=>{
   const topics=list.filter(q=>q.ch===ch)
   return !topics.length?"":`<div class="sc-limb"><h5>第 ${ch} 章　${names[ch-1]}</h5><p>${prompts[ch-1]}</p>
    ${topics.map(q=>`<details><summary>${q.name}</summary>${equations(q)}<p>${q.use}</p><p class="sc-error">${q.tip}</p></details>`).join("")}</div>`
  }
  return `<div class="sc-root"><strong>信号与系统</strong><button data-sg="expand">${I.expand}展开公式</button></div><div class="sc-tree">${groups.map(([name,chs])=>{
   const children=chs.map(branch).join("")
   return children?`<div class="sc-branch"><h4>${name}</h4>${children}</div>`:""
  }).join("")}</div>`
 }
 function answer(r){
  if(r.kind==="long")return longAnswer(all[r.i],r.i)
  const mark=r.options.length?`<b>${picked<0?"正确答案":picked===r.correct?"答对了":"正确答案"}　${"ABCDEF"[r.correct]}</b>`:""
  return `${mark}<p>${fmt(r.answer)}</p>${r.kind!=="exam"?`<div class="sg-eq">${tex(all[r.i].formula)}</div>`:""}`
 }
 function cardView(){
  const at=queue.findIndex(r=>r.id===current),r=queue[at]
  body.innerHTML=`<article class="sc-card" data-sg-unit="${r.i}" data-sg-kind="${r.kind}" data-id="${r.id}">
   <div class="sc-head"><span>${badge(r)}</span><output>${at+1} / ${queue.length}</output></div>
   <progress max="${queue.length}" value="${at+1}"></progress>
   <div class="sc-question"><small>${types[r.kind]}　·　${esc(r.title)}</small><h4>${fmt(r.prompt)}</h4>
   ${r.options.length?`<div class="sc-choices">${r.options.map((s,i)=>`<button data-choice="${i}" class="${shown&&r.correct===i?"sc-right":shown&&picked===i?"sc-wrong":""}" aria-pressed="${picked===i}"><b>${"ABCDEF"[i]}</b><span>${fmt(s)}</span></button>`).join("")}</div>`:""}
   ${shown?`<div class="sc-answer" role="status">${answer(r)}</div>`:""}</div>
   <div class="sc-actions"><button data-sg="prev" ${at===0?"disabled":""}>${I["chevron-left"]}上一题</button>
   <button data-sg="flag" aria-pressed="${again.has(current)}">${I["book-marked"]}${again.has(current)?"已标记":"再练"}</button>
   <button data-sg="flip" class="sc-primary">${I["book-open"]}${shown?"收起答案":"查看答案"}</button>
   <button data-sg="next">${at+1===queue.length?"回到首题":"下一题"}${I["chevron-right"]}</button></div></article>`
 }
 function present(){
  const drawMode=mode==="draw",isDeck=mode==="deck"
  $(".cc-tools").hidden=drawMode
  $("#sg-type").hidden=!isDeck
  finals.section.hidden=!drawMode
  body.hidden=drawMode
  if(!drawMode)finals.pause()
  $$(".cc-modes button").forEach(b=>b.setAttribute("aria-pressed",String(mode===b.dataset.kind)))
  if(drawMode)return
  const type=$("#sg-type").value
  const list=isDeck?deck.filter(q=>match(q)&&(!type||(type==="again"?again.has(q.id):q.kind===type))):formulas.filter(match)
  if(!list.length){
   body.innerHTML=`<p class="sc-empty">${type==="again"&&isDeck?"暂无符合条件的再练题。":"没有匹配的内容。"}<button data-sg="reset">清除筛选</button></p>`
   return
  }
  if(!isDeck){body.innerHTML=mode==="map"?mind(list):sheet(list);return}
  queue=list
  if(!queue.some(r=>r.id===current)){current=queue[0].id;shown=false;picked=-1}
  cardView()
 }
 function reset(){
  for(const el of $$(".cc-tools select,.cc-tools input"))el.value=""
  current=null;shown=false;picked=-1;present()
 }
 function move(delta){
  const index=queue.findIndex(q=>q.id===current)
  current=queue[(index+queue.length+delta)%queue.length].id
  shown=false;picked=-1;save();cardView()
  if(body.getBoundingClientRect().top<80)body.scrollIntoView({block:"start"})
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
   mode=d.kind;present()
  }else if(d.choice!==undefined){
   picked=+d.choice;shown=true;cardView()
  }else if(d.sg==="flip"){shown=!shown;picked=-1;cardView()}
  else if(d.sg==="flag"){
   if(again.has(current))again.delete(current)
   else again.add(current)
   save();present()
  }else if(d.sg==="next"||d.sg==="prev")move(d.sg==="prev"?-1:1)
  else if(d.sg==="reset")reset()
  else if(d.sg==="expand"){
   const expanded=$$(".sc-tree details").some(el=>!el.open)
   $$(".sc-tree details").forEach(el=>el.open=expanded)
   b.innerHTML=I.expand+(expanded?"收起公式":"展开公式")
  }
 })
 function filter(){
  picked=-1;shown=false
  if(mode==="deck")current=null
  present()
 }
 $$(".cc-tools select").forEach(el=>el.onchange=filter)
 $("#sg-find").oninput=filter
 present()
 return {section,pause:finals.pause}
};
