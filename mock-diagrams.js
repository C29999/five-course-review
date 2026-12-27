(() => {
  'use strict';
  const ink='#19383c', signal='#006d60', accent='#a35418', grid='#afc6c4';
  const txt=(x,y,v,size=19,fill=ink,align='middle')=>
    '<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+align+'" fill="'+fill+'">'+v+'</text>';
  const path=(d,stroke=ink,width=1.6,attrs='')=>
    '<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+'" '+attrs+'/>';
  const line=(x,y,X,Y,c=ink,w=1.6,dash=false)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w,dash?'stroke-dasharray="5 5"':'');
  const arrow=(x,y,X,Y,color=ink,w=2,head=8)=>{
    const angle = Math.atan2(Y-y,X-x)*180/Math.PI;
    return line(x,y,X,Y,color,w)+'<path transform="translate('+X+' '+Y+') rotate('+angle+')" fill="'+color+'" d="M0 0L-'+head+' -'+head*.55+'V'+head*.55+'Z"/>';
  };
  const dot=(x,y,r=3.3,color=signal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  const frame=(id,h,title,layers)=>
    '<svg xmlns="http://www.w3.org/2000/svg" id="'+id+'" role="img" aria-label="'+title+'" viewBox="0 0 600 '+h+'" width="100%" style="display:block;height:auto;max-width:680px;margin:8px auto;font-family:Arial,Microsoft YaHei,sans-serif;font-weight:500;font-variant-numeric:tabular-nums"><title>'+title+'</title>'+layers+'</svg>';

  function pulses(paper,psk=false){
    const bits=psk?'10111001':['','11001010','1100101','01101011'][paper];
    const rz=paper===2, volts=paper===1;
    const id='mock-p'+paper+'-q'+(psk?'26':'14');
    const x0=60, dx=496/bits.length, end=556;
    const top=psk?91:65, height=rz?67:47, zero=top+height, bottom=rz?zero:zero+height;
    const x=i=>x0+i*dx;
    const y=v=>zero-v*height;
    let svg='', trace='', sign=1, previous=1;
    for(let i=0;i<=bits.length;i++){
      svg+=line(x(i),top-15,x(i),bottom+10,grid,1.25,true);
      if(i<bits.length && rz) svg+=line(x(i+.5),top-9,x(i+.5),bottom+5,'#c8d8d5',1,true);
      const tick=volts?String(i*.5):i===0?'0':i===1?'T':i+'T';
      svg+=txt(x(i),bottom+36,tick,18);
    }
    svg+=line(x0,top,end,top,grid,1,true);
    if(!rz) svg+=line(x0,bottom,end,bottom,grid,1,true);
    svg+=arrow(x0,bottom+10,x0,top-22)+arrow(x0-5,zero,end+26,zero);
    svg+=txt(x0-10,top+6,volts?'+2 V':'+A',18,ink,'end')+txt(x0-10,zero+6,'0',18,ink,'end');
    if(!rz)svg+=txt(x0-10,bottom+6,volts?'−2 V':'−A',18,ink,'end');
    svg+=txt(end+23,zero-12,volts?'t/ms':'t',volts?15:18,ink,volts?'end':'middle');
    svg+=txt(x0-9,25,psk?'aₖ':'输入',18,ink,'end');
    if(psk)svg+=txt(x0-9,52,'bₖ',19,accent,'end');
    [...bits].forEach((digit,i)=>{
      const bit=Number(digit);
      svg+=txt(x(i+.5),25,bit,21,ink);
      if(psk){
        previous^=bit;
        svg+=txt(x(i+.5),52,previous,19,accent);
        const s=previous?-1:1;
        if(i>0&&bit)trace+='V'+y(s);
        for(let j=0;j<=108;j++){
          const phase=j/108;
          trace+=(i===0&&j===0?'M':'L')+x(i+phase).toFixed(2)+' '+y(s*Math.cos(6*Math.PI*phase)).toFixed(2);
        }
      }else{
        let level=bit;
        if(volts)level=bit?1:-1;
        if(paper===3&&bit){level=sign;sign*=-1;}
        trace+=(i===0?'M'+x0+' '+y(level):'V'+y(level));
        if(rz) trace+='H'+x(i+.5)+'V'+zero;
        trace+='H'+x(i+1);
      }
    });
    svg+=path(trace,signal,psk?2.4:4,'stroke-linejoin="round"');
    return frame(id,bottom+51,(psk?'2DPSK':volts?'双极性 NRZ':rz?'单极性半占空 RZ':'AMI')+' 波形，序列 '+bits,svg);
  }

  function channel(){
    const xs=[72,222,372,522], w=122, h=44;
    const box=(x,y,label,branch=false)=>{
      const c=branch?accent:signal;
      return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="4" fill="'+(branch?'#fff7ef':'#f0f8f6')+'" stroke="'+c+'" stroke-width="1.9"/>'+txt(x,y+7,label,20,c);
    };
    const top=35, bottom=174, sum=105;
    let s='';
    ['输入比特','码型变换','发送滤波器','基带信道'].forEach((label,i)=>{
      s+=box(xs[i],top,label);
      if(i<3)s+=arrow(xs[i]+w/2,top,xs[i+1]-w/2-2,top);
    });
    s+=arrow(522,top+22,522,sum-15)+arrow(522,sum+15,522,bottom-24);
    s+='<circle cx="522" cy="105" r="15" fill="white" stroke="'+ink+'" stroke-width="2"/>';
    s+=line(514,105,530,105,ink,2)+line(522,97,522,113,ink,2);
    s+=arrow(426,sum,505,sum,accent)+txt(414,sum+7,'加性噪声 n(t)',20,accent,'end');
    ['输出比特','码型反变换','抽样判决器','接收滤波器'].forEach((label,i)=>{
      s+=box(xs[i],bottom,label);
      if(i>0)s+=arrow(xs[i]-w/2,bottom,xs[i-1]+w/2+2,bottom);
    });
    s+=dot(447,bottom,4,accent)+line(447,bottom,447,222,accent,2)+arrow(447,222,517,222,accent);
    s+=arrow(517,222,517,245,accent)+box(517,269,'位同步提取',true);
    s+=line(456,269,372,269,accent,2)+arrow(372,269,372,bottom+24,accent);
    s+=txt(356,256,'判决时钟',19,accent,'end');
    return frame('mock-p1-q26',308,'基带传输系统，主路沿上排向右、下排向左，定时提取支路由接收滤波器输出引出',s);
  }

  function spectrum(){
    const y=175;
    let s=arrow(15,y,585,y)+txt(580,223,'f (kHz)',18,ink,'end');
    s+=txt(300,33,'冲激权重',19,ink)+txt(300,201,0,18);
    // The two axis breaks retain a readable 3 kHz spacing at either side.
    for(const x of [232,368]){
      s+='<rect x="'+(x-12)+'" y="164" width="24" height="22" fill="white"/>';
      s+=path('M'+(x-10)+' 183l7 -16 M'+(x+3)+' 183l7 -16',ink,2);
    }
    s+=line(300,170,300,181);
    [-63,-60,-57,57,60,63].forEach((f,i)=>{
      const x=[48,112,176,424,488,552][i], isCarrier=Math.abs(f)===60;
      const weight=isCarrier?4:1, c=isCarrier?accent:signal;
      s+=arrow(x,y,x,y-weight*32,c,3,11)+txt(x,y-weight*32-11,weight,21,c);
      s+=txt(x,201,String(f).replace('-','−'),19);
    });
    return frame('mock-p2-q26',235,'双边幅度谱，正负 60 kHz 处权重 4，正负 57 与 63 kHz 处权重 1',s);
  }

  function trapezoid(){
    const z=300, y=152, top=50, unit=7.5;
    let s=arrow(20,y,580,y)+arrow(z,y+5,z,18);
    s+=txt(314,26,'H(f)',20,ink,'start')+txt(578,209,'f (kHz)',18,ink,'end');
    s+='<path d="M75 152L165 50H435L525 152Z" fill="'+signal+'" opacity=".07"/>';
    s+=path('M34 152H75L165 50H435L525 152H565',signal,3.8);
    for(const k of [-30,-18,0,18,30]){
      const x=z+unit*k;
      if(Math.abs(k)===18) s+=line(x,top+2,x,y,grid,1.8,true);
      s+=line(x,y,x,y+6)+txt(x,181,String(k).replace('-','−'),19);
    }
    s+=txt(285,42,'1',20,ink);
    return frame('mock-p3-q25',221,'梯形低通总传输函数，正负 18 kHz 以内为 1，至正负 30 kHz 线性降为 0',s);
  }

  window.mockDiagram=(paper,num)=>{
    paper=Number(paper);
    num=Number(num);
    if(![1,2,3].includes(paper))return '';
    if(num===14)return pulses(paper);
    if(num===25&&paper===3)return trapezoid();
    if(num===26)return paper===1?channel():paper===2?spectrum():pulses(3,true);
    return '';
  };
})();
