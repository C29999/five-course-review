// Real single-tone AM. Each cosine contributes half its peak at each signed frequency.
(() => {
  "use strict";
  const examples={
    "13":{fm:1000,fc:5000,ac:2,bias:1},
    "14":{fm:200,fc:600,ac:1,bias:4}
  };
  const graphModes=["AM","DSB","USB","LSB"];
  const names=["下边频","载频","上边频"];
  const colors=["#205eaa","#ae4b11","#007363"];
  const lowMotion=matchMedia("(prefers-reduced-motion: reduce)");
  const mounted=new WeakMap();
  const tex=s=>window.StudyMath.render(s);
  function lesson({fm,fc,ac,bias}){
    const f=[fc-fm,fc,fc+fm],amp=[ac/2,ac*bias,ac/2],weight=amp.map(v=>v/2);
    const [lo,mid,hi]=f;
    const [side,carrier]=weight;
    const eq=(lhs,sub,result,which,sign="=")=>[lhs,sub,result,which,sign];
    const pair=j=>eq("\\pm "+f[j]+"\\,\\mathrm{Hz}",amp[j]+" ÷ 2",weight[j],j,"→");
    const slides=[
      {
        title:"从余弦的角频率读出 Hz",
        body:"用 t 前的系数除以 2π。消息频率决定间距，载频决定中心。先标载频，不画冲激。",
        calc:[eq("f_m",2*fm+"π ÷ (2π)",fm+" Hz",2),eq("f_c",2*fc+"π ÷ (2π)",fc+" Hz",1)],
        active:[1],show:[],ticks:[1]
      },{
        title:"以载频为中心，向两边各移一次",
        body:"低于载频的是下边频，高于载频的是上边频。先在横轴标定三个正频率的位置。",
        calc:[eq("f_c-f_m",fc+" − "+fm,lo+" Hz",0),eq("f_c+f_m",fc+" + "+fm,hi+" Hz",2)],
        active:[0,2],show:[],ticks:[0,1,2]
      },{
        title:"画正频率的载波线",
        body:"直流偏置 A₀ 为 "+bias+"，原载波振幅 A<sub>c</sub> 为 "+ac+"。两者相乘得到载波项的振幅。画双边谱时再除以 2，先画正频率处的一根。",
        calc:[eq("A_0 A_c",bias+" × "+ac,amp[1],1),eq("A_0 A_c/2",amp[1]+" ÷ 2",carrier,1)],
        active:[1],show:[1],ticks:[0,1,2]
      },{
        title:"画两根正边频线",
        body:"消息振幅 A<sub>m</sub> 为 1，载波振幅 A<sub>c</sub> 为 "+ac+"。乘积第一次除以 2 来自积化和差，得到每个边频的振幅。第二次除以 2，分给正、负频率。",
        calc:[eq("A_m A_c/2","1 × "+ac+" ÷ 2",amp[0],0),eq("A_m A_c/4",amp[0]+" ÷ 2",side,2)],
        active:[0,2],show:[0,1,2],ticks:[0,1,2]
      },{
        title:"沿零频镜像，补齐 AM",
        body:"实余弦在正、负频率各有一根等权重的线。载波一对，上下边频各一对，共六根。箭头上方的数是冲激权重。",
        calc:[pair(0),pair(1),pair(2)],
        active:[0,1,2],show:[0,1,2],mirror:true
      },{
        title:"去掉载波，得到 DSB-SC",
        body:"去掉 ±"+mid+" Hz 处的载波，保留下边频和上边频各一对。四根线的权重相同。",
        calc:[eq("f_c-f_m",fc+" − "+fm,lo+" Hz",0),eq("f_c+f_m",fc+" + "+fm,hi+" Hz",2),eq("A_m A_c/4",amp[0]+" ÷ 2",side,2)],
        active:[0,2],show:[0,2],mirror:true
      },{
        title:"USB 只保留外侧一对",
        body:"在正频率一侧取高于载频的分量，再保留它的负频镜像。理想滤波不改变保留分量的振幅。",
        calc:[eq("f_U",fc+" + "+fm,hi+" Hz",2),eq("A_m A_c/4",amp[2]+" ÷ 2",side,2)],
        active:[2],show:[2],mirror:true
      },{
        title:"LSB 只保留内侧一对",
        body:"回到双边带信号，在正频率一侧取低于载频的分量，同时保留负频镜像。单边带也要画出这一对。",
        calc:[eq("f_L",fc+" − "+fm,lo+" Hz",0),eq("A_m A_c/4",amp[0]+" ÷ 2",side,0)],
        active:[0],show:[0],mirror:true
      }
    ];
    return {f,amp,weight,slides};
  }

  function draw(canvas,model,index,progress=1,glow=0){
    const {f,weight,slides}=model,step=slides[index];
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(w<2||h<2)return;
    const scale=Math.min(devicePixelRatio||1,3);
    if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
      canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    }
    const ctx=canvas.getContext("2d");
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,w,h);
    const small=w<480,origin=w/2,base=h-40,top=41,unit=(w/2-(small?24:38))/f[2];
    const at=hz=>origin+hz*unit;
    const pen=(col,width=1,dash=[])=>{ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dash)};
    function line(x1,y1,x2,y2){
      ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    }
    function label(str,x,y,col,size=13,align="center",bold=false){
      ctx.font=(bold?"600 ":"")+size+'px "Segoe UI","Microsoft YaHei",sans-serif';
      ctx.fillStyle=col;ctx.textAlign=align;ctx.fillText(str,x,y);
    }
    const ink="#476166";
    pen("#d4e1df",1,[3,4]);
    for(const value of [weight[0],weight[1]]){
      const y=base-value/weight[1]*(base-top);
      line(12,y,w-12,y);
    }
    for(const sign of [-1,1])for(const hz of f)line(at(sign*hz),top,at(sign*hz),base);
    pen(ink,1.2);
    line(5,base,w-6,base);line(w-12,base-3,w-6,base);line(w-12,base+3,w-6,base);
    line(origin,base+2,origin,24);line(origin-3,30,origin,24);line(origin+3,30,origin,24);
    label("权重",origin,15,ink,12);
    label("0",origin,base+16,ink,12);
    label("f (Hz)",small?origin:w-5,h-3,ink,12,small?"center":"right");
    for(const sign of [-1,1])for(let j=0;j<3;j++){
      const freq=f[j]*sign,x=at(freq);
      const kept=step.show.includes(j)&&(step.mirror||sign===1);
      const guide=step.ticks?.includes(j)&&sign===1;
      const highlight=step.active.includes(j)&&(kept||guide);
      const color=kept||guide?colors[j]:"#738383";
      pen(color);line(x,base,x,base+4);
      const stagger=unit*(f[1]-f[0])<45;
      const tickY=base+16+(stagger&&j===1?15:0);
      // Stagger dense ticks on phones without changing frequency spacing.
      label((sign<0?"−":"")+f[j],x,tickY,color,small?11.5:13,"center",kept||guide);
      if(!kept){
        if(guide){
          const labelY=top-(stagger&&j===1?18:0);
          pen(color,2,[5,5]);line(x,labelY+8,x,base-5);
          label(names[j],x,labelY,color,small?11:14,"center",true);
        }
        continue;
      }
      const fresh=index===4?sign<0:highlight;
      const y=base-(base-top)*weight[j]/weight[1]*(fresh?progress:1);
      if(highlight&&glow>0){
        ctx.globalAlpha=glow*.23;pen(color,small?10:14);line(x,base,x,y);ctx.globalAlpha=1;
      }
      const sz=Math.min((base-y)*.52,small?7:9);
      ctx.fillStyle=color;
      if(sz>0){
        pen(color,small?2.1:2.6);line(x,base,x,y+sz*.9);
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-sz*.55,y+sz);ctx.lineTo(x+sz*.55,y+sz);ctx.fill();
      }
      if(!fresh||progress>.65)label(weight[j],x,y-8,color,small?12:15,"center",true);
    }
  }

  const titleFor={W6:"用例 1 练习画谱（载波振幅改为 2，偏置取 1）",S6:"查看本题的边频位置",26:"对照时域振幅与谱线权重",finals:"逐步代入与频谱高亮"};
  function example(id){
    if(!window.katex)return "";
    const key=examples[id]?id:({W6:"13",S6:"14",26:"14",finals:"14"})[id];
    if(!key)return "";
    const slot='<div class="sp-tutor" data-spectrum-id="'+key+'"></div>';
    if(examples[id])return slot;
    return '<details class="sp-link"><summary>'+titleFor[id]+'</summary>'+slot+'</details>';
  }
  function setup(root){
    const id=root.dataset.spectrumId,model=lesson(examples[id]);
    const {slides,f,weight}=model;
    const icons=window.studyIcons;
    const button=(act,icon,title,caption="")=>`<button type="button" data-sp-act="${act}" aria-label="${title}" title="${title}">${icons[icon]}${caption}</button>`;
    let index=4,playing=false,timer=0,frame=0,initial=true;
    const $=sel=>root.querySelector(sel);
    root.innerHTML=`
      <div class="sp-heading"><strong>双边频谱</strong>
        <div role="group" aria-label="调制方式" class="sp-modes">
        ${graphModes.map((mode,i)=>`<button type="button" data-sp-mode="${i+4}">${mode}</button>`).join("")}
        </div>
      </div>
      <div class="sp-stage">
        <div class="sp-plot">
          <div class="sp-key">${names.map((n,j)=>`<span style="color:${colors[j]}">${n} ${f[j]}</span>`).join("")}</div>
          <canvas role="img"></canvas>
        </div>
        <div class="sp-copy" aria-live="polite" aria-atomic="true"></div>
      </div>
      <div class="sp-controls">
        ${button("play","play","播放绘图","播放绘图")}
        ${button("prev","chevron-left","上一步")}
        ${button("next","chevron-right","下一步")}
        <span class="sp-count"></span>
        <input type="range" min="1" max="8" step="1" value="5" aria-label="绘图步骤">
        <select aria-label="绘图速度"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
        ${button("restart","rotate-ccw","从头演示")}
      </div>`;
    const canvas=$("canvas"),copy=$(".sp-copy"),slider=$("input"),speed=$("select");
    const main=$('[data-sp-act="play"]');
    function controls(){
      const label=playing?"暂停":initial?"播放绘图":index===7?"重新播放":"继续播放";
      main.innerHTML=icons[playing?"pause":"play"]+label;
      main.title=label;
      main.setAttribute("aria-label",label);
      main.setAttribute("aria-pressed",String(playing));
      $('[data-sp-act="prev"]').disabled=index===0;
      $('[data-sp-act="next"]').disabled=index===7;
      $(".sp-count").textContent=(index+1)+" / 8";
      slider.value=index+1;
      slider.setAttribute("aria-valuetext",slides[index].title);
      for(const b of root.querySelectorAll("[data-sp-mode]"))
        b.setAttribute("aria-pressed",String(+b.dataset.spMode===index));
    }
    function show(animate=true){
      const step=slides[index];
      controls();
      root.dataset.spStep=index+1;
      copy.innerHTML=`<div class="sp-title">${index+1}　${step.title}</div>
        <div class="sp-equations">${step.calc.map(([lhs,expr,answer,j,sign])=>
          `<div class="sp-eq" style="--tone:${colors[j]}">${tex(lhs)}<span>${sign}</span><span class="sp-value">${expr}</span><span>=</span><b>${answer}</b></div>`).join("")}</div>
        <div class="sp-note">${step.body}</div>`;
      canvas.setAttribute("aria-label",step.title+"。"+step.show.map(j=>(step.mirror?"正负":"正")+f[j]+" Hz，权重 "+weight[j]).join("。"));
      cancelAnimationFrame(frame);
      if(!animate||lowMotion.matches){draw(canvas,model,index);return}
      copy.querySelector(".sp-equations").classList.add("sp-active");
      const start=performance.now();
      function tick(now){
        const t=(now-start)/1000;
        const fraction=Math.max(0,Math.min(1,(t-0.32)/.48));
        const glow=t<.6?0:Math.sin((t-.6)*Math.PI/.96)**2;
        draw(canvas,model,index,1-(1-fraction)**3,t<2.5?glow:0);
        if(t<2.53)frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    function pause(){
      clearTimeout(timer);
      playing=false;
      controls();
      cancelAnimationFrame(frame);
      copy.querySelector(".sp-active")?.classList.remove("sp-active");
      draw(canvas,model,index);
    }
    function schedule(){
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(index===7||!root.getClientRects().length||document.hidden){pause();return}
        index++;show();schedule();
      },6000/Number(speed.value));
    }
    function go(n){
      pause();initial=false;index=n;show();
    }
    root.addEventListener("click",event=>{
      const b=event.target.closest("button");
      if(!b)return;
      if(b.dataset.spMode)return go(+b.dataset.spMode);
      const act=b.dataset.spAct;
      if(act==="prev")return go(Math.max(0,index-1));
      if(act==="next")return go(Math.min(7,index+1));
      if(act==="play"&&playing)return pause();
      if(act!=="play"&&act!=="restart")return;
      if(initial||index===7||act==="restart")index=0;
      initial=false;playing=true;show();schedule();
    });
    slider.addEventListener("input",()=>go(Number(slider.value)-1));
    speed.addEventListener("change",()=>{if(playing)schedule()});
    const resize=new ResizeObserver(()=>{
      if(!canvas.clientWidth&&playing)pause();
      else draw(canvas,model,index);
    });
    resize.observe(canvas);
    document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)pause()});
    mounted.set(root,pause);
    show(false);
  }
  function mount(detail){
    for(const el of detail.querySelectorAll(".sp-tutor")){
      if(!mounted.has(el)&&!el.closest("details:not([open])"))setup(el);
    }
  }
  function pause(detail){
    for(const el of detail.querySelectorAll(".sp-tutor"))mounted.get(el)?.();
  }
  window.commSpectrum={example,mount,pause};
})();
