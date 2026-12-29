(() => {
  'use strict';
  const root = document.querySelector('#course3');
  const papers = window.embeddedPapers;
  const list = root.querySelector('.examlist');
  const titles = Array.from(root.querySelectorAll('.course-note h3'), h => h.textContent);
  const select = root.querySelector('#embedded-paper');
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
    select.add(new Option(paper.title+' · '+paper.questions.length+' 题',paper.id));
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
})();
