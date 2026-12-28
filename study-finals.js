/* Five-star final drawing drills. All curves are generated from the stated course values. */
(() => {
  "use strict";
  const pane=document.querySelector("#comm-calc");
  if(!pane || !window.StudyMath || !window.katex) return;
  const icon=window.studyIcons;
  const T=String.raw;
  const $=(s,root=document)=>root.querySelector(s);
  const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const tex=(s,display=false)=>window.katex.renderToString(s,{displayMode:display,throwOnError:false,strict:"ignore",trust:false,maxExpand:300});
  const eq=s=>'<span class="fr-eq">'+tex(s,true)+'</span>';
  const txt=(x,y,t,extra="")=>`<text x="${x}" y="${y}" ${extra}>${esc(t)}</text>`;
  const ln=(x1,y1,x2,y2,extra="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
  const pth=(d,extra="")=>`<path d="${d}" ${extra}/>`;

  const EXAMPLE=Array.from("011001",Number), PRACTICE=Array.from("11001011",Number);
  const dpskStates=bits=>{let p=0;return bits.map(b=>p^=b)};
  const fskCycles=bits=>bits.map(b=>b?1:2);
  const colors=["#086654","#2459a0","#864298","#b24d19"];
  const label=(x,y,t,size=15,color="#496563",anchor="middle",extra="")=>
    txt(x,y,t,`font-size="${size}" fill="${color}" text-anchor="${anchor}" ${extra}`);
  const line=(x,y,u,v,dash=false)=>ln(x,y,u,v,dash?'stroke="#c7d9d4" stroke-dasharray="4 5"':'stroke="#839b95" stroke-width="1.25"');
  const curve=(d,color,extra="")=>pth(d,`pathLength="1" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" ${extra}`);
  const svg=(h,title,body)=>`<svg class="fr-svg" viewBox="0 0 920 ${h}" role="img" aria-label="${esc(title)}">${body}</svg>`;
  const stage=(i,current,content)=>i>current?"":`<g data-stage="${i}" class="fr-anim${current===i?" fr-current":""}">${content}</g>`;

  function digitalSvg(bits,{step=99}={}){
    const tw=800/bits.length, x=i=>96+i*tw, phases=dpskStates(bits), cycles=fskCycles(bits);
    let s=label(44,32,"码元")+label(44,466,"t / ms");
    for(let i=0;i<=bits.length;i++){
      s+=line(x(i),43,x(i),440,true)+label(x(i),466,i);
      if(i<bits.length)s+=label(x(i+.5),33,bits[i],23,"#173f42","middle",'font-weight="700"');
    }
    if(step===1)s+=stage(1,step,curve(`M96 42H${x(1)}`,colors[0])+label(x(.5),65,"1 ms"));
    for(let r=0;r<4;r++){
      const y=90+100*r;
      s+=label(44,y+4,["2ASK","2FSK","2PSK","2DPSK"][r],18,colors[r],"middle",'font-weight="700"')+line(x(0),y,x(bits.length),y);
      if(step<r+2)continue;
      let path="",tags="";
      bits.forEach((b,i)=>{
        const n=[b*2,cycles[i],2,2][r], rev=[0,0,b,phases[i]][r];
        path+=`M${x(i)} ${y}`;
        if(!n)path+=`H${x(i+1)}`;
        else for(let k=1;k<=96;k++){
          const f=k/96;
          path+=` L${x(i+f).toFixed(2)} ${(y-(rev?-28:28)*Math.sin(2*Math.PI*n*f)).toFixed(2)}`;
        }
        const tag=r<2?(n?n+" 周期":"直线"):(rev?"180°":"0°")+(r===2?(b?" ↓":" ↑"):(b?" 翻":" 持"));
        tags+=label(x(i+.5),y+47,tag,16,colors[r]);
        if(r===3&&b)tags+=`<circle data-flip="${i+1}" cx="${x(i)}" cy="${y}" r="5" fill="${colors[r]}" stroke="white"/>`;
      });
      s+=stage(r+2,step,curve(path,colors[r],`data-row="${r}"`)+tags);
    }
    return svg(480,bits.join("")+" 四种二进制调制波形",s);
  }

  function spectrumSvg(step=99){
    const x=f=>518+.42*f, freq=[-800,-600,-400,-200,0,200,400,600,800];
    const rows=[
      ["基带",2,[200],"双边谱"],["AM",3,[400,600,800],"含载波"],
      ["DSB",4,[400,800],"删载波"],["USB",5,[800],"留上边带"],
      ["LSB",5,[400],"留下边带"],["VSB",6,[],"连续谱示意"]
    ];
    let s=label(22,24,"f / Hz",15,"#45635e","start");
    for(const f of freq)s+=line(x(f),33,x(f),686,true)+label(x(f),24,f)+label(x(f),711,f);
    rows.forEach(([name,i,keep,note],j)=>{
      const y=129+j*111;
      s+=label(17,y-39,name,19,"#10554f","start",'font-weight="700"')+line(144,y,897,y);
      if(step<i)return;
      let g=label(17,y-13,note,15,"#526964","start");
      if(name==="VSB"){
        // Illustrate an upper sideband with a vestige below fc and its real-signal mirror.
        for(const sign of [-1,1]){
          const X=f=>x(sign*f);
          g+=pth(`M${X(540)} ${y}L${X(660)} ${y-62}H${X(800)}V${y}Z`,'fill="#d8ece7"');
          g+=pth(`M${X(540)} ${y}L${X(600)} ${y-31}V${y}Z`,'fill="#f5c174"');
          g+=curve(`M${X(540)} ${y}L${X(660)} ${y-62}H${X(800)}V${y}`,colors[0]);
        }
        g+=label(x(0),y-40,"橙色为残留边带",16,colors[3])+label(x(0),y-15,"宽度由滤波器决定");
      }else for(const f of freq){
        if(!keep.includes(Math.abs(f)))continue;
        const a=Math.abs(f),h=a===600?2:a===200 ? .5 : .25,top=y-h*37,xx=x(f);
        const col=a===600?colors[3]:a===400?colors[1]:colors[0];
        g+=curve(`M${xx} ${y}V${top}`,col,`data-f="${f}" data-height="${h}"`);
        g+=pth(`M${xx-5} ${top+7}l5 -7 5 7Z`,`fill="${col}"`)+label(xx,top-7,h,16,col);
      }
      s+=`<g data-spectrum="${name}">${stage(i,step,g)}</g>`;
    });
    return svg(728,"基带、AM、DSB、USB、LSB 与 VSB 双边频谱",s);
  }

  function sampleSvg(mode="base"){
    const step=typeof mode==="number"?mode:({axis:0,base:2,"1500":3,alias:4,"3000":5,all:6}[mode]??0);
    const x=f=>512+.096*f;
    let s=label(18,24,"f / Hz",16,"#496563","start");
    for(let f=-4000;f<=4000;f+=500){
      s+=line(x(f),34,x(f),606,true);
      if(f%1000===0||Math.abs(f)===1500)s+=label(x(f),23,f,14);
    }
    ["原始谱","1500 Hz","叠加后","3000 Hz"].forEach((name,j)=>{
      const y=136+j*153, Y=h=>y-88*h;
      s+=line(x(-4000),y,x(4000),y)+line(x(0),y,x(0),y-105);
      s+=label(14,y-54,name,17,"#14574f","start",'font-weight="700"');
      for(const h of [.5,1])s+=line(116,Y(h),896,Y(h),true)+label(104,Y(h)+5,h,14);
      const ticks=j===0?[-1000,0,1000]:j===2?[-3000,-1500,-1000,-500,0,500,1000,1500,3000]:j===1?[-3000,-1500,0,1500,3000]:[-3000,-2000,-1000,0,1000,2000,3000];
      for(const f of ticks)s+=label(x(f),y+22,f,14);
      if(step<j+2)return;
      const centers=j===0?[0]:j===3?[-3000,0,3000]:[-3000,-1500,0,1500,3000];
      let g="";
      if(j===2){
        // Show the full periodic sum, including the tails of copies at ±4500 Hz.
        const points=[];
        for(let f=-4000;f<=4000;f+=500){
          const h=Math.max(0.5,1-Math.abs(f-1500*Math.round(f/1500))/1000);
          points.push(`${x(f)} ${Y(h)}`);
        }
        for(const a of [-4000,-2500,-1000,500,2000,3500]){
          g+=`<rect x="${x(a)}" y="${Y(1.1)}" width="48" height="96.8" fill="#f6b342" opacity=".23"/>`;
        }
        g+=curve("M"+points.join(" L"),colors[3],'data-sum="1500"');
        g+=label(x(750),Y(.67),"0.5",16,colors[3]);
      }else{
        if(j===1){
          for(const a of [-1000,500])g+=`<rect x="${x(a)}" y="${Y(1.1)}" width="48" height="96.8" fill="#ffeac1"/>`;
          g+=curve(`M${x(-4000)} ${Y(.5)}L${x(-3500)} ${y}M${x(3500)} ${y}L${x(4000)} ${Y(.5)}`,colors[1]);
        }
        for(const c of centers){
          g+=curve(`M${x(c-1000)} ${y}L${x(c)} ${Y(1)}L${x(c+1000)} ${y}`,c?colors[1]:colors[0],`data-center="${c}"`);
        }
        if(j===3)g+=label(x(1500),Y(.55),"空 1000 Hz",15,colors[0]);
      }
      s+=stage(j+2,step,g);
    });
    if(step>=2)s+=label(510,648,"纵轴按原谱峰值归一化，抽样谱已除以抽样率",16);
    return svg(668,"原始三角谱、1500 Hz 副本及叠加、3000 Hz 抽样谱",s);
  }

  const original=image=>window.COMM_CALC_GROUPS.flatMap(g=>g.items).find(q=>q.image===image);
  function digitalCard(bits){
    const phases=dpskStates(bits), flip=bits.flatMap((b,i)=>b?[i+1]:[]).join("、");
    const ask=bits.map(b=>2*b).join("、"), fsk=fskCycles(bits).join("、");
    const degrees=a=>a.map(b=>b?"180°":"0°").join("、");
    return {
      id:"digital",number:"01",title:"四种二进制数字调制波形",bits,
      sub:"第 7.2～7.5 节 · 原第 09 题 · 第 7 章 P66",
      prompt:esc(original("7-66.webp").prompt.replace("011001",bits.join("")))+" 以 0° 为参考相位，在同一时间轴上画四行波形。",
      topic:"每格画几周取决于频率。PSK 看当前位，DPSK 先由上一格求出本格的相位。下式中 a 是信息位，d 是差分状态，初值为 0。",
      steps:[
        ["标码元边界",`1000 Bd 表示每秒传 1000 个码元。每格 1 ms，${bits.length} 格共 ${bits.length} ms。先把每条竖虚线贯穿四行。`],
        ["画 2ASK",`看开关。0 沿中线画直线，1 画两周正弦波，每格依次画 ${ask} 周。`],
        ["画 2FSK",`看疏密。0 对应 2 kHz，1 对应 1 kHz。每格依次画 ${fsk} 周，振幅保持不变。`],
        ["画 2PSK",`看起笔。每格两周，0 从中线向上，1 从中线向下。相位依次为 ${degrees(bits)}。`],
        ["画 2DPSK",`从 0° 开始，遇 1 翻转，遇 0 保持。第 ${flip} 格起点标圆点。每格两周，状态为 ${phases.join("")}。`],
        ["逐列核对","一个完整周期包含一个峰和一个谷。连续两个 1 让差分相位连翻两次，回到这两格之前的相位。"]
      ],
      eqn:[T`T_s=\frac{1}{R_s}=1\,\mathrm{ms}`,T`N=fT_s=\frac{f}{R_s}`,T`\varphi_k^{\rm PSK}=\pi a_k`,T`d_k=d_{k-1}\oplus a_k,\quad \varphi_k^{\rm DPSK}=\pi d_k`],
      fig:["7-66.webp"],
      mnemonic:[["ASK","0 画直线，1 画载波。"],["FSK","0 画两个周期，1 画一个周期。"],["PSK","0 向上起笔，1 向下起笔。"],["DPSK","遇 1 翻转，遇 0 保持。"]],
      answer:`${bits.join("")}　2ASK 每格 ${ask} 周。2FSK 每格 ${fsk} 周。2PSK 相位为 ${degrees(bits)}。2DPSK 相位为 ${degrees(phases)}，第 ${flip} 位翻转。`,
      wrong:"参考相位不占一格。DPSK 遇 0 时保持前一格的相位，即使前一格是 180°。本题用正弦波，正负起笔和频率映射按题目约定。"
    };
  }
  const exercise=digitalCard(PRACTICE);
  const cards=[
    digitalCard(EXAMPLE),
    {
      id:"analog",number:"02",title:"模拟调制双边频谱",
      sub:"第 4.2 节 · 对应 PPT 第 19、22、79 页及原第 13～15 题",
      prompt:"设 "+tex(T`m(t)=\cos(400\pi t)`)+"，载波 "+tex(T`c(t)=\cos(1200\pi t)`)+"，"+tex(T`A_0=4`)+"。画出 AM、DSB、USB、LSB 双边频谱，补充 VSB 示意图，比较带宽。",
      topic:"第 22 页给出本题参数。第 19 页用另一组数演示积化和差。第 79 页比较系统带宽。下式以 W 表示基带最高频率，Δ 表示残留宽度。",
      steps:[
        ["由 cos 读出频率","cos(2πft) 中 2πf 对比 400π、1200π，得到调制频率 200 Hz、载频 600 Hz。W=200 Hz。"],
        ["画出基带原谱","m(t)=cos(400πt) 的双边谱在 ±200 Hz，每条谱线高 0.5。"],
        ["画 AM","载波振幅为 4，在 ±600 Hz 各高 2。两个余弦相乘，积化和差后每个边频的余弦振幅是 1/2。再分到正负两边，所以 ±400、±800 Hz 各高 1/4。"],
        ["删去载频得到 DSB","擦掉 ±600 Hz 两条载频谱线，只留下 ±400、±800 Hz 四条边频谱线。DSB 带宽仍为 2W=400 Hz。"],
        ["删去一个边带得到 SSB","USB 删去靠近零点的两条，保留 ±800 Hz。回到 DSB，删去外侧两条就得到 LSB，只留 ±400 Hz。"],
        ["补 VSB 示意图","用连续基带示意。正频率侧保留上边带，在 600 Hz 左边留一小段下边带，负频率侧镜像。题目未给滤波器曲线，图中残留宽度仅作示意。"],
        ["比较带宽","AM、DSB 为 400 Hz，USB、LSB 为 200 Hz。VSB 介于 W 与 2W 之间，等于 W 加残留宽度。这里比较传送整个基带所需的系统带宽，单根冲激谱线自身没有宽度。"]
      ],
      eqn:[T`f_m=\frac{400\pi}{2\pi}=200\,\mathrm{Hz}`,T`f_c=\frac{1200\pi}{2\pi}=600\,\mathrm{Hz}`,T`f_L=f_c-f_m=400\,\mathrm{Hz}`,T`f_U=f_c+f_m=800\,\mathrm{Hz}`,T`s_{\rm AM}=(4+m(t))c(t)`,T`s_{\rm DSB}=m(t)c(t)`,T`\cos x\cos y=\tfrac12[\cos(x+y)+\cos(x-y)]`,T`H_c=\frac{4}{2}=2,\quad H_{\pm}=\frac12\cdot\frac12=\frac14`,T`B_{\rm AM}=B_{\rm DSB}=2W`,T`B_{\rm SSB}=W,\quad B_{\rm VSB}=W+\Delta`],
      fig:["4-19.webp","4-22.webp","4-79.webp"],
      mnemonic:[["读频率","cos 里的角频率除以 2π。"],["找边频","载频加减调制频率。"],["画双边","正负频率成对镜像。"],["比带宽","AM/DSB 为 2W，SSB 为 W。"]],
      answer:"调制频率 200 Hz，载频 600 Hz，下边频 400 Hz，上边频 800 Hz。AM 双边谱在 ±600 Hz 各高 2，在 ±400、±800 Hz 各高 0.25。DSB 删去 ±600 Hz。USB 只留 ±800 Hz，LSB 只留 ±400 Hz。AM、DSB 带宽 400 Hz，SSB 带宽 200 Hz，VSB 介于两者之间。",
      wrong:"偏置 4 只影响载波。别把边频的时域振幅 0.5 直接写成谱线高度。USB 也要画负频率，只画 +800 Hz 会漏一半。"
    },
    {
      id:"sampling",number:"03",title:"低通抽样频谱与混叠",
      sub:"第 5.2 节 · 对应第 5 章 P26 及原第 19 题",
      topic:"先确定最高频率，再将原谱平移到抽样率的整数倍处。理想单位冲激抽样会使纵轴乘上抽样率，图中除去这个公因子以便比较。",
      prompt:"原信号三角形频谱最高频率 <b>1000 Hz</b>，中心高度 <b>1</b>。分别画原谱、<b>1500 Hz</b> 抽样谱、<b>3000 Hz</b> 抽样谱，并指出混叠区与实际叠加形状。",
      steps:[
        ["读出频谱参数","原谱是底宽 2000 Hz、中心高 1 的三角形，最高频率 f_H=1000 Hz。最低无混叠抽样率 f_s≥2f_H=2000 Hz。"],
        ["画出原谱","以 0 Hz 为中心，从 -1000 Hz 到 1000 Hz 画三角形，顶点高度为 1。"],
        ["1500 Hz 抽样：平移复制","把原三角形按 kf_s 平移，副本中心位于 0、±1500、±3000 Hz 等位置，间隔就是 1500 Hz。"],
        ["1500 Hz 抽样：识别重叠","0 Hz 副本的右腰在 500～1000 Hz，1500 Hz 副本的左腰在同一段反向重叠。以 750 Hz 为例，两份高度各 0.25，相加得 0.5。整个重叠区一边下降一边等量上升，叠加成 0.5 的平台。负频率侧对称。"],
        ["3000 Hz 抽样：不重叠","3000 Hz 副本间隔 3000 Hz，中心副本在 ±1000 Hz 结束，下一副本从 2000 Hz 开始，不会重叠，可以重建。"],
        ["写出混叠判断","一般条件 f_s≥2f_H；本题最低为 2000 Hz。1500 Hz 不满足条件，500～1000 Hz 出现混叠。3000 Hz 虽不混叠，但不是最低抽样率。"]
      ],
      eqn:[T`M(f)=\max\left(1-\frac{|f|}{1000},0\right)`,T`M_s(f)=f_s\sum_k M(f-kf_s)`,T`f_{s,\min}=2f_H=2000\,\mathrm{Hz}`,T`500\le f\le1000\quad(f_s=1500)`,T`1-\frac{f}{1000}+\frac{f-500}{1000}=\frac12`,T`f_s=3000\Rightarrow\text{副本间隔 }3000\,\mathrm{Hz}`],
      fig:[original("5-26.webp").image],
      mnemonic:[["判断","抽样率与最高频率的两倍比较。"],["复制","相邻副本间隔等于抽样率。"],["叠加","重叠处实际高度相加。"],["易错","不混叠不等于最低抽样率。"]],
      answer:"最低抽样频率 2000 Hz。1500 Hz 抽样时，中心副本与右侧副本在 500～1000 Hz 重叠，与左侧副本在 -1000～-500 Hz 重叠；归一化三角形两腰在重叠区互补，叠加后形成 0.5 的平台。3000 Hz 抽样时副本间隔 3000 Hz，完全不重叠，可以重建。",
      wrong:"1500 Hz 的副本间距是 1500 Hz，不是 1000 Hz。重叠区每个频率点把两份三角谱的高度相加，得到 0.5 的平台，不能直接照抄原三角形。抽样公式含 f_s 倍率，考试若采用归一化纵轴必须写清。",
    }
  ];
  function analogDerivation(){
    const math=(...expressions)=>`<div class="am-math">${expressions.map(e=>`<div>${tex(e,true)}</div>`).join("")}</div>`;
    const part=(n,title,content)=>`<section class="am-part"><h5>${n}　${title}</h5>${content}
      <button type="button" data-am-step="${n}">${icon["pencil"]}对照第 ${n} 步频谱</button></section>`;
    return `<details class="am-derive"><summary>完整推导与数值代入</summary><div class="am-notes">
      ${part(1,"把角频率换成 Hz",`
        <p>题目给的是角频率。把两个余弦与 ${tex(T`\cos(2\pi ft)`)} 对照，令 t 前面的系数等于 ${tex(T`2\pi f`)}。</p>
        ${math(T`f_m=\frac{\omega_m}{2\pi}=\frac{400\pi}{2\pi}=200\,\mathrm{Hz}`,T`f_c=\frac{\omega_c}{2\pi}=\frac{1200\pi}{2\pi}=600\,\mathrm{Hz}`)}
        <p>单音的最高基带频率 W 为 200 Hz。载波振幅取 1，偏置 4 加在基带信号上，再与载波相乘。</p>`)}
      ${part(2,"从一个余弦得到正负两条谱线",`
        <p>以 Hz 为频率变量。由欧拉公式，余弦可以拆成两个方向相反的复指数。</p>
        ${math(T`A\cos(2\pi f_0t)=\frac A2 e^{j2\pi f_0t}+\frac A2 e^{-j2\pi f_0t}`,
          T`e^{\pm j2\pi f_0t}\ \longleftrightarrow\ \delta(f\mp f_0)`)}
        <p>下文用 ${tex(T`D_a`)} 简记一对冲激。图上箭头标的是冲激权重，也就是对应余弦振幅的一半。</p>
        ${math(T`D_a=\delta(f-a)+\delta(f+a)`,T`A\cos(2\pi f_0t)\ \longleftrightarrow\ \frac A2 D_{f_0}`,
          T`M(f)=\frac12D_{200},\qquad C(f)=\frac12D_{600}`)}
        <p>原始基带信号在 ±200 Hz 各画一条 0.5 的谱线。未乘偏置的单位载波在 ±600 Hz 各为 0.5。</p>`)}
      ${part(3,"代入 AM 公式，求出全部六条谱线",`
        <p><b>① 展开括号。</b> 偏置只与载波相乘，另一项是两个余弦的乘积。</p>
        ${math(T`s_{\rm AM}(t)=[A_0+m(t)]c(t)`,T`=[4+\cos(400\pi t)]\cos(1200\pi t)`,
          T`=4\cos(1200\pi t)+\cos(400\pi t)\cos(1200\pi t)`)}
        <p><b>② 推出积化和差公式。</b> 将和角、差角公式相加，正弦乘积相互抵消，再把两边除以 2。</p>
        ${math(T`\cos(x+y)=\cos x\cos y-\sin x\sin y`,
          T`\cos(x-y)=\cos x\cos y+\sin x\sin y`,
          T`\cos x\cos y=\frac{\cos(x+y)+\cos(x-y)}{2}`)}
        <p><b>③ 代入角度。</b> 取 ${tex(T`x=1200\pi t`)}，${tex(T`y=400\pi t`)}，分别计算和与差。</p>
        ${math(T`\cos(1200\pi t)\cos(400\pi t)`,
          T`=\tfrac12\cos[(1200+400)\pi t]`,T`\quad+\tfrac12\cos[(1200-400)\pi t]`,
          T`=\tfrac12\cos(1600\pi t)+\tfrac12\cos(800\pi t)`)}
        <p>两个新余弦的时域振幅均为 1/2。角频率再除以 ${tex(T`2\pi`)}，得到上、下边频。</p>
        ${math(T`f_U=\frac{1600\pi}{2\pi}=600+200=800\,\mathrm{Hz}`,T`f_L=\frac{800\pi}{2\pi}=600-200=400\,\mathrm{Hz}`)}
        <p><b>④ 写出完整时域式，再逐项变换。</b></p>
        ${math(T`\begin{aligned}s_{\rm AM}(t)={}&4\cos(1200\pi t)\\&+\tfrac12\cos(800\pi t)\\&+\tfrac12\cos(1600\pi t)\end{aligned}`,
          T`S_{\rm AM}(f)=\frac42D_{600}+\frac{1/2}{2}D_{400}+\frac{1/2}{2}D_{800}`,
          T`=2D_{600}+\tfrac14D_{400}+\tfrac14D_{800}`)}
        <p class="am-key">载波只折半一次，4 ÷ 2 = 2。每个边频先由积化和差得到 1/2，再由双边谱分到正负频率，各为 1/4。偏置 4 不参与边频计算。</p>`)}
      ${part(4,"由 AM 减去载波，得到 DSB-SC",`
        <p>本题的 DSB 指抑制载波双边带。时域减去 ${tex(T`4c(t)`)}，对应频域擦去 ±600 Hz 两支箭头。</p>
        ${math(T`s_{\rm DSB}(t)=s_{\rm AM}(t)-4c(t)=m(t)c(t)`,
          T`=\tfrac12\cos(800\pi t)+\tfrac12\cos(1600\pi t)`,
          T`S_{\rm DSB}(f)=S_{\rm AM}(f)-2D_{600}`,T`=\tfrac14 D_{400}+\tfrac14 D_{800}`)}
        <p>±400 和 ±800 Hz 共四条边频谱线，权重保持 0.25。</p>`)}
      ${part(5,"从 DSB 分别取 USB 和 LSB",`
        <p>按课件的单位增益滤波约定，保留的余弦振幅不变。上、下边带由正频率一侧相对载频的位置决定，实信号的负频率镜像同步保留。</p>
        ${math(T`s_{\rm USB}(t)=\tfrac12\cos(1600\pi t)`,T`S_{\rm USB}(f)=\tfrac14[\delta(f-800)+\delta(f+800)]`,
          T`s_{\rm LSB}(t)=\tfrac12\cos(800\pi t)`,T`S_{\rm LSB}(f)=\tfrac14[\delta(f-400)+\delta(f+400)]`)}
        <p>验算时将两式相加，应还原第 4 步的 DSB。</p>`)}
      ${part(6,"VSB 的残留部分怎样确定",`
        ${math(T`S_{\rm VSB}(f)=H_{\rm VSB}(f)S_{\rm DSB}(f)`)}
        <p>以上边带为主时，正频率一侧保留上边带，并在 600 Hz 左侧保留一小段下边带，负频率侧作镜像。图中以连续基带示意。题目没有给滤波器响应，无法唯一确定残留宽度和实际谱线权重。</p>`)}
      ${part(7,"按课件口径比较带宽",`
        <p>按传输从 0 到 W 的整个低通基带所需的系统带宽计算，只量正频率一侧。这里 W = 200 Hz。</p>
        ${math(T`B_{\rm AM}=B_{\rm DSB}=800-400=400\,\mathrm{Hz}`,T`B_{\rm USB}=800-600=200\,\mathrm{Hz}`,T`B_{\rm LSB}=600-400=200\,\mathrm{Hz}`,
          T`B_{\rm VSB}=200\,\mathrm{Hz}+\Delta,\quad 0<\Delta<200\,\mathrm{Hz}`)}
        <p>理想单音的每条冲激谱线自身宽度为零。表中按课件第 79 页列出系统带宽。</p>
        <table class="fr-table"><thead><tr><th>制式</th><th>每条谱线的位置与权重</th><th>带宽</th></tr></thead><tbody>
         <tr><th>AM</th><td>±600 Hz 各 2<br>±400、±800 Hz 各 0.25</td><td>400 Hz</td></tr>
         <tr><th>DSB</th><td>±400、±800 Hz 各 0.25</td><td>400 Hz</td></tr>
         <tr><th>USB</th><td>±800 Hz 各 0.25</td><td>200 Hz</td></tr>
         <tr><th>LSB</th><td>±400 Hz 各 0.25</td><td>200 Hz</td></tr>
         <tr><th>VSB</th><td>取决于残留边带滤波器</td><td>200 Hz + Δ</td></tr>
        </tbody></table>`)}
      </div></details>`;
  }

  function mountFinals(pane,cards,exercise,options={}){
  const prose=options.format||esc;
  const byId=Object.fromEntries(cards.map(c=>[c.id,c]));

  function cardHtml(c){
    const source=options.source?options.source(c):c.fig.map(f=>{const [ch,p]=f.split(".")[0].split("-");return `<button type="button" data-fr-pic="${f}" data-pic="${f}">课件第 ${ch} 章 · 第 ${p} 页</button>`}).join("");

    return `<section class="fr-card" id="fr-${c.id}" data-fr-card="${c.id}" data-revealed="false">
      <header class="fr-card-head"><span class="fr-index">${c.number}</span><div class="fr-card-title"><h4>${esc(c.title)}</h4><p>${esc(c.sub)}</p></div><span class="fr-five">★★★★★</span></header>
      <div class="fr-question"><b>${c===exercise?"练习":"原题"}　</b>${c.prompt}</div>
      ${c.id==="analog"?(window.commSpectrum?.example("finals")||"")+analogDerivation():""}
      ${c===cards[0]||c===exercise?`<div class="fr-switch">${[cards[0],exercise].map((item,i)=>`<button type="button" data-fr-example="${i}" aria-pressed="${item===c}">${i?"练习":"例题"} · ${item.label||item.bits.join("")}</button>`).join("")}</div>`:""}
      <div class="fr-workbench">
        <div class="fr-toolbar" role="toolbar" aria-label="${esc(c.title)} 绘图工具">
          <button type="button" class="fr-primary" data-fr-act="play">${icon.play||"▶"}<span>播放</span></button>
          <button type="button" data-fr-act="prev" title="上一步" aria-label="上一步">${icon["chevron-left"]||"上一步"}</button>
          <button type="button" data-fr-act="next" title="下一步" aria-label="下一步">${icon["chevron-right"]||"下一步"}</button>
          <button type="button" data-fr-act="replay" title="重新播放" aria-label="重新播放">${icon["rotate-ccw"]||"重播"}</button>
          <output>0 / ${c.steps.length}</output>
          <label>倍速<select data-fr-speed><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>
          <span class="fr-sep"></span>
          <button type="button" data-fr-act="standard" aria-pressed="false">标准图</button><span class="fr-blank-note">空白坐标练习</span>
          <button type="button" data-fr-act="fit" title="适配" aria-label="适配视图">适配</button>
          <button type="button" data-fr-act="out" title="缩小" aria-label="缩小">${icon["zoom-out"]||icon.minus}</button>
          <button type="button" data-fr-act="in" title="放大" aria-label="放大">${icon["zoom-in"]}</button>
          <button type="button" data-fr-act="full" title="全屏" aria-label="全屏">${icon["maximize-2"]||"全屏"}</button>
          ${c.id==="sampling"?`<label>抽样<select data-fr-sample><option value="axis">空白</option><option value="base">原谱</option><option value="1500">1500 Hz</option><option value="3000">3000 Hz</option><option value="alias">混叠叠加</option><option value="all">对照</option></select></label>`:""}
        </div>
        <div class="fr-viewport" tabindex="0"><div class="fr-paper"><div class="fr-drawing"></div></div></div>
        ${c.slider?`<label class="sg-slider">平移 t <input type="range" value="-3" min="-3" max="4" step=".05"><output>−3</output></label>`:""}
        ${c.id==="analog"?`<button type="button" data-am-return hidden>${icon["arrow-up"]}返回推导</button>`:""}
        <div class="fr-caption" aria-live="polite"><b></b><span></span></div>
      </div>
      <details class="fr-more"><summary>考点 · 核心公式 · 分步解析 · 标准答案 · 易错点</summary><div class="fr-teach">
        <section class="fr-section"><h5>考点与核心公式</h5><p>${prose(c.topic)}</p><div class="fr-equations">${c.eqn.map(eq).join("")}</div></section>
        <section class="fr-section"><h5>分步解析</h5><ol>${c.steps.map(([a,b],i)=>`<li><b>第 ${i+1} 步 · ${esc(a)}</b><br>${prose(b)}</li>`).join("")}</ol></section>
        <section class="fr-section"><h5>画图口诀</h5><div class="fr-mnemonic">${c.mnemonic.map(([a,b])=>`<p><b>${esc(a)}</b>　${esc(b)}</p>`).join("")}</div>

        </section>
        <section class="fr-section"><h5>标准答案</h5><p>${prose(c.answer)}</p></section>
        <section class="fr-section"><h5>易错点</h5><p class="fr-warning">${prose(c.wrong)}</p></section>
        <section class="fr-section"><h5>对应课件原图</h5><div class="fr-source">${source}</div></section>
      </div></details>
    </section>`;
  }

  const section=document.createElement("section");
  section.id=options.id||"comm-finals";
  section.innerHTML=`<header class="fr-head"><small>${options.subtitle||"依据课程重难点表 · 画图题 20 分"}</small><h3>期末必练 · 三大五星画图题</h3><div class="fr-toc">${cards.map(c=>`<button type="button" data-fr-go="${c.id}">${c.number} · ${esc(c.title)}</button>`).join("")}</div></header><div class="fr-stack">${cards.map(cardHtml).join("")}</div>`;
  pane.querySelector(".cc-heading").insertAdjacentElement("afterend",section);

  const states=new Map();
  const action=(card,name)=>$(`[data-fr-act="${name}"]`,card);
  const modes=["axis","axis","base","1500","alias","3000","all"];
  function buttons(card){
    const {step,playing,data}=states.get(card),total=data.steps.length;
    const title=playing?"暂停":step===total?"重播":"播放";
    action(card,"play").innerHTML=icon[playing?"pause":"play"]+`<span>${title}</span>`;
    action(card,"prev").disabled=step===0;
    action(card,"next").disabled=step===total;
    action(card,"standard").textContent=step===total?"隐藏答案":"标准图";
    action(card,"standard").setAttribute("aria-pressed",String(step===total));
    $(".fr-toolbar output",card).textContent=`${step} / ${total}`;
    if(data.id==="sampling")$("[data-fr-sample]",card).value=modes[step];
  }

  function render(card){
    const st=states.get(card),{data,step}=st;
    card.dataset.revealed=String(step>0);
    const graph=$(".fr-drawing",card);
    if(data.slider) slide(card,st.sliderValue??data.slider[step]);
    else graph.innerHTML=data.draw?data.draw(step):data.bits?digitalSvg(data.bits,{step}):data.id==="analog"?spectrumSvg(step):sampleSvg(step);
    const [name,detail]=data.steps[step-1]||["独立作图",data.blank||(data.bits?"先按码元划分时间，再逐行画出波形。":"先标原点与单位，再定位正负频率。")];
    $(".fr-caption b",card).textContent=step?`第 ${step} 步`:"练习";
    $(".fr-caption span",card).innerHTML=prose(name+"。"+detail);
    if(!step)$(".fr-more",card).open=false;
    buttons(card);
    if(st.playing&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
      const paths=$$(".fr-current [pathLength],.trace[pathLength]",graph);
      paths.forEach((path,i)=>{
        const time=1800/paths.length;
        const pen=path.animate([{strokeDasharray:"1",strokeDashoffset:1},{strokeDasharray:"1",strokeDashoffset:0}],
          {delay:i*time,duration:time,fill:"both"});
        pen.playbackRate=st.speed;
      });
    }
  }

  function slide(card,t){
    const st=states.get(card);
    $(".sg-slider input",card).value=t;
    $(".sg-slider output",card).textContent=String(+t.toFixed(2));
    $(".fr-drawing",card).innerHTML=st.data.draw(st.step,t);
  }
  section.addEventListener("input",e=>{
    if(!e.target.matches(".sg-slider input"))return;
    const card=e.target.closest(".fr-card"),st=states.get(card),t=Number(e.target.value);
    pause(card);
    st.step=t< -1?1:t<2?2:3;
    st.sliderValue=t;
    st.elapsed=0;
    render(card);
    delete st.sliderValue;
  });
  function pause(card){
    const st=states.get(card);
    st.playing=false;
    cancelAnimationFrame(st.frame);
    $(".fr-drawing",card).getAnimations({subtree:true}).forEach(a=>a.pause());
    buttons(card);
  }
  function seek(card,step){
    pause(card);
    const st=states.get(card);
    st.step=Math.max(0,Math.min(step,st.data.steps.length));
    st.elapsed=0;
    render(card);
  }
  function play(card){
    const st=states.get(card),total=st.data.steps.length;
    if(st.playing){pause(card);return}
    st.playing=true;
    if(st.elapsed>0){
      $(".fr-drawing",card).getAnimations({subtree:true}).forEach(a=>a.play());
      buttons(card);
    }else{
      st.step=st.step===total?1:st.step+1;
      render(card);
    }
    let last=performance.now();
    function tick(now){
      if(!st.playing)return;
      st.elapsed+=Math.max(0,now-last)*st.speed;
      last=now;
      const stops=st.data.slider;
      if(stops&&st.step<=3){
        const from=stops[st.step-1],to=stops[st.step];
        slide(card,from+(to-from)*Math.min(1,st.elapsed/3400));
      }
      if(st.elapsed>=4200){
        st.elapsed=0;
        if(st.step===total){pause(card);return}
        st.step++;
        render(card);
      }
      st.frame=requestAnimationFrame(tick);
    }
    st.frame=requestAnimationFrame(tick);
  }
  function zoom(card,delta){
    const st=states.get(card),view=$(".fr-viewport",card),paper=$(".fr-paper",card);
    const center=(view.scrollLeft+view.clientWidth/2)/paper.clientWidth;
    st.scale=delta?Math.min(4,Math.max(.75,st.scale+delta)):1;
    paper.style.width=(st.scale*100)+"%";
    paper.style.minWidth="0";
    view.scrollLeft=center*paper.clientWidth-view.clientWidth/2;
    action(card,"in").disabled=st.scale>=4;
    action(card,"out").disabled=st.scale<=.75;
  }
  function markFull(card,on){
    card.classList.toggle("fr-pseudo-full",on);
    document.body.classList.toggle("fr-body-lock",on);
    const b=action(card,"full");
    b.innerHTML=icon[on?"minimize-2":"maximize-2"];
    b.title=on?"退出全屏":"全屏";
    b.setAttribute("aria-label",b.title);
  }
  async function full(card){
    if(document.fullscreenElement){await document.exitFullscreen();return}
    if(card.classList.contains("fr-pseudo-full")){markFull(card,false);return}
    if(card.requestFullscreen){
      try{await card.requestFullscreen();return}catch{}
    }
    markFull(card,true);
  }
  document.addEventListener("fullscreenchange",()=>{
    for(const card of states.keys()){
      if(document.fullscreenElement===card||card.classList.contains("fr-pseudo-full"))markFull(card,document.fullscreenElement===card);
    }
  });
  document.addEventListener("keydown",e=>{
    const card=$(".fr-pseudo-full",section);
    if(card&&e.key==="Escape"&&!document.fullscreenElement&&!$("dialog[open]"))markFull(card,false);
  });
  section.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;
    if(b.dataset.frGo){$("#fr-"+b.dataset.frGo,section).scrollIntoView({block:"start"});return}
    const card=b.closest(".fr-card"),st=states.get(card);
    if(!st)return;
    if(b.dataset.amStep){
      st.returnTo=b;
      seek(card,Number(b.dataset.amStep));
      $("[data-am-return]",card).hidden=false;
      $(".fr-workbench",card).scrollIntoView({block:"start"});
      return;
    }
    if(b.hasAttribute("data-am-return")){
      $(".am-derive",card).open=true;
      st.returnTo.closest(".am-part").scrollIntoView({block:"start"});
      st.returnTo.focus({preventScroll:true});
      return;
    }
    if(b.hasAttribute("data-fr-example")){
      if(b.getAttribute("aria-pressed")==="true")return;
      pause(card);
      const data=b.dataset.frExample==="1"?exercise:cards[0];
      const replacement=document.createElement("template");
      replacement.innerHTML=cardHtml(data);
      card.replaceChildren(...replacement.content.firstElementChild.childNodes);
      init(card,data);
      if(card.classList.contains("fr-pseudo-full"))markFull(card,true);
      return;
    }
    switch(b.dataset.frAct){
      case "play":play(card);break;
      case "prev":seek(card,st.step-1);break;
      case "next":seek(card,st.step+1);break;
      case "replay":seek(card,0);play(card);break;
      case "standard":seek(card,st.step===st.data.steps.length?0:st.data.steps.length);break;
      case "in":zoom(card,.25);break;
      case "out":zoom(card,-.25);break;
      case "fit":zoom(card,0);break;
      case "full":full(card);break;
    }
  });
  section.addEventListener("change",e=>{
    const card=e.target.closest(".fr-card"),st=states.get(card);
    if(e.target.matches("[data-fr-sample]"))seek(card,modes.indexOf(e.target.value));
    if(e.target.matches("[data-fr-speed]")){
      st.speed=Number(e.target.value);
      $(".fr-drawing",card).getAnimations({subtree:true}).forEach(a=>a.playbackRate=st.speed);
    }
  });
  function init(card,data){
    states.set(card,{data,step:0,playing:false,elapsed:0,frame:0,scale:1,speed:1});
    render(card);
  }
  for(const card of $$(".fr-card",section))init(card,byId[card.dataset.frCard]);
  return {section,pause(){for(const [card,st] of states)if(st.playing)pause(card)},openAll(){
    for(const [card,st] of states)seek(card,st.data.steps.length);
  }};
  }
  window.mountFinals=mountFinals;
  window.CommFinals={cards,dpskStates,fskCycles,digitalSvg,spectrumSvg,sampleSvg,...mountFinals(pane,cards,exercise)};
  if(new URLSearchParams(location.search).get("derive")==="analog"&&location.hash==="#comm-calc"){
    const note=$("#fr-analog .am-derive");
    note.open=true;
    window.addEventListener("load",()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      $("#fr-analog").scrollIntoView({block:"start"});
    })),{once:true});
  }
})();
