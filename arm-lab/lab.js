'use strict';
const el=id=>document.getElementById(id);
const icon=n=>`<svg aria-hidden="true" class="ico"><use href="#i-${n}"/></svg>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=n=>String(n).padStart(2,'0');
const hex=(n,w=4)=>'0x'+(n>>>0).toString(16).toUpperCase().padStart(w,'0');
const btn=(title,ic,act,cl='',disabled=false)=>`<button class="${cl}" onclick="${act}" ${disabled?'disabled':''}>${icon(ic)}${title}</button>`;
const ib=(title,ic,act,d=false)=>`<button title="${title}" aria-label="${title}" onclick="${act}" ${d?'disabled':''}>${icon(ic)}</button>`;
const modes=['交互实验','原题练习','巩固自测'];
const labs=[
 ['cpu','核心寄存器','寄存器与函数调用','用 add(3, 5) 观察参数、返回值和返回地址。',['准备','传入参数','调用函数','计算结果','返回']],
 ['binary','MVN 取反','MVN 按位取反','把立即数扩展到 32 位，再逐位翻转。',['写入立即数','补齐 32 位','按位翻转','写回 R2']],
 ['memory-stick','字节顺序','小端与大端存储','一个 32 位数占 4 个字节，每个地址存放 1 字节。',['拆分字节','写入第 1 字节','写入第 2 字节','写入第 3 字节','写入第 4 字节']],
 ['git-branch','BL 调用','BL 跳转与链接','A32 指令宽 4 字节，注意区分返回地址和分支计算基准。',['读取地址','保存返回地址','计算偏移','跳转','返回']],
 ['scan-line','LDR 寻址','PC 相对寻址','先算取数地址，再从内存读取跳转目标。',['读取 PC','加上偏移','检查对齐','读取内存','写入 PC']]
];
const key='a32.local.lab.v1';
let historyData={},storageOK=true;
try{historyData=JSON.parse(localStorage.getItem(key)||'{}')||{};if(typeof historyData!=='object')historyData={}}catch{storageOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(historyData))}catch{storageOK=false}}
let mode=0,idx=5,last=[5,5,0],step=0,timer=null,reg=13;
const defaults=()=>({imm:15,word:0x02168465,little:true,a:0x1000,off:1022,addr:0x1000,disp:18});
let v=defaults(),attempts={};
const code=(m,i)=>'m'+m+'q'+i;
const record=(m,i)=>historyData[code(m,i)];
function nav(){
 el('modes').innerHTML=modes.map((t,i)=>`<button aria-pressed="${mode===i}" onclick="go(${i},last[${i}])">${icon(['flask-conical','notebook-pen','list-checks'][i])}${t}</button>`).join('');
 const count=questions.flatMap((qs,j)=>qs.map((q,i)=>record(j+1,i))).filter(Boolean);
 const right=count.filter(r=>r.ok).length;
 const order=orderFor(mode),list=order.map(n=>mode===0?labs[n]:questions[mode-1][n]);
 const names=list.map((q,i)=>mode===0?q[1]:q.name);
 el('rail').innerHTML=`<div class="railtitle">${['实验目录','原题目录','自测目录'][mode]}<small>${num(orderFor(mode).indexOf(idx)+1)} / ${num(list.length)}</small></div>
 <div class="links">${names.map((n,k)=>{const i=order[k];
 const ans=record(mode,i);
 return `<button class="side" aria-pressed="${idx===i}" onclick="go(${mode},${i})">${mode===0?icon(labs[i][0]):'<b>'+num(k+1)+'</b>'}${n}${ans?'<span class="'+(ans.ok?'ok':'bad')+'">'+icon(ans.ok?'circle-check':'circle-x')+'</span>':idx===i?icon('chevron-right'):''}</button>`}).join('')}</div>
 <select aria-label="选择章节或题目" onchange="go(mode,Number(this.value))">${names.map((n,i)=>`<option value="${order[i]}" ${idx===order[i]?'selected':''}>${num(i+1)}　${n} ${record(mode,order[i])?record(mode,order[i]).ok?'✓':'×':''}</option>`).join('')}</select>
 <div class="scores"><div class="railtitle">答题进度 <b>${count.length} / ${total}</b></div><progress max="${total}" value="${count.length}"></progress>
 <div class="line"><span class="ok">答对 ${right}</span><span>待订正 ${count.length-right}</span></div>
 ${count.length>right?btn('订正错题','rotate-ccw','review()','link'):''}
 ${!storageOK?'<small>浏览器未开放本地存储，进度仅在本次打开期间有效。</small>':''}</div>`;
}
function review(){
 for(let m=1;m<=2;m++)for(let i=0;i<questions[m-1].length;i++){
  if(record(m,i)&&!record(m,i).ok){delete attempts[code(m,i)];go(m,i);return}
 }
}
function go(m,i){stop();mode=m;idx=i;last[m]=i;step=0;reg=13;render();window.scrollTo(0,0)}
function render(){nav(); if(mode)showQuiz();else showLab()}
function stop(){clearTimeout(timer);timer=null}
function jump(n){stop();step=n;tick()}
function tick(){
 if(idx===0)reg=[13,0,14,0,15][step];
 draw();
}
function togglePlay(){
 if(timer){stop();draw();return}
 if(step===maxStep())step=0;
 const advance=()=>{
  step++;
  timer=step>=maxStep()?null:setTimeout(advance,1900);
  tick()
 };
 timer=setTimeout(advance,850);tick()
}
function maxStep(){return idx===4&&(v.addr+v.disp)%4!==0?2:labs[idx][4].length-1}
function reset(){stop();v=defaults();demo=initDemo();step=0;reg=13;applyExample();showLab()}
function showLab(){
 const lab=labs[idx];
 el('main').innerHTML=`<div class="heading"><div><div class="crumb">Cortex-A8 <i>/</i> 实验 ${num(orderFor(mode).indexOf(idx)+1)}${examNo(idx)}</div><h1>${lab[2]}</h1></div>${btn('做原题','notebook-pen','go(1,idx)','outline')}</div>
 <p class="lede">${lab[3]}</p>
 <section class="lab"><div id="params"></div><div id="scene"></div>
 <div class="controls" id="controls"></div></section>
 <div id="theory"></div>`;
 inputs();draw();
}
function draw(){
 const focus=document.activeElement?.getAttribute('aria-label');
 const lab=labs[idx];
 el('scene').innerHTML=idx<5?[registers,mvn,memory,branch,loadPC][idx]():extraScene();
 const max=maxStep();
 el('controls').innerHTML=`<div class="timeline">${lab[4].slice(0,max+1).map((s,i)=>`<button class="${i<step?'done':''}" aria-current="${i===step?'step':'false'}" onclick="jump(${i})"><span>${i<step?icon('check'):i+1}</span>${s}</button>`).join('')}</div>
 <div class="transport"><div class="tools">${btn(timer?'暂停':step===max?'重播':'播放',timer?'pause':'play','togglePlay()','primary play')}${ib('上一步','step-back','jump(step-1)',!step)}${ib('下一步','step-forward','jump(step+1)',step===max)}${ib('恢复默认值','rotate-ccw','reset()')}</div><span class="caption" role="status">${idx<5?explain():extraCaption()}</span></div>`;
 el('theory').innerHTML=`<h3>${icon('lightbulb')}${tips[idx][0]}</h3><p>${tips[idx][1]}</p>${moreLearn()}`;
 if(focus)Array.from(document.querySelectorAll('button[aria-label]')).find(e=>e.getAttribute('aria-label')===focus)?.focus({preventScroll:true})
}
const tips=[
 ['SP、LR 和 PC 怎么区分？','R13（SP）指向栈顶。执行 BL 时，R14（LR）保存返回位置，R15（PC）控制程序去哪里执行。本例只用寄存器做加法，SP 保持不变。'],
 ['为什么只写 0xF0 会丢分？','原题的 0x0F 只有低 8 位写了出来。高 24 位补零后，取反会出现三个 FF。十六进制每位对应 4 个二进制位。'],
 ['字节顺序和数字顺序','一个字节由两位十六进制数组成。0x65 拆到内存中还是 65。小端将最低有效字节放在最低地址，大端则先放最高有效字节。'],
 ['BL 为什么能跳约 ±32 MiB？','有符号的 24 位偏移字段乘 4，范围为 −2²⁵ 至 2²⁵ − 4 字节，基准是 A + 8。若函数再次调用其他函数，需要先保留自己的返回地址。'],
 ['题库选项里的 PC 指什么？','题中等式右侧的 PC 指当前指令地址 A。A32 读 PC 得到 A + 8，只加一次。方括号表示读取内存中的内容，最后才把读到的字写进 PC。']
];

const meta=Array.from({length:16},(_,i)=>{
 if(i<4)return ['参数 '+(i+1)+(i?'':' / 返回值'),'第 '+(i+1)+' 个参数','参数传递',`按 AAPCS32 约定，在只传递 32 位整数时，R${i} 保存第 ${i+1} 个参数。${i===0?'函数也用 R0 返回 32 位整数。':'调用后它的值可以改变。'}`];
 return ({
 9:['平台约定','平台寄存器','Platform Register','用途由平台约定，有时保存线程信息，有时和 R4 一样用来保存变量。'],
 11:['FP 可选','帧指针','Frame Pointer','可作为定位当前栈帧的基准，也可以保存变量。被调用函数改动后须恢复。'],
 12:['IP','临时寄存器','Intra-Procedure-call Scratch','用来暂存中间值。调用其他函数时，它可能被改写。'],
 13:['SP','堆栈指针','Stack Pointer','保存当前栈顶的地址。这个加法例子没有压栈或出栈，所以 SP 不变。'],
 14:['LR','链接寄存器','Link Register','BL 把下一条指令的地址存到 LR。函数执行 BX LR 时，用它返回调用处。'],
 15:['PC','程序计数器','Program Counter','控制执行位置。此处显示指令地址 A。A32 指令把 PC 当操作数读取时，通常读到 A + 8。']
 })[i]||['保存变量','保存变量','Callee-saved Register','用于跨函数调用保留数据。被调用函数若改动它，必须在返回前恢复原值。']
});
function selectReg(i){stop();reg=i;draw()}
function registers(){
 const values={0:step>=3?'8':step>=1?'3':'',1:step>0?'5':'',13:'0x8000',14:step>=2?'0x1004':'',15:['0x0FF8','0x1000','0x2000','0x2004','0x1004'][step]};
 const info=meta[reg];
 const items=meta.map((m,i)=>`<button class="register r${i} ${step===1&&i===1?'hot':''}" aria-pressed="${i===reg}" title="R${i} · ${m[1]}" onclick="selectReg(${i})"><b>R${i}</b><small>${m[0]}</small></button>`).join('');
 const diagram=reg===13?`<div class="stack"><div><b>SP</b><span></span>${icon('arrow-right')}</div><div><b>0x8000</b>栈顶</div><div>0x8004</div><div>0x8008</div></div>`:`<div class="val"><span>${reg===15?'当前指令地址 A':'本例寄存器值'}</span><strong>${values[reg]||'未指定'}</strong></div>`;
 return `<div class="regview"><div class="bank"><div class="line"><h3>${icon('cpu')}寄存器组</h3><small>16 × 32 位</small></div><div class="grid16">${items}</div></div>
 <div class="inspector"><div class="line"><b>R${reg}${[12,13,14,15].includes(reg)?' / '+info[0]:''}</b><span>${info[1]}</span></div><small>${info[2]}</small>
 ${diagram}<p>${info[3]}</p></div></div>
 <div class="watch">${['R0','R1','SP','LR','位置 A'].map((s,i)=>`<div>${s}<b>${values[[0,1,13,14,15][i]]||'·'}</b></div>`).join('')}</div>`
}
const specs={
 imm:['立即数',255],word:['32 位整数',0xffffffff],a:['指令地址 A',0xffffffff],off:['偏移字段（十进制）',8388607],addr:['指令地址 A',0xffffffff],disp:['正偏移',4095]};
function inputs(){if(idx>=5)return;
 const fields=[[],['imm'],['word'],['a','off'],['addr','disp']][idx];
 if(!fields.length)return;
 const field=k=>`<label>${specs[k][0]}<input id="f-${k}" type="text" inputmode="text" autocomplete="off" spellcheck="false" value="${k==='off'?v[k]:hex(v[k],k==='imm'||k==='disp'?2:k==='word'?8:4)}"></label>`;
 el('params').innerHTML=`<form class="params" onsubmit="applyValues(event)">${fields.map(field).join('')}<button class="outline">${icon('check')}应用</button>
 ${idx===2?`<div class="pair"><button type="button" aria-pressed="${v.little}" onclick="endian(true)">小端</button><button type="button" aria-pressed="${!v.little}" onclick="endian(false)">大端</button></div>`:''}
 ${idx===4?'<button type="button" onclick="aligned()">'+icon('layers')+'对齐示例</button>':''}</form><div id="error" role="alert"></div>`
}
function applyValues(e){
 e.preventDefault();stop();draw();
 const next={...v};
 for(const k in specs){
  const f=el('f-'+k);if(!f)continue;
  const str=f.value.trim(),dec=k==='off',n=dec?Number(str):parseInt(str,16);
  if(!(dec?/^[+\-]?\d+$/:/^(?:0x)?[a-f0-9]{1,8}$/i).test(str)||n>specs[k][1]||n<(dec?-8388608:0)){
   el('error').textContent=dec?'偏移字段范围为 −8388608 到 8388607。':specs[k][0]+' 需要十六进制数，范围为 0x0 到 '+hex(specs[k][1],1)+'。';f.focus();return
  }
  if((k==='a'||k==='addr')&&n%4){el('error').textContent='A32 指令地址必须能被 4 整除。';f.focus();return}
  next[k]=n
 }
 v=next;inputs();jump(maxStep())
}
function aligned(){v.addr=0x1000;v.disp=16;v.mem=0x3000;inputs();jump(4)}
function endian(flag){v.little=flag;inputs();jump(4)}
const bytes=(n)=>hex(n,8).slice(2).match(/../g);
const bits=b=>parseInt(b,16).toString(2).padStart(8,'0');
function flip(bit){v.imm^=(1<<bit);inputs();jump(3)}
function mvn(){
 const x=bytes(v.imm),y=bytes(~v.imm);
 return `<div class="sim"><div class="line"><code>MVN ${v.dest||'R2'}, #${hex(v.imm,2)}</code><small>8 位立即数示例</small></div>
 <div class="bytegrid">${x.map((b,i)=>`<div class="byte ${i===3?'low':''}">
 <small>位 ${31-i*8} 至 ${24-i*8}</small>
 <b>${step||i===3?b:'··'}</b>
 <div class="bits">${i===3?[...bits(b)].map((d,j)=>`<button aria-label="翻转第 ${7-j} 位" title="翻转 b${7-j}" onclick="flip(${7-j})">${d}</button>`).join(''):step?bits(b):'········'}</div>
 ${icon('arrow-down')}<div class="out ${step>=2?'reveal':''}">${step>=2?bits(y[i]):'········'}<b>${step>=2?y[i]:'··'}</b></div></div>`).join('')}</div>
 <div class="result"><span>${v.dest||'R2'}</span><strong>${step>=3?hex(~v.imm,8):'等待写回'}</strong></div></div>`
}
function memory(){
 const arr=bytes(v.word);
 const order=v.little?[3,2,1,0]:[0,1,2,3];
 const node=(i,filled)=>`<b class="bytebox c${filled?i:'_'}">${filled?arr[i]:'··'}</b>`;
 return `<div class="sim"><div class="line"><code>${hex(v.word,8)}</code><small>${v.little?'小端':'大端'}模式</small></div>
 <div class="line ends"><small>高有效字节</small><small>低有效字节</small></div>
 <div class="four">${arr.map((_,i)=>node(i,true)).join('')}</div>
 <svg class="wires" width="100%" height="72" aria-hidden="true">${order.map((n,i)=>`<line x1="${n*25+12.5}%" y1="4" x2="${i*25+12.5}%" y2="68" class="c${n} ${i<step?'solid':''}"/>`).join('')}</svg>
 <div class="four">${order.map((n,i)=>`<div>${node(n,i<step)}<small>${(v.base||2000)+i}H</small></div>`).join('')}</div>
 <div class="result"><span>${v.base||2000}H</span><strong>${step?'0x'+arr[order[0]]:'等待写入'}</strong></div></div>`
}
function calcScene(title,rows){
 return `<div class="sim"><div class="line"><code>${title}</code><small>A32</small></div><div class="steps">${rows.map(([name,expr,val],i)=>`<button class="calc ${i===step?'current':i<step?'past':''}" onclick="jump(${i})"><b>${num(i+1)}</b><span>${name}</span><code>${expr}</code><strong>${step>=i?val:'···'}</strong></button>`).join('')}</div></div>`
}
function branch(){
 const a=v.a,b=hex(a+8),p=v.off*4,l=hex(a+4);
 return calcScene('BL func',[
 ['当前指令','A',hex(a)],['保存到 LR','A + 4',l],['字节偏移',v.off+' × 4',p+' B'],['函数入口',b+(p<0?' − ':' + ')+hex(Math.abs(p),1),hex(a+8+p)],['返回位置','BX LR',l]
 ])
}
function loadPC(){
 const a=v.addr,b=hex(a+8),t=(a+8+v.disp)>>>0;
 const rows=[['读取 PC',hex(a)+' + 8',b],['取数地址',b+' + '+hex(v.disp,2),hex(t)],['检查对齐',hex(t)+' % 4',t%4?'余 '+t%4+'，停止':'已对齐']];
 if(t%4===0)rows.push(['示例内存','['+hex(t)+']',''+hex(v.mem||0x3000,8)+''],['跳转目标','PC ← 读取值',hex(v.mem||0x3000)]);
 return calcScene('LDR PC, [PC, #+'+hex(v.disp,4)+']',rows)
}
function explain(){
 const a=v.a,t=(v.addr+8+v.disp)>>>0,j=v.little?3-step+1:step-1;
 return [
 ['SP 指向示例栈顶 0x8000，函数将在 0x1000 处被调用。','R0 放入 3，R1 放入 5。下一条指令为 BL add。','BL 把 0x1004 存入 LR，跳到 0x2000。','ADD R0, R0, R1 把 3 + 5 的结果写回 R0。','BX LR 回到 0x1004。调用方从 R0 取得 8。'],
 ['立即数为 '+hex(v.imm,2)+'，低 8 位可以逐位翻转。','补足 32 位，输入变成 '+hex(v.imm,8)+'。','全部 32 位一同取反，0 变 1，1 变 0。',(v.dest||'R2')+' = '+hex(~v.imm,8)+'，高 24 位全变成 1。'],
 [hex(v.word,8)+' 从高到低分为 '+bytes(v.word).join('、')+'。',...Array(4).fill('向 '+((v.base||2000)-1+step)+'H 写入 0x'+bytes(v.word)[j]+'。'+(step===4?'四个字节已全部写入。':''))],
 ['当前地址 A 为 '+hex(a)+'。','返回位置为 '+hex(a+4)+'，与跳转偏移无关。','将带符号的偏移字段乘以 4，得到字节数。','相对 '+hex(a+8)+' 跳转，目标为 '+hex(a+8+v.off*4)+'。','假设被调用函数保留 LR，执行 BX LR 即可返回。'],
 ['A32 读取 PC 得到指令地址加 8。','方括号里的地址是 '+hex(t)+'，还需要读取内存。',t%4?'该地址未按 4 字节对齐，写 PC 的结果无法保证。可对照上方的对齐示例。':'地址能被 4 整除，可以读取一个字。','假设该地址起的四字节按小端排列为 '+bytes(v.mem||0x3000).reverse().join(' ')+'。','将读取的 '+hex(v.mem||0x3000)+' 写入 PC，程序从该处继续。']
 ][idx][step]
}

const questions=[[
 {name:'核心寄存器',lab:0,q:'Cortex-A8 处理器中有一定数量的寄存器，其中（　）常作为堆栈指针（SP）。',options:['R15','R0','R14','R13'],answer:'D',reason:'SP 是 Stack Pointer 的缩写，别名 R13。R14（LR）保存返回地址，R15（PC）控制执行位置，R0 常用来传递第一个整数参数或返回值。'},
 {name:'MVN 取反',lab:1,q:'执行 ARM 指令 MVN R2, #0x0F，R2 中的值为（　）。',options:['R2 = 0xF','R2 = 0xF0','R2 = 0xFFFFFFF0','R2 = 0xFFFFFF00'],answer:'C',reason:'把 0x0F 补成 0x0000000F。逐字节取反，00 00 00 0F 变成 FF FF FF F0。选 B 只翻转了低 8 位，高 24 位也必须取反。'},
 {name:'小端存储',lab:2,q:'将 32 位数 0x2168465 存入 2000H 至 2003H 四个字节单元。若采用小端模式，2000H 的内容为（　）。',options:['0x21','0x65','0x50','0x68'],answer:'B',reason:'补成 0x02168465，每两位一组。最低有效字节 65 在低地址，小端排列从 2000H 开始依次是 65、84、16、02。'},
 {name:'BL 调用',lab:3,q:'BL 指令适用于子程序调用。下一条指令的地址被拷贝到（　）寄存器中，然后跳转到指定地址执行程序。跳转范围限制在当前指令的（　）地址内。',options:['R15，±32M 字节','R14，±32M 字节','LR，±32M 字节','PC，±32M 字节'],answer:'BC',reason:'R14 和 LR 是同一寄存器，B、C 都要选。BL 保存 A + 4。A32 分支以 A + 8 为基准，24 位有符号偏移乘 4，可达 −32 MiB 到 +32 MiB − 4 字节。'},
 {name:'PC 相对寻址',lab:4,q:'执行 ARM 指令 LDR PC, [PC, #+0x0012]，是指（　）。选项右侧的 PC 表示当前指令地址。',options:['PC ← [PC + 4 + 0x0012]','PC ← [PC + 8 + 0x00FF]','PC ← [PC + 0x00FF]','PC ← [PC + 8 + 0x0012]'],answer:'D',reason:'按题库的地址计算选 D。A32 读取 PC 得到 A + 8，原偏移保留 0x12。A = 0x1000 时取数地址为 0x101A，不能被 4 整除，真实执行无法保证跳转结果。'}
],[
 {name:'寄存器别名',lab:0,q:'写出 SP、LR 和 PC 各自的编号。函数返回一个 32 位整数时，结果放在哪里？',labels:['SP','LR','PC','返回值'],answer:['R13','R14','R15','R0'],reason:'SP 指向栈顶，LR 保存返回位置，PC 控制执行位置。返回数据放在 R0。'},
 {name:'按位取反',lab:1,q:'执行 MVN R3, #0x80 后，R3 的完整值是多少？',labels:['R3'],answer:['FFFFFF7F'],reason:'0x00000080 逐位取反。低字节 1000 0000 变成 0111 1111，其余三个字节变为 FF。'},
 {name:'字节顺序',lab:2,q:'将 0x1234ABCD 以小端方式写到 0x4000 起的四个字节，按地址递增写出每个字节。',labels:['0x4000','0x4001','0x4002','0x4003'],answer:['CD','AB','34','12'],reason:'从最右边的 CD 开始，每次取两位，放入下一个地址。'},
 {name:'返回位置',lab:3,q:'在 0x8000 执行 BL func，目标为 0x9000。写出执行 BL 后的 LR 和函数入口地址。',labels:['LR','函数入口'],answer:['8004','9000'],reason:'返回地址为 0x8000 + 4 = 0x8004。入口是 0x9000，两者含义不同。'},
 {name:'分支范围',lab:3,q:'A32 的 BL 编码中，24 位有符号偏移字段表示 −3。指令地址为 0x1000，目标在哪里？',labels:['目标地址'],answer:['0FFC'],reason:'基准为 0x1008，偏移为 −3 × 4 = −12 字节。0x1008 − 0x0C = 0x0FFC。'},
 {name:'间接跳转',lab:4,q:'在 0x2000 执行 LDR PC, [PC, #0x14]。取数地址是多少？若读到 0x00004000，跳到哪里？',labels:['取数地址','跳转目标'],answer:['201C','4000'],reason:'0x2000 + 8 + 0x14 = 0x201C。该地址中的字是 0x00004000，所以跳到 0x4000。'}
]];
function verify(s,answer){
 s=s.toUpperCase().trim();
 if(answer.startsWith('R'))return s===answer||'R'+s===answer;
 return /^(?:0X)?[0-9A-F]{1,8}$/.test(s)&&parseInt(s,16)===parseInt(answer,16)
}
function submitQuestion(e){
 e.preventDefault();
 const q=questions[mode-1][idx],data=new FormData(e.target),values=data.getAll('entry');
 if(!values.length||values.some(v=>!v.trim())){el('notice').textContent='请先完成作答。';return}
 const ok=mode===1?values.join('')===q.answer:values.every((v,i)=>verify(v,q.answer[i]));
 const a=code(mode,idx);attempts[a]={values,ok};historyData[a]={ok};save();nav();showQuiz();
 el('feedback').focus({preventScroll:true});el('feedback').scrollIntoView({block:'nearest'})
}
function retry(){delete attempts[code(mode,idx)];showQuiz()}
function linkedLab(){
 const target=questions[mode-1][idx].lab;
 v=defaults();demo=initDemo();
 if(mode===2){
   if(idx===1){v.imm=128;v.dest="R3"}if(idx===2){v.word=0x1234abcd;v.base=4000}
   if(idx===3)v.a=0x8000;if(idx===4)v.off=-3;
   if(idx===5){v.addr=0x2000;v.disp=0x14;v.mem=0x4000}
 }
 go(0,target)
}
function showQuiz(){
 const q=questions[mode-1][idx],ans=attempts[code(mode,idx)],order=orderFor(mode),pos=order.indexOf(idx),lastQ=pos===order.length-1;
 const multi=mode===1&&q.answer.length>1;
 const inputs=mode===1?q.options.map((s,i)=>{
 const letter='ABCD'[i],checked=ans?.values.includes(letter),good=q.answer.includes(letter);
 return `<label class="choice ${ans?good?'correct':checked?'wrong':'':''}"><input type="${multi?'checkbox':'radio'}" value="${letter}" name="entry" ${checked?'checked':''} ${ans?'disabled':''}><b>${letter}</b><span>${s}</span>${ans&&(good||checked)?icon(good?'circle-check':'circle-x'):''}</label>`
 }).join(''):q.labels.map((s,i)=>`<label>${s}<input name="entry" class="${ans?verify(ans.values[i],q.answer[i])?'correct':'wrong':''}" value="${esc(ans?.values[i]||'')}" placeholder="${idx===0?'R…':'十六进制'}" maxlength="12" required spellcheck="false" autocomplete="off" ${ans?'readonly':''}></label>`).join('');
 const result=mode===1?q.answer.split('').join('、'):q.answer.map((v,i)=>q.labels[i]+' = '+(idx===0?'':'0x')+v).join('，');
 el('main').innerHTML=`<div class="heading"><div><div class="crumb">${modes[mode]} <i>/</i> 第 ${num(pos+1)} 题${mode===1?examNo(idx):""}</div><h1>${q.name}</h1></div><b class="type">${mode===1?multi?'多选题':'单选题':'填空题'}</b></div>
 <form class="quiz" onsubmit="submitQuestion(event)">
 <h2>${q.q}</h2><div class="${mode===1?'options':'fill'}">${inputs}</div>
 <div id="notice" role="alert"></div>
 ${ans?`<div tabindex="-1" id="feedback" class="${ans.ok?'correct':'wrong'}" role="status"><h3>${icon(ans.ok?'circle-check':'circle-x')}${ans.ok?'回答正确':'需要订正'}</h3><b>正确答案　${result}</b><p>${q.reason}</p></div>`:''}
 <div class="actions">${ans?'<button type="button" onclick="retry()">'+icon('refresh-cw')+'再做一次</button><button type="button" onclick="linkedLab()">'+icon('flask-conical')+'对应实验</button>':'<button class="primary">'+icon('check')+'提交答案</button>'}
 <button type="button" class="${ans?'primary':'link'}" onclick="go(${lastQ?(mode===1?2:0):mode},${lastQ?(mode===1?0:5):order[pos+1]})">${lastQ?mode===1?'开始自测':'回到实验':'下一题'}${icon('arrow-right')}</button></div></form>
 <div class="mobileProgress">已答 ${Object.keys(historyData).length} / ${total} ${Object.values(historyData).some(a=>!a.ok)?btn('订正错题','rotate-ccw','review()','link'):''}</div>`
}

const orderFor=m=>m===2?questions[1].map((_,i)=>i):[5,6,1,2,0,10,11,9,7,8,3,4];
const examNo=i=>[18,0,10,0,17,3,8,9,19,20,22,23][i]?'　·　试卷第 '+[18,0,10,0,17,3,8,9,19,20,22,23][i]+' 题':'';
const newQs=[
 ['MOV 复制','R2 中的数据为 0xAA，R1 中的数据为 0x55。执行 MOV R1, R2 后，寄存器 R2 中的数据为（　）。',['0xFF','0xAA','0xAA55','0x55'],'B','先圈出题目问的是 R2。MOV 的第一个操作数 R1 接收副本，第二个 R2 保持原值。0x55 与 0xAA 做按位或才会得到 0xFF。'],
 ['BIC 清位','R2 中的值为 0xB3。执行 BIC R3, R2, #0b10110000，寄存器 R3 的值为（　）。',['0x04','0x03','0b10110011','0b10110000'],'B','B 是 11，写成四位为 1011。3 写成 0011。原数 1011 0011 按掩码 1011 0000 清位，得到 0000 0011，等于 0x03。'],
 ['异常优先级','按经典 ARM 教材模型，7 种异常中断有（　）个优先级级别。',['6','8','7','9'],'A','未定义指令与软件中断共用最低一档。七种异常中有两种并列，所以只有六档。这里按经典教学表作答。'],
 ['ARM 与 Thumb','ARM 指令集与 Thumb 指令集的关系，哪一项是错误的？',['ARM 指令集都是 32 位','Thumb 指令集支持 ARM 核所有的特性，具有高效、快速的特点','Thumb 指令集只有 16 位','ARM 指令集支持 ARM 核所有的特性，具有高效、快速的特点。'],'B','按试卷的早期 Thumb 简化模型选 B，早期 Thumb 主要是常用操作的紧凑编码。若明确谈 Cortex-A8 或 Thumb-2，C 也不成立，T32 含 16 和 32 位编码。运行速度不能单靠编码长度判断。'],
 ['读写 CPSR','通过读 CPSR 可以了解当前处理器的工作状态。读取 CPSR 值的指令为（　）。',['MSR','MRS','MOV','LDR'],'B','MRS R0, CPSR 表示把状态寄存器读入 R0。MSR 方向相反，写入指定的状态字段。MOV 做一般数据传送，LDR 从内存读数据。'],
 ['工作模式','Cortex-A8 处理器工作模式中，可以通过程序切换进入，且在发生特定异常中断时进入的有哪些工作模式？',['外部中断模式','快速中断模式','系统模式','数据访问中止模式'],'ABD','A 对应 IRQ，B 对应 FIQ，D 对应 ABT。这些模式可以由特权软件切入，也有相应的异常入口。SYS 是特权模式，但没有异常会自动进入它。'],
 ['寄存器分组','Cortex-A8 处理器中的通用寄存器组，可以分为（　）。',['备份程序状态寄存器（SPSR）','不分组通用寄存器','分组通用寄存器','当前程序状态寄存器（CPSR）'],'BC','不分组表示不同模式共用同一份，分组表示某些模式有自己的副本。SPSR 和 CPSR 都属于状态寄存器，排除 A、D。']
];
newQs.forEach(([name,q,options,answer,reason],i)=>questions[0].push({name,lab:i+5,q,options,answer,reason}));
const total=questions[0].length+questions[1].length;
labs.push(
 ['corner-down-left','MOV 复制','MOV 把数据复制到哪里？','R1、R2 是处理器里存放数值的两个位置。先看谁接收，再看题目问谁。',['认出目标','读出来源','复制到 R1','看 R2']],
 ['binary','BIC 清位','BIC 逐位清零','掩码是一排开关。1 表示清零，0 表示保留。原题的高 24 位均为 0。',['拆成二进制','对齐掩码','清掉标记位','合成结果']],
 ['layers','异常优先级','七种异常，为什么只有六档？','异常会让处理器转去执行相应的处理程序。下面按试卷的经典 ARM 优先级表比较。',['列出异常','查找同级','比较顺序']],
 ['rows-3','指令集状态','ARM 与 Thumb 怎么区分？','指令集状态决定 CPU 如何读指令。工作模式决定当前权限和可见的寄存器。',['A32','早期 Thumb','Thumb-2']],
 ['arrow-down-up','读写 CPSR','MRS 读状态，MSR 写状态','CPSR 记录当前模式、中断屏蔽和条件标志等。下面以读 CPSR 与写标志位为例。',['辨认方向','读 CPSR','写标志位']],
 ['panels-top-left','工作模式','中断来了，处理器做什么？','工作模式决定程序的权限和可用寄存器。遇到中断等需要先处理的事件，CPU 会暂时离开原程序。',['运行程序','发生异常','进入处理模式','异常返回']],
 ['database','寄存器分组','换模式，寄存器会跟着换吗？','同一个编号可以对应不同的存储位置。分组寄存器让中断处理程序拥有独立的寄存器副本。',['用户模式','普通中断','快速中断','系统模式']]
);
tips.push(
 ['做题先看最后问谁','MOV 目标, 来源。复制只改目标。原题的 R2 是来源，仍是 0xAA。0x 是十六进制前缀，A 到 F 分别代表 10 到 15。'],
 ['四位一组，权重是 8、4、2、1','0b 表示二进制，# 表示直接给出的数。B = 8 + 2 + 1，写成 1011。3 = 2 + 1，写成 0011。BIC 等于原数 AND（取反后的掩码）。'],
 ['这题数等级，不数模式','经典表中未定义指令和软件中断同级，所以 7 − 1 = 6。实际中断响应还受屏蔽位、异常路由等条件影响。'],
 ['第 19 题按教材选 B','原题用早期 Thumb 的简化模型。“支持全部特性”的表述不成立。Cortex-A8 支持 Thumb-2，Thumb 指令也可以是 32 位，所以不能把选项 C 当成普遍结论。'],
 ['从操作数的位置看方向','MRS 的 R 在前，普通寄存器接收状态。MSR 的 S 在前，状态字段接收数据。普通用户态不能随意写 CPSR 控制位。'],
 ['第 22 题要同时满足两个条件','特权表示能执行修改系统配置等普通程序受限的操作。题目还要求发生异常时能自动进入。IRQ、FIQ 和 ABT 都满足。SYS 虽有特权，却没有对应的异常入口。这里假设中断未屏蔽。'],
 ['第 23 题先排除状态寄存器','CPSR 存当前状态，SPSR 存异常前的状态。题目问的是通用寄存器分组，所以选不分组和分组。切换模式不会自动复制全部通用寄存器。']
);
function initDemo(){return {one:85,two:170,n:179,mask:176,event:0,chosen:[2,3]}}
let demo=initDemo();
const events=[['IRQ','普通外部中断','0x12'],['FIQ','快速中断','0x11'],['ABT','数据访问中止','0x17'],['SVC','软件请求服务','0x13'],['UND','未定义指令','0x1B']];
const ranks=[['复位','SVC',1],['数据中止','ABT',2],['快速中断','FIQ',3],['普通中断','IRQ',4],['预取中止','ABT',5],['未定义指令','UND',6],['软件中断','SVC',6]];
const modeTable=[
 ['USR','用户','普通应用程序，非特权。'],['SYS','系统','特权软件运行，和 USR 共用通用寄存器。'],['SVC','管理','复位或执行 SVC 请求系统服务。'],['IRQ','普通中断','例如定时器发出普通中断请求。'],['FIQ','快速中断','例如分配给快速中断的外设请求。'],['ABT','中止','取指或数据访问发生中止。'],['UND','未定义','遇到未定义指令。'],['MON','监控','安全扩展的监控模式，经典七模式表之外。']
];
function advancedMove(k,x){
 if(k==='event'){demo.event=x;jump(2);return}
 if(k==='rank'){
  demo.chosen=demo.chosen.includes(x)?demo.chosen.filter(n=>n!==x):[...demo.chosen.slice(-1),x];jump(2);return
 }
 if(k==='swap'){[demo.one,demo.two]=[demo.two,demo.one];jump(0);return}
 demo[k]^=1<<x;jump(3)
}
function bitLine(label,n,k,show=true,clear=false){
 return `<div class="bitline"><b>${label}</b>${[...bits(hex(n,2).slice(2))].map((bit,i)=>k?`<button class="${bit==='1'?'set':''}" aria-label="${label} 第 ${7-i} 位" onclick="advancedMove('${k}',${7-i})">${bit}</button>`:`<span class="${clear&&(demo.mask&(1<<(7-i)))?'clear':''}">${show?bit:'·'}</span>`).join('')}<em>${show?hex(n,2):'··'}</em></div>`
}
function pairDiagram(a,b,from,to,active,sign='arrow-right'){
 return `<div class="flow"><div class="src"><small>${a}</small><b>${from}</b></div><div class="shaft ${active?'running':''}"><span></span>${icon(sign)}</div><div class="dst"><small>${b}</small><b>${to}</b></div></div>`
}
function extraScene(){
 const d=demo,n=d.n&~d.mask,[ev,evText,evId]=events[d.event],enter=step===2,pr=step===1,sel=d.chosen;
 const head=(s,t)=>`<div class="line"><code>${s}</code><small>${t}</small></div>`;
 let html='';
 if(idx===5){
 html=head('MOV R1, R2','寄存器复制')+`<div class="line intro"><span>R1 是目标，R2 是来源</span>${btn('交换初值','arrow-down-up',"advancedMove('swap')")}</div>`+
 pairDiagram('R2 · 来源','R1 · 目标',hex(d.two,2),hex(step>=2?d.two:d.one,2),step===1||step===2)+
 `<div class="transfer"><div><b>寄存器</b><b>执行前</b><b>${step<2?'执行中':'执行后'}</b></div>${[1,2].map((i)=>`<div class="${(step===3&&i===2)||(step===2&&i===1)?'shine':''}"><b>R${i}</b><code>${hex(i===1?d.one:d.two,2)}</code><code>${step<2?'··':hex(d.two,2)}</code></div>`).join('')}</div>`
 }else if(idx===6){
 html=head('BIC R3, R2, #0b'+bits(d.mask.toString(16)),'低 8 位')+`<div class="bitsheet"><div class="bitline"><b>权重</b>${[8,4,2,1,8,4,2,1].map(t=>'<span>'+t+'</span>').join('')}<em>HEX</em></div>
 ${bitLine('R2',d.n,'n')}${bitLine('掩码',d.mask,'mask')}${bitLine('R3',n,null,step>=2,step>=2)}</div>
 <div class="result"><span>${step>0?'掩码为 1 的位清零':'每 4 位一组'}</span><strong>${step===3?hex(n,2):'R3 = ?'}</strong></div>`
 }else if(idx===7){
 html=head('异常优先级','1 最高，6 最低')+`<div class="rank">${ranks.map(([t,m,r],i)=>`<button aria-pressed="${sel.includes(i)}" class="${step===1&&r===6?'shine':''}" onclick="advancedMove('rank',${i})"><b>${r}</b><span>${t}</span><code>${m}</code></button>`).join('')}</div>
 <div class="result compare"><span>${sel.map(i=>ranks[i][0]).join(' 与 ')||'比较优先级'}</span><strong>${step===2&&sel.length===2?winner():step===1?'最低档并列':'7 种 · 6 档'}</strong></div>`
 }else if(idx===8){
 html=head('指令编码宽度','每个小格表示 8 位')+`<div class="isa">${[['ARM / A32',[4,4]],['早期 Thumb 示意',[2,2,2,2]],['Thumb-2 / T32',[2,4,2]]].map(([name,ls],i)=>`<button class="${step===i?'shine':''}" onclick="jump(${i})"><span>${name}</span><div>${ls.map(n=>`<b style="grid-column:span ${n}">${8*n} 位</b>`).join('')}</div></button>`).join('')}</div>`
 }else if(idx===9){
 html=head(enter?'MSR CPSR_f, R1':'MRS R0, CPSR',enter?'写入标志字段':'读取状态')+pairDiagram(enter?'R1':'CPSR',enter?'CPSR_f':'R0',enter?'0x40000000':'0x00000010',step?(enter?'Z = 1':'0x00000010'):'未读取',step>0)+
 `<div class="flags">${['N 负','Z 零','C 进位','V 溢出','T 状态','M 模式'].map((s,i)=>`<div class="${enter&&i===1?'shine':''}">${s}<b>${i===5?'10000':i===1&&enter?'1':'0'}</b></div>`).join('')}</div>`
 }else if(idx===10){
 html=head(enter?ev+' 模式':'USR 用户模式',pr?'等待响应':enter?'特权':'非特权')+`<div class="pick">${events.map(([e],i)=>`<button aria-pressed="${i===d.event}" onclick="advancedMove('event',${i})">${e}</button>`).join('')}</div>`+pairDiagram(step===3?'处理程序':'异常前',step===3?'恢复运行':'处理程序',step===3?ev:'USR',step===3?'USR':ev,step>0)+
 `<div class="transfer"><div><b>当前任务</b><b>CPSR.M</b><b>栈指针</b></div><div class="shine"><span>${enter?evText:'用户程序'}</span><code>${enter?evId:'0x10'}</code><code>SP_${enter?ev:'USR'}</code></div></div>`
 }else{
 const m=['USR','IRQ','FIQ','SYS'][step];
 html=head('当前模式　'+m,'同名寄存器的不同副本')+`<div class="banks">${[['R0 至 R7','共享'],['R8 至 R12',step===2?'FIQ':'共享'],['R13 和 R14',step===1||step===2?m:'USR / SYS'],['R15','PC'],['SPSR',step===1||step===2?m:'无']].map(([t,b])=>`<div class="${b===m&&step?'shine':''}"><span>${t}</span><b>${b}</b></div>`).join('')}</div>`
 }
 return '<div class="sim">'+html+'</div>'
}
function winner(){const [a,b]=demo.chosen.map(i=>ranks[i]);return a[2]===b[2]?'同级':(a[2]<b[2]?a[0]:b[0])+'优先'}
function extraCaption(){
 const d=demo,[ev,title]=events[d.event];
 return [
 ['把 MOV R1, R2 读作“把 R2 的值复制给 R1”。','先读出 R2 的 '+hex(d.two,2)+'，R2 自己保留这个数。','R1 原来的 '+hex(d.one,2)+' 被覆盖。','题目问 R2，它仍是 '+hex(d.two,2)+'。'],
 ['原数 '+hex(d.n,2)+' 的高四位和低四位分别是 '+bits(d.n.toString(16)).slice(0,4)+' 和 '+bits(d.n.toString(16)).slice(4)+'。','掩码里每一个 1 都指定一个要清零的位置。','橙色格已清零，其他格保留原值。','从右往左每四位一组，得到 '+hex(d.n&~d.mask,2)+'。'],
 ['最左边是优先级数字，右边是对应的处理模式。','软件中断和未定义指令都属于第 6 档。','按经典表比较，数字越小越优先。同级的两种异常不会由同一条指令同时触发。'],
 ['A32 的每条指令固定为 32 位，等于 4 字节。','早期 Thumb 以 16 位编码为主，常用操作可以更紧凑。','Thumb-2 允许 16 位与 32 位混排。指令宽度不会把 32 位寄存器变成 16 位。'],
 ['MRS R0, CPSR 的第一个操作数 R0 接收读取结果。','CPSR 的值复制给 R0，CPSR 保持不变。','示例只写标志字段，Z 从 0 变为 1。当前模式仍为用户模式。'],
 ['用户模式运行普通程序。每种模式都能使用寄存器。','发生'+title+'，CPU 准备保存原程序的状态。','原 CPSR 保存到 SPSR_'+ev+'，处理器改用 '+ev+' 的 SP 和 LR。','异常返回时恢复原状态和执行位置，用户态栈指针重新可见。'],
 ['用户模式使用共享寄存器，没有自己的 SPSR。','IRQ 换用自己的 R13、R14 和 SPSR。','FIQ 比 IRQ 多出 R8 至 R12 五个独立副本。','SYS 有特权，和 USR 共用通用寄存器，没有自己的 SPSR。']
 ][idx-5][step]
}
function moreLearn(){
 const order=orderFor(0),k=order.indexOf(idx),n=order[k+1];
 return (idx===10||idx===11?`<div class="dictionary">${modeTable.map(([a,b,z])=>`<div><b>${a}</b><strong>${b}</strong><span>${z}</span></div>`).join('')}</div>`:'')+
 `<div class="line proceed">${k?btn(labs[order[k-1]][1],'arrow-left','go(0,'+order[k-1]+')','link'):'<span></span>'}${n===undefined?btn('原题练习','arrow-right','go(1,5)','outline'):btn(labs[n][1],'arrow-right','go(0,'+n+')','outline')}</div>`
}

const params=new URLSearchParams(location.search);
const topics=['registers','mvn','memory','bl','ldr','mov','bic','priority','thumb','status','modes','banks'];
const topic=topics.indexOf(params.get('lab'));
function applyExample(){
 if(topic<0)return;
 switch(params.get('example')){
  case 'final-2': v.word=0x12345678;break;
  case 'final-27': v.imm=255;v.dest='R1';break;
  case 'quiz3-10': demo.n=0xC4;demo.mask=0xC0;break;
 }
}
if(topic>=0){
 document.body.classList.add('embedded');
 window.addEventListener('keydown',event=>{
  if(event.key==='Escape' && window.parent!==window){
   event.preventDefault();
   window.parent.postMessage('close-embedded-demo',location.protocol==='file:'?'*':location.origin);
  }
 });
 idx=topic;
 tips[1]=['按 32 位取反','原数的高 24 位都是零，取反后高三字节都是 FF。'];
 tips[2]=['每两位十六进制数为一个字节','小端把最低有效字节放在最低地址。地址加一，移动一个字节。'];
 tips[8][0]='早期 Thumb 与 Thumb-2';
 tips[10][0]='特权模式与异常入口';
 tips[11][0]='通用寄存器与状态寄存器';
 applyExample();
 showLab();
}else{
 document.querySelector('#paper img').src='arm-lab/notes.png';
 render();
}
