(() => {
  "use strict";
  const tex = String.raw;
  const render = (s, display=false) => {
    if (!window.katex) return "";
    return katex.renderToString(s,{displayMode:display,throwOnError:false,trust:false,strict:"ignore",maxExpand:300,maxSize:8});
  };
  const data = tex
`P_{e,\rm ASK}=\frac12\operatorname{erfc}\!\left(\sqrt{\frac r4}\right);P_{e,\rm PSK}=\frac12\operatorname{erfc}(\sqrt r);S=rN
N=n_0B_n;\frac SN=10^{\mathrm{SNR_{dB}}/10}
C=B\log_2\left(1+\frac SN\right);B_{\min}=\frac{R_b}{\log_2(1+S/N)}
R_s=\frac{1}{T_s};R_b=R_s\log_2 M
R_{s,\max}=2B;R_{b,\max}=2B\log_2M
h(0)\ne0;\forall k\ne0,\ h(kT_s)=0;\sum_{k\in\mathbb Z}H(f-kR_s)=K
B=\frac{(1+\alpha)R_s}{2};\eta_s=\frac{2}{1+\alpha}
R_s=f_1+f_2;\alpha=\frac{f_2-f_1}{f_2+f_1}
s_{\rm AM}=[A_0+m(t)]\cos\omega_c t;s_{\rm DSB}=m(t)\cos\omega_c t
B_{\rm AM}=B_{\rm DSB}=2W;B_{\rm SSB}=W
B_{\rm ASK,PSK,DPSK}\approx2R_s;B_{\rm FSK}\approx|f_2-f_1|+2R_s
N_{\rm cycles}=\frac{f_c}{R_s};b_k=b_{k-1}\oplus a_k
f_s\ge2f_H;M_s(f)=f_s\sum_k M(f-kf_s)
L=2^n;R_b=f_s nK
P_e=\frac{N_{\rm err,s}}{R_s t};P_b=\frac{N_{\rm err,b}}{R_b t}
I_i=-\log_2p_i;H=-\sum_i p_i\log_2 p_i
\eta_s=\frac{R_s}{B};\eta_b=\frac{R_b}{B}=\eta_s\log_2M
f_{\rm null}=\frac1{\tau}
d(A,B)=w(A\oplus B);d_{\min}\ge e+1;d_{\min}\ge 2t+1
p_{\rm even}=a_1\oplus\dots\oplus a_k;R=\frac kn,\quad n=k+r
\beta=\frac{\Delta f}{f_m};B\approx2(\Delta f+f_m)
\mu=\frac{A_m}{A_0};\eta=\frac{\mu^2}{2+\mu^2}
\Delta=\frac{2V}{2^n};N_q\approx\frac{\Delta^2}{12};\frac{S}{N_q}\approx\frac{12S}{\Delta^2}
i=\left\lfloor\frac{|x|-x_{\rm start}}{\Delta_{\rm seg}}\right\rfloor
V_{\rm th}=\frac{V_0+V_1}{2}
A=\sqrt{I^2+Q^2};\eta_b=\frac{\log_2 M}{2}
\Delta f=\frac1T;B=\frac{N+1}T;\eta_s=\frac N{N+1}
n=\left\lfloor\frac{f_H}B\right\rfloor;f_{s,\min}=\frac{2f_H}n`.trim().split("\n");
  const ref={W1:1,W4:4,W5:5,W6:9,"04":5,"07":6,"15":10,"19":13,"11":17,"12":15,"17":12,"25":21,"28":23,"29":24,"34":19,"37":26,"39":27,"40":28,"42":25,"Xh7b-01":12};
  const eq=tex`01 N=N_0B;C=B\log_2\left(1+\frac SN\right);P_b=\frac{N_{\rm err}}{Ct}
02 R_b=N_{\rm px} F\log_2 L;B_{\min}=\frac{R_b}{\log_2(1+\frac SN)}
03 C=B\log_2\left(1+\frac{S}{N_0B}\right);C_\infty=\frac S{N_0\ln2}
05 B=\frac{(1+\alpha)R_s}{2};\eta_b=\frac{2\log_2 M}{1+\alpha}
06 f_0=\frac{f_1+f_2}{2};R_s=2f_0;\alpha=\frac{f_2-f_1}{f_2+f_1}
08 R_0=2f_0=4000\,\mathrm{Bd};T_0=\frac1{R_0}
09 R_s=2f_0;\eta_s=\frac{R_s}{B}
10 R_b=\frac It;R_s=\frac1{T_s};R_b=R_s\log_2M
13 \cos A\cos B=\tfrac12[\cos(A+B)+\cos(A-B)]
14 f_m=200\,\mathrm{Hz};f_c=600\,\mathrm{Hz};f_\pm=f_c\pm f_m
16 n=\frac{f_c}{R_s};B_{\rm OOK}\simeq 2R_s;B_{\rm FSK}\simeq |f_2-f_1|+2R_s
20 f_{s,\min}=2f_H;n=\log_2 L;R_b=n f_s;B_{\min}=\frac{R_b}2
22 I_i=-\log_2 p_i;I=\sum_i n_i I_i
23 H=\sum_i p_i\log_2\frac1{p_i};\overline I=NH
24 R_{\rm symbol}=\frac1{2T_b};R_{\rm info}=\frac{H}{2T_b}
26 \mu=\frac{A_m}{A_0};P_c=\frac{A_0^2}{2};\eta=\frac{\mu^2}{2+\mu^2}
30 \Delta_7=\frac1{32}
31 F(x)=\frac12\operatorname{erfc}(\sqrt{x});P_{\rm OOK}=F\left(\frac r4\right);P_{\rm FSK}=F\left(\frac r2\right);P_{\rm PSK}=F(r)
32 \eta_b=\frac{R_b}{B};R_b=R_s
33 \log_2 4=2;R_s=\frac{R_b}2
35 p=a_1\oplus\dots\oplus a_k;R=\frac kn
36 d_{\min}=3;R=\frac13
38 B=2R_s;\eta_b=\frac{\log_2M}2
41 f_{\rm null}=\frac1{\tau}
44 D=\frac{\tau}T;C_k=AD\,\mathrm{sinc}(kD);\mathrm{sinc}(x)=\frac{\sin(\pi x)}{\pi x}
45 x(t)*\delta(t-t_0)=x(t-t_0);X_m(f)=\frac{X(f-f_c)+X(f+f_c)}2
46 \lambda=\frac cf;L=\frac{\lambda}4;c\approx3\times10^8\,\mathrm{m/s}
47 P_e=P(0)P(1\mid0)+P(1)P(0\mid1)
Xc23 R_b=N_{\rm px}F\log_2 L;B\ge\frac{R_b}{\log_2(1+\frac SN)}`.split("\n").map(line=>[line.split(" ")[0],line.slice(line.indexOf(" ")+1)]);
  const byQ=new Map(eq);
  const block=s=>s.split(";").map(t=>'<span class="st-expression">'+render(t,true)+'</span>').join("");
  function formula(i){return block(data[i])}
  function forQuestion(q){
    const src=byQ.get(q.id)||data[ref[q.id]-1];
    return src && window.katex?block(src):q.formula;
  }
  const w1=[
    [tex`\sqrt{\frac{r_{\rm ASK}}4}\approx2.6`, "r_{\\rm ASK}=4(2.6)^2=27.04"],
    ["\\sqrt{r_{\\rm PSK}}\\approx2.6","r_{\\rm PSK}=(2.6)^2=6.76"],
    ["B_n=2R_s=2\\times10^6\\,\\mathrm{Hz}","N=n_0B_n=2\\times10^{-4}\\,\\mathrm W"],
    ["S_{\\rm ASK}=27.04N=5.408\\,\\mathrm{mW}","S_{\\rm PSK}=6.76N=1.352\\,\\mathrm{mW}"]
  ];
  const steps=q=>q.id==="W1"?["① 相干 2ASK","② 相干 2PSK","③ 按主瓣带宽估算噪声功率","④ 由输入信噪比求功率"].map((s,i)=>'<span class="st-step">'+s+'</span>'+block(w1[i].join(";"))).join(""):q.steps;
  window.StudyMath={formula,forQuestion,steps,render};
})();
