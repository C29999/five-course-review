/* The pen follows samples of the carrier in time, not a uniform arc-length animation. */
(() => {
  "use strict";
  const colors=["#086654","#2459a0","#864298","#b24d19"];
  const labels=["2ASK","2FSK","2PSK","2DPSK"];
  const names=["幅度键控","频移键控","绝对相移","差分相移"];
  const I=window.studyIcons;
  function panel(el){
    const original=el.dataset.demo==="18";
    const bits=Array.from(original?"011001":"101101",Number);
    const cycles=original?2:1;
    let phase=0;
    const diff=bits.map(b=>phase^=b);
    const state=(row,i)=>{
      const bit=bits[i];
      const n=[bit*cycles,bit?1:2,cycles,cycles][row];
      const reverse=[0,0,original?bit:1-bit,diff[i]][row];
      return {bit,n,reverse,tag:row<2?n?n+" 周期":"零电平":reverse?"180°":"0°"};
    };
    const lesson=[
      ["先画六格，每格 1 ms","一个码元就是一格。1000 Bd 表示每秒传 1000 格，所以每格用 1 ÷ 1000 秒，也就是 1 毫秒。把六个数字从左到右写在格子上方。"],
      ["看懂一个周期","从中线出发，先上坡到波峰，回中线，再到波谷，最后回中线。这一上一下才算一个周期。1 kHz 每毫秒画 1 个周期，2 kHz 画 2 个。"],
      ["分清 0° 和 180°","这题用正弦波。0° 从中线向上起笔，180° 从中线向下起笔。相位翻转就是把波峰和波谷上下对调，周期数不变。"]
    ];
    function explain(row,i){
      const {bit,n,reverse}=state(row,i);
      const brush="从中线向"+(reverse?"下":"上")+"起笔，画 "+n+" 个完整周期，回到中线。";
      const prev=i===0?"参考相位 0°":"前一格为 "+(diff[i-1]?180:0)+"°";
      return [
        bit?"1 表示接通载波，频率为 "+cycles+" kHz。"+brush:"0 表示关掉载波。沿着中线画一条直线，长度正好一格。",
        "两种数字都有波。按题干，"+bit+" 对应 "+n+" kHz。"+brush,
        "只看当前数字。题目规定 "+bit+" 对应 "+(reverse?180:0)+"°。"+brush,
        prev+"。遇到 "+bit+(bit?" 就把上一格上下翻转":" 就保持原相位")+"，本格是 "+(reverse?180:0)+"°。"+brush
      ][row];
    }
    const x=i=>96+i*108, y=j=>84+j*98;
    const text=(a,b,t,extra="")=>'<text x="'+a+'" y="'+b+'" text-anchor="middle" '+extra+'>'+t+'</text>';
    let drawing='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 771 492" role="img" aria-label="'+bits.join("")+' 四行波形的逐笔演示" font-size="17" fill="#1b414b"><rect width="771" height="492" fill="white"/><rect class="wd-lit" fill="#fef3ce" x="96" y="6" width="108" height="443"/>';
    for(let i=0;i<=6;i++){
      drawing+='<path d="M'+x(i)+' 40 V449" stroke="#adc2c6" stroke-dasharray="5 5"/>'+text(x(i),475,i);
      if(i!==6)drawing+=text(x(i+.5),29,bits[i],'font-weight="700" font-size="23"');
    }
    drawing+=text(44,28,"码元")+text(42,475,"t (ms)");
    for(let r=0;r<4;r++){
      drawing+=text(43,y(r)+5,labels[r],'fill="'+colors[r]+'" font-weight="bold" font-size="19"')+'<path d="M96 '+y(r)+'H744" stroke="#a5b6bc"/>';
      for(let i=0;i<6;i++){
        const s=state(r,i);
        drawing+='<path class="wd-trace" stroke="'+colors[r]+'" stroke-width="2.7" stroke-linejoin="round" fill="none"/>';
        drawing+=text(x(i+.5),y(r)+47,s.tag,'class="wd-tag" fill="'+colors[r]+'"');
      }
    }
    drawing+='<circle r="6" class="wd-pen" stroke="white" stroke-width="2"/></svg>';
    const button=(act,icon,title,show=false)=>'<button type="button" data-step="'+act+'" aria-label="'+title+'" title="'+title+'">'+I[icon]+(show?title:"")+'</button>';
    el.innerHTML='<div class="wd-head"><strong>跟着画波形</strong><span></span></div>'+
      '<div class="wd-chapters">'+["起笔",...labels].map((name,i)=>'<button type="button" data-row="'+i+'">'+name+'</button>').join("")+'</div>'+
      '<div class="wd-caption"><strong></strong><p></p><div class="wd-example"></div></div>'+
      '<div class="wd-board">'+drawing+'</div><input type="range" min="0" max="27" step="1" value="0" aria-label="演示进度">'+
      '<div class="wd-controls">'+button("reset","rotate-ccw","重播")+button("prev","chevron-left","上一步")+
      button("play","play","开始演示",true)+button("next","chevron-right","下一步")+
      '<select aria-label="演示速度"><option value=".5">0.5×</option><option selected value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>'+
      button("end","check","完整图",true)+'</div>';
    const $=s=>el.querySelector(s), board=$(".wd-board"),tags=el.querySelectorAll(".wd-tag"),traces=el.querySelectorAll(".wd-trace");
    const pen=$(".wd-pen"),lit=$(".wd-lit"),scrub=$("input"),play=$('[data-step="play"]');
    let step=0,portion=0,playing=false,last=0,raf=0;
    const sample=(r,i,f)=>{
      const {reverse,n}=state(r,i);
      return [x(i+f),y(r)-(reverse?-1:1)*28*Math.sin(2*Math.PI*n*f)];
    };
    function line(r,i,progress){
      const pts=[];
      const end=Math.round(108*progress);
      for(let k=0;k<=end;k++)pts.push(sample(r,i,k/108).map(v=>v.toFixed(1)).join(","));
      return "M"+pts.join(" L");
    }
    const full=Array.from(traces,(_,j)=>line(Math.floor(j/6),j%6,1));
    function example(count,reverse){
      let d="";
      for(let k=0;k<=192;k++)d+=(k?" L":"M")+(k+4)+" "+(32-(reverse?-1:1)*24*Math.sin(2*Math.PI*count*k/192)).toFixed(2);
      return '<svg viewBox="0 0 200 65"><path stroke="#a6babe" d="M4 32H196"/><path pathLength="1" class="wd-sample" stroke="'+(reverse?colors[3]:colors[0])+'" stroke-width="2" fill="none" d="'+d+'"/></svg>';
    }
    function describe(){
      const slot=step-3,row=Math.floor(slot/6),i=slot%6;
      el.querySelectorAll("[data-row]").forEach((b,j)=>b.setAttribute("aria-pressed",String(j===(step===27?-1:Math.max(0,row+1)))));
      const overview=step===27;
      const [title,note]=lesson[step]||(overview?
        ["对照四行，检查每个分界点","先查 ASK 是否按位开关，再查 FSK 的周期数。PSK 只看这一位，DPSK 要看上一格。第 3 格是 1，差分相位会再翻一次。"]:
        [labels[row]+" · "+names[row]+"　 第 "+(i+1)+" 格（"+bits[i]+"）",explain(row,i)]);
      $(".wd-head span").textContent=overview?"已画完":(step+1)+" / 27";
      el.classList.toggle("wd-overview",overview||step<3);
      $(".wd-caption strong").textContent=title;
      $(".wd-caption p").textContent=note;
      $(".wd-example").innerHTML=step===1||step===2?'<div>'+example(1,false)+(step===1?"1 kHz · 一格一周":"0° · 向上起笔")+'</div><div>'+example(step===1?2:1,step===2)+(step===1?"2 kHz · 一格两周":"180° · 向下起笔")+'</div>':"";
      scrub.value=step;
      $('[data-step="prev"]').disabled=step===0;
      $('[data-step="next"]').disabled=overview;
      traces.forEach((t,j)=>{
        t.setAttribute("d",j<slot?full[j]:"");
        tags[j].style.visibility=j<=slot?"visible":"hidden";
      });
      lit.style.display=step<3||overview?"none":"";
      pen.style.display=lit.style.display;
      if(step>=3&&!overview){
        lit.setAttribute("x",x(i));
        const middle=x(i+.5)/771*board.scrollWidth;
        board.scrollLeft=Math.max(0,middle-board.clientWidth/2);
      }else board.scrollLeft=0;
      paint();
    }
    function paint(){
      if(step<3||step===27)return;
      const j=step-3,r=Math.floor(j/6),i=j%6;
      const pct=Math.min(1,portion*1.35);
      traces[j].setAttribute("d",line(r,i,pct));
      const [cx,cy]=sample(r,i,pct);
      pen.setAttribute("cx",cx);pen.setAttribute("cy",cy);pen.setAttribute("fill",colors[r]);
    }
    function controls(){
      const name=playing?"暂停":step===27?"重新演示":step||portion?"继续演示":"开始演示";
      play.innerHTML=(playing?I.pause:I.play)+name;
      play.title=name;play.setAttribute("aria-label",name);
    }
    function pause(){playing=false;cancelAnimationFrame(raf);controls()}
    function run(t){
      if(!playing)return;
      if(document.hidden||!el.getClientRects().length){pause();return}
      if(last)portion+=Math.min(100,t-last)*Number($("select").value)/(step<3?5500:2450);
      last=t;
      if(portion>=1){
        step++;portion=0;describe();
        if(step===27){pause();return}
      }else paint();
      raf=requestAnimationFrame(run);
    }
    function start(){
      if(playing)return;
      if(step===27){step=0;portion=0;describe()}
      last=0;playing=true;controls();raf=requestAnimationFrame(run);
    }
    function jump(n,show=true){
      pause();step=Math.min(27,Math.max(0,n));portion=show&&step>=3?.77:0;describe();controls();
    }
    el.addEventListener("click",e=>{
      const b=e.target.closest("button");if(!b)return;
      if(b.dataset.row!==undefined){jump(+b.dataset.row===0?0:3+6*(+b.dataset.row-1),false);start();return}
      switch(b.dataset.step){
        case "play":if(playing)pause();else start();break;
        case "prev":jump(step-1);break;
        case "next":jump(step+1);break;
        case "reset":jump(0);start();break;
        case "end":jump(27);break;
      }
    });
    scrub.addEventListener("input",()=>jump(+scrub.value));
    document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});
    el.closest("details")?.addEventListener("toggle",e=>{if(!e.target.open)pause()});
    describe();controls();
  }
  document.querySelectorAll(".wd-lesson").forEach(panel);
  if(new URLSearchParams(location.search).get("draw")==="1"){
    window.addEventListener("load",()=>{
      const demo=[...document.querySelectorAll(".wd-lesson")].find(el=>!el.closest("article").hidden);
      if(!demo||demo.closest("#comm-calc").hidden)return;
      demo.closest("details").open=true;
      requestAnimationFrame(()=>demo.scrollIntoView({block:"start"}));
    });
  }
})();
