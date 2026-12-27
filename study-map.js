/* Chapter → topic → existing focus and formula references. */
window.studyMindMap=function(root,formulas,config){
  const syllabus=config?.syllabus||[
    ["绪论",[[3,"消息、信息与信号"],[4,"系统组成与噪声入口"],[5,"模拟与数字通信"],[6,"数字通信优缺点"],[7,"单工、半双工、全双工"],[8,"自信息量",[16]],[9,"信源熵",[16]],[10,"码元速率与信息速率",[4]],[11,"有效性与可靠性",[15,17]]]],
    ["信号与噪声",[[13,"高斯白噪声与功率谱",[2]],[0,"单边谱与双边谱",[2]]]],
    ["信道与容量",[[15,"有线与无线信道"],[16,"乘性与加性干扰"],[17,"噪声分类"],[18,"香农公式与容量上限",[3]]]],
    ["模拟调制",[[20,"AM、DSB、SSB、VSB",[9,10]],[21,"包络检波与相干解调",[22]],[22,"功率与调制效率",[22]],[23,"频率调制与相位调制",[21]],[24,"最大频偏与卡森带宽",[21]]]],
    ["模拟信号数字化",[[26,"抽样、量化与 PCM",[14]],[27,"低通抽样与混叠",[13]],[28,"带通抽样",[28]],[29,"量化间隔与信噪比",[23]],[30,"小信号与均匀量化",[23]],[31,"A 律 13 折线编码",[24]]]],
    ["数字基带传输",[[33,"基带系统框图"],[34,"单／双极性、NRZ 与 RZ",[18]],[35,"连续谱与离散谱",[18]],[36,"码间串扰 ISI",[6]],[37,"奈奎斯特第一准则",[5,6]],[38,"升余弦与滚降系数",[7,8]],[39,"眼图与抽样判决",[25]]]],
    ["数字频带传输",[[41,"频带系统与基带系统"],[42,"2ASK 振幅键控",[1,11]],[42,"2FSK 频移键控",[11]],[42,"2PSK 绝对相移",[1,12]],[42,"2DPSK 差分相移",[12]],[43,"带宽与抗噪性比较",[1,11,17]]]],
    ["现代调制",[[45,"QAM 正交幅度调制",[26]],[46,"OFDM 正交频分复用",[27]]]],
    ["差错控制编码",[[48,"汉明距离与检纠错",[19]],[49,"奇偶校验与重复码",[20]]]]
  ];
  const course=config?.title||"通信原理";
  const icons=window.studyIcons;
  const abort=new AbortController();
  const count=syllabus.reduce((n,ch)=>n+ch[1].length,0);
  const tools=(id,title,icon)=>'<button type="button" data-tool="'+id+'" title="'+title+'" aria-label="'+title+'">'+icons[icon]+'</button>';
  root.innerHTML='<div class="mm-bar"><strong>'+course+'</strong><span>'+(config?.caption||"9 章 · 43 个知识点 · 28 组公式")+'</span>'+
    tools('out','缩小','minus')+tools('fit','适合窗口','scan')+tools('in','放大','plus')+tools('full','全屏查看','maximize-2')+'</div>'+
    '<div class="mm-board"><div class="mm-paper"></div></div><div class="mm-detail" hidden><div class="mm-title"><strong></strong>'+tools('close','收起详情','x')+'</div><div class="mm-body"></div></div>';
  const board=root.querySelector(".mm-board"),paper=root.querySelector(".mm-paper"),panel=root.querySelector(".mm-detail");
  const W=1180,H=config?Math.max(425,Math.min(710,160+count*23)):834,CX=W/2,CY=H/2;
  paper.style.height=H+"px";
  let lines="";
  const link=(x,y,x2,y2,mid,color)=>{
    const dir=Math.sign(x2-x),v=Math.sign(y2-y);
    const r=Math.min(10,Math.abs(y2-y)/2,Math.abs(mid-x)*0.65);
    lines+='<path d="M'+x+' '+y+' H'+(mid-dir*r)+' Q'+mid+' '+y+' '+mid+' '+(y+v*r)+' V'+(y2-v*r)+' Q'+mid+' '+y2+' '+(mid+dir*r)+' '+y2+' H'+x2+'" fill="none" stroke="'+color+'" stroke-width="1.5"/>';
  };
  function box(x,y,w,h,cls,text,idx,j,color){
    const b=document.createElement(idx===undefined?"strong":"button");
    if(idx!==undefined){b.type="button";b.dataset.mmChapter=idx;if(j!==undefined)b.dataset.leaf=j;}
    b.className="mm-"+cls;b.style.cssText="left:"+(x-w/2)+"px;top:"+(y-h/2)+"px;width:"+w+"px;height:"+h+"px;--branch:"+color;
    b.textContent=text;paper.append(b);
  }
  box(CX,CY,146,68,"center",course);
  function side(order,d){
    order=order.filter(n=>syllabus[n-1]?.[1].length);
    if(!order.length)return;
    const count=order.reduce((s,k)=>s+syllabus[k-1][1].length,0),gap=24;
    const step=(H-42-gap*(order.length-1))/count;
    let y=21;
    for(const n of order){
      const [title,points]=syllabus[n-1],height=points.length*step,mid=y+height/2;
      const color=["#2d6692","#34796c","#327188","#795478","#34776d","#28628a","#854c5a","#376778","#685c9c"][n-1];
      link(CX+73*d,CY,CX+130*d,mid,CX+(94+n%3*6)*d,color);
      box(CX+d*222,mid,184,43,"chapter",n+"  "+title,n,undefined,color);
      points.forEach(([id,label],i)=>{
        const cy=y+step*(i+.5);
        link(CX+314*d,mid,CX+355*d,cy,CX+333*d,color);
        box(CX+d*463,cy,216,Math.min(32,step-2),"leaf",label,n,i,color);
      });
      y+=height+gap;
    }
  }
  side(config?[7,6,5]:[9,8,7,6,5],-1);side([1,2,3,4],1);
  paper.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+lines+'</svg>');
  let zoom=1,selected=null;
  let compact=null;
  const wideMap=paper.innerHTML;
  function size(){
    if(!board.clientWidth)return;
    const narrow=!!config&&board.clientWidth<650;
    if(compact!==narrow){
      if(compact!==null)hide();
      compact=narrow;
      root.classList.toggle("mm-compact",compact);
      if(compact){
        paper.replaceChildren();
        lines="";
        box(195,29,150,42,"center",course);
        let top=68;
        syllabus.forEach(([title,points],k)=>{
          if(!points.length)return;
          const mid=top+points.length*20,color=["#2d6692","#34796c","#327188","#795478","#34776d","#28628a","#854c5a"][k];
          lines+=`<path d="M195 50V57H10V${mid}H22" fill="none" stroke="#a0b8ad"/>`;
          box(88,mid,132,40,"chapter",(k+1)+" "+title,k+1,undefined,color);
          points.forEach(([,label],j)=>{
            const y=top+j*40+20;
            link(154,mid,180,y,168,color);
            box(281,y,202,36,"leaf",label,k+1,j,color);
          });
          top+=points.length*40+9;
        });
        paper.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 390 '+top+'">'+lines+'</svg>');
        paper.style.width="390px";paper.style.height=top+"px";
      }else{
        paper.innerHTML=wideMap;
        paper.style.width=W+"px";paper.style.height=H+"px";
      }
    }
    const width=compact?390:W,height=compact?parseInt(paper.style.height):H;
    const ratio=Math.min(board.clientWidth/width,1.25)*zoom;
    paper.style.transform="scale("+ratio+")";
    board.style.setProperty("--map-w",width*ratio+"px");
    board.style.setProperty("--map-h",height*ratio+"px");
  }
  const observer=new ResizeObserver(size);
  observer.observe(board);size();
  function hide(){
    panel.hidden=true;
    if(selected)selected.removeAttribute("aria-pressed");
    selected=null;
  }
  function detail(b){
    if(selected===b){hide();return}
    hide();selected=b;b.setAttribute("aria-pressed","true");
    const idx=Number(b.dataset.mmChapter),[title,points]=syllabus[idx-1];
    const only=b.dataset.leaf!==undefined;
    const picked=only?[points[Number(b.dataset.leaf)]]:points;
    panel.querySelector("strong").textContent="第 "+idx+" 章 · "+(only?picked[0][1]:title);
    const body=panel.querySelector(".mm-body");body.replaceChildren();
    if(config){
      for(const [index] of picked)body.append(config.describe(formulas[index]));
      panel.scrollTop=0;panel.hidden=false;return;
    }
    const refs=new Set();
    for(const [id,name,keys=[]] of picked){
      keys.forEach(k=>refs.add(k));
      const el=document.querySelector('#course2 .focus-item[data-focus="'+id+'"]');
      const item=document.createElement("div");
      if(!only){const t=document.createElement("b");t.textContent=name;item.append(t)}
      const p=document.createElement("p");
      const modulation={
        "2ASK 振幅键控":"二进制振幅键控以两个载波幅度区分比特。通断键控 OOK 的两个幅度为零和非零。",
        "2FSK 频移键控":"二进制频移键控使用两个不同载频表示 0 和 1。每个码元内的周期数等于对应载频乘以码元时长。",
        "2PSK 绝对相移":"二进制相移键控以相差 π 的两种绝对相位表示 0 和 1，接收端需要相干参考。",
        "2DPSK 差分相移":"二进制差分相移键控以相邻码元的相位差表示比特。给定参考相位后，按题目约定逐位保持或翻转。"
      };
      p.textContent=modulation[name]||el?.querySelector("p.plain")?.textContent.replace(/^核心知识点\s*/,"")||"实信号的双边功率谱关于零频对称。正频率处单边功率谱密度为双边谱的两倍，两种表示的总功率相同。";
      item.append(p);body.append(item);
    }
    for(const k of refs){
      const f=formulas[k-1],block=document.createElement("div");
      block.className="mm-formula";block.innerHTML="<b>"+f[2]+"</b><div class='cc-eq'>"+StudyMath.formula(k-1)+"</div><p>"+f[4]+"</p>";
      body.append(block);
    }
    body.scrollTop=0;panel.hidden=false;
  }
  root.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b)return;
    if(b.dataset.mmChapter){detail(b);return}
    switch(b.dataset.tool){
      case "close":hide();break;
      case "fit":zoom=1;break;
      case "in":zoom=Math.min(4,zoom*1.3);break;
      case "out":zoom=Math.max(1,zoom/1.3);break;
      case "full":{
        const on=root.classList.toggle("mm-full");
        b.innerHTML=icons[on?"minimize-2":"maximize-2"];
        b.title=on?"退出全屏":"全屏查看";b.setAttribute("aria-label",b.title);
        break;
      }
    }
    size();
  },{signal:abort.signal});
  document.addEventListener("keydown",e=>{
    if(e.key!=="Escape"||!root.getClientRects().length)return;
    if(!panel.hidden)hide();else if(root.classList.contains("mm-full"))root.querySelector('[data-tool="full"]').click();
  },{signal:abort.signal});
  return ()=>{observer.disconnect();abort.abort()};
};
