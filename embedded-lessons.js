(() => {
  'use strict';
  const icon = name => window.studyIcons[name];
  const host = document.querySelector('#lesson');
  const embedded = window.parent !== window;
  document.querySelector('#back').innerHTML = icon('arrow-left')+'返回混刷';
  document.querySelector('#back').hidden = embedded;
  document.querySelector('#handout').innerHTML = icon('file-text')+'全课 A4';
  if (embedded) {
    document.body.classList.add('in-quiz');
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape')window.parent.postMessage('close-embedded-demo',location.protocol==='file:'?'*':location.origin);
    });
  }
  const hex = (n,width=2) => '0x'+(n>>>0).toString(16).toUpperCase().padStart(width,'0');
  function movLesson(){
    let stage=0, value=255, inverted=true, timer=null;
    host.innerHTML=`
      <h1>MOV 和 MVN，写进 R1 的值有什么不同？</h1>
      <p>R1 是存结果的 32 位寄存器。# 表示直接给出的数，0x 表示用十六进制书写。</p>
      <div class="line">
        <div class="toggle" aria-label="选择指令" role="group">
          <button data-mov="MOV">MOV 复制</button><button data-mov="MVN">MVN 取反</button>
        </div>
        <select id="sample" aria-label="选择立即数"><option value="255">原题 · 0xFF</option><option value="15">对比 · 0x0F</option><option value="0">对比 · 0x00</option><option value="128">对比 · 0x80</option></select>
      </div>
      <div class="mv-code"><code></code><span></span></div>
      <div class="byte-visual" aria-live="polite"></div>
      <div class="timeline">${['读题','补足 32 位','执行指令','写回 R1'].map((name,i)=>'<button data-stage="'+i+'">'+(i+1)+' '+name+'</button>').join('')}</div>
      <div class="line controls">
        <button id="auto" class="primary"></button>
        <button id="prev" aria-label="上一步" title="上一步">${icon('chevron-left')}</button>
        <button id="next">下一步 ${icon('chevron-right')}</button>
        <button id="reset" aria-label="恢复原题" title="恢复原题">${icon('rotate-ccw')}</button>
      </div>
      <div id="walk" role="status"></div>
      <details><summary>原题怎么写得分？</summary>
        <p>① MOV 把第二操作数的值复制到目的寄存器。<br>② MVN 先对第二操作数逐位取反，再写入目的寄存器。<br>③ MVN R1, #0xFF 将 0x000000FF 的 32 位全部取反，R1 = <b>0xFFFFFF00</b>。</p>
        <p>易错点：只把 FF 改成 00 会漏掉前面的 24 个 0。MVN 取反的是指令给出的数，R1 的旧值不参与运算。</p>
      </details>`;
    const $=s=>host.querySelector(s);
    function byteRow(n,shown,lowOnly=false){
      return '<div class="byte-row">'+[24,16,8,0].map((shift,i)=>{
        const x=(n>>>shift)&255;
        return '<div class="byte '+(i===3?'low':'high')+(shown&&(!lowOnly||i===3)?' seen':'')+'" style="--delay:'+i*90+'ms"><span>'+hex(x).slice(2)+'</span><code>'+x.toString(2).padStart(8,'0')+'</code></div>'
      }).join('')+'</div>';
    }
    function draw(){
      const src=hex(value,8), dest=inverted?~value>>>0:value, out=hex(dest,8), op=inverted?'MVN':'MOV';
      $('.mv-code code').textContent=op+' R1, #'+hex(value);
      $('.mv-code span').textContent='第 '+(stage+1)+' / 4 步';
      host.querySelectorAll('[data-mov]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mov===op));
      host.querySelectorAll('[data-stage]').forEach((b,i)=>b.setAttribute('aria-pressed',i===stage));
      $('.byte-visual').innerHTML=`
        <div class="byte-label"><span>高 24 位</span><span>低 8 位</span></div>
        ${byteRow(value,true,stage===0)}
        <div class="between">${icon('arrow-down')} ${inverted?'逐位取反　0 变 1，1 变 0':'直接复制　每一位保持不变'}</div>
        ${byteRow(dest,stage>=2)}
        <div class="mv-dest">R1 <b>${stage===3?out:'等待写回'}</b></div>`;
      const steps=[
        '每个十六进制数字表示 4 个二进制位。'+hex(value)+' 有两位十六进制数字，占 8 位。'+(value===255?'F 是 15，写成二进制就是 1111，两个 F 就是 8 个 1。':''),
        '32 位一共是 4 个字节。低 8 位放 '+hex(value)+'，高 24 位补 3 组 00，所以完整的数是 '+src+'。补零不会改变数值。',
        inverted?'上面每个 0 都要翻成 1，每个 1 都翻成 0。高三组 00 都变为 FF，最后一组 '+hex(value)+' 变为 '+hex(dest&255)+'。':'MOV 不取反。上面四个字节原样复制，结果仍为 '+src+'。',
        '四组从左往右连起来，R1 = '+out+'。同一个立即数若改用 '+(inverted?'MOV，R1 = '+src:'MVN，R1 = '+hex(~value,8))+'。'
      ];
      $('#walk').textContent=steps[stage];
      $('#prev').disabled=stage===0;$('#next').disabled=stage===3;
      $('#auto').innerHTML=icon(timer?'pause':'play')+(timer?'暂停':stage===3?'重播':'播放');
    }
    function stop(){clearInterval(timer);timer=null}
    host.querySelectorAll('[data-stage]').forEach((b,i)=>b.onclick=()=>{stop();stage=i;draw()});
    host.querySelectorAll('[data-mov]').forEach(b=>b.onclick=()=>{stop();inverted=b.dataset.mov==='MVN';stage=3;draw()});
    $('#sample').onchange=e=>{stop();value=Number(e.target.value);stage=0;draw()};
    $('#next').onclick=()=>{stop();stage++;draw()};
    $('#prev').onclick=()=>{stop();stage--;draw()};
    $('#reset').onclick=()=>{stop();stage=0;inverted=true;value=255;$('#sample').value='255';draw()};
    $('#auto').onclick=()=>{
      if(timer){stop();draw();return}
      if(stage===3)stage=0;
      timer=setInterval(()=>{stage++;if(stage===3)stop();draw()},3400);
      draw()
    };
    draw();
    return stop;
  }
  function addressing(){
    const cases=[
      ['寄存器寻址','MOV R3, R2','R2 直接提供数据。','R2 的值','0x2001','把 R2 保存的数复制给 R3。没有方括号，不去内存取数。'],
      ['寄存器间接寻址','LDR R3, [R2]','用 R2 的值作为地址。','内存地址 0x2001','17','只有 [R2]，没有额外偏移。用 R2 中的地址到内存取数据。'],
      ['立即寻址','MOV R3, #0xFF','指令里直接给出数字。','立即数 0xFF','255','这里的 #0xFF 是要存的数。十六进制 FF 等于 15×16+15，也就是 255。'],
      ['基址变址寻址','LDR R3, [R2, #0xFF]','先用 R2 加偏移量再取数。','内存地址 0x2100','42','先算 0x2001 + 0xFF = 0x2100。再从地址 0x2100 读取一个字，得到 42。R2 本身不变。']
    ];
    host.innerHTML=`
      <h1>看代码，区分四种寻址方式</h1>
      <p>先找方括号，再看括号里有没有偏移量。R3 都是接收结果的位置。</p>
      <div class="addr-tabs">${cases.map(([name,code],i)=>'<button data-address="'+i+'"><b>'+name+'</b><code>'+code+'</code></button>').join('')}</div>
      <div class="addr-scene" aria-live="polite"></div>
      <div class="lesson-answer"><b>原题选 D · 基址变址寻址</b><p>题中 #0xFF 写在方括号里，只用来算地址。按这份试卷的分类，带偏移量的 [R2, #0xFF] 归为基址变址寻址。</p></div>
      <details><summary>练习　LDR R3, [R2, #4] 会读哪里？</summary>
      <p>若 R2 = 0x2000，就到地址 0x2004 读一个字。R3 得到该处的数据。末尾没有 !，R2 仍是 0x2000。</p></details>`;
    function show(i){
      const [,code,tip,from,result,message]=cases[i];
      host.querySelectorAll('[data-address]').forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
      host.querySelector('.addr-scene').innerHTML=`
        <p><b>对照用的示例数据</b>　假设允许普通非对齐字读取。</p>
        <div class="locations">${[['R2','0x2001'],['内存 [0x2001]','17'],['内存 [0x2100]','42']].map(([k,v],j)=>'<div class="'+([0,1,-1,2][i]===j?'hot':'')+'"><span>'+k+'</span><b>'+v+'</b></div>').join('')}</div>
        <div class="line transfer"><code>${from}</code>${icon('arrow-right')}<b>R3 = ${result}</b></div>
        <h2>${code}</h2><p><b>${tip}</b>${message}</p>`;
    }
    host.querySelectorAll('[data-address]').forEach((b,i)=>b.onclick=()=>show(i));
    show(3);
  }
  const topics={mvn:movLesson,address:addressing,nzcv:window.EmbeddedLessons.nzcv,perms:window.EmbeddedLessons.perms,boot:window.EmbeddedLessons.boot};
  let dispose;
  function openLesson(){
    const key=location.hash.slice(1);
    const current=Object.hasOwn(topics,key)?key:'mvn';
    if(typeof dispose==='function')dispose();
    document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+current));
    host.replaceChildren();dispose=topics[current](host);
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',openLesson);
  openLesson()
})();
