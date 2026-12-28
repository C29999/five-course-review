/* Questions use stable source IDs. Ranking and answers here do not modify the practice log. */
(() => {
  "use strict";
  const nav = document.querySelector("#course2 .subnav");
  if (!nav || !window.CommPractice) return;
  const {items,groupNames,formulas}=window.CommPractice;
  const icon=window.reviewIcons||{};
  const pane=document.createElement("div");
  pane.id="comm-calc";
  pane.dataset.pane="calc";
  pane.hidden=true;
  nav.after(pane);
  const $=s=>pane.querySelector(s);
  const normalize=s=>s.normalize("NFKC").toLowerCase().replace(/[\s_]/g,"");
  const chapters=["通信基础","信号分析","信道与噪声","模拟调制","模拟信号数字化","数字基带传输","数字频带传输","现代数字调制","差错控制编码"];
  const opts=list=>list.map(([v,t])=>`<option value="${v}">${t}</option>`).join("");
  const labels={all:"全部",choice:"选择与判断",long:"大题与画图",fill:"填空",formula:"核心公式",map:"思维导图"};
  const stars=n=>n?"★".repeat(n):"补充";
  const tier=n=>({5:"优先掌握",4:"重点练习",3:"巩固提高",2:"拓展练习",0:"基础补充"})[n];
  const pic=(file,label)=>file?`<button type="button" class="cc-original" data-pic="${file}">${icon.image||""}${label}</button>`:"";
  const modes=Object.entries(labels).map(([k,v])=>`<button type="button" data-kind="${k}" aria-pressed="false">${v}<small>${k==="map"?"9 章":k==="formula"?formulas.length:k==="all"?items.length:items.filter(q=>q.kind===k).length}</small></button>`).join("");
  const types={choice:"选择",long:"大题",fill:"填空"};
  const byId=new Map(items.map(q=>[q.id,q]));
  const derivations=window.commDerivations||{};
  function renderSteps(detail){
    window.commSpectrum?.mount(detail);
    const slot=detail.querySelector("[data-derivation]");
    if(!slot||slot.childElementCount)return;
    const steps=derivations[slot.dataset.derivation];
    if(!steps)return;
    const list=document.createElement("ol");
    list.className="cc-derivation";
    for(const [title,explanation,...math] of steps){
      const li=document.createElement("li");
      const heading=document.createElement("strong");
      const p=document.createElement("p");
      heading.textContent=title;
      explanation.split("$").forEach((s,i)=>{
        if(i%2)p.insertAdjacentHTML("beforeend",StudyMath.render(s));
        else p.append(s);
      });
      li.append(heading,p);
      for(const expression of math){
        const eq=document.createElement("div");
        eq.className="cc-work";
        eq.innerHTML=StudyMath.render(expression,true);
        li.append(eq);
      }
      list.append(li);
    }
    slot.append(list);
  }
  function question(q,i){
    const multi=q.key?.length>1;
    const choice=q.options?`<fieldset><legend>${q.name}</legend>
      ${q.options.map((op,j)=>`<label><input type="${multi?"checkbox":"radio"}" name="cc-${q.id}" value="${"ABCD"[j]}"><span>${op}</span></label>`).join("")}
      <div class="cc-grade"><button type="button" data-cc-grade disabled>核对答案</button><span role="status"></span></div></fieldset>`:"";
    const prompt=q.options?`<h4>${q.prompt}</h4>`:`<h4>${q.name}</h4><p>${q.prompt}</p>`;
    return `<article data-card data-qid="${q.id}" data-chapter-no="${q.chapter}" data-rank="${q.stars}">
      <div class="cc-meta"><b>${String(i+1).padStart(2,"0")}</b><span aria-label="${q.stars}星">${stars(q.stars)}</span>
        <small>${q.options?q.name:types[q.kind]} · ${q.source}</small>
        ${pic(q.image,"课件原图")}</div>
      ${prompt}
      <div class="cc-ref">${q.review?"总复习 PPT 第 "+q.review+" 页":""}${/^\d+$/.test(q.id)?"　原讲义 "+q.id:""}</div>
      ${choice}
      <details><summary>解题过程与答案</summary>
        ${["18","Xh7b-01"].includes(q.id)?'<div class="wd-lesson" data-demo="'+q.id+'"></div>':""}
        ${window.commSpectrum?.example(q.id)||""}
        ${window.commSpectrum&&["13","14"].includes(q.id)?"":window.studyGraph(q)}
        ${q.formula?'<div class="cc-eq">'+StudyMath.forQuestion(q)+'</div>':""}
        ${derivations[q.id]&&window.katex?'<div class="st-steps" data-derivation="'+q.id+'"></div>':'<div class="st-steps">'+StudyMath.steps(q)+'</div>'}
        ${q.answer?'<p class="cc-answer">'+q.answer+'</p>':""}
        ${q.tip?'<p class="cc-tip"><b>易错点</b>'+q.tip+'</p>':""}
        ${q.diagram && q.diagram!==q.image?'<aside>'+pic(q.diagram,"题组图解")+'<span>'+q.caption+'</span></aside>':""}
      </details></article>`;
  }
  const units=[5,4,3,2,0].map(rank=>`<section class="cc-unit">
    <h3>${tier(rank)}<small>${stars(rank)}</small></h3>
    ${items.map((q,i)=>q.stars===rank?question(q,i):"").join("")}</section>`).join("");
  // Key by topic so a change of priority cannot move an explanation to another row.
  const symbols={
    "相干接收反求功率":[
      ["P_{e,\\rm ASK}","相干二进制幅移键控的误码率。P 表示概率，e 表示判错，ASK 用幅度区分 0 和 1。"],
      ["P_{e,\\rm PSK}","相干二进制相移键控的误码率。下标 PSK 表示用相位区分 0 和 1。"],
      ["r","接收信噪比 S/N，用线性功率比代入。下标 2ASK、2PSK 标明调制方式。"],
      ["S","接收端的信号功率，单位 W。"],
      ["N","同一接收带宽内的噪声功率，单位 W。"],
      ["\\operatorname{erfc}","互补误差函数。先算根号内的值再开平方，查函数值后乘 1/2。"]
    ],
    "白噪声与分贝":[
      ["N","接收带宽内的总噪声功率，单位 W。"],
      ["n_0","白噪声的单边功率谱密度，每赫兹有多少噪声功率，单位 W/Hz。下标是数字 0。"],
      ["B_n","接收机的等效噪声带宽，单位 Hz。下标 n 表示噪声。"],
      ["S","接收信号功率，单位 W。"],
      ["S/N","信号功率除以噪声功率，得到无单位的线性信噪比。"],
      ["\\mathrm{SNR}_{\\rm dB}","以分贝表示的信噪比。20 dB 对应 10 的 2 次方，即功率比 100。"]
    ],
    "香农容量":[
      ["C","信道容量，可靠传输信息的速率上限，单位 bit/s。"],
      ["B","信道带宽，单位 Hz。"],
      ["S,\\ N","分别是接收信号功率和带内噪声功率，单位 W。S/N 要用线性比值。"],
      ["\\log_2","以 2 为底的对数。先把功率比加 1，再取对数。"],
      ["R_b","要求传送的比特率，单位 bit/s。小写 b 指比特。"],
      ["B_{\\min}","满足目标速率的理论最小带宽，单位 Hz。min 指最小值。"],
      ["n_0","下方极限式中的单边噪声功率谱密度，单位 W/Hz。∞ 表示无穷大。"]
    ],
    "进制与码率":[
      ["R_s","码元速率，每秒发送的码元数，单位 Bd。下标 s 指码元。"],
      ["T_s","一个码元持续的时间，单位 s。"],
      ["R_b","比特率，每秒传多少个二进制位，单位 bit/s。"],
      ["M","进制数，一个码元有多少种可选状态。"],
      ["\\log_2 M","每个码元携带的比特数。例如 4 种状态可用 2 位表示。"],
      ["H","信源熵，平均每个独立信源符号携带的信息量，单位 bit/符号。"]
    ],
    "奈奎斯特极限":[
      ["B","理想低通基带的单边带宽，单位 Hz。"],
      ["R_{s,\\max}","最大码元速率，单位 Bd。s 表示码元，max 表示上限。"],
      ["R_{b,\\max}","最大比特率，单位 bit/s。b 表示比特。"],
      ["M,\\ \\log_2 M","M 是可选码元数，固定长度映射时每个码元带 log₂M 个比特。"]
    ],
    "无码间串扰":[
      ["h(t),\\ h(0)","系统总脉冲响应及其在主抽样时刻的值。t 是时间，单位 s。"],
      ["T_s,\\ R_s","码元时长（s）和码元速率（Bd），两者互为倒数。"],
      ["k,\\ kT_s","k 表示相隔几个码元。除中心外，每隔 k 个码元抽到的值都应为 0。"],
      ["\\forall,\\ \\ne,\\ \\in\\mathbb Z","依次表示任意、不等于、属于整数集。频域求和包含 k=0。"],
      ["H(f),\\ f","h(t) 的频谱。f 是频率，单位 Hz。"],
      ["\\sum_k H(f-kR_s)","把频谱每隔一个码元速率复制一份，再将各份相加。"],
      ["K","叠加后与频率无关的非零常数。若 h(0)=1，按本表的频率定义有 K=Tₛ。"]
    ],
    "升余弦滚降":[
      ["B","升余弦系统占用的单边基带带宽，单位 Hz。"],
      ["\\alpha","滚降系数，读作阿尔法，通常为 0 到 1。表示比理想最小带宽多用了多少比例。"],
      ["R_s","码元速率，单位 Bd。"],
      ["\\eta_s","码元频带利用率，每赫兹能传多少个码元每秒，单位 Bd/Hz。"]
    ],
    "梯形频谱读图":[
      ["f_1","正频率一侧平台结束、斜边开始的频率，单位 Hz。"],
      ["f_2","正频率一侧斜边降到 0 的频率，单位 Hz。"],
      ["R_s","无码间串扰的设计码元速率，单位 Bd。"],
      ["\\alpha","滚降系数。过渡带宽除以两个端点频率之和，无单位。"]
    ],
    "AM 与 DSB-SC":[
      ["s_{\\rm AM},\\ s_{\\rm DSB}","前者是含载波的普通调幅波，后者是抑制载波的双边带调幅波。"],
      ["t,\\ m(t)","t 是时间（s），m(t) 是要传输的消息波形。"],
      ["A_0","加到消息上的直流偏置，也是单位载波下的载波分量幅度，与 m(t) 同单位。"],
      ["\\cos,\\ \\omega_c","cos 是余弦。ω_c 是载波角频率，单位 rad/s，等于 2πf_c。"],
      ["f_c,\\ f_m","载波频率和单音消息频率，单位 Hz。相加、相减得到上、下边频。"]
    ],
    "调幅占用带宽":[
      ["W","基带信号的最高频率，单位 Hz。这里表示单个完整边带的宽度。"],
      ["B_{\\rm AM}","常规调幅的带宽，单位 Hz。两个边带都保留。"],
      ["B_{\\rm DSB}","双边带调制的带宽，单位 Hz。去掉载波也保留两个边带。"],
      ["B_{\\rm SSB}","单边带调制的带宽，单位 Hz。只保留一个边带。"],
      ["\\mathrm{VSB}","残留边带调制。保留一个完整边带和另一边带的一部分。"]
    ],
    "二进制调制带宽":[
      ["B,\\ R_s","B 是占用带宽（Hz），Rₛ 是码元速率（Bd）。≈ 表示主瓣带宽估计。"],
      ["\\rm ASK,PSK,DPSK","分别是幅移键控、相移键控、差分相移键控。三者的主瓣宽度估计相同。"],
      ["\\rm FSK","频移键控，用两个不同的载波频率表示 0、1。"],
      ["|f_2-f_1|","两个载频的间距，单位 Hz。竖线表示取绝对值。"]
    ],
    "四种波形与差分":[
      ["N_{\\rm cycles}","一个码元格内含有多少个载波周期。"],
      ["f_c,\\ R_s","载波频率（Hz）和码元速率（Bd）。相除得到每格周期数。"],
      ["k,\\ a_k","k 是当前位的序号，aₖ 是这一位输入的原始比特。"],
      ["b_{k-1},\\ b_k","前一位和当前位的差分编码结果。第一位需要给定初始参考。"],
      ["\\oplus","异或。相同得 0，不同得 1。此处输入 1 就翻转前一状态。"]
    ],
    "低通抽样":[
      ["f_s,\\ f_H","抽样频率和原信号最高频率，单位 Hz。下标 s 指抽样，H 指上限。"],
      ["f,\\ M(f)","f 是频率（Hz），M(f) 是原消息频谱。这里的 M 是频谱函数。"],
      ["M_s(f)","理想冲激抽样后的频谱。"],
      ["k,\\ \\sum_k","k 是频谱副本的整数编号。求和号表示把所有平移后的副本叠加。"],
      ["f-kf_s","第 k 份频谱的自变量，每相邻两份相隔一个抽样频率。"]
    ],
    "语音 PCM":[
      ["\\mathrm{PCM}","脉冲编码调制，将抽样、量化后的语音样值编成二进制数。"],
      ["L,\\ n","L 是量化级数，n 是每个样点的编码位数。8 位能表示 256 级。"],
      ["f_s","每路每秒抽样的次数，单位 Hz。"],
      ["K","一起传输的语音通道数。"],
      ["R_b","所有通道合计的比特率，单位 bit/s。"]
    ],
    "误码元率与误比特率":[
      ["P_e,\\ P_b","分别是码元判错的比例、比特判错的比例。一个码元可能包含多个比特。"],
      ["N_{\\rm err,s}","错码元数。err 指错误，s 指码元。"],
      ["N_{\\rm err,b}","错比特数。b 指比特。"],
      ["R_s,\\ R_b","实际码元速率（Bd）和比特率（bit/s）。"],
      ["t","统计时长，单位 s。速率乘时长得到本次传送的总数。"]
    ],
    "信息量与熵":[
      ["i,\\ p_i","i 是消息种类编号，pᵢ 是第 i 种消息出现的概率。"],
      ["I_i","第 i 种消息出现一次带来的信息量，单位 bit。越少见，信息量越大。"],
      ["-\\log_2","取以 2 为底的对数，再取相反数。概率 1/8 对应 3 bit。"],
      ["H,\\ \\sum_i","H 是熵，即每个符号的平均信息量。求和号表示按概率加权后对所有种类求和。"],
      ["n","下方 nH 中的 n 表示独立同分布的符号个数。"]
    ],
    "频带利用率":[
      ["B","传输占用的带宽，单位 Hz。"],
      ["R_s,\\ R_b","码元速率（Bd）和比特率（bit/s）。"],
      ["\\eta_s","每赫兹带宽对应的码元速率，单位 Bd/Hz。"],
      ["\\eta_b","每赫兹带宽对应的比特率，单位 bit/(s·Hz)。"],
      ["M,\\ \\log_2 M","M 是进制数，log₂M 是定长映射时每个码元的比特数。"]
    ],
    "矩形脉冲首零点":[
      ["f_{\\rm null}","频谱从 0 Hz 向右第一次降为零的频率，单位 Hz。null 表示零点。"],
      ["\\tau","读作陶，矩形脉冲非零部分持续的时间，单位 s。"],
      ["R_s","码元速率（Bd）。不归零码 NRZ 的脉宽为一整格，半占空归零码 RZ 只占半格。"]
    ],
    "汉明距离":[
      ["A,\\ B","要比较的两个等长二进制码字。"],
      ["\\oplus,\\ w","先按位异或，不同的位置得到 1。w 表示汉明重量，即数结果里有几个 1。"],
      ["d(A,B)","两个码字不同的位数。"],
      ["d_{\\min}","所有不同码字对中最小的汉明距离。"],
      ["e,\\ t","e 是要保证检出的错误位数，t 是要保证纠正的错误位数。两条不等式分别用于只检错、只纠错。"]
    ],
    "校验与编码效率":[
      ["p_{\\rm even}","偶校验位。加上这一位后，整个码字中 1 的个数为偶数。"],
      ["a_1,\\dots,a_k","第 1 位到第 k 位原始信息，每位取 0 或 1。"],
      ["\\oplus","异或。连续异或时，奇数个 1 得 1，偶数个 1 得 0。"],
      ["k,\\ r,\\ n","k 是信息位数，r 是额外监督位数，n 是编码后总位数。"],
      ["R","编码效率，即信息位占总位数的比例，无单位。"]
    ],
    "调频与卡森公式":[
      ["\\beta","单音调频指数，也写作 m_f，表示最大频偏是调制频率的几倍。"],
      ["\\Delta f","瞬时频率偏离载波中心频率的最大绝对值，单位 Hz。Δ 表示变化量。"],
      ["f_m","单音调制信号的频率，单位 Hz。下标 m 指消息。"],
      ["B","卡森公式估算的调频信号占用带宽，单位 Hz。≈ 表示近似。"]
    ],
    "AM 调制效率":[
      ["\\mu","调制度，读作缪。消息峰值与载波幅度的比值，无单位。"],
      ["A_m","单音消息的峰值幅度，如电压峰值，单位 V。"],
      ["A_0","未调载波幅度，与消息峰值使用同一单位。"],
      ["\\eta","调制效率，两个边带的功率之和占总功率的比例。上标 2 表示平方。"]
    ],
    "均匀量化":[
      ["V,\\ 2V","V 是对称量程的正上限，2V 是从负上限到正上限的总宽度。"],
      ["n,\\ 2^n","每个样点编码用 n 位，可分成 2 的 n 次方个量化级。"],
      ["\\Delta","量化步长，相邻两级相差多少，与输入的单位相同。"],
      ["N_q","量化误差的均方值。下标 q 指量化，输入是电压时单位为 V²。"],
      ["S,\\ S/N_q","S 是原信号均方值，S/N_q 是线性量化信噪比。换成分贝时取常用对数再乘 10。"]
    ],
    "A 律 13 折线":[
      ["i","段内量化格编号，从 0 到 15，用 4 位二进制数表示。"],
      ["x,\\ |x|","x 是带符号的输入样值，竖线表示取绝对值。正负由极性位单独记录。"],
      ["x_{\\rm start}","该样值所在量化段的起始幅度，start 表示起点。"],
      ["\\Delta_{\\rm seg}","该段每一格的宽度，seg 表示当前段。与样值、段起点用相同单位。"],
      ["\\lfloor\\ \\rfloor","向下取整。例如距段起点 3.8 格，就编码为第 3 号格。"]
    ],
    "最佳门限":[
      ["V_{\\rm th}","最佳判决门限，即区分 0 和 1 的分界电平。th 指门限。"],
      ["V_0,\\ V_1","发送 0、1 时接收抽样值各自的平均电平，通常以 V 为单位。"],
      ["A","下方单极性例子中高电平的幅度。两电平为 0 与 A 时取中点 A/2。"]
    ],
    "方形 QAM":[
      ["I,\\ Q","正交振幅调制的同相、正交两路分量，对应星座图的横、纵坐标。"],
      ["A","合成信号幅度，即星座点到原点的距离，与 I、Q 同单位。根号内是两坐标的平方和。"],
      ["M,\\ \\log_2 M","M 是星座点总数，log₂M 是定长映射每个码元的比特数。"],
      ["\\eta_b","比特频带利用率，单位 bit/(s·Hz)。"],
      ["B,\\ R_s","占用带宽（Hz）和码元速率（Bd）。按本题首零点口径，带宽取两倍码元速率。"]
    ],
    "OFDM 正交间隔":[
      ["T","一个正交频分复用符号的有效时长，单位 s，不含保护间隔。"],
      ["\\Delta f","相邻正交子载波的最小频率间隔，单位 Hz。"],
      ["N","并行传输的子载波数量。"],
      ["B","按两端首零点估计的总带宽，单位 Hz。中心之间有 N−1 个间隔，两端各加 1 个。"],
      ["\\eta_s","合计码元速率 N/T 除以带宽得到的码元频带利用率，单位 Bd/Hz。"]
    ],
    "带通抽样":[
      ["f_H,\\ f_L","信号正频段的上边界和下边界，单位 Hz。H 指高频，L 指低频。"],
      ["B","带宽，即上边界减下边界，单位 Hz。"],
      ["n","由频带位置决定的整数。先算上边界与带宽之比，再向下取整。"],
      ["\\lfloor\\ \\rfloor","向下取整，例如 3.6 取 3。"],
      ["f_{s,\\min}","理论最低抽样频率，单位 Hz。s 指抽样，min 指最小值。实际选值还要满足同一区间的上界。"]
    ]
  };
  function explain(name){
    const pairs=symbols[name];
    if(!pairs)return "";
    const lines=pairs.map(([symbol,meaning])=>'<dt>'+StudyMath.render(symbol)+'</dt><dd>'+meaning+'</dd>').join("");
    return '<details class="cc-symbols" open><summary>字母含义</summary><dl>'+lines+'</dl></details>';
  }
  const table=formulas.map(([rank,ch,name,expr,condition,links],index)=>`
    <tr><td><b>${stars(rank)}</b><small>第 ${ch} 章</small></td>
    <th scope="row">${name}</th><td class="cc-expression">${StudyMath.formula(index)}</td><td>${explain(name)}<div class="cc-condition">${condition}</div></td>
    <td>${links.split(" ").map(key=>`<button type="button" data-to="${key}" title="${byId.get(key).name}">${types[byId.get(key).kind]} ${String(items.indexOf(byId.get(key))+1).padStart(2,"0")}</button>`).join("")}</td></tr>`).join("");
  pane.innerHTML=`
    <div class="cc-heading"><h3>计算与画图</h3><p>复习优先级综合课程重难点、总复习 PPT 与往年卷分值。专项练习单独核对，不计入刷题统计。</p></div>
    <div class="cc-modes" role="group" aria-label="练习类型">${modes}</div>
    <div class="cc-tools">
      <select id="cc-chapter" aria-label="章节"><option value="">全部章节</option>${opts(chapters.map((n,i)=>[i+1,"第 "+(i+1)+" 章 · "+n]))}</select>
      <select id="cc-rank" aria-label="重要程度"><option value="">全部星级</option>${opts([[5,"五星"],[4,"四星"],[3,"三星"],[2,"二星"],[0,"补充"]])}</select>
      <select id="cc-group" aria-label="题组"><option value="">全部题组</option>${opts(groupNames.map((n,i)=>[i+1,n]))}</select>
      <input id="cc-find" type="search" placeholder="搜索题目、公式" aria-label="搜索题目、公式">
      <button type="button" id="cc-reset" title="重置筛选" aria-label="重置筛选">${icon["rotate-ccw"]||"重置"}</button>
    </div>
    <div class="cc-line"><output aria-live="polite"></output><button type="button" id="cc-symbol-toggle" aria-controls="cc-sheet" hidden></button><button type="button" id="cc-reveal">展开全部解析</button></div>
    <div id="st-pager" hidden><button type="button" id="st-prev" title="上一题">${icon["chevron-left"]}上一题</button><select id="st-pick" aria-label="跳至大题"></select><button type="button" id="st-next" title="下一题">下一题${icon["chevron-right"]}</button></div>
    <div id="st-map" hidden></div>
    <p class="cc-empty" hidden>没有符合条件的内容</p>
    <div id="cc-sheet" hidden><table aria-label="核心公式重要程度表"><thead><tr>
      <th>重要程度</th><th>考点</th><th>核心公式</th><th>字母含义与易错点</th><th>对应题目</th></tr></thead>
      <tbody>${table}</tbody></table></div>
    <div id="cc-questions">${units}</div>`;
  const filterFields=[$("#cc-chapter"),$("#cc-rank"),$("#cc-group"),$("#cc-find")];
  const reveal=$("#cc-reveal");
  const legendToggle=$("#cc-symbol-toggle");
  const legends=[...pane.querySelectorAll("#cc-sheet .cc-symbols")];
  function labelLegends(){
    const expanded=legends.every(d=>d.open);
    legendToggle.innerHTML=(icon[expanded?"chevron-up":"chevron-down"]||"")+(expanded?"收起全部字母解释":"展开全部字母解释");
    legendToggle.setAttribute("aria-expanded",String(expanded));
  }
  legendToggle.onclick=()=>{
    const expand=legends.some(d=>!d.open);
    for(const legend of legends)legend.open=expand;
    labelLegends();
  };
  for(const legend of legends)legend.addEventListener("toggle",labelLegends);
  labelLegends();
  const list=Array.from(pane.querySelectorAll(".cc-unit"),node=>({
    node,rows:Array.from(node.querySelectorAll("article"),el=>{
      const q=byId.get(el.dataset.qid);
      const words=derivations[q.id]?.flat().join(" ")||"";
      return {el,q,detail:el.querySelector("details"),index:normalize(groupNames[q.group-1]+el.textContent+chapters[q.chapter-1]+q.steps+words)};
    })
  }));
  const formulaRows=Array.from(pane.querySelectorAll("tbody tr"),(el,i)=>({
    el,stars:formulas[i][0],chapter:formulas[i][1],index:normalize(el.textContent)
  }));
  const modeParam=new URLSearchParams(location.search).get("calc");
  let mode=Object.hasOwn(labels,modeParam)?modeParam:"all";
  let visible=[],globalQuery="",lastFormula=null;
  const pager=$("#st-pager"),pick=$("#st-pick");
  let currentId="";
  const initialId=new URLSearchParams(location.search).get('question');
  try{currentId=localStorage.getItem("comm-current-long")||""}catch{}
  if(initialId && items.some(q=>q.id===initialId&&q.kind==="long"))currentId=initialId;
  const isSingle=()=>mode==="long"&&!globalQuery;
  function selectOne(id,move){
    const row=matching.find(r=>r.q.id===id)||matching[0];
    if(!row)return;
    const i=matching.indexOf(row);
    currentId=row.q.id;
    for(const unit of list){
      let contains=false;
      for(const r of unit.rows){r.el.hidden=r.q.id!==row.q.id;if(!r.el.hidden)contains=true}
      unit.node.hidden=!contains;
    }
    visible=[row.detail];
    pick.value=currentId;
    $("#st-prev").disabled=i===0;
    $("#st-next").disabled=i===matching.length-1;
    $(".cc-line output").textContent="第 "+(i+1)+" / "+matching.length+" 题";
    if(move){
      try{localStorage.setItem("comm-current-long",currentId)}catch{}
      row.detail.open=false;
      const u=new URL(location.href);u.searchParams.set("question",currentId);
      try{history.replaceState(history.state,"",u)}catch{}
      $(".cc-line").scrollIntoView({block:"start"});
    }
    refreshLabel();
  }
  let matching=[];
  pick.onchange=()=>selectOne(pick.value,true);
  const advance=delta=>{
    const next=matching[matching.findIndex(r=>r.q.id===currentId)+delta];
    if(next)selectOne(next.q.id,true);
  };
  $("#st-prev").onclick=()=>advance(-1);
  $("#st-next").onclick=()=>advance(1);
  window.studyMindMap?.($("#st-map"),formulas);
  function supplyImages(node){
    for(const el of node.querySelectorAll("img[data-asset]:not([src])")){
      el.src=window.COMM_CALC_IMAGES?.[el.dataset.asset]||"calc-img/"+el.dataset.asset;
    }
  }
  pane.addEventListener("toggle",e=>{
    if(e.target.open){
      renderSteps(e.target);
      supplyImages(e.target);
    }else window.commSpectrum?.pause(e.target);
  },true);
  function refreshLabel(){
    reveal.textContent=visible.length && visible.every(d=>d.open)?"收起全部解析":"展开全部解析";
    if(isSingle())reveal.textContent=visible[0]?.open?"收起解析":"展开解析";
    reveal.disabled=!visible.length;
  }
  function apply(){
    const [chapter,rank,group,word]=filterFields.map(f=>f.value);
    const query=normalize(globalQuery||word);
    matching=[];
    const map=mode==="map"&&!globalQuery;
    $("#st-map").hidden=!map;
    $(".cc-line").hidden=map;
    const sheet=mode==="formula"&&!globalQuery;
    const matches=(c,r)=>!!globalQuery||((!chapter||+chapter===c)&&(!rank||+rank===r));
    for(const b of pane.querySelectorAll("[data-kind]"))b.setAttribute("aria-pressed",String(b.dataset.kind===mode));
    $(".cc-tools").hidden=map||!!globalQuery;$(".cc-modes").hidden=!!globalQuery;
    $("#cc-group").hidden=sheet;
    $("#cc-rank").querySelector('option[value="0"]').disabled=sheet;
    $(".cc-tools").classList.toggle("cc-formula-filter",sheet);
    $("#cc-sheet").hidden=!sheet;
    $("#cc-questions").hidden=reveal.hidden=sheet||map;
    legendToggle.hidden=!sheet;
    const finals=document.querySelector("#comm-finals");if(finals)finals.hidden=sheet||map||!!globalQuery;
    visible=[];
    let count=0;
    for(const {node,rows} of list){
      const prior=visible.length;
      for(const {el,q,detail,index} of rows){
        el.hidden=map||sheet||!matches(q.chapter,q.stars)||!index.includes(query)||
          (!globalQuery && ((mode!=="all"&&mode!==q.kind)||!!group&&+group!==q.group));
        if(!el.hidden){visible.push(detail);matching.push({el,q,detail})}
      }
      node.hidden=visible.length===prior;
    }
    if(sheet){
      for(const row of formulaRows){
        row.el.hidden=!matches(row.chapter,row.stars)||!row.index.includes(query);
        if(!row.el.hidden)count++;
      }
    }else count=visible.length;
    $(".cc-empty").hidden=map||!!count;
    $(".cc-line output").textContent=sheet?"共 "+count+" 组公式":"共 "+count+" 道题";
    pager.hidden=!isSingle()||!count;
    if(!pager.hidden){
      pick.replaceChildren(...matching.map((r,i)=>new Option((i+1)+" · "+r.q.name,r.q.id)));
      selectOne(currentId,false);
    }
    refreshLabel();
    return count;
  }
  function switchMode(next){
    if(next==="long"&&mode!=="long")for(const d of pane.querySelectorAll("article details"))d.open=false;
    mode=next;
    filterFields.forEach(f=>f.value="");
    apply();
    const url=new URL(location.href);
    url.searchParams.delete("question");
    if(mode==="all")url.searchParams.delete("calc");else url.searchParams.set("calc",mode);
    try{history.replaceState(history.state,"",url)}catch{}
  }
  for(const f of filterFields)f.addEventListener("input",apply);
  $("#cc-reset").onclick=()=>{filterFields.forEach(f=>f.value="");apply()};
  reveal.onclick=()=>{
    const open=visible.some(d=>!d.open);
    for(const d of visible)d.open=open;
    refreshLabel();
  };
  pane.addEventListener("toggle",refreshLabel,true);
  const back=document.createElement("button");
  back.type="button";
  back.className="cc-back";
  back.innerHTML=(icon["chevron-left"]||"")+"返回公式表";
  back.onclick=()=>{
    if(!lastFormula)return;
    const {button,filters,returnMode}=lastFormula;
    back.remove();
    switchMode(returnMode);
    filterFields.forEach((f,i)=>f.value=filters[i]);
    apply();
    button.focus({preventScroll:true});
    button.scrollIntoView({block:"center"});
  };
  function assess(article,submit){
    const box=article.querySelector("fieldset");
    const q=byId.get(article.dataset.qid);
    const answer=Array.from(box.querySelectorAll("input:checked"),el=>el.value).join("");
    box.querySelector("[data-cc-grade]").disabled=!answer;
    const status=box.querySelector('[role="status"]');
    status.textContent=submit?(answer===q.key?"回答正确":"再想一想，答案为 "+q.key):"";
    status.classList.toggle("cc-wrong",submit&&answer!==q.key);
    for(const input of box.querySelectorAll("input")){
      input.parentElement.classList.toggle("cc-yes",submit&&q.key.includes(input.value));
      input.parentElement.classList.toggle("cc-no",submit&&input.checked&&!q.key.includes(input.value));
    }
    article.querySelector("details").open=submit;
  }
  pane.addEventListener("change",e=>{
    if(e.target.matches("fieldset input"))assess(e.target.closest("article"),false);
  });
  pane.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b)return;
    if(b.dataset.kind){
      back.remove();
      switchMode(b.dataset.kind);
    }else if(b.dataset.to){
      lastFormula={button:b,returnMode:mode,filters:filterFields.map(f=>f.value)};
      back.innerHTML=(icon["chevron-left"]||"")+(mode==="map"?"返回思维导图":"返回公式表");
      const kind=byId.get(b.dataset.to).kind;
      currentId=b.dataset.to;
      switchMode(kind);
      const target=$('[data-qid="'+b.dataset.to+'"]');
      target.prepend(back);
      target.scrollIntoView({block:"start"});
      back.focus({preventScroll:true});
    }else if(b.hasAttribute("data-cc-grade"))assess(b.closest("article"),true);
  });
  pane.addEventListener("click",e=>{
    const graph=e.target.closest(".st-graph svg");
    if(!graph)return;
    const popup=document.createElement("dialog");
    popup.className="st-zoom";
    popup.innerHTML='<button title="关闭" aria-label="关闭">'+icon.x+'</button>';
    popup.append(graph.cloneNode(true));
    popup.querySelector("button").onclick=()=>popup.close();
    popup.onclose=()=>popup.remove();document.body.append(popup);popup.showModal();
  });
  const dialog=document.createElement("dialog");
  dialog.id="cc-photo";
  dialog.setAttribute("aria-labelledby","cc-photo-title");
  dialog.innerHTML='<div><strong id="cc-photo-title"></strong><button type="button" title="关闭" aria-label="关闭">'+
    (icon.x||"关闭")+'</button></div><img alt="课件原图"><p hidden>图片未能加载，请检查网络后重试。</p>';
  document.body.append(dialog);
  const img=dialog.querySelector("img");
  img.onerror=()=>{dialog.querySelector("p").hidden=false};
  dialog.querySelector("button").onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  pane.addEventListener("click",e=>{
    const pic=e.target.closest("[data-pic]")?.dataset.pic||e.target.dataset.asset;
    if(!pic)return;
    const [ch,p]=pic.split(".")[0].split("-");
    dialog.querySelector("strong").textContent=(ch==="0"?"总复习 PPT · 第 "+p+" 页":"课件第 "+ch+" 章 · 第 "+p+" 页");
    dialog.querySelector("p").hidden=true;
    img.src=window.COMM_CALC_IMAGES?.[pic]||"calc-img/"+pic;
    dialog.showModal();
  });
  apply();
  if(isSingle()&&initialId&&new URLSearchParams(location.search).get("steps")==="1"){
    const target=matching.find(r=>r.q.id===initialId);
    if(target){
      target.detail.open=true;
      renderSteps(target.detail);
      window.addEventListener("load",()=>{
        // Let the browser finish its initial #comm-calc fragment jump.
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          if(!target.el.hidden&&target.detail.open&&location.hash==="#comm-calc")
            target.el.scrollIntoView({block:"start",behavior:"instant"});
        }));
      },{once:true});
    }
  }
  window.CommCalc = {
    search(q) {
      if (globalQuery!==q) {
        globalQuery=q;
        apply();
      }
      return q?visible.length:0;
    }
  };
})();
