/* Coordinates follow the lecture examples. Each view renders independently. */
window.signalFigure=function(all,pos,step=99,practice=false,cursor=3,kind="wave"){
const order=[2,3,5,0,1,4,6,7,8,9,10,11,12,13,14,15,16,17]
const path=(d,c='#126f61',w=2.4,more='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+more+'/>'
const label=(x,y,t,c='#355955',a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="14" fill="'+c+'" text-anchor="'+a+'">'+t+'</text>'
const svg=(body,h)=>'<svg class="fr-svg" viewBox="0 0 640 '+h+'" role="img" aria-label="'+all[pos].title+'">'+body+'</svg>'
function convolution(t){
 const X=v=>72+(v+4)*68, L=Math.max(-2,t-1), R=Math.min(2,t), len=Math.max(0,R-L)
 const y=v=>255-38*v, sa=x=>Math.abs(x)<1e-8?1:Math.sin(x)/x
 let s=label(78,21,'x(τ)','#385ea6')+label(205,21,'h(t−τ)','#b7442f')
 for(const base of [122,255]){
  s+=path(`M50 ${base}H609 M${X(0)} ${base-87}v97`,'#93afa7',1)
  for(let i=-3;i<=3;i++)s+=label(X(i),base+18,i)
 }
 s+=label(623,127,'τ')+label(623,260,'t')+label(48,203,'y(t)')
 s+=path(`M${X(-2)} 122V84H${X(2)}V122`,'#385ea6')+label(62,87,'1')+label(62,50,'2')
 s+=path(`M${X(t-1)} 122V46H${X(t)}V122`,'#b7442f')
 if(step){
  s+=`<rect x="${X(L)}" y="84" width="${len*68}" height="38" fill="#16a681" opacity=".32"/>`
  s+=label(450,21,`重叠 ${+len.toFixed(2)}    y(t) = ${+(2*len).toFixed(2)}`)
  let d=`M${X(-2)} 255`
  for(const p of [-1,2,3])if(t>=p)d+=`L${X(p)} ${y(p===3?0:2)}`
  if(t>=-2&&t<=3)d+=`L${X(t)} ${y(2*len)}`
  s+=path(d)+label(58,y(2)+4,'2')+path(`M${X(t)} 145V255`,'#c66346',1,'stroke-dasharray="4 4"')+`<circle cx="${X(t)}" cy="${y(2*len)}" fill="#b7442f" r="5"/>`
 }
 const W=w=>344+65*w/Math.PI
 s+=path('M56 403H614 M344 304V409','#92aaa6',1)+label(623,407,'ω')+label(98,311,'|Y(jω)|')
 for(let i=-4;i<=4;i++)s+=label(W(i*Math.PI),422,["−4π","−3π","−2π","−π","0","π","2π","3π","4π"][i+4])
 if(step>=4){
  const f=w=>8*Math.abs(sa(2*w)*sa(w/2))
  let d=''
  for(let i=-512;i<=512;i++){
   const w=i*Math.PI/128
   d+=(i===-512?'M':'L')+W(w).toFixed(2)+' '+(403-f(w)*11).toFixed(2)
  }
  s+=path(d,'#385ea6',2,'class="trace" pathLength="1"')+label(358,316,'8')
  if(step>=5)s+=label(487,340,'首个正零点  π/2')+path(`M420 344L${W(Math.PI/2)} 400`,'#b7442f',1.3)
 }
 return svg(s,438)
}
function picture(){
 const type=order[pos]
 if(type===5)return convolution(cursor)
 const base=[[-2,0],[0,1],[1,1],[1,0]],r='#b7442f',g='#106c59',blue='#385ea6'
 const rows=[
 [['原图',base],['x(2t)',[[-1,0],[0,1],[.5,1],[.5,0]],2],['x(t/2)',[[-4,0],[0,1],[2,1],[2,0]],3]],
 [['原图',base],['x(−t)',[[-1,0],[-1,1],[0,1],[2,0]],1],['x(t+1)',[[-3,0],[-1,1],[0,1],[0,0]],2],['x(t−1)',[[-1,0],[1,1],[2,1],[2,0]],3]],
 [['原图',base],practice?['x(−2t+1)',[[0,0],[0,1],[.5,1],[1.5,0]],3]:['x(−2t−3)',[[-2,0],[-2,1],[-1.5,1],[-.5,0]],3]],
 [['原图',[[-2,0],[-1,1],[-1,-1],[1,-1],[1,0],[3,1],[3,0]]],['导数',[[-2,0],[-2,1],[-1,1],[-1,0],[1,0],[1,.5],[3,.5],[3,0]],1]],
 [['已知图',[[-1,0],[-1,1],[1,-1],[3,-1],[3,0]]],['目标图',[[-1,0],[-1,-1],[1/3,-1],[5/3,1],[5/3,0]],3]],
 [['x(t)',[[-2,0],[-2,1],[2,1],[2,0]]],['h(t)',[[0,0],[0,2],[1,2],[1,0]]],['卷积',[[-2,0],[-1,2],[2,2],[3,0]],1]]
 ][type]
 const H=[3,4].includes(type)?176:123,lo=[-4,-3,-3,-3,-2,-3][type],hi=[3,3,2,4,4,4][type],X=x=>105+(x-lo)*500/(hi-lo)
 let s=''
 rows.forEach(([name,pts,when=0],i)=>{
 let y=i*H+(H===176?85:87),Y=v=>y-v*(type===5?29:54)
 s+=label(42,y-19,name,g)+path('M87 '+y+'H622m-6 -4l6 4 -6 4M'+X(0)+' '+(i*H+7)+'V'+(i*H+H-8),'#92aaa6',1)+label(629,y+4,'t')
 let ticks=new Set()
 for(let j=lo;j<=hi;j++)ticks.add(j)
 if(when<=step)for(const [x] of pts)ticks.add(x)
 for(let t of ticks){
 let x=X(t)
 const offset=[-1,1,3].includes(t)&&type===3?12:0
 s+=path('M'+x+' '+y+'v4','#719691',1)+label(x+offset,y+(t%1?32:18),type===4&&t%1?(t<1?'1/3':'5/3'):t)
 }
 if(when<=step){
 s+=path('M'+pts.map(([x,v])=>X(x)+' '+Y(v)).join('L'),when?g:blue,2.7,when===step&&step?'class="trace" pathLength="1"':'')
 for(let h of new Set(pts.map(p=>p[1]).filter(Boolean)))s+=label(92,Y(h)+5,h,blue)
 if((type===2&&i||type<3&&!i)&&step>=when){
 const xx=X(type===2&&i?(practice?0:-2):1)
 s+='<circle cx="'+xx+'" cy="'+Y(1)+'" r="4" stroke="'+g+'" fill="white" stroke-width="2"/><circle cx="'+xx+'" cy="'+Y(0)+'" r="3" fill="'+g+'"/>'
 }
 if(type===3&&i&&step>=2)for(let [a,v] of [[-1,-2],[1,1],[3,-1]].slice(0,step===2?1:3)){
 const x=X(a),b=Y(Math.sign(v)*1.18)
 s+=path('M'+x+' '+y+'V'+b+'l-5 '+Math.sign(v)*9+'m5 '+(-Math.sign(v)*9)+'l5 '+Math.sign(v)*9,r)+label(x+19,b+4,(v>0?'+':'')+v,r)}
 }
 if(when&&step>0&&step<when&&[0,2,4].includes(type)){
 let dots=type===0?[[-1,0],[0,1],[.5,1]]:type===2?(practice?[[1.5,0],[.5,1],[0,1]]:[[-.5,0],[-1.5,1],[-2,1]]):[[5/3,1],[1/3,-1],[-1,-1]]
 if(type!==0||i===1)for(let [t,v] of dots.slice(0,step===1&&type!==0?1:3))s+='<circle cx="'+X(t)+'" cy="'+Y(v)+'" r="4" fill="'+r+'"/>'+label(X(t),Y(v)-8,type===4?(v===1?'5/3':t===-1?'-1':'1/3'):t,r)
 }
 })
 return svg(s,H*rows.length+6)
}
function roc(type){
 const z=type===11,o=z?208:340,sc=z?28:82,X=t=>o+sc*t
 let s=''
 if(z)s='<path d="M8 6h624v358H8Z M40 185a168 168 0 1 0 336 0a168 168 0 1 0 -336 0" fill="#d5eee5" fill-rule="evenodd"/><circle cx="208" cy="185" r="168" fill="none" stroke="#388579" stroke-dasharray="5 5"/><circle cx="208" cy="185" r="28" fill="none" stroke="#5665a4"/>'
 else{let a=type===10?-1:-2,b=type===8?1:3.4;s='<rect x="'+X(a)+'" y="20" width="'+(b-a)*sc+'" height="200" fill="#d5eee5"/>';for(let t of type===8?[a,b]:[a])s+=path('M'+X(t)+' 20v200','#619b92',1.5,'stroke-dasharray="4 5"')}
 let y=z?185:120
 s+=path('M15 '+y+'H623 M'+o+' 9V'+(z?356:226),'#74878b',1.5)+label(598,y+19,z?'Re z':'σ')+label(o+24,25,z?'Im z':'jω')
 for(let p of z?[-1,6]:type===10?[-2,-1]:type===8?[-2,1]:[-2])s+=path('M'+(X(p)-5)+' '+(y-5)+'l10 10m0 -10l-10 10','#aa351c')+label(X(p),y+23,p)
 if(type>=10)for(let k of z?[0,.5]:[-.75])s+='<circle cx="'+X(k)+'" cy="'+y+'" r="5" fill="white" stroke="#1f638c" stroke-width="2"/>'+label(X(k)+(k===0?-5:12),y-15,k)
 s+=label(480,55,z?'绿色区域 |z| > 6':type===10?'绿色区域 σ > −1':type===8?'−2 < σ < 1':'右边信号 σ > −2')+label(480,81,z?'蓝色小圆是单位圆':'虚线不属于收敛域')
 return svg(s,z?370:235)
}
function diagram(z){
 const block=z?'z⁻¹':'1/s'
 let s='<defs><marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#30635a"/></marker></defs>'
 const arrow=d=>path(d,'#30635a',1.7,'marker-end="url(#tip)"')
 for(let x of [90,547])s+='<circle cx="'+x+'" cy="108" r="15" stroke="#30635a" fill="white"/>'+label(x,113,'Σ')
 for(let x of [180,331])s+='<rect x="'+x+'" y="88" width="64" height="40" fill="#e2f2ed" stroke="#43887e"/>'+label(x+32,113,block)
 s+=arrow('M28 108H75')+label(14,112,'x')+arrow('M105 108H180')+label(134,98,'w')+arrow('M244 108H331')+arrow('M395 108H451V207H90V124')+arrow('M282 108V165H111V118H103')+arrow('M562 108H609')+label(621,112,'y')+label(210,157,z?'× 5':'× (−3)')+label(276,199,z?'× 6':'× (−2)')
 if(z)s+=arrow('M143 108V25H547V93')+label(324,19,'× 2')+arrow('M282 108V61H515V108H532')+label(381,54,'× (−1)')
 else s+=arrow('M282 108V25H547V93')+label(368,19,'× 4')+arrow('M451 108H532')+label(493,99,'× 3')
 for(let x of z?[143,282]:[282,451])s+='<circle cx="'+x+'" cy="108" r="3" fill="#30635a"/>'
 return svg(s,220)
}
return kind==="diagram"?diagram(pos===11):kind==="roc"?roc(pos):picture()
};
