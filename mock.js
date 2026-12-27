(()=>{
'use strict';
const $=id=>document.getElementById(id),icons=window.studyIcons;
const sets=window.mockBank;
const parts=[
  ['填空题',1,7,12,'每空 1 分'],['单选题',8,13,18,'每题 3 分'],['补全题',14,17,16,'每题 4 分'],
  ['判断题',18,22,10,'每题 2 分'],['简答题',23,24,12,'每题 6 分'],['综合题',25,26,32,'每题 16 分']
];
const names=['基础与接收功率','抽样、调制与复用','传输设计与编码'];
const safe=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const math=s=>s.split('$').map((part,i)=>i%2?katex.renderToString(part,{throwOnError:false,trust:false,strict:'ignore'}):safe(part).replace(/\n/g,'<br>')).join('');
const key=p=>'comm-mock-v1-'+p;
const fresh=()=>({values:{},lines:{},marks:{},sent:false,remain:7200,end:0});
function load(p){
  try{return JSON.parse(localStorage.getItem(key(p)))||fresh()}catch{return fresh()}
}
const saved=[1,2,3].map(load);
let p,state,questions;
function save(){
  try{
    localStorage.setItem(key(p),JSON.stringify(state));
    $('saved').textContent='本卷进度已保存在此浏览器';
  }catch{$('saved').textContent='浏览器无法保存，请保持此页打开'}
}
const indexes=(start,end)=>Array.from({length:end-start+1},(_,i)=>start+i);
const scoreMax=i=>i<=7?questions[i-1].a.length:i<=13?3:i<=17?4:i<=22?2:i<=24?6:16;
const manual=i=>i===14||i>=23;
function complete(i){
  const v=state.values[i],a=questions[i-1].a;
  if(Array.isArray(a))return a.every((_,j)=>!!v?.[j]?.trim());
  return Boolean(v?.trim()||state.lines[i]?.length);
}
function normal(s){
  return String(s||'').trim().replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g,'^$1').normalize('NFKC').replace(/\s/g,'').replace(/−/g,'-').toLowerCase();
}
function numeric(s){
  s=s.replace(/(?:×|x|\*)10\^([+-]?\d+)$/,'e$1').replace(/^10\^([+-]?\d+)$/,'1e$1');
  if(/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/.test(s))return Number(s);
  if(/^[-+]?\d+\/\d+$/.test(s)){const [a,b]=s.split('/');return Number(a)/Number(b)}
  return NaN;
}
function matches(v,ans,i){
  const x=normal(v);
  return ans.split('|').some(a=>{
    const y=normal(a);
    if(x===y)return true;
    if(p===2&&i===16)return false;
    const ax=numeric(x),ay=numeric(y);
    return Number.isFinite(ax)&&Number.isFinite(ay)&&Math.abs(ax-ay)<1e-10*Math.max(1,Math.abs(ay));
  });
}
function points(i){
  if(manual(i))return state.marks[i]??null;
  const a=questions[i-1].a,v=state.values[i];
  if(Array.isArray(a))return a.filter((s,j)=>matches(v?.[j],s,i)).length*(i<8?1:2);
  return v===a?scoreMax(i):0;
}
function feedback(q,i){
  const actual=points(i),max=scoreMax(i);
  const sol=Array.isArray(q.a)?q.a.map((s,j)=>'<span class="'+(matches(state.values[i]?.[j],s,i)?'':'badtext')+'">第 '+(j+1)+' 空　'+math(s.split('|')[0])+'</span>').join('　'):math(q.a)+(q.o?'　'+math(q.o[q.a.charCodeAt(0)-65]):'');
  const mark=manual(i)?'<label class="self">自评分<select data-score="'+i+'"><option value="">待评</option>'+indexes(0,max).map(n=>'<option '+(n===actual?'selected':'')+' value="'+n+'">'+n+' 分</option>').join('')+'</select></label>':'';
  return '<div class="explain'+(!manual(i)&&actual!==max?' bad':'')+'"><h4>'+(manual(i)?'参考答案 · '+max+' 分':'本题 '+actual+' / '+max+' 分')+'</h4><div>'+sol+'</div>'+(q.draw?'<figure>'+mockDiagram(p,i)+'</figure>':'')+'<p>'+math(q.why)+'</p>'+mark+'</div>';
}
function question(i){
  const q=questions[i-1],v=state.values[i],locked=state.sent;
  let stem=math(q.q),answers='',slot=0;
  if(Array.isArray(q.a))stem=stem.replace(/__/g,()=>{
    const j=slot++;
    return '<input type="text" autocomplete="off" class="blank" aria-label="第'+i+'题第'+(j+1)+'空" data-slot="'+j+'" maxlength="64" value="'+safe(v?.[j])+'" '+(locked?'readonly':'')+'>';
  });
  else if(!manual(i)){
    answers='<div class="options">'+(q.o||['对','错']).map((op,j)=>{
      const k=q.o?'ABCD'[j]:op;
      return '<label><input type="radio" name="q'+i+'" value="'+k+'" '+(k===v?'checked':'')+' '+(locked?'disabled':'')+'>'+(q.o?'<b>'+k+'</b>':'')+'<span>'+math(op)+'</span></label>';
    }).join('')+'</div>';
  }else{
    if(q.draw)answers='<div class="sketch">'+(!locked?'<div class="pencils"><span>作图区</span><button data-undo="'+i+'" title="撤销上一笔">'+icons['rotate-ccw']+'撤销</button></div>':'')+'<canvas width="1440" height="610" aria-label="第'+i+'题画板" class="'+(locked?'lock':'')+'"></canvas></div>';
    answers+='<div class="textbox"><textarea rows="'+(i===14?2:i<25?5:9)+'" aria-label="第'+i+'题作答" placeholder="'+(locked?'未填写文字':i===14?'可补充各码元的电平':'写下你的答案和推导过程')+'" '+(locked?'readonly':'')+'>'+safe(v)+'</textarea></div>';
  }
  if(p===3&&i===25)stem+='<figure>'+mockDiagram(3,25)+'</figure>';
  return '<article id="q'+i+'" data-i="'+i+'" class="'+(i>24?'long':'')+'"><strong>'+String(i).padStart(2,'0')+'</strong><div><div class="stem">'+stem+'</div>'+answers+(locked?feedback(q,i):'')+'</div></article>';
}
function update(){
  let done=0,auto=0,self=0,missing=0;
  for(let i=1;i<=26;i++){
    const ok=complete(i);
    if(ok)done++;
    let cls=ok?'done':'';
    if(state.sent){
      const n=points(i);
      if(n===null){missing++;cls='pending'}
      else{cls=n===scoreMax(i)?'done':'miss';if(manual(i))self+=n;else auto+=n}
    }
    $('go'+i).className=cls;
    $('go'+i).setAttribute('aria-label','第'+i+'题，'+(state.sent?(points(i)===null?'待自评':points(i)+'分'):(ok?'已答':'未答')));
  }
  $('progress').value=done;
  $('count').textContent=done+' / 26 已答';
  $('result').hidden=!state.sent;
  if(state.sent){
    $('result').innerHTML='<div class="summary"><b>'+(missing?'已计 '+(auto+self)+' 分':'总成绩 '+(auto+self)+' / 100')+'</b><span>自动评分 '+auto+' / 52　自评 '+self+' / 48</span></div>'+
    (missing?'<button id="review">'+icons['pencil']+'还有 '+missing+' 题待自评</button>':'')+
    '<p class="caption">'+parts.map(([s,a,b,max])=>s.slice(0,-1)+' '+indexes(a,b).reduce((n,i)=>n+(points(i)||0),0)+'/'+max).join('　')+'</p>';
    if($('review'))$('review').onclick=()=>jump(indexes(1,26).find(i=>points(i)===null));
  }
}
function jump(i){
  $('panel').classList.remove('open');
  $('q'+i).scrollIntoView({block:'start'});
}
function clock(){
  const left=state.end?Math.max(0,Math.ceil((state.end-Date.now())/1000)):state.remain;
  if(state.end&&left===0){state.end=0;state.remain=0;save()}
  $('time').innerHTML=icons['clock-3']+(left?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'时间到');
  $('timer').disabled=left===0;
  const cmd=state.end?'暂停':left===7200?'开始计时':'继续';
  $('timer').title=cmd;
  $('timer').innerHTML=icons[state.end?'pause':'play']+cmd;
}
function pause(){
  if(state.end)state.remain=Math.max(0,Math.ceil((state.end-Date.now())/1000));
  state.end=0;
}
$('timer').onclick=()=>{
  if(state.end)pause();
  else state.end=Date.now()+state.remain*1000;
  save();clock();
};
function draw(c,i){
  const ctx=c.getContext('2d');
  ctx.lineWidth=3.6;ctx.strokeStyle='#17477c';ctx.lineJoin='round';ctx.lineCap='round';
  const strokes=state.lines[i]||[];
  function redraw(){
    ctx.clearRect(0,0,c.width,c.height);
    for(const path of strokes){
      ctx.beginPath();for(const xy of path)ctx.lineTo(...xy);ctx.stroke();
    }
  }
  redraw();
  if(state.sent)return;
  let id=null;
  function point(e){
    const r=c.getBoundingClientRect();
    return [Math.round((e.clientX-r.left)*c.width/r.width),Math.round((e.clientY-r.top)*c.height/r.height)];
  }
  c.onpointerdown=e=>{
    if(id!==null||e.button!==0)return;
    id=e.pointerId;c.setPointerCapture(id);
    strokes.push([point(e)]);
    state.lines[i]=strokes;
  };
  c.onpointermove=e=>{
    if(id!==e.pointerId)return;
    const path=strokes[strokes.length-1],a=path[path.length-1],b=point(e);
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();path.push(b);
  };
  c.onlostpointercapture=e=>{
    if(id!==e.pointerId)return;
    id=null;
    if(strokes[strokes.length-1].length<2)strokes.pop();
    save();update();
  };
  c.parentElement.querySelector('button').onclick=()=>{if(id===null){strokes.pop();redraw();save();update()}};
}
function render(next){
  if(p&&p!==next){pause();save()}
  p=next;state=saved[p-1];questions=sets[p-1];
  $('panel').classList.remove('open');
  document.title='通信原理 · 模拟卷'+p;
  for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(+b.dataset.p===p));
  $('title').innerHTML='<h2>模拟卷'+['一','二','三'][p-1]+'　'+names[p-1]+'</h2><span>26 题　满分 100 分　120 分钟</span>';
  $('questions').innerHTML=parts.map(([name,start,end,max,hint],j)=>'<section><h3>'+('一二三四五六'[j])+'、'+name+'<small>'+hint+'，共 '+max+' 分</small></h3>'+indexes(start,end).map(question).join('')+'</section>').join('');
  $('numbers').innerHTML=parts.map(([name,start,end])=>'<b>'+name+'</b><div>'+indexes(start,end).map(i=>'<button id="go'+i+'" data-go="'+i+'">'+i+'</button>').join('')+'</div>').join('');
  for(const c of document.querySelectorAll('canvas'))draw(c,+c.closest('article').dataset.i);
  $('timer').hidden=state.sent;
  $('finish').innerHTML=$('action').innerHTML=state.sent?icons['rotate-ccw']+'重新作答':icons.check+'交卷';
  update();save();clock();window.scrollTo(0,0);
}
$('questions').oninput=e=>{
  const t=e.target,i=+t.closest('article').dataset.i;
  if(t.matches('select')){
    if(t.value==='')delete state.marks[i];
    else state.marks[i]=Number(t.value);
  }else if(state.sent)return;
  else if(t.matches('.blank')){
    state.values[i]??=[];
    state.values[i][+t.dataset.slot]=t.value;
  }else state.values[i]=t.value;
  update();save();
};
$('numbers').onclick=e=>{if(e.target.dataset.go)jump(e.target.dataset.go)};
$('showNav').onclick=()=>$('panel').classList.toggle('open');
$('closeNav').onclick=()=>$('panel').classList.remove('open');
document.addEventListener('click',e=>{if(!e.target.closest('#panel,#showNav'))$('panel').classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('panel').classList.remove('open')});
$('up').onclick=()=>window.scrollTo(0,0);
$('finish').onclick=$('action').onclick=()=>{
  const blank=26-Number($('progress').value);
  $('prompt').textContent=state.sent?'重新作答本卷？':'确认交卷？';
  $('note').textContent=state.sent?'将清空本卷的作答、画图和评分。其他两卷不受影响。':(blank?'还有 '+blank+' 题未完成。':'26 题均已作答。')+'交卷后锁定本次作答，显示解析及自评标准。';
  $('yes').textContent=state.sent?'清空并重做':'确认交卷';
  $('confirm').returnValue='';
  $('confirm').showModal();
};
$('confirm').onclose=()=>{
  if($('confirm').returnValue!=='yes')return;
  if(state.sent)saved[p-1]=fresh();
  else{pause();state.sent=true}
  render(p);
};
$('back').innerHTML=icons['arrow-left'];
$('showNav').innerHTML=icons['list-checks'];
$('closeNav').innerHTML=icons.x;
$('print').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg><span>打印空白卷</span>';
$('print').onclick=()=>window.print();
$('tabs').innerHTML=[1,2,3].map(i=>'<button data-p="'+i+'">卷'+('一二三'[i-1])+'</button>').join('');
$('tabs').onclick=e=>{
  if(!e.target.dataset.p)return;
  const next=+e.target.dataset.p;
  if(next===p)return;
  location.hash='paper'+next;
};
const selected=()=>Number(location.hash.match(/^#paper([123])$/)?.[1]||1);
window.onhashchange=()=>render(selected());
render(selected());
setInterval(clock,1000);
})();
