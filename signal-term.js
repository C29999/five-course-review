(()=>{
  'use strict';
  const {topics,quiz,extra}=window.signalTermData, icon=window.studyIcons;
  const $=id=>document.getElementById(id);
  const fmt=n=>String(n).padStart(2,'0');
  const text=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
  const math=(tex,display=false)=>{
    const s=katex.renderToString(tex,{throwOnError:false,trust:false,strict:'ignore',displayMode:display});
    return display?'<span class="blockmath">'+s+'</span>':s;
  };
  const prose=s=>s.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g).map(v=>v.startsWith('$$')?math(v.slice(2,-2),true):v.startsWith('$')?math(v.slice(1,-1)):text(v)).join('');
  const storageKey='signal-term.v1';
  const progress={known:[],answers:{},wrong:[],last:{}};
  try{Object.assign(progress,JSON.parse(localStorage.getItem(storageKey)))}catch{}
  const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{$('save-error').hidden=false}};
  const link=(tab,id,desc,klass='')=>'<a class="'+klass+'" href="#'+tab+'-'+id+'">'+desc+'</a>';
  let mode='',id=1,missOnly=false,rows=[],draft=null;
  const sections={topic:['考点精讲','book-open',topics],quiz:['专项练习','pencil',quiz],laplace:['双边变换','sigma',extra],wrong:['错题本','book-marked',quiz]};
  const wrongItems=()=>quiz.filter(q=>progress.wrong.includes(q.id));
  const letter=n=>'ABCDE'[n];
  const known=n=>progress.known.includes(n);
  const checked=q=>Number.isInteger(progress.answers[q.id]);
  const right=q=>q.correct.includes(progress.answers[q.id]);
  const answered=()=>quiz.filter(checked);
  const contents=()=>mode==='wrong'?wrongItems():sections[mode][2];
  function tabs(){
    $('tabs').innerHTML=Object.entries(sections).map(([key,[title,svg,set]])=>{
      const count=key==='wrong'?wrongItems().length:key==='laplace'?'':set.length;
      const dest=key==='wrong'?wrongItems()[0]?.id||1:key===mode?id:progress.last[key]||1;
      return '<a href="#'+key+'-'+dest+'" aria-current="'+(key===mode)+'">'+icon[svg]+title+'<small>'+count+'</small></a>';
    }).join('');
  }
  function toggleMenu(open){
    $('side').classList.toggle('open',open);
    $('menu').setAttribute('aria-expanded',String(open));
    $('menu').innerHTML=(open?icon.x:icon['list-checks'])+(open?'收起':'目录');
    if(open)centerCurrent();
  }
  function centerCurrent(){
    const target=$('list').querySelector('[aria-current=true]');
    if(!target)return;
    const r=target.getBoundingClientRect(),a=$('list').getBoundingClientRect();
    if(r.y<a.y||r.bottom>a.bottom)$('list').scrollTop+=r.y-a.y-42;
  }
  const normalize=s=>s.normalize('NFKC').replace(/[\s_{}\\]/g,'').toLowerCase();
  function directory(){
    const term=normalize($('find').value.trim()),data=contents();
    const isTopic=mode==='topic',qs=mode==='quiz',points=progress.known.length;
    $('subtitle').textContent=({topic:'考点目录',quiz:'练习题',wrong:'待订正',laplace:'教材重点'})[mode];
    $('stats').textContent=isTopic?points+' / 45 已掌握':qs?answered().length+'/13 已答　'+quiz.filter(right).length+' 对':mode==='wrong'?wrongItems().length+' 题':'第 308～311 页';
    $('meter').hidden=!isTopic&&!qs;
    $('meter').max=data.length||1;
    $('meter').value=isTopic?points:answered().length;
    $('filter').innerHTML=isTopic||qs?'<label><input type="checkbox" id="unseen" '+(missOnly?'checked':'')+'>'+(isTopic?'只看未掌握':'只看未作答')+'</label>':'';
    rows=data.filter(row=>{
      if(missOnly&&(isTopic?known(row.id):qs&&checked(row)))return false;
      if(!term)return true;
      if(/^\d+$/.test(term))return Number(term)===row.id;
      return normalize([row.title,row.label,row.book,row.group,row.question,row.rule,...(row.eq||[]),...(row.rows||[])].join(' ')).includes(term);
    });
    const groupFor=t=>isTopic?t.group:mode==='laplace'?'双边拉普拉斯变换':mode==='wrong'?'重新作答':'按练习文档顺序';
    let group='',lines='';
    for(const r of rows){
      if(group!==groupFor(r)){group=groupFor(r);lines+='<h3>'+text(group)+'</h3>'}
      const checkedBefore=!isTopic&&mode!=='laplace'&&checked(r);
      const flag=isTopic&&known(r)||checkedBefore&&right(r)?icon.check:checkedBefore?icon.x:'';
      lines+='<a href="#'+mode+'-'+r.id+'" aria-current="'+(r.id===id)+'" class="'+(checkedBefore&&!right(r)?'wrong':'')+'"><small>'+fmt(r.id)+'</small><span>'+text(r.title)+'</span>'+flag+'</a>';
    }
    $('list').innerHTML=lines||'<div class="empty">'+(term?'没有匹配的条目':missOnly?'这一组已完成':'暂时没有错题')+'</div>';
    if(!term)centerCurrent();
    else $('list').scrollTop=0;
  }
  const steps=a=>'<ol>'+a.map(s=>'<li>'+prose(s)+'</li>').join('')+'</ol>';
  const warn=s=>'<div class="tip"><strong>易错点</strong>'+prose(s)+'</div>';
  function related(q){
    return '<div class="related"><b>对应考点</b>'+q.refs.map(i=>link('topic',i,fmt(i)+' '+text(topics[i-1].title)+icon['chevron-right'])).join('')+'</div>';
  }
  function knowledge(t){
    const refs=quiz.filter(q=>q.refs.includes(t.id));
    const guide=refs.length?'<div class="related"><b>配套练习</b>'+refs.map(q=>link('quiz',q.id,'第 '+q.id+' 题'+icon['chevron-right'])).join('')+'</div>':'';
    const supp=[31,33,34,36,37,38].includes(id)?'<div class="links">'+link('laplace',1,icon.sigma+' 6.1.6　双边变换与收敛域')+link('laplace',2,icon.sigma+' 6.1.7　八条性质')+'</div>':'';
    return '<div class="eyebrow"><span>'+t.group+'　 /　考点 '+fmt(id)+'</span><button id="master" aria-pressed="'+known(id)+'">'+(known(id)?icon.check+'已掌握':icon.plus+'标为掌握')+'</button></div>'+
    '<h2>'+text(t.title)+'</h2><div class="caption">教材　'+text(t.book)+'</div>'+
    '<p class="rule">'+prose(t.rule)+'</p>'+
    (t.eq.length?'<div class="equations">'+t.eq.map(eq=>math(eq,true)).join('')+'</div>':'')+
    (t.fig||'')+'<h3>跟着例题做</h3>'+steps(t.steps)+warn(t.trap)+guide+supp;
  }
  function supplement(item){
    let result='<div class="eyebrow">'+text(item.book)+'</div><h2>'+text(item.title)+'</h2>',table=false;
    for(const l of item.rows){
      if(l.startsWith('|')){
        if(!table)result+='<div class="property"><table>';
        table=true;
        result+='<tr>'+l.slice(1).split('|').map(v=>'<td>'+prose(v)+'</td>').join('')+'</tr>';
        continue;
      }
      if(table){table=false;result+='</table></div>'}
      if(l==='@plot')result+=item.fig;
      else if(l.startsWith('$$')){
        const pieces=l.slice(2,-2).split(/,\\qquad\s*/);
        for(const expr of pieces){
          const split=expr.indexOf('=\\left[');
          result+=split<0?math(expr,true):math(expr.slice(0,split),true)+math(expr.slice(split),true);
        }
      }
      else if(l.startsWith('! '))result+='<div class="tip">'+prose(l.slice(2))+'</div>';
      else if(l.startsWith('## '))result+='<h3>'+prose(l.slice(3))+'</h3>';
      else if(l.trim())result+='<p class="paragraph">'+prose(l)+'</p>';
    }
    return result+'<div class="related"><b>相关考点</b>'+link('topic',33,'33　连续系统收敛域')+link('topic',38,'38　零极点图')+'</div>';
  }
  function exercise(q){
    const answeredNow=checked(q)&&draft===null;
    const chosen=answeredNow?progress.answers[id]:draft;
    const list=q.options.map((op,i)=>{
      const ok=answeredNow&&q.correct.includes(i);
      const bad=answeredNow&&chosen===i&&!ok;
      return '<label class="option'+(ok?' good':bad?' bad':'')+'"><input type="radio" name="answer" value="'+i+'" '+(chosen===i?'checked':'')+' '+(answeredNow?'disabled':'')+'><b>'+letter(i)+'</b><span>'+prose(op)+'</span>'+(ok?icon.check:bad?icon.x:'')+'</label>';
    }).join('');
    const tried=answeredNow?'<div class="result'+(right(q)?'':' bad')+'" role="status"><b>'+(right(q)?'答对了':'本题需订正')+'　答案 '+q.correct.map(letter).join(' 或 ')+'</b><button id="retry">'+icon['rotate-ccw']+'重做本题</button></div>'+
      '<h3>分步解析</h3>'+steps(q.steps)+(q.note?'<div class="tip"><strong>'+([2,12].includes(id)?'原题说明':'提醒')+'</strong>'+prose(q.note)+'</div>':'')+related(q):
      '<div class="actions"><button id="check" class="primary" '+(chosen==null||chosen<0?'disabled':'')+'>'+icon.check+'核对答案</button></div>';
    return '<div class="eyebrow"><span>'+(mode==='wrong'?'错题重练':'专项练习')+'　 /　第 '+fmt(id)+' 题</span><span>单选</span></div><h2>'+text(q.title)+'</h2><p class="stem" id="stem">'+prose(q.question)+'</p><fieldset aria-labelledby="stem">'+list+'</fieldset>'+tried;
  }

  function fit(){
    const header=document.querySelector('header');
    document.documentElement.style.setProperty('--bar',header.offsetHeight+'px');
    for(const eq of document.querySelectorAll('.blockmath')){
      eq.style.fontSize='';
      if(eq.clientWidth>0&&eq.scrollWidth>eq.clientWidth){
        const size=parseFloat(getComputedStyle(eq).fontSize);
        eq.style.fontSize=Math.max(12,Math.floor(10*size*eq.clientWidth/eq.scrollWidth)/10)+'px';
      }
    }
  }
  function show(keep=false){
    tabs();directory();
    const row=sections[mode][2][id-1];
    const empty=mode==='wrong'&&!progress.wrong.includes(id)&&!keep;
    let panel;
    if(empty){
      panel='<div class="empty"><h2>当前没有待订正的题</h2><p>已答 '+answered().length+' 题，答对 '+quiz.filter(right).length+' 题。</p>'+link('quiz',quiz.find(q=>!checked(q))?.id||1,'回到专项练习'+icon['arrow-right'],'primary')+'</div>';
    }else{
      panel=mode==='topic'?knowledge(row):mode==='laplace'?supplement(row):exercise(row);
      let pool=contents();
      let before=pool.filter(r=>r.id<id).at(-1),after=pool.find(r=>r.id>id);
      const suffix=mode==='topic'?'个考点':mode==='laplace'?'节':'题';
      const left=before?link(mode,before.id,icon['arrow-left']+'上一'+suffix):'<span></span>';
      const rightLink=after?link(mode,after.id,'下一'+suffix+icon['arrow-right']):mode==='topic'?link('quiz',1,'开始练习'+icon['arrow-right']):mode==='laplace'?link('topic',31,'回到考点'+icon['arrow-right']):mode==='wrong'?link('quiz',id,'全部练习'+icon['arrow-right']):link('wrong',progress.wrong[0]||1,'查看错题'+icon['arrow-right']);
      panel+='<div class="bottom">'+left+'<button class="directory-link">'+icon['list-checks']+'目录</button>'+rightLink+'</div>';
    }
    $('content').innerHTML=panel;
    document.title=(empty?'错题本':row.title)+' · 信号与系统';
    for(const fig of $('content').querySelectorAll('figure')){
      fig.insertAdjacentHTML('beforeend','<button class="expand" title="放大图解" aria-label="放大图解">'+icon['zoom-in']+'</button>');
    }
    if(!keep)window.scrollTo(0,0);
    fit();
    document.fonts.ready.then(fit);
  }
  function route(){
    const match=location.hash.match(/^#(topic|quiz|laplace|wrong)-(\d+)$/);
    const next=match?.[1]||'topic';
    if(mode!==next){missOnly=false;$('find').value='';$('list').scrollTop=0}
    mode=next;
    const wanted=Number(match?.[2]||progress.last[mode]||1);
    id=sections[mode][2][wanted-1]?.id||1;
    if(mode==='wrong'&&!progress.wrong.includes(id))id=wrongItems()[0]?.id||1;
    progress.last[mode]=id;
    draft=mode==='wrong'?-1:null;
    persist();toggleMenu(false);show();
  }
  function openFigure(fig){
    const clone=fig.cloneNode(true);
    clone.querySelector('button')?.remove();
    $('detail').replaceChildren(clone);
    $('zoom').showModal();$('detail').scrollLeft=0;
  }
  $('content').addEventListener('change',e=>{
    if(e.target.name==='answer'&&$('check')){
      draft=Number(e.target.value);
      $('check').disabled=false;
    }
  });
  $('content').addEventListener('click',e=>{
    const fig=e.target.closest('figure');
    if(fig){openFigure(fig);return}
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.classList.contains('directory-link')){
      if(innerWidth<=760)toggleMenu(true);
      else $('find').focus();
    }
    if(btn.id==='master'){
      progress.known=known(id)?progress.known.filter(n=>n!==id):[...progress.known,id];
      persist();show(true);
    }
    if(btn.id==='check'&&draft!=null&&draft>=0){
      progress.answers[id]=draft;
      progress.wrong=progress.wrong.filter(n=>n!==id);
      if(!right(quiz[id-1]))progress.wrong.push(id);
      draft=null;persist();show(true);
      const res=$('content').querySelector('.result');
      if(res.getBoundingClientRect().bottom>innerHeight-70)res.scrollIntoView({block:'center'});
    }
    if(btn.id==='retry'){draft=-1;show()}
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(!a)return;
    if(a.hash===location.hash){e.preventDefault();route()}
    toggleMenu(false);
  });
  $('find').addEventListener('input',directory);
  $('find').onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing&&rows.length)$('list').querySelector('a')?.click();
  };
  $('filter').onchange=e=>{missOnly=e.target.checked;directory()};
  $('home').innerHTML=icon['arrow-left'];
  $('close').innerHTML=icon.x;
  $('glass').innerHTML=icon['zoom-in'].replace(/<path d="M8 11h6"[^>]*><\/path>|<path d="M11 8v6"[^>]*><\/path>/g,'');
  $('menu').onclick=()=>toggleMenu(!$('side').classList.contains('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',route);
  route();
})();
