/* 学习通通信原理已完成作业原题；题干与答案来自作业批阅页，解析为学习通解析或复习参考。 */
window.LEARNING_COMM_HOMEWORK_BANK = {
  "version": 1,
  "updated": "2026-12-23",
  "exams": [
    {
      "id": "comm-hw-4",
      "course": "comm",
      "courseName": "通信原理",
      "title": "（2026-2027-1）第4章作业",
      "source": "学习通 · 通信原理（高阶）· 已完成作业",
      "meta": "35 题 · 100 分 · 模拟信号的调制与解调",
      "note": "题干与选项来自学习通已批阅作业；答案依据该次作业 100 分批阅结果整理，解析为复习参考。",
      "questions": [
        {
          "id": "h4-01",
          "type": "single",
          "points": 3,
          "stem": "模拟基带信号进行正弦载波调制，下面不属于调制主要目的的是（ ）。",
          "options": [
            "A. 实现天线有效辐射",
            "B. 实现频分复用，提高信道利用率",
            "C. 权衡通信有效性与可靠性",
            "D. 消除信道全部噪声干扰"
          ],
          "answer": "D",
          "analysis": "调制能把基带频谱搬到适合天线辐射和信道传输的频段，也便于频分复用并协调有效性与可靠性；加性噪声由信道引入，调制不能消除全部噪声。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-02",
          "type": "single",
          "points": 3,
          "stem": "常规调幅 AM 信号时域表达式 s_AM(t)=[A₀+m(t)]cos(ω_c t)，实现无失真包络检波的条件是（ ）。",
          "options": [
            "A. |m(t)|max ≥ A₀",
            "B. |m(t)|max ≤ A₀",
            "C. m(t)均值不为 0",
            "D. A₀ = 0"
          ],
          "answer": "B",
          "analysis": "无失真包络检波要求包络 A₀+m(t) 始终不为负，即不发生过调幅：|m(t)|max≤A₀。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-03",
          "type": "single",
          "points": 3,
          "stem": "AM 信号的带宽为 B，若基带信号最高频率为 f_H，则 B 等于（ ）。",
          "options": [
            "A. f_H",
            "B. 2f_H",
            "C. 0.5f_H",
            "D. 4f_H"
          ],
          "answer": "B",
          "analysis": "AM 同时含上、下两个边带，每个边带宽度为 f_H，所以 B_AM=2f_H。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-04",
          "type": "single",
          "points": 3,
          "stem": "AM 调制 100% 满调幅时，调制效率 η_AM 为（ ）。",
          "options": [
            "A. 1",
            "B. 1/2",
            "C. 1/3",
            "D. 0"
          ],
          "answer": "C",
          "analysis": "单音 100% 满调幅时，边带功率占总功率的 1/3，因此最大调制效率 η_AM=1/3。",
          "analysisSource": "self",
          "focusId": 22
        },
        {
          "id": "h4-05",
          "type": "single",
          "points": 3,
          "stem": "DSB-SC 双边带信号的调制效率为（ ）。",
          "options": [
            "A. 0",
            "B. 0.5",
            "C. 100%",
            "D. 1/3"
          ],
          "answer": "C",
          "analysis": "DSB-SC 抑制了不携带信息的载波，已调信号功率全部在携带信息的边带中，理想调制效率为 100%。",
          "analysisSource": "self",
          "focusId": 22
        },
        {
          "id": "h4-06",
          "type": "single",
          "points": 3,
          "stem": "DSB 信号能否直接采用包络检波解调（ ）。",
          "options": [
            "A. 可以，解调简单",
            "B. 不可以，包络不与调制信号成正比",
            "C. 大信噪比条件下可以",
            "D. 小信噪比条件下可以"
          ],
          "answer": "B",
          "analysis": "DSB 信号的包络近似为 |m(t)|，m(t) 过零时发生相位反转，包络不能保持与 m(t) 成正比，所以应采用相干解调。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-07",
          "type": "single",
          "points": 3,
          "stem": "单边带 SSB 信号保留上边带时，其时域表达式正交分量的符号为（ ）。",
          "options": [
            "A. 负号",
            "B. 正号",
            "C. 无正交分量",
            "D. 随机符号"
          ],
          "answer": "A",
          "analysis": "上边带信号可写为 s_USB(t)=½m(t)cosω_ct−½m̂(t)sinω_ct，其中正交分量前为负号。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-08",
          "type": "single",
          "points": 3,
          "stem": "产生 SSB 信号相移法中，希尔伯特变换对信号所有频率分量相移为（ ）。",
          "options": [
            "A. π/2",
            "B. −π/2",
            "C. 0",
            "D. τ"
          ],
          "answer": "B",
          "analysis": "相移法中的正交支路使用 −π/2 相移网络，对应希尔伯特变换；正、负频率的相移方向相反，正交支路取 −π/2 形式。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-09",
          "type": "single",
          "points": 3,
          "stem": "残留边带 VSB 滤波器实现无失真相干解调，滤波器传输特性必须满足什么条件（ ）。",
          "options": [
            "A. H(ω+ω_c)+H(ω−ω_c)=常数，|ω|≤ω_H",
            "B. H(ω)=1 全部频带",
            "C. H(ω) 为理想低通",
            "D. H(ω) 为理想高通"
          ],
          "answer": "A",
          "analysis": "VSB 在载频两侧保留一个边带和另一个边带的残留部分；要在相干解调后无失真，过渡带须关于载频互补对称，使 H(ω+ω_c)+H(ω−ω_c) 在基带范围内为常数。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-10",
          "type": "single",
          "points": 3,
          "stem": "下列线性调制中，带宽等于基带信号最高频率 f_H 的是（ ）。",
          "options": [
            "A. AM",
            "B. DSB",
            "C. SSB",
            "D. 都不对"
          ],
          "answer": "C",
          "analysis": "SSB 只传一个边带，B_SSB=f_H；AM 和 DSB 的带宽均为 2f_H。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-11",
          "type": "single",
          "points": 3,
          "stem": "下面哪一种解调方式适合全部四种线性调制 AM、DSB、SSB、VSB（ ）。",
          "options": [
            "A. 包络检波",
            "B. 相干解调",
            "C. 鉴频解调",
            "D. 微分-包络检波"
          ],
          "answer": "B",
          "analysis": "相干解调用本地同频同相载波与接收信号相乘后低通滤波，适用于 AM、DSB、SSB、VSB 等全部线性调制；包络检波主要适用于普通 AM 在大信噪比、不过调幅时。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-12",
          "type": "single",
          "points": 3,
          "stem": "DSB 相干解调的信噪比增益 G_DSB 等于（ ）。",
          "options": [
            "A. 0.5",
            "B. 1",
            "C. 2",
            "D. 4"
          ],
          "answer": "C",
          "analysis": "DSB 相干解调的制度增益 G_DSB=2，即解调器输出信噪比是输入信噪比的 2 倍。",
          "analysisSource": "self",
          "focusId": 22
        },
        {
          "id": "h4-13",
          "type": "single",
          "points": 3,
          "stem": "SSB 相干解调的信噪比增益 G_SSB 等于（ ）。",
          "options": [
            "A. 0.5",
            "B. 1",
            "C. 2",
            "D. 4"
          ],
          "answer": "B",
          "analysis": "SSB 相干解调的制度增益 G_SSB=1。",
          "analysisSource": "self",
          "focusId": 22
        },
        {
          "id": "h4-14",
          "type": "single",
          "points": 3,
          "stem": "AM 包络检波，小信噪比条件下出现的现象称为（ ）。",
          "options": [
            "A. 频率弥散",
            "B. 门限效应",
            "C. 瑞利衰落",
            "D. 码间串扰"
          ],
          "answer": "B",
          "analysis": "包络检波器在大信噪比时近似线性；当输入信噪比降到门限以下，信号会被噪声淹没，输出信噪比急剧恶化，称为门限效应。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-15",
          "type": "single",
          "points": 3,
          "stem": "调相 PM 信号，瞬时相位偏移随下面哪一项线性变化（ ）。",
          "options": [
            "A. 调制信号 m(t)",
            "B. 调制信号积分 ∫m(τ)dτ",
            "C. 调制信号微分 dm(t)/dt",
            "D. 载波幅度"
          ],
          "answer": "A",
          "analysis": "PM 的瞬时相位偏移 φ_PM(t)=K_p·m(t)，与调制信号 m(t) 成线性关系；频率偏移才与 m(t) 的微分成正比。",
          "analysisSource": "self",
          "focusId": 23
        },
        {
          "id": "h4-16",
          "type": "single",
          "points": 3,
          "stem": "单音调频信号，调频指数 m_f 等于（ ）。",
          "options": [
            "A. Δf/f_m",
            "B. Δf·f_m",
            "C. f_m/Δf",
            "D. Δω·f_m"
          ],
          "answer": "A",
          "analysis": "单音调频时最大频偏 Δf=K_fA_m/(2π)，调频指数 m_f=Δf/f_m=Δω/Ω。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-17",
          "type": "single",
          "points": 3,
          "stem": "计算调频信号有效带宽的卡森公式是（ ）。",
          "options": [
            "A. B_FM=2(m_f+1)f_m",
            "B. B_FM=2m_f f_m",
            "C. B_FM=2f_m",
            "D. B_FM=2Δf"
          ],
          "answer": "A",
          "analysis": "卡森公式：B_FM≈2(m_f+1)f_m=2(Δf+f_m)。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-18",
          "type": "single",
          "points": 3,
          "stem": "间接调频（阿姆斯特朗法）产生宽带调频信号，第一步操作是（ ）。",
          "options": [
            "A. 对 m(t) 微分后调相",
            "B. 对 m(t) 积分后调相得到 NBFM",
            "C. 直接 VCO 调频",
            "D. 倍频后再调相"
          ],
          "answer": "B",
          "analysis": "阿姆斯特朗法先对调制信号积分，再进行窄带调相得到 NBFM，随后经倍频和混频扩展频偏得到 WBFM。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-19",
          "type": "single",
          "points": 3,
          "stem": "FM 鉴频器输出噪声功率谱具有什么特点（ ）。",
          "options": [
            "A. 平坦均匀分布",
            "B. 与 f² 成正比，高频噪声大",
            "C. 与 f 成正比",
            "D. 直流最大，高频为 0"
          ],
          "answer": "B",
          "analysis": "鉴频器把频率变化转换为幅度变化，输出噪声功率谱呈抛物线分布，即与 f² 成正比，高频端噪声更大，因此调频广播需要预加重与去加重。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-20",
          "type": "single",
          "points": 3,
          "stem": "调频广播中，为改善高频信噪比，在发送端和接收端分别采用（ ）。",
          "options": [
            "A. 预加重、去加重",
            "B. 滤波、放大",
            "C. 倍频、混频",
            "D. 限幅、包络检波"
          ],
          "answer": "A",
          "analysis": "调频鉴频输出高频噪声较大；发送端预加重提升高频信号分量，接收端去加重压低高频噪声，从而改善输出信噪比。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-21",
          "type": "multiple",
          "points": 4,
          "stem": "属于线性幅度调制方式的有（ ）。",
          "options": [
            "A. AM 常规调幅",
            "B. DSB-SC 双边带",
            "C. SSB 单边带",
            "D. VSB 残留边带"
          ],
          "answer": "ABCD",
          "analysis": "AM、DSB-SC、SSB、VSB 都是线性幅度调制；FM、PM 属于角度调制。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-22",
          "type": "multiple",
          "points": 4,
          "stem": "下面关于 DSB 和 SSB 调制说法正确的有（ ）。",
          "options": [
            "A. DSB 带宽 2f_H，SSB 带宽 f_H",
            "B. DSB 信噪比增益为 2，SSB 增益为 1",
            "C. 同等输入信号功率，DSB、SSB 输出信噪比相等",
            "D. DSB、SSB 都不能使用包络检波，必须相干解调"
          ],
          "answer": "ABCD",
          "analysis": "DSB 带两个边带，带宽 2f_H 且制度增益为 2；SSB 只带一个边带，带宽 f_H 且制度增益为 1。二者都抑制载波，不能用普通包络检波，须相干解调；同功率条件下输出信噪比相同。",
          "analysisSource": "self",
          "focusId": 22
        },
        {
          "id": "h4-23",
          "type": "multiple",
          "points": 4,
          "stem": "关于调频信号，描述正确的有（ ）。",
          "options": [
            "A. 属于非线性调制，产生很多新频率分量",
            "B. 卡森公式估算有效带宽",
            "C. 调频信号总功率等于未调载波功率",
            "D. 调频指数越大，带宽越小"
          ],
          "answer": "ABC",
          "analysis": "FM 属于非线性调制，频谱不再是原基带频谱的简单搬移；有效带宽用卡森公式估计；FM 是恒包络，总功率等于未调载波功率。调频指数越大，有效带宽一般越宽，D 错。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-24",
          "type": "multiple",
          "points": 4,
          "stem": "调频信号的解调，下面说法正确的有（ ）。",
          "options": [
            "A. NBFM 可以采用相干解调",
            "B. WBFM 宽带调频适合微分 + 包络检波（鉴频）非相干解调",
            "C. 鉴频器前限幅器作用消除信道带来幅度起伏",
            "D. 宽带调频解调只可以用相干解调"
          ],
          "answer": "ABC",
          "analysis": "NBFM 可用相干解调；WBFM 常用鉴频器进行非相干解调；限幅器在鉴频前去除幅度起伏和噪声。D 错。",
          "analysisSource": "self",
          "focusId": 23
        },
        {
          "id": "h4-25",
          "type": "multiple",
          "points": 4,
          "stem": "关于频分复用 FDM，说法正确的有（ ）。",
          "options": [
            "A. 各路信号调制到不同载波频率，频谱互不重叠，留防护频带",
            "B. 模拟载波电话多路复用普遍使用 SSB 单边带",
            "C. 调频立体声广播属于频分复用应用实例",
            "D. 各路信号在时间上错开传输"
          ],
          "answer": "ABC",
          "analysis": "FDM 按频率区分各路信号，需要不同载频和防护频带；模拟载波电话常用 SSB，调频立体声广播也是 FDM。D 描述的是时分复用 TDM。",
          "analysisSource": "self",
          "focusId": 22
        },
        {
          "id": "h4-26",
          "type": "judge",
          "points": 2,
          "stem": "幅度调制（线性调制）本质是将基带频谱在频域做搬移，不会产生新的频率分量。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "线性幅度调制的频谱是基带频谱搬移后的线性叠加，不产生调频、调相那样的大量非线性新频率分量。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-27",
          "type": "judge",
          "points": 2,
          "stem": "AM 信号当发生过调幅现象，仍然可以正常使用包络检波无失真解调。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "过调幅时包络会出现折叠和失真，包络不再与 m(t) 成正比，不能再用普通包络检波无失真恢复。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-28",
          "type": "judge",
          "points": 2,
          "stem": "VSB 残留边带调制，滤波器不需要理想陡峭截止特性，工程比 SSB 更容易实现。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "VSB 保留一个边带和另一个边带的残留部分，过渡带可以缓慢滚降，降低了对滤波器陡峭截止的要求，工程实现比 SSB 容易。",
          "analysisSource": "self",
          "focusId": 20
        },
        {
          "id": "h4-29",
          "type": "judge",
          "points": 2,
          "stem": "相干解调接收端本地载波不需要与发送载波同频同相。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "相干解调要求本地载波与发送载波同频同相；频差会引起输出失真，相差会使输出幅度按 cosΔφ 衰减甚至变为零。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-30",
          "type": "judge",
          "points": 2,
          "stem": "AM 包络检波门限效应：输入信噪比低于门限后，输出信噪比急剧恶化。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "非线性包络检波器在低输入信噪比时噪声会压制信号，产生门限效应，输出信噪比急剧下降。",
          "analysisSource": "self",
          "focusId": 21
        },
        {
          "id": "h4-31",
          "type": "judge",
          "points": 2,
          "stem": "调相 PM 信号，若预先不知道调制信号，仅观察已调波形，无法区分是调频还是调相。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "FM 的瞬时频偏正比于 m(t)，而 PM 的瞬时相偏正比于 m(t)、瞬时频偏正比于 m′(t)。不知道 m(t) 时，只观察单一已调波形不能判断它属于 FM 还是 PM。",
          "analysisSource": "self",
          "focusId": 23
        },
        {
          "id": "h4-32",
          "type": "judge",
          "points": 2,
          "stem": "调频信号总功率随调频指数 m_f 增大而变大。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "FM 是恒包络信号，总功率等于未调载波功率 A_c²/2，不随调频指数增大而改变；m_f 改变的是各边带之间的功率分配。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-33",
          "type": "judge",
          "points": 2,
          "stem": "直接调频 VCO 的优点是可以获得很大频偏；缺点载波中心频率稳定性差。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "VCO 直接调频结构简单、容易获得大频偏，但振荡器中心频率易受温度和电源影响，频率稳定度较差。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-34",
          "type": "judge",
          "points": 2,
          "stem": "预加重-去加重技术可以改变基带信号本身的信噪比。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "预加重、去加重通过改变发送端和接收端频率响应来改善解调器输出端的高频信噪比，并不改变基带信号本身的信噪比。",
          "analysisSource": "self",
          "focusId": 24
        },
        {
          "id": "h4-35",
          "type": "judge",
          "points": 2,
          "stem": "频分复用 FDM 各路信号之间设置防护频带，是为了防止相邻信道频谱互相串扰。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "实际滤波器边沿不可能无限陡峭，FDM 在各路频谱之间留出防护频带，以减小邻道泄漏和串扰。",
          "analysisSource": "self",
          "focusId": 22
        }
      ]
    },
    {
      "id": "comm-hw-7-1",
      "course": "comm",
      "courseName": "通信原理",
      "title": "第七章 数字频带传输系统作业-1",
      "source": "学习通 · 通信原理（高阶）· 已完成作业",
      "meta": "25 题 · 50 分 · 二进制数字调制",
      "note": "题干、选项与标准答案来自学习通已完成作业；标为“学习通解析”的文字来自作业批阅页，其余为复习参考解析。",
      "questions": [
        {
          "id": "h7-01",
          "type": "single",
          "points": 2,
          "stem": "在ASK、FSK、PSK三种二进制数字调制系统中，已调信号带宽最大的是（ ）。",
          "options": [
            "A. ASK",
            "B. FSK",
            "C. PSK",
            "D. 不确定"
          ],
          "answer": "B",
          "analysis": "在三种二进制调制中，2FSK 用两个频率表示码元，占用带宽最大，因此频带利用率最低；2ASK、2PSK 带宽相对较窄。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-02",
          "type": "single",
          "points": 2,
          "stem": "与2PSK相比，2DPSK的优势在于其解调时不需要（ ），避免了“倒π”现象。",
          "options": [
            "A. 帧同步",
            "B. 位同步",
            "C. 信号同步",
            "D. 载波同步"
          ],
          "answer": "D",
          "analysis": "2DPSK 用前后码元的相位差携带信息，采用差分相干解调时不需恢复同频同相的本地载波，从而避免 2PSK 的“倒 π”相位模糊。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-03",
          "type": "single",
          "points": 2,
          "stem": "16PSK调制中，每个码元可以携带（ ）bit信息。",
          "options": [
            "A. 1",
            "B. 2",
            "C. 3",
            "D. 4"
          ],
          "answer": "D",
          "analysis": "16PSK 有 M=16 个相位状态，每个码元携带 log₂16=4 bit。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-04",
          "type": "single",
          "points": 2,
          "stem": "在ASK、FSK、PSK三种数字调制方式中，频带利用率最低的是（ ）。",
          "options": [
            "A. ASK",
            "B. FSK",
            "C. PSK",
            "D. 不确定，不同情况各调制方式的频带利用率各不相同。"
          ],
          "answer": "B",
          "analysis": "三种二进制调制中 2FSK 的近似带宽最大，所以在码元速率相同时其频带利用率最低。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-05",
          "type": "single",
          "points": 2,
          "stem": "数字调制的核心目的是（ ）",
          "options": [
            "A. 提高信号的抗干扰能力",
            "B. 将数字基带信号转换为适合频带传输的信号",
            "C. 压缩信号带宽",
            "D. 简化传输设备"
          ],
          "answer": "B",
          "analysis": "数字基带信号通常不适合直接在天线或带通信道中远距离传输，调制的核心目的就是把基带频谱搬到合适频段并适配信道。",
          "analysisSource": "self",
          "focusId": 41
        },
        {
          "id": "h7-06",
          "type": "single",
          "points": 2,
          "stem": "数字调制系统的有效性通常用（ ）来衡量",
          "options": [
            "A. 误码率",
            "B. 信噪比",
            "C. 频带利用率",
            "D. 传输速率"
          ],
          "answer": "C",
          "analysis": "数字调制信号的有效性看占用频带是否省，常用频带利用率衡量；误码率、误信率衡量的则是可靠性。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h7-07",
          "type": "single",
          "points": 2,
          "stem": "差分相移键控（DPSK）首先对数字信号进行差分编码，然后进行绝对调相。差分编码规则有两种：传号差分码和空号差分码。其中传号差分码的载波相位变化规则为（ ）。",
          "options": [
            "A. 连续出现两个0时相位变化",
            "B. 遇0变而遇1不变",
            "C. 遇1变而遇0不变",
            "D. 遇1到0或0到1时均会发生变化"
          ],
          "answer": "C",
          "analysis": "传号差分码的规则是“遇 1 变、遇 0 不变”，接收端比较相邻码元载波相位是否变化即可恢复原码。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-08",
          "type": "single",
          "points": 2,
          "stem": "8ASK信号中，每个码元携带的信息量为（ ）。",
          "options": [
            "A. 1bit",
            "B. 2bit",
            "C. 3bit",
            "D. 4bit"
          ],
          "answer": "C",
          "analysis": "8ASK 有 8 个幅度状态，每码元携带 log₂8=3 bit。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-09",
          "type": "single",
          "points": 2,
          "stem": "多进制数字调制与二进制数字调制相比，其主要优势是（ ）。",
          "options": [
            "A. 误码率更低",
            "B. 频带利用率更高",
            "C. 解调更简单",
            "D. 抗衰落能力更强"
          ],
          "answer": "B",
          "analysis": "多进制调制每个码元携带 log₂M bit，码元速率相同时信息速率更高、频带利用率更高；代价是电平间距变小、抗噪性能变差。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-10",
          "type": "single",
          "points": 2,
          "stem": "4PSK信号的相位取值个数为（ ）。",
          "options": [
            "A. 2个",
            "B. 4个",
            "C. 8个",
            "D. 16个"
          ],
          "answer": "B",
          "analysis": "4PSK 即 QPSK，用 4 个不同载波相位表示 4 个码元状态。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-11",
          "type": "single",
          "points": 2,
          "stem": "以下哪种调制技术的频带利用率最高（ ）。",
          "options": [
            "A. QPSK",
            "B. 8PSK",
            "C. 16QAM",
            "D. 2FSK"
          ],
          "answer": "C",
          "analysis": "QPSK 每符号 2 bit，8PSK 每符号 3 bit，16QAM 每符号 4 bit，2FSK 频带利用率低；其中 16QAM 的比特频带利用率最高。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h7-12",
          "type": "single",
          "points": 2,
          "stem": "调制信道模型公式 e_o(t)=k(t)e_i(t)+n(t)，其中乘性干扰为（ ）。",
          "options": [
            "A. n(t)",
            "B. k(t)",
            "C. e_i(t)",
            "D. e_o(t)"
          ],
          "answer": "B",
          "analysis": "调制信道模型 e_o(t)=k(t)e_i(t)+n(t) 中，k(t) 与输入相乘，是乘性干扰；n(t) 是加性噪声。",
          "analysisSource": "self",
          "focusId": 16
        },
        {
          "id": "h7-13",
          "type": "single",
          "points": 2,
          "stem": "关于 2FSK 解调，下面描述正确的是( )",
          "options": [
            "A. 只能采用相干解调",
            "B. 只能采用非相干解调",
            "C. 可采用相干解调、非相干包络检波、鉴频法、差分检测法",
            "D. 解调必须设置固定判决门限"
          ],
          "answer": "C",
          "analysis": "2FSK 可用相干解调、非相干包络检波、鉴频法或差分检测；两支路比较输出大小，不需要设置固定判决门限。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-14",
          "type": "single",
          "points": 2,
          "stem": "2ASK 非相干解调指的是下面哪一种解调方式( )",
          "options": [
            "A. 包络检波解调",
            "B. 相乘器 + 本地同步载波解调",
            "C. 鉴频解调",
            "D. 差分相干解调"
          ],
          "answer": "A",
          "analysis": "2ASK 非相干解调采用包络检波，不需要本地同步载波；相乘器加本地载波属于相干解调。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-15",
          "type": "single",
          "points": 2,
          "stem": "2ASK 相干解调，0、1 等概率发送时，最佳判决门限为（ ）（a 为接收信号振幅）。",
          "options": [
            "A. 0",
            "B. a/2",
            "C. a",
            "D. 2a"
          ],
          "answer": "B",
          "analysis": "2ASK 发送 1 时载波幅度为 a，发送 0 时幅度为 0。等概发送、等方差噪声下，最佳门限在 a 与 0 的中点，即 a/2。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-16",
          "type": "single",
          "points": 2,
          "stem": "2FSK 调制是利用载波的哪个参数传递数字信息( )",
          "options": [
            "A. 幅度",
            "B. 频率",
            "C. 相位",
            "D. 幅度 + 相位"
          ],
          "answer": "B",
          "analysis": "2FSK 用两个不同频率分别表示码元 1 和 0，改变的是载波频率。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-17",
          "type": "single",
          "points": 2,
          "stem": "2PSK 二进制绝对相移键控，是利用载波的（ ）传递数字信息。",
          "options": [
            "A. 绝对相位",
            "B. 相位差",
            "C. 频率",
            "D. 幅度"
          ],
          "answer": "A",
          "analysis": "2PSK 用载波的绝对相位表示数字信息；2DPSK 则用前后码元的相位差携带信息。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-18",
          "type": "single",
          "points": 2,
          "stem": "2PSK 等概率发送码元，相干解调最佳判决门限是（ ）。",
          "options": [
            "A. a/2",
            "B. 0",
            "C. a",
            "D. 2a"
          ],
          "answer": "B",
          "analysis": "2PSK 发送 1 时为 A cosω_ct，发送 0 时为 −A cosω_ct。等概条件下两类信号对称于 0，最佳判决门限为 0。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-19",
          "type": "single",
          "points": 2,
          "stem": "2PSK 相干解调存在的特有问题是( )",
          "options": [
            "A. 门限效应",
            "B. 倒相位模糊现象",
            "C. 过载噪声",
            "D. 码间串扰"
          ],
          "answer": "B",
          "analysis": "2PSK 相干解调需要从接收信号恢复载波，载波恢复环可能出现 0 与 π 两个稳定相位，导致解调输出全部反相，即倒 π 现象。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-20",
          "type": "single",
          "points": 2,
          "stem": "2DPSK 调制携带数字信息依靠的是( )",
          "options": [
            "A. 载波绝对相位",
            "B. 相邻码元之间载波相位差",
            "C. 载波幅度大小",
            "D. 载波频率变化"
          ],
          "answer": "B",
          "analysis": "2DPSK 不直接用绝对相位表示码元，而是用相邻码元之间的载波相位差携带信息。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-21",
          "type": "single",
          "points": 2,
          "stem": "2DPSK 差分相干解调的特点是( )",
          "options": [
            "A. 需要本地相干载波",
            "B. 不需要本地相干载波，将接收信号延迟一个码元周期做相位比较",
            "C. 必须先做码型变换再解调",
            "D. 抗噪声性能优于 2PSK 相干解调"
          ],
          "answer": "B",
          "analysis": "差分相干解调把接收信号延迟一个码元周期后与当前码元比较相位，不需要本地恢复相干载波。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-22",
          "type": "single",
          "points": 2,
          "stem": "相同误码率条件下，2ASK、2FSK、2PSK 所需输入信噪比关系为( )",
          "options": [
            "A. r_2ASK = 2r_2FSK = 4r_2PSK",
            "B. r_2PSK = 2r_2FSK = 4r_2ASK",
            "C. r_2ASK = r_2FSK = r_2PSK",
            "D. r_2FSK = 2r_2ASK = 4r_2PSK"
          ],
          "answer": "A",
          "analysis": "相同误码率下，所需输入信噪比由高到低为 2ASK、2FSK、2PSK，教材关系可写为 r_2ASK=2r_2FSK=4r_2PSK。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h7-23",
          "type": "single",
          "points": 2,
          "stem": "MASK 多进制振幅键控，当码元速率不变，M 增大，则( )",
          "options": [
            "A. 信息速率提高，抗噪声性能变好",
            "B. 信息速率提高，相同信噪比条件误码率增大",
            "C. 信息速率降低，抗噪声性能变好",
            "D. 信息速率不变，带宽成倍减小"
          ],
          "answer": "B",
          "analysis": "码元速率不变时，M 增大使每符号比特数 log₂M 增大，信息速率提高；同时电平间隔缩小，在相同信噪比下误码率增大。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-24",
          "type": "single",
          "points": 2,
          "stem": "QPSK(4PSK)每个码元携带的比特数目为( )",
          "options": [
            "A. 1 bit",
            "B. 2 bit",
            "C. 3 bit",
            "D. 4 bit"
          ],
          "answer": "B",
          "analysis": "QPSK 共有 4 个状态，每码元携带 log₂4=2 bit。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7-25",
          "type": "single",
          "points": 2,
          "stem": "16QAM 每个符号携带的比特数为( )",
          "options": [
            "A. 2 bit",
            "B. 4 bit",
            "C. 8 bit",
            "D. 16 bit"
          ],
          "answer": "B",
          "analysis": "16QAM 共有 16 个星座状态，每符号携带 log₂16=4 bit。",
          "analysisSource": "self",
          "focusId": 45
        }
      ]
    },
    {
      "id": "comm-hw-8",
      "course": "comm",
      "courseName": "通信原理",
      "title": "第八章 现代调制技术作业",
      "source": "学习通 · 通信原理（高阶）· 已完成作业",
      "meta": "14 题 · 100 分 · QAM、OFDM 与复用",
      "note": "题干、选项与标准答案来自学习通已完成作业；标为“学习通解析”的文字来自作业批阅页，其余为复习参考解析。",
      "questions": [
        {
          "id": "h8-01",
          "type": "single",
          "points": 7.1,
          "stem": "8ASK信号中，每个码元携带的信息量为（ ）。",
          "options": [
            "A. 1bit",
            "B. 2bit",
            "C. 3bit",
            "D. 4bit"
          ],
          "answer": "C",
          "analysis": "8ASK 有 8 个幅度状态，每个码元携带 log₂8=3 bit。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h8-02",
          "type": "single",
          "points": 7.1,
          "stem": "OFDM 为消除多径带来的码间串扰，通常添加( )",
          "options": [
            "A. 匹配滤波器",
            "B. 保护间隔(循环前缀)",
            "C. 横向均衡器",
            "D. 预加重网络"
          ],
          "answer": "B",
          "analysis": "插入保护间隔（循环前缀 CP）可吸收多径时延扩展，避免前一个 OFDM 符号的尾部干扰当前符号，从而抑制 ISI。",
          "analysisSource": "learning",
          "focusId": 46
        },
        {
          "id": "h8-03",
          "type": "single",
          "points": 7.1,
          "stem": "OFDM 属于( )调制体制",
          "options": [
            "A. 单载波调制",
            "B. 多载波调制",
            "C. 扩频调制",
            "D. 直接序列调制"
          ],
          "answer": "B",
          "analysis": "OFDM 是多载波调制，把高速数据流分成多路低速数据并行调制到一组正交子载波上。",
          "analysisSource": "learning",
          "focusId": 46
        },
        {
          "id": "h8-04",
          "type": "single",
          "points": 7.1,
          "stem": "OFDM 基带调制、解调分别依靠下面哪一组运算实现( )",
          "options": [
            "A. FFT，IFFT",
            "B. IFFT，FFT",
            "C. DCT，IDCT",
            "D. 卷积、相关运算"
          ],
          "answer": "B",
          "analysis": "发送端用 IFFT 把频域子载波映射到时域，接收端用 FFT 恢复各子载波；二者构成 OFDM 的调制与解调。",
          "analysisSource": "learning",
          "focusId": 46
        },
        {
          "id": "h8-05",
          "type": "single",
          "points": 7.1,
          "stem": "OFDM 系统主要缺点之一是( )",
          "options": [
            "A. 频谱利用率极低",
            "B. 对频偏、相位噪声十分敏感，易产生子载波间干扰 ICI",
            "C. 不能抵抗频率选择性衰落",
            "D. 不适合高速传输"
          ],
          "answer": "B",
          "analysis": "OFDM 依赖子载波严格正交，载波频偏和相位噪声会破坏正交性，产生子载波间干扰 ICI。",
          "analysisSource": "learning",
          "focusId": 46
        },
        {
          "id": "h8-06",
          "type": "judge",
          "points": 7.1,
          "stem": "现代数字调制技术的核心目标是在有限带宽内实现高速、可靠的数据传输。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "现代数字调制需要在有限频带内提高传输速率和可靠性，核心就是提高频带利用率并控制误码率。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h8-07",
          "type": "judge",
          "points": 7.1,
          "stem": "QPSK信号的解调必须采用相干解调法。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "QPSK 用四个相位状态表示两比特，接收端需要本地相干载波进行正交相干解调；若采用差分编码的 DQPSK 则可差分检测，但本题按 QPSK 基本系统判断。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h8-08",
          "type": "judge",
          "points": 7.1,
          "stem": "QAM信号的星座图中，星座点之间的距离越大，抗干扰能力越强。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "QAM 星座点之间的欧氏距离越大，噪声引起的误判范围越小，抗加性噪声能力越强。",
          "analysisSource": "self",
          "focusId": 45
        },
        {
          "id": "h8-09",
          "type": "judge",
          "points": 7.2,
          "stem": "频分复用 FDM 各路信号之间设置防护频带，是为了防止相邻信道频谱互相串扰。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "FDM 把各路信号安排在不同频率，实际滤波器边沿不陡峭，因此相邻信道间要留防护频带避免频谱重叠和串扰。",
          "analysisSource": "learning",
          "focusId": 22
        },
        {
          "id": "h8-10",
          "type": "judge",
          "points": 7.2,
          "stem": "OFDM 插入循环前缀(保护间隔)主要用来对抗多径引起的码间串扰。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "循环前缀作为保护间隔可抵抗多径时延扩展造成的码间串扰 ISI，同时在 FFT 周期内保持正交性。",
          "analysisSource": "learning",
          "focusId": 46
        },
        {
          "id": "h8-11",
          "type": "multiple",
          "points": 7.2,
          "stem": "在正交幅度调制（QAM）中，信息同时载荷在载波的（ ）上。",
          "options": [
            "A. 频率",
            "B. 相位",
            "C. 幅度"
          ],
          "answer": "BC",
          "analysis": "QAM 同时改变两路正交载波的幅度，合成后等价于同时利用载波的幅度和相位承载信息，不改变载波频率。",
          "analysisSource": "self",
          "focusId": 45
        },
        {
          "id": "h8-12",
          "type": "multiple",
          "points": 7.2,
          "stem": "OFDM 技术的主要优点包含( )",
          "options": [
            "A. 有效对抗频率选择性衰落，抗多径能力强",
            "B. 频谱利用率高，子载波频谱重叠且保持正交",
            "C. 可以采用自适应调制，不同子载波选用不同调制阶数",
            "D. 不需要考虑功放线性度，PAPR 很小"
          ],
          "answer": "ABC",
          "analysis": "OFDM 抗频率选择性衰落、频谱利用率高且可自适应分配子载波；但多子载波叠加会使 PAPR 增大，对功放线性度要求高，D 错。",
          "analysisSource": "learning",
          "focusId": 46
        },
        {
          "id": "h8-13",
          "type": "multiple",
          "points": 7.2,
          "stem": "关于 OFDM 技术，下列叙述正确的有（ ）",
          "options": [
            "A. 它把高速数据流分配到多个子载波上并行传输",
            "B. 它属于单载波调制技术",
            "C. 各子载波之间保持正交，频谱可以相互重叠",
            "D. 与传统 FDM 相比，OFDM 子载波间无需预留保护频带"
          ],
          "answer": "ACD",
          "analysis": "OFDM 将高速流分散到多个正交子载波并行传输，频谱可重叠；它属于多载波技术，所以 B 错、ACD 正确。",
          "analysisSource": "self",
          "focusId": 46
        },
        {
          "id": "h8-14",
          "type": "short",
          "points": 7.2,
          "stem": "什么是 QAM？OFDM 的基本思想是什么？",
          "options": [],
          "answer": "见解析",
          "analysis": "QAM：两路正交载波分别做多电平幅度调制后相加，星座点的幅度和相位同时承载信息。OFDM：把高速串行数据流经串并变换分成多路低速流，在相互正交的子载波上并行传输，各子载波频谱可以重叠。",
          "analysisSource": "self",
          "focusId": 46
        }
      ]
    },
    {
      "id": "comm-hw-9",
      "course": "comm",
      "courseName": "通信原理",
      "title": "第九章 差错编码控制作业",
      "source": "学习通 · 通信原理（高阶）· 已完成作业",
      "meta": "13 题 · 100 分 · 差错控制与汉明距离",
      "note": "题干、选项与标准答案来自学习通已完成作业；标为“学习通解析”的文字来自作业批阅页，其余为复习参考解析。",
      "questions": [
        {
          "id": "h9-01",
          "type": "single",
          "points": 7.7,
          "stem": "差错控制编码的本质是通过增加（ ），以牺牲有效性换取传输可靠性。",
          "options": [
            "A. 信息码元",
            "B. 监督码元",
            "C. 调制码元",
            "D. 同步码元"
          ],
          "answer": "B",
          "analysis": "发送端增加监督码元，利用信息位与监督位之间的约束关系检错、纠错；监督位越多，冗余和带宽开销越大，但可靠性提高。",
          "analysisSource": "learning",
          "focusId": 49
        },
        {
          "id": "h9-02",
          "type": "single",
          "points": 7.7,
          "stem": "分组码中，码长 n、信息位 k、监督位 r 三者关系为（ ）。",
          "options": [
            "A. n = k − r",
            "B. k = n + r",
            "C. n = k + r",
            "D. r = n − k"
          ],
          "answer": "C",
          "analysis": "分组码总码长等于信息位数加监督位数，即 n=k+r。D 虽可变形得到 r=n−k，但本题按标准关系式选 n=k+r。",
          "analysisSource": "learning",
          "focusId": 48
        },
        {
          "id": "h9-03",
          "type": "single",
          "points": 7.7,
          "stem": "若分组码最小码距 d_min=5，该码最多可以检测出的错误位数 e 为（ ）。",
          "options": [
            "A. 2",
            "B. 3",
            "C. 4",
            "D. 5"
          ],
          "answer": "C",
          "analysis": "只检错时要求 d_min≥e+1，所以 e≤d_min−1=4；d_min=5 时最多可靠检测 4 位错。",
          "analysisSource": "learning",
          "focusId": 48
        },
        {
          "id": "h9-04",
          "type": "single",
          "points": 7.6,
          "stem": "一维奇偶校验码最小码距为（ ）。",
          "options": [
            "A. 1",
            "B. 2",
            "C. 3",
            "D. 4"
          ],
          "answer": "B",
          "analysis": "一维奇偶校验只增加 1 位监督位，任意两个合法码字至少相差 2 位，因此 d_min=2，只能检测奇数位错，不能纠错。",
          "analysisSource": "learning",
          "focusId": 49
        },
        {
          "id": "h9-05",
          "type": "multiple",
          "points": 7.7,
          "stem": "下面属于差错控制 4 种主要技术方式的有（ ）。",
          "options": [
            "A. 检错重发",
            "B. 前向纠错",
            "C. 检错删除",
            "D. 反馈校验"
          ],
          "answer": "ABCD",
          "analysis": "差错控制的四种主要方式为检错重发、前向纠错、检错删除和反馈校验。",
          "analysisSource": "learning",
          "focusId": 49
        },
        {
          "id": "h9-06",
          "type": "judge",
          "points": 7.7,
          "stem": "奇偶监督码可以检测奇数个错误，但是不能够纠错。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "一维奇偶校验码的最小码距为 2，只能发现奇数位错误，不能定位并纠正错误。",
          "analysisSource": "learning",
          "focusId": 49
        },
        {
          "id": "h9-07",
          "type": "fill",
          "points": 7.7,
          "stem": "对信息码 1011001 进行偶校验时添加的一位冗余码为____。",
          "options": [],
          "answer": "0",
          "analysis": "信息码 1011001 中共有 4 个 1，已经是偶数；偶校验要求总 1 个数为偶数，所以校验位填 0。",
          "analysisSource": "self",
          "focusId": 49
        },
        {
          "id": "h9-08",
          "type": "fill",
          "points": 7.7,
          "stem": "对信息码 1110111 进行奇校验时添加的一位冗余码为____。",
          "options": [],
          "answer": "1",
          "analysis": "信息码 1110111 中共有 6 个 1，是偶数；奇校验要求总 1 个数为奇数，所以校验位应填 1。",
          "analysisSource": "self",
          "focusId": 49
        },
        {
          "id": "h9-09",
          "type": "fill",
          "points": 7.7,
          "stem": "若要求某码组能够纠正 t=2 位错码，同时能检测出 e=4 位错码（e>t），则该码组的最小汉明距离至少应为____。",
          "options": [],
          "answer": "7",
          "analysis": "同时纠 t 位、检 e 位且 e>t 时，需要 d_min≥e+t+1；代入 e=4、t=2 得 d_min≥4+2+1=7。",
          "analysisSource": "learning",
          "focusId": 48
        },
        {
          "id": "h9-10",
          "type": "fill",
          "points": 7.7,
          "stem": "码字 A=110010，B=101110，求两者的汉明距离____。",
          "options": [],
          "answer": "3",
          "analysis": "逐位比较 A、B，第 2、3、4 位不同，共 3 位不同，所以汉明距离为 3。",
          "analysisSource": "learning",
          "focusId": 48
        },
        {
          "id": "h9-11",
          "type": "fill",
          "points": 7.7,
          "stem": "某码组的最小码距 d_min=5，求它最多能检出____位错码，最多能纠正____位错码？",
          "options": [],
          "answer": "4；2",
          "analysis": "只检错：e≤d_min−1=4；只纠错：t≤⌊(d_min−1)/2⌋=⌊4/2⌋=2。因此最多检 4 位、纠 2 位。",
          "analysisSource": "learning",
          "focusId": 48
        },
        {
          "id": "h9-12",
          "type": "fill",
          "points": 7.7,
          "stem": "若要求一个码组能纠正 1 位错误，同时能检测出 3 位错误，它的最小码距至少应为多少？",
          "options": [],
          "answer": "5",
          "analysis": "同时纠 t 位并检 e 位（e>t）要求 d_min≥e+t+1；代入 e=3、t=1 得 d_min≥3+1+1=5。",
          "analysisSource": "learning",
          "focusId": 48
        },
        {
          "id": "h9-13",
          "type": "fill",
          "points": 7.7,
          "stem": "已知三个码字 C₁=000000，C₂=110011，C₃=001100。求该码组的最小汉明距离为____，它能检____位错，____（能/不能）纠错。",
          "options": [],
          "answer": "2；1；不能",
          "analysis": "三组两两距离：d(C₁,C₂)=4，d(C₁,C₃)=2，d(C₂,C₃)=6，所以 d_min=2。d_min=2 最多检测 e=d_min−1=1 位错；纠 t 位要求 d_min≥2t+1，2<3，因此不能纠错。",
          "analysisSource": "learning",
          "focusId": 48
        }
      ]
    }
  ]
};
