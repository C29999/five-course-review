(() => {
  'use strict';
  const icon=name=>window.studyIcons[name];
  const names=['BL0','BL1','BL2','Linux'];
  const phases=['上电复位','装入 BL1','装入 BL2','启动内核'];
  const lessons=window.EmbeddedLessons ||= {};
  lessons.boot=function boot(host){
    host.innerHTML=`<section class="boot">
      <div class="bt-heading"><h1>S5PV210 上电启动</h1>
        <select aria-label="BL2 装载路径" id="bt-path">
          <option value="external">BL2 → SDRAM（课堂题）</option>
          <option value="internal">BL2 → SRAM（80 KB）</option>
        </select>
      </div>
      <div class="bt-stage" role="group" aria-label="启动阶段">
        ${phases.map((s,i)=>`<button data-phase="${i}"><b>${i+1}</b>${s}</button>`).join('')}
      </div>
      <div class="bt-scene">
        <div class="bt-legend"><strong>存储位置</strong><span>${icon('arrow-down')}复制代码</span><span>${icon('play')}CPU 执行</span></div>
        <div class="bt-grid">
          <div class="bt-power">上电复位</div>
          <div class="bt-storage">启动介质 · SD 等</div>
          <div class="bt-storage">Flash</div>
          <div class="bt-switch">OM 引脚</div>
          <div class="bt-source">BL1</div><div class="bt-source">BL2</div><div class="bt-source">内核镜像</div>
          ${names.map((_,i)=>`<div class="bt-lane" data-copy="${i}"><i></i><em></em></div>`).join('')}
          ${names.map((s,i)=>`<div class="bt-slot" data-slot="${i}">
            <small>${['片内','片内','外部','外部'][i]}</small>
            <strong>${['iROM','SRAM','SDRAM','SDRAM'][i]}</strong>
            <small>${['64 KB','16 KB 区','BL2 区','内核区'][i]}</small>
            <b>${s}</b>
          </div>`).join('')}
        </div>
        <div class="bt-bus"><span></span><strong>${icon('play')} CPU</strong></div>
      </div>
      <div class="bt-text" aria-live="polite"><div><span id="bt-num"></span><h2></h2></div><p></p></div>
      <div class="bt-controls">
        <button class="primary" id="bt-play"></button>
        <button id="bt-prev" title="上一步" aria-label="上一步">${icon('chevron-left')}</button>
        <button id="bt-next" title="下一步" aria-label="下一步">${icon('chevron-right')}</button>
        <button id="bt-reset" title="回到上电复位" aria-label="回到上电复位">${icon('rotate-ccw')}</button>
        <select id="bt-speed" aria-label="播放速度"><option value=".65">慢速</option><option selected value="1">正常</option><option value="1.75">快速</option></select>
      </div>
      <div class="bt-track"><div></div></div>
      <div class="bt-extra">
        <strong>考点对照</strong>
        <p>片内 iROM 出厂时已有 BL0。片内 SRAM 可以暂存 BL1，外部 SDRAM 容量更大，要先初始化才能用。</p>
        <p id="bt-note"></p>
      </div>
      <details class="bt-review"><summary>试一试 · 按执行顺序排出四段程序</summary>
        <div class="bt-sort"></div>
        <p class="bt-feedback" role="status"></p>
      </details>
    </section>`;
    const $=s=>host.querySelector(s);
    const board=$('.boot'), route=$('#bt-path'), play=$('#bt-play'), speed=$('#bt-speed');
    const slots=[...host.querySelectorAll('.bt-slot')];
    let index=0,elapsed=0,playing=false,frame=0,lastTime=0;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function script(){
      const external=route.value==='external';
      const target=external?'外部 SDRAM':'片内 SRAM 的 80 KB 区域';
      return [
        [0,0,0,'上电，先运行 BL0','CPU 从片内 64 KB 的 iROM 开始。BL0 关闭看门狗，准备指令缓存、栈、堆、复制函数和系统时钟。'],
        [1,0,1,'BL0 选介质，复制 BL1','BL0 读取 OM 引脚，确定从哪里启动。它把启动介质里的 BL1 复制到片内 SRAM 的 16 KB 区域。'],
        [1,1,0,'跳到 BL1 的入口','安全启动开启时，BL0 先校验 BL1，校验通过才跳转。现在 CPU 开始执行 SRAM 中的 BL1。'],
        [2,1,0,external?'BL1 准备外部内存':'BL1 使用片内暂存区',external?'刚上电时外部 SDRAM 还不能直接使用。BL1 先配置内存控制器，让 SDRAM 可以读写。':'对照图里，片内 SRAM 除了 BL1 的 16 KB 区域，还给 BL2 预留了 80 KB。这个路径可以先用片内空间。'],
        [2,1,2,'BL1 复制 BL2','BL1 把下一段引导代码从启动介质搬到'+target+'。复制期间，CPU 仍在执行 BL1。'],
        [2,2,0,'跳到 BL2 的入口','CPU 转到'+target+'执行 BL2。'+(external?'BL2 继续初始化硬件，准备读取 Linux 内核镜像。':'这条路径下，必须在装入内核前准备好外部 SDRAM。')],
        [3,2,3,'BL2 装载 Linux 内核','BL2 把 Flash 中的内核镜像读到外部 SDRAM 的内核区，设置启动参数。此时内核还没有接管 CPU。'],
        [3,3,0,'跳到内核入口','CPU 开始执行 SDRAM 中的 Linux 内核。内核初始化设备、挂载根文件系统，再启动首个用户进程。']
      ];
    }
    let steps=script();
    function draw(){
      const [phase,cpu,copy,title,desc]=steps[index];
      const external=route.value==='external';
      slots[2].querySelector('small').textContent=external?'外部':'片内';
      slots[2].querySelector('strong').textContent=external?'SDRAM':'SRAM';
      slots[2].querySelectorAll('small')[1].textContent=external?'BL2 区':'80 KB 区';
      slots.forEach((slot,i)=>{
        slot.classList.toggle('current',i===cpu);
        slot.classList.toggle('copied',i<cpu);
        slot.classList.toggle('receiving',i===copy&&copy!==0);
        $('.bt-lane[data-copy="'+i+'"]').classList.toggle('moving',i===copy&&copy!==0);
      });
      $('.bt-switch').classList.toggle('chosen',index===1);
      board.classList.toggle('playing',playing);
      board.style.setProperty('--pos',cpu*25+'%');
      for(const b of host.querySelectorAll('[data-phase]'))b.setAttribute('aria-pressed',Number(b.dataset.phase)===phase);
      $('#bt-num').textContent=(index+1)+' / '+steps.length;
      $('.bt-text h2').textContent=title;
      $('.bt-text p').textContent=desc;
      $('#bt-prev').disabled=index===0;
      $('#bt-next').disabled=index===steps.length-1;
      $('#bt-note').textContent=external?'按课堂第 18 题，BL2 装在外部 SDRAM。原图还标了片内 80 KB 的另一条路径。':'此处按片内 80 KB 路径演示。遇到课堂第 18 题，按该题给出的外部 SDRAM 路径作答。';
      setProgress();
    }
    const duration=5100;
    function setProgress(){
      const progress=elapsed/duration;
      board.style.setProperty('--transfer',String(Math.min(1,progress*1.4)));
      board.style.setProperty('--total',String((index+progress)/steps.length));
    }
    function tick(now){
      if(!playing)return;
      elapsed+=Math.max(0,now-lastTime)*Number(speed.value);
      lastTime=now;
      if(elapsed>=duration){
        if(index===steps.length-1){elapsed=duration;setProgress();pause();return}
        elapsed=0;index++;draw();
      }
      setProgress();
      frame=requestAnimationFrame(tick);
    }
    function label(){
      const ended=index===steps.length-1&&elapsed===duration;
      play.innerHTML=playing?icon('pause')+'暂停':icon(ended?'rotate-ccw':'play')+(ended?'重播':'播放');
    }
    function pause(){
      playing=false;board.classList.remove('playing');cancelAnimationFrame(frame);label();
    }
    function seek(n){
      index=n;elapsed=duration;
      pause();draw();
    }
    function start(){
      if(playing)return;
      if(index===steps.length-1&&elapsed===duration){index=0;elapsed=0;draw();board.offsetWidth}
      if(elapsed===duration)elapsed=0;
      playing=true;lastTime=performance.now();draw();label();frame=requestAnimationFrame(tick);
    }
    play.onclick=()=>playing?pause():start();
    $('#bt-prev').onclick=()=>seek(index-1);
    $('#bt-next').onclick=()=>seek(index+1);
    $('#bt-reset').onclick=()=>{index=0;elapsed=0;pause();draw()};
    route.onchange=()=>{steps=script();seek(4)};
    host.querySelectorAll('[data-phase]').forEach(b=>b.onclick=()=>seek(steps.findIndex(s=>s[0]===Number(b.dataset.phase))));
    const sort=$('.bt-sort'),feedback=$('.bt-feedback');
    let order=[];
    sort.innerHTML=[2,0,3,1].map(i=>`<button data-part="${i}">${names[i]}</button>`).join('')+
      `<button aria-label="重做排序" title="重做排序">${icon('rotate-ccw')}</button>`;
    sort.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      pause();
      const choice=Number(b.dataset.part);
      if(Number.isNaN(choice)){
        order=[];feedback.textContent='';
        sort.querySelectorAll('button').forEach(el=>el.disabled=false);
      }else if(choice===order.length){
        order.push(names[choice]);b.disabled=true;
        seek([0,2,5,7][choice]);
        feedback.textContent=order.join(' → ')+(order.length===4?'，顺序正确！':'');
      }else{
        feedback.textContent=['先找出厂就固化在 iROM 的那段代码。','下一段代码在片内 SRAM 的 16 KB 区域执行。','接下来要运行负责装载内核的引导代码。','最后才由内核接管 CPU。'][order.length];
      }
    };
    $('.bt-review').ontoggle=()=>{if($('.bt-review').open)pause()};
    const visibility=()=>{if(document.hidden)pause()};
    document.addEventListener('visibilitychange',visibility);
    draw();label();
    if(!reduced)start();
    return ()=>{pause();document.removeEventListener('visibilitychange',visibility)};
  };
})();
