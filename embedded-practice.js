(() => {
  'use strict';
  const root = document.querySelector('#course3');
  const papers = window.embeddedPapers;
  const list = root.querySelector('.examlist');
  const titles = Array.from(root.querySelectorAll('.course-note h3'), h => h.textContent);
  const figureLabels = {
    'h4-8':'虚拟地址与物理地址的页框映射',
    'h6-4':'ARM 指令和初始寄存器值',
    'h6-9':'ARM 位清除指令和初始寄存器值',
    'h10-12':'S5PV210 启动流程',
    'h10-18':'异步串行通信字符帧'
  };
  const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function card(paper,q) {
    const test = paper.id === 'e2';
    const id = paper.id+'-'+q.num;
    const serial = String(q.num).padStart(2,'0');
    const caption = test?'综合测验 2':'作业 '+paper.id.slice(1)+' · '+paper.title.replace(/（客观题版）|\(客观题版\)/g,'');
    const marks = q.correct?' data-record="orig3-'+id+'" data-correct="'+q.correct+'"':'';
    const image = q.image?'<a class="emb-figure" target="_blank" rel="noopener" href="'+q.image+'"><img loading="lazy" src="'+q.image+'" alt="'+figureLabels[id]+'"></a>':'';
    const attachment=q.attachment?'<p class="intro">原卷附件名　'+escape(q.attachment)+'</p>':'';
    const choices = q.options.map((option,i)=>{
      const letter='ABCDE'[i];
      const label='<b>'+letter+'</b><span>'+escape(option)+'</span>';
      if(q.correct)return '<button class="pick" data-letter="'+letter+'" aria-pressed="false">'+label+'</button>';
      return '<label class="pick"><input type="'+(q.type==='多选题'?'checkbox':'radio')+'" name="choose-'+id+'">'+label+'</label>';
    }).join('');
    const response = choices?'<div class="quizoptions">'+choices+'</div>':
      '<textarea rows="'+(q.type==='填空题'?2:4)+'" aria-label="第 '+q.num+' 题作答" placeholder="写下你的答案"></textarea>';
    const submit = q.correct.length>1?'<button class="submit" data-grade>提交多选答案</button>':'';
    return '<article class="examcard studycard" data-card data-bank="'+(test?'测验2':'作业')+'" data-paper="'+paper.id+'" data-pair="'+q.unit+'" data-serial="'+q.num+'"'+marks+'>'+
      '<div class="eyebrow"><b>'+escape(caption)+' · '+serial+'</b><span>'+q.type+' · '+escape(String(q.points||''))+(q.correct?'':' · 自评')+'</span></div>'+
      '<h4>'+escape(q.stem)+'</h4>'+image+attachment+response+submit+'<div role="status" class="answer-msg"></div>'+
      '<details class="resolution"><summary>'+(q.correct?'核对解析':'参考解析 · 不计分')+'</summary><p class="tip">'+
      (q.correct?'<b>参考答案　'+q.correct+'</b> ':'')+escape(q.analysis)+'</p></details>'+
      '<div class="trail"><button class="route" data-visit="'+q.unit+'">'+escape(titles[q.unit-1])+' →</button>'+
      (q.correct?'<button class="route" data-again>重新作答</button>':'')+'</div></article>';
  }
  const exam=papers.find(p=>p.id==='e2');
  list.querySelector('[data-bank="测验3"]').insertAdjacentHTML('beforebegin',exam.questions.map(q=>card(exam,q)).join(''));
  for(const paper of papers){
    if(paper===exam)continue;
    list.insertAdjacentHTML('beforeend',paper.questions.map(q=>card(paper,q)).join(''));
  }
  for(const field of list.querySelectorAll('[data-paper] textarea')){
    const {paper,serial}=field.closest('article').dataset;
    const key='embedded-draft-'+paper+'-'+serial;
    try{field.value=localStorage.getItem(key)||''}catch{}
    field.oninput=()=>{
      try{localStorage.setItem(key,field.value)}catch{
        field.nextElementSibling.textContent='当前浏览器无法保存草稿。';
      }
    };
  }

  // Reuse the source cards so search, lesson checks and the drawer share one answer key.
  const lessons = [...root.querySelectorAll('.course-note')];
  const groups = new Map([['quiz1','测验 1 补充'],['quiz2','综合测验 2'],['quiz3','测验 3']]);
  for(const paper of papers){
    if(paper!==exam)groups.set(paper.id,'作业 '+paper.id.slice(1)+' · '+paper.title.replace(/（客观题版）|\(客观题版\)/g,''));
  }
  groups.set('test','入门自测');
  const types = {'单选':'single','多选':'multiple','判断':'judge','填空':'fill','简答':'short'};
  const byRecord = new Map();
  function toQuestion(node){
    const {record,correct,unitid,pair,paper,bank,serial}=node.dataset;
    const group = unitid?'test':paper==='e2'?'quiz2':paper||bank.replace('测验','quiz');
    const id = unitid||String(Number(serial)-(group==='quiz3'?30:0));
    const unit = unitid||pair;
    const body = unitid?node.querySelector('.onecheck'):node;
    const tip = body.querySelector('.tip').cloneNode(true);
    tip.querySelector('b')?.remove();
    let options = [...body.querySelectorAll('.pick span')].map(o=>o.textContent);
    if(!options.length)options=[...body.querySelectorAll(':scope > p:not(.intro)')].map(o=>o.textContent.replace(/^[A-E]\s+/,''));
    const label = body.querySelector('.eyebrow span')?.textContent.split(' · ')[0].replace(/题$/,'');
    const question = {
      ownerId:'embedded-'+group,id,group,unit,record,
      type:types[label]||(options.length===2?'judge':correct?.length>1?'multiple':'single'),
      stem:body.querySelector('h4').textContent,options,answer:correct||'',self:!correct,
      analysis:tip.textContent.trim(),caption:groups.get(group)+' · 第 '+id+' 题',
      image:body.querySelector('img'),attachment:body.querySelector('.intro')?.textContent,
      draft:body.querySelector('textarea'),lesson:titles[unit-1],
      get saved(){return node.dataset.saved||''},
      saveAnswer(answer){setAnswer(node,answer,false,true)}
    };
    if(record)byRecord.set(record,question);
    return question;
  }
  const originals=[...list.querySelectorAll('[data-bank]')].map(toQuestion);
  const intro=lessons.map(toQuestion);
  function deck(key,title,questions){
    const graded=questions.filter(q=>!q.self).length;
    return {
      id:'embedded-'+key,course:'embedded',courseName:'嵌入式系统',title,
      questions,source:'嵌入式系统 · '+title,meta:questions.length+' 题',
      note:(graded?'自动判分 '+graded+' 题。':'')+(graded<questions.length?'自评 '+(questions.length-graded)+' 题，不计入正确率。':'')+'答案仅供复习参考。'
    };
  }
  const {full,major,extra}=window.EmbeddedFinals;
  // Keep original question objects: ownerId + id identify progress across decks.
  const quizzes=originals.filter(q=>q.group.startsWith('quiz'));
  const priority=deck('priority','测验与上年期末混刷',[...quizzes,...full,...extra]);
  priority.mixed=true;
  priority.source=`测验 ${quizzes.length} 题 · 上年整卷 ${full.length} 题 · 补充卷 ${extra.length} 题`;
  const decks=[
    priority,
    deck('final','上年期末 · 四页整卷',full),
    deck('major','期末大题 · 50 分',major),
    deck('extra','五页卷 · 第 1 页',extra),
    deck('bank','全部测验与作业',originals)
  ];
  for(const d of decks){
    if(d===priority||d.id==='embedded-bank')continue;
    d.past=true;
    d.note+=' 题目按照片整理，缺图及口径有歧义的题目自评。';
  }
  for(const [key,title] of groups){
    if(key==='h1')decks.push(deck('homework','全部作业',originals.filter(q=>q.group.startsWith('h'))));
    decks.push(deck(key,title,key==='test'?intro:originals.filter(q=>q.group===key)));
  }
  const host=root.querySelector('#embedded-cards');
  function mount(state){
    const drawer=window.LearningExamDrawer;
    if(!drawer)return;
    let key=state.page==='test'?'test':state.subset==='作业'?state.paper||'homework':state.subset.replace('测验','quiz')||'bank';
    let choices=decks;
    if(state.pair){
      const related=originals.filter(q=>q.unit===state.pair);
      key='unit'+state.pair;
      choices=[deck(key,titles[state.pair-1],related.length?related:[intro[state.pair-1]]),...decks];
    }else if(state.page==='wrong'){
      key='course';
      choices=[deck(key,'期末、原题与入门自测',[...full,...extra,...originals,...intro]),...decks];
    }
    drawer.mountInline(host,'embedded-'+key,{exams:choices,questionId:state.serial,wrong:state.page==='wrong'});
    state.serial='';
  }
  function selectDeck(id){
    const key=id.slice('embedded-'.length);
    if(!decks.some(d=>d.id===id))return;
    const subset=key.startsWith('quiz')?key.replace('quiz','测验'):key.startsWith('h')?'作业':['priority','final','major','extra'].includes(key)?key:'';
    Object.assign(stateFor(root),{page:key==='test'?'test':'bank',subset,pair:'',paper:/^h\d/.test(key)?key:'',serial:''});
    const url=new URL(location.href);
    url.hash=id;
    if(url.href!==location.href)history.replaceState(history.state,'',url);
  }
  // Match by paper and serial, since the same topic can use different operands.
  const demonstrations={
    quiz1:{2:'bl',3:'mov',5:'mvn',7:'modes',8:'bic',9:'priority',10:'memory',11:'modes',17:'ldr',18:'registers',19:'thumb',20:'status',22:'modes',23:'banks',25:'bl',26:'status'},
    quiz2:{1:'status',3:'ldr',5:'priority',6:'memory',8:'bic',10:'modes',11:'modes',12:'mvn',13:'bl',15:'modes',16:'registers',17:'thumb',19:'mov',21:'banks',23:'status',25:'modes',30:'bl'},
    quiz3:{1:'bl',6:'status',10:'bic',11:'priority',21:'status'},
    final:{2:'memory',4:'priority',12:'modes',15:'bl',16:'modes',20:'banks',23:'status',26:'modes',27:'mvn'}
  };
  function attachLab(card,question){
    const topic={
      final:{3:'address',5:'boot',6:'nzcv',22:'nzcv',27:'mvn',29:'perms',31:'boot'},
      quiz2:{20:'address'},quiz3:{24:'boot'},h10:{1:'boot',12:'boot'},test:{16:'boot'}
    }[question.group]?.[question.id];
    const lab=demonstrations[question.group]?.[question.id];
    if(!topic&&!lab)return;
    const button=document.createElement('button');
    button.type='button';
    button.className='emb-demo';
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML=window.studyIcons.play+'动态演示';
    card.querySelector('.le-prompt').after(button);
    button.onclick=()=>{
      const dialog=document.createElement('dialog');
      dialog.className='emb-lab-dialog';
      dialog.setAttribute('aria-label','题目动态演示');
      dialog.innerHTML=`<div><strong></strong><button type="button" autofocus>${window.studyIcons.x}返回作答</button></div><iframe title="ARM 交互实验"></iframe>`;
      dialog.querySelector('strong').textContent=question.caption;
      const frame=dialog.querySelector('iframe');
      if(topic){
        frame.title='嵌入式系统分步讲解';
        frame.src='embedded-lessons.html#'+topic;
      }else frame.src=`ARM-lab.html?lab=${lab}&example=${question.group}-${question.id}`;
      const closeDemo=event=>{
        if(event.source!==frame.contentWindow || event.data!=='close-embedded-demo')return;
        if(location.protocol==='file:' || event.origin===location.origin)dialog.close();
      };
      window.addEventListener('message',closeDemo);
      dialog.querySelector('button').onclick=()=>dialog.close();
      dialog.onclose=()=>{
        window.removeEventListener('message',closeDemo);
        dialog.remove();
      };
      document.body.append(dialog);
      dialog.showModal();
    };
  }
  window.EmbeddedPractice={mount,selectDeck,byRecord,host,attachLab};
})();
