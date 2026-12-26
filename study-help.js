(() => {
  "use strict";
  function text(s) {
    return String(s||"").replace(/<br\s*\/?>/gi,"\n").replace(/<\/?(?:sub|sup)>/gi,"")
      .replace(/<[^>]{1,100}>/g,"").replace(/[ \t]+/g," ").trim();
  }
  const clean=s=>text(s).normalize("NFKC").toLowerCase().replace(/[\s(),.、。？?]/g,"");
  function quiz(stem){
    const list=[window.LEARNING_COMM_QUIZ_1,...(window.LEARNING_COMM_HOMEWORK_BANK?.exams||[]),...(window.LEARNING_EXAM_BANK?.exams||[])];
    for(const bank of list){
      const found=bank?.questions?.find(q=>clean(q.stem)===clean(stem));
      if(found)return found;
    }
  }
  const starts=/^(?:这|那|该|本|第|上|前|当前|刚才|怎么|为啥|为什么|如何|请|讲|帮|说|答案|解|画|分步|梳理|出一|能否|看|简|详细|只|给|做|啥|什么意思|不用|你|我|提示|公式|多说|换个)/;
  const guide=/怎么|如何|解释|不懂|这道|这个|这题|简要|简短|精简|说人话|易错|选哪个|答案|画图|解题|讲解|第一步|提示|公式|示范|不会|求解|看不懂|写法|做法|选择|解答|直接给/;
  function bits(q,source){
    if(!q||!/(不归零|NRZ|单极性|波形|怎么|画|讲解|这个)/i.test(q+" "+source))return null;
    const match=q.match(/(?:^|[^01])([01]{2,18})(?:[^01]|$)/);
    if(!match&&source!=="W3")return null;
    if(match&&!/NRZ|不归零|单极/i.test(q)&&source!=="W3")return null;
    if(/双极|(^|[^不])归零|2[AFPD]|差分|曼彻/i.test(q))return null;
    const seq=match?match[1]:"10110";
    const cells=Array.from(seq);
    const kept=cells.flatMap((v,i)=>v==="1"&&cells[i+1]==="1"?[i+1]:[]);
    const detail=kept.length?"第 "+kept[0]+" 格和第 "+(kept[0]+1)+" 格都是 1，中间那条虚线处不能往下画。":"只有相邻两位不同时才需要画竖线。";
    const answer="**"+seq+" 的单极性不归零波形**\n\n"+
      "把时间轴等分成 "+cells.length+" 格，每格宽度为 \\(T\\)。1 画在 \\(A\\)，0 画在零电平。每一格的横线都要画满。\n\n"+
      "| 码元 | "+cells.join(" | ")+" |\n|---|"+"---|".repeat(cells.length)+"\n| 电平 | "+cells.map(v=>v==="1"?"A":"0").join(" | ")+" |\n\n"+
      "**容易画错的地方**　"+detail;
    return {answer,seq};
  }
  function excerpt(record){
    const s=text(record?.材料);
    return s.length>850?s.slice(0,850)+"…":s;
  }
  function guideAnswer(q,question){
    const hint=/提示|不[要用]?给答案|别说答案/.test(question);
    const short=/简短|精简|只[要说给写].*答案|直接给答案|简洁/.test(question);
    const result=text(q.answer);
    if(hint)return "**先看这一步**\n\n"+text(q.formula||q.tip||q.steps?.split(/[。；]/)[0]||q.prompt);
    if(short&&result)return result;
    const parts=[];
    if(q.key)parts.push("**答案　"+q.key+"**");
    if(q.formula)parts.push("**用到的关系**\n\n"+text(q.formula));
    if(q.steps)parts.push(text(q.steps));
    if(result&&!q.key)parts.push("**结果**　"+result);
    if(q.tip)parts.push("**易错点**　"+text(q.tip));
    return parts.join("\n\n");
  }
  function answer(question,current,scope,pack){
    const plain=scope==="plain";
    const id=plain?null:current?.el?.dataset.qid;
    const items=window.CommPractice?.items||[];
    const no=question.match(/(?:专项|大题|第)\s*0*([1-9]\d{0,2})\s*题/);
    const direct=no&&scope==="site"?items[Number(no[1])-1]:null;
    const active=direct||items.find(q=>q.id===id);
    const sources=pack.sources||[];
    const main=sources[0];
    const refs=scope==="site"?StudyContext.retrieve(question,null):[];
    const prompt=question.trim();
    const wantHint=/提示|不[要用]?给答案|别说答案/.test(prompt);
    const topic=/^(.{2,22})(怎么计算|是什么|什么意思|怎么算|原理|的公式|怎么用|公式|怎么求)[？?。]*$/.exec(prompt)?.[1];
    const hasTopic=topic&&!starts.test(topic)&&!clean(current?.text).includes(clean(topic));
    if(!hasTopic&&!wantHint&&!/同类题|类似题|变式/.test(prompt)){
      const draw=bits(prompt,active?.id);
      if(draw)return {...draw,qid:"",sources:main?[main]:[]};
    }
    if(active&&/同类题|类似题|变式/.test(prompt)){
      const other=items.find(q=>q.id!==active.id&&q.group===active.group&&q.kind===active.kind)||
        items.find(q=>q.id!==active.id&&q.chapter===active.chapter&&q.kind===active.kind);
      if(other)return {answer:"**同类练习 · 专项第 "+(items.indexOf(other)+1)+" 题**\n\n"+text(other.prompt)+"\n\n"+(other.options||[]).join("\n\n"),sources:[]};
    }
    if(active&&!hasTopic&&(direct||starts.test(prompt)||guide.test(prompt)||!refs.length)){
      return {answer:guideAnswer(active,prompt),qid:active.id,sources:direct?[]:main?[main]:[]};
    }
    if(!plain&&current?.tag==="正在练习"&&!hasTopic&&guide.test(prompt)){
      const q=quiz(current.el?.querySelector(".le-prompt")?.innerText);
      if(q)return {answer:(wantHint?"":"**答案　"+q.answer+"**\n\n")+text(q.analysis),sources:main?[main]:[]};
    }
    if(scope==="page"||(!plain&&current&&current.tag!=="页面概览"&&guide.test(prompt)&&!hasTopic)){
      return {answer:"**"+current.title+"**\n\n"+excerpt(main),sources:main?[main]:[]};
    }
    if(refs.length){
      const filtered=refs.filter(r=>!hasTopic||r.head.includes(clean(topic))||r.index.includes(clean(topic)));
      const list=(filtered.length?filtered:refs).slice(0,3);
      const best=list[0],q=items.find(t=>t.id===best.el?.dataset.qid);
      const src=list.map((r,i)=>({id:i+1,来源:r.title,材料:r.text.slice(0,850)}));
      return {answer:"**"+best.title+"**\n\n"+(q?guideAnswer(q,prompt):excerpt(src[0])),qid:q?.id,sources:src};
    }
    return {answer:"题库里暂时没有找到对应内容。可以输入具体考点，例如“香农公式”，或打开一道题使用分步讲解。",sources:[]};
  }
  window.StudyHelp={answer};
})();
