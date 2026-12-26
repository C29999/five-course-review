(() => {
  "use strict";
  const colors=["#086654","#2459a0","#864298","#b24d19"];
  const txt=(x,y,v,style="")=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" '+style+'>'+v+'</text>';
  function wave(bits,rows,ms){
    const left=108,dx=120,last=left+dx*bits.length,H=92+rows.length*114;
    let svg='<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 '+(last+26)+' '+H+'" aria-label="'+bits+' 的 '+rows.map(r=>r[0]).join("、")+' 波形" font-family="Arial,Microsoft YaHei,sans-serif" font-size="18" fill="#24434a">';
    svg+='<rect width="100%" height="100%" fill="white"/>';
    const x=i=>left+i*dx;
    svg+=txt(52,29,"码元",'font-weight="600"');
    Array.from(bits).forEach((b,i)=>{
      if(i%2===0)svg+='<rect x="'+x(i)+'" y="4" width="'+dx+'" height="'+(H-46)+'" fill="#eef4f5"/>';
      svg+=txt(x(i+.5),30,b,'font-size="24" font-weight="bold"');
    });
    for(let i=0;i<=bits.length;i++){
      svg+='<path d="M'+x(i)+' 40 V'+(H-38)+'" stroke="#8ba6ab" stroke-dasharray="5 5"/>';
      svg+=txt(x(i),H-13,ms?+(ms*i).toFixed(3):i+"T");
    }
    svg+=txt(51,H-13,ms?"t (ms)":"t");
    rows.forEach(([name,kind,cycles,phase],j)=>{
      const y=94+j*114,c=colors[j%4],pts=[];
      svg+=txt(50,y+5,name,'fill="'+c+'" font-size="21" font-weight="bold"');
      svg+='<path d="M'+left+' '+y+' H'+last+'" stroke="#a9bdc1"/>';
      Array.from(bits).forEach((b,i)=>{
        const n=Array.isArray(cycles)?cycles[i]:cycles,inv=phase?.[i]===1;
        let label=phase?(inv?"180°":"0°"):n?n+" 周期":"零电平";
        if(kind==="level"){
          const v=Number(b),p=y+(v?-35:0);
          pts.push(x(i)+","+p,x(i+1)+","+p);label=v?"A":"0";
        }else{
          for(let k=0;k<=120;k++){
            const v=Math.sin(2*Math.PI*n*k/120)*(inv?-1:1);
            pts.push((x(i)+k)+","+(y-33*v).toFixed(2));
          }
        }
        svg+=txt(x(i+.5),y+55,label,'fill="'+c+'" font-size="17"');
      });
      svg+='<polyline data-wave="'+name+'" points="'+pts.join(" ")+'" stroke="'+c+'" stroke-width="2.6" stroke-linejoin="round" fill="none"/>';
    });
    return '<figure class="st-graph">'+svg+'</svg></figure>';
  }
  const bits=s=>Array.from(s,Number);
  const diff=s=>{let state=0;return bits(s).map(b=>state^=b)};
  const fsk=s=>["2FSK","sine",bits(s).map(b=>b?1:2)];
  const ask=(s,n)=>["2ASK","sine",bits(s).map(b=>b*n)];
  const four=(s,n,invert)=>wave(s,[ask(s,n),fsk(s),
    ["2PSK","sine",n,bits(s).map(b=>b^invert)],["2DPSK","sine",n,diff(s)]],1);
  window.studyNrz=seq=>/^[01]{2,18}$/.test(seq)?wave(seq,[["NRZ","level"]],0):"";
  window.studyGraph=q=>{
    switch(q.id){
      case "18":return four("011001",2,0);
      case "Xh7b-01":return four("101101",1,1);
      case "16":return wave("011001",[ask("011001",2)],1)+wave("011010",[fsk("011010")],1);
      case "17":return wave("100110",[["2PSK","sine",2,[0,1,1,0,0,1]]],10)+wave("01101",[["2DPSK","sine",1,diff("01101")]],0);
      case "W3":return window.studyNrz("10110");
      case "42":return wave("11011",[["差分码","level"]],0)+wave("0110100110",[["双相码","level"]],0).replace(/(\d+)T</g,(_,k)=>(Number(k)/2)+"T<");
    }
    const images={"W2":"0-98","06":"6-76","07":"6-64","08":"6-70","09":"6-77","13":"4-20","14":"4-22","19":"5-26","37":"8-6","41":"6-23","W6":"4-22"};
    if(!images[q.id])return "";
    const file=images[q.id]+".webp";
    return '<figure class="st-graph"><img data-asset="'+file+'" alt="'+q.name+' 的图解"></figure>';
  };
})();
