(() => {
  "use strict";
  const subjects = ["Linux","信号与系统","通信原理","嵌入式","FPGA"];
  const normalize = value => String(value || "").normalize("NFKC").toLowerCase().replace(/\s+/g," ");
  const clean = value => String(value || "").replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]{1,120}>/g,"")
    .replace(/(?:sk-[\w-]{16,}|[?&#](?:pair|lan|coach)=[\w-]+)/g,"[已隐藏]").replace(/[ \t]+/g," ").trim();
  const visible = el => !!el?.getClientRects().length;
  const no = n => String(n).padStart(2,"0");
  const records = [];
  const lookup = new WeakMap();
  let built=false;
  function read(el) {
    const copy=el.cloneNode(true);
    for(const child of copy.querySelectorAll("script,style,.katex-html,annotation,textarea,input,select,.q-history,.trail,button:not(.le-option),.ai-item,dialog"))child.remove();
    return clean(copy.textContent.replace(/\s+/g," "));
  }
  function row(title,body,el,tag=""){
    const text=clean(body);
    if(!text)return;
    const entry={title:clean(title).slice(0,110),text:text.slice(0,4200),el,tag};
    entry.head=normalize(entry.title);entry.index=normalize(entry.text);
    records.push(entry);
    if(el)lookup.set(el,entry);
    return entry;
  }
  const units=".course-note,.focus-item,.examcard,.formula-item,.studycard,.primer,.question,.topic,.student-note,.chapter-check,[data-card]";
  function build(){
    if(built)return;
    built=true;
    const source=new Set();
    for(const root of document.querySelectorAll("section[data-course]")){
      const subject=subjects[+root.dataset.course];
      for(const el of root.querySelectorAll(units)){
        if(el.closest("#comm-calc,#le-overlay,#le-card,.inline-learning-host")||el.parentElement.closest(units))continue;
        const text=read(el);
        if(text.length<9||source.has(text))continue;
        source.add(text);
        const heading=el.querySelector(".focus-name strong,h3,h4,summary,.qstem,.stem,.topic-title")?.textContent||text;
        row(subject+" · "+clean(heading).replace(/\s+/g," ").slice(0,48),text,el,"知识点");
      }
    }
    window.signalLessons?.forEach((q,i)=>row("信号与系统 · 专项 "+no(i+1)+" "+q.title,
      [q.prompt,q.formula,...q.steps,q.answer,q.tip].join("\n"),null,"计算与画图"));
    const exercises=window.CommPractice?.items||[];
    const nodes=new Map([...document.querySelectorAll("#comm-calc article[data-qid]")].map(el=>[el.dataset.qid,el]));
    exercises.forEach((q,i)=>{
      const id=no(i+1), label=q.options?q.prompt.slice(0,35):q.name;
      const graph=nodes.get(q.id)?.querySelector(".st-graph svg")?.getAttribute("aria-label");
      row("通信原理 · 专项第 "+id+" 题 · "+label,
        [q.source,q.review?"总复习 PPT 第 "+q.review+" 页":"",q.prompt,...(q.options||[]),graph,q.formula,q.steps,q.answer,q.tip].filter(Boolean).join("\n"),
        nodes.get(q.id),"专项练习");
    });
    const rows=document.querySelectorAll("#cc-sheet tbody tr");
    window.CommPractice?.formulas.forEach(([star,ch,name,formula,tip],i)=>{
      row("通信原理 · 第 "+ch+" 章 · "+name,[formula,tip].join("\n"),rows[i],"核心公式");
    });
    for(const bank of [window.LEARNING_COMM_QUIZ_1,...(window.LEARNING_COMM_HOMEWORK_BANK?.exams||[]),...(window.LEARNING_EXAM_BANK?.exams||[])]){
      if(!bank)continue;
      bank.questions.forEach((q,i)=>row((bank.courseName||"学习通")+" · "+bank.title+" 第 "+(i+1)+" 题",
        [q.stem,...(q.options||[]),"答案 "+q.answer,q.analysis].join("\n"),null,"学习通"));
    }
  }
  function active(){
    const signals=document.querySelector("#signal-calc");
    if(visible(signals)){
      const center=innerHeight*.43;
      const current=[...signals.querySelectorAll(".fr-card,article[data-sg-unit],.sg-sheet tr,.sg-tree details")]
        .map(el=>({el,box:el.getBoundingClientRect()}))
        .filter(({box})=>box.height&&box.bottom>90&&box.top<innerHeight)
        .sort((a,b)=>Math.max(0,a.box.top-center,center-a.box.bottom)-Math.max(0,b.box.top-center,center-b.box.bottom))[0]?.el;
      if(current){
        const heading=current.querySelector("h4,summary,[data-sg-link]")?.textContent||"核心公式";
        return {title:"信号与系统 · "+heading,text:read(current),tag:"计算与画图",el:current};
      }
    }
    const live=document.querySelector("#le-card:not([hidden])");
    if(visible(live)&&live.querySelector(".le-prompt")){
      const title=clean(document.getElementById("le-title")?.textContent||"学习通");
      return {title:title+" · 当前题",text:clean([...live.querySelectorAll(".le-prompt,.le-option,.le-analysis")].map(n=>n.innerText).join("\n")).slice(0,2200),tag:"正在练习",el:live};
    }
    const one=document.querySelector('#comm-calc [data-kind="long"][aria-pressed="true"]');
    if(visible(one)){
      const el=document.querySelector('#comm-calc article:not([hidden])');
      if(visible(el)&&lookup.has(el))return lookup.get(el);
    }
    const center=innerHeight*.42;
    let first=null,best=-Infinity;
    for(const r of records){
      if(!r.el||r.el.hidden)continue;
      const rect=r.el.getBoundingClientRect();
      if(!rect.height||rect.bottom<80||rect.top>innerHeight)continue;
      const score=Math.min(380,Math.min(rect.bottom,innerHeight)-Math.max(rect.top,80))-
        Math.max(0,rect.top-center,center-rect.bottom)+(r.el.open?180:0);
      if(score>best){best=score;first=r}
    }
    if(first)return first;
    const section=Array.from(document.querySelectorAll("section[data-course]")).find(visible);
    const subject=section?subjects[+section.dataset.course]:"五科总览";
    const topic=section?.querySelector('[data-part][aria-pressed="true"],[data-mode][aria-pressed="true"]')?.innerText||"";
    const title=subject+" "+topic;
    const headings=section?[...section.querySelectorAll("h2,h3,h4,.focus-name strong")].filter(visible).map(e=>e.innerText).slice(0,12):subjects;
    return {title,text:clean(headings.join(" · ")||title),tag:"页面概览"};
  }
  function terms(value){
    const list=new Set();
    for(const word of normalize(value).match(/[\u3400-\u9fff]+|[a-z0-9]+(?:\.[0-9]+)?/g)||[]){
      if(/^[\u3400-\u9fff]/.test(word)){
        for(let i=0;i<word.length-1;i++)list.add(word.slice(i,i+2));
        if(word.length>2&&word.length<10)list.add(word);
      }else if(word.length>=2)list.add(word);
    }
    return [...list].filter(s=>!["这个","怎么","什么","解释","可以","一下","这道","题目","分析","讲解","内容","为什么","页面","帮我","给我","公式"].includes(s));
  }
  function retrieve(question,current){
    build();
    const query=terms(question).slice(0,40);
    const context=terms((current?.title||"")+" "+(current?.text||"").slice(0,110)).slice(0,24);
    const scored=[];
    const number=question.match(/(?:专项|大题|第)\s*0*(\d{1,3})\s*题/);
    const topic=subjects.find(n=>normalize(question).includes(normalize(n)));
    for(const r of records){
      if(r===current)continue;
      let score=0;
      for(const s of query)score+=(r.head.includes(s)?8:r.index.includes(s)?3:0)*Math.min(3,s.length/2);
      if(topic&&r.title.includes(topic)&&score)score+=10;
      if(number&&r.head.includes("专项第 "+no(+number[1])+" 题"))score+=150;
      if(current)for(const s of context)score+=r.head.includes(s)?1.7:r.index.includes(s)?.35:0;
      if(score>1)scored.push({r,score});
    }
    const result=[],seen=new Set();
    for(const {r} of scored.sort((a,b)=>b.score-a.score)){
      const key=r.index.slice(0,64);
      if(seen.has(key))continue;
      seen.add(key);result.push(r);
      if(result.length===5)break;
    }
    return result;
  }
  function capture(){
    build();
    const sel=getSelection(),selected=sel?.anchorNode?.parentElement;
    if(sel&&!sel.isCollapsed&&selected?.closest("section[data-course],#le-card")&&!selected.closest("#st-ai")){
      const area=selected.closest("section[data-course]");
      return {title:(subjects[+area?.dataset.course]||"复习页")+" · 选中文字",text:clean(sel.toString()).slice(0,1800),tag:"选段"};
    }
    return active();
  }
  function compose(question,scope,current,history){
    const focus=scope==="plain"?null:current;
    const refs=scope==="site"?retrieve(question,focus):[];
    const sources=[...(focus?[focus]:[]),...refs];
    const sourceList=sources.map((s,i)=>({id:i+1,来源:s.title,类型:s===focus?"当前网页自动引用":s.tag,材料:s.text.slice(0,s===focus?2100:595)}));
    const historyText=scope==="plain"?"":history.slice(-4).join("\n").slice(-900);
    const input=JSON.stringify({范围:scope==="site"?"五科站内检索":scope==="page"?"当前内容":"仅提问",
      当前网页:focus?.title||"未附带",依据:sourceList,前文:historyText,本次问题:question});
    return {input,sources:sourceList};
  }
  window.StudyContext={capture,compose,retrieve,stats:()=>{build();return records.reduce((a,r)=>{const k=r.title.split(" · ")[0];a[k]=(a[k]||0)+1;return a},{})}};
})();
