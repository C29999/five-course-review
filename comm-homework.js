/* 学习通通信原理作业原题；已完成作业的答案来自批阅页，待批阅作业使用复习参考推导。 */
window.LEARNING_COMM_HOMEWORK_BANK = {
  "version": 1,
  "updated": "2026-12-23",
  "exams": [
    {
      "id": "comm-hw-1",
      "course": "comm",
      "courseName": "通信原理",
      "title": "（2026-2027-1）第1章作业",
      "source": "学习通 · 通信原理（高阶）· 已完成作业",
      "meta": "35 题 · 100 分 · 通信基础、信息量与速率指标",
      "note": "题干、选项与标准答案来自学习通已完成作业；标为“学习通解析”的文字来自作业批阅页，其余为复习参考解析。",
      "questions": [
        {
          "id": "h1-01",
          "type": "single",
          "points": 3.0,
          "stem": "消息中所包含的有效内容称为( )",
          "options": [
            "A. 消息",
            "B. 信息",
            "C. 信号",
            "D. 噪声"
          ],
          "answer": "B",
          "analysis": "信息是消息包含的有效内容;消息是信息的载体;信号是消息的物理载体;噪声是传输过程中非期望干扰信号。",
          "analysisSource": "learning",
          "focusId": 3
        },
        {
          "id": "h1-02",
          "type": "single",
          "points": 3.0,
          "stem": "下列关于消息、信息、信号描述错误的是( )",
          "options": [
            "A. 消息是信息的载体",
            "B. 信息代表消息的不确定性",
            "C. 信号是消息的物理载体",
            "D. 通信双方已知确定的消息含有大量信息"
          ],
          "answer": "D",
          "analysis": "通信双方都已经确定、已知的消息不存在不确定性，不携带信息。",
          "analysisSource": "learning",
          "focusId": 3
        },
        {
          "id": "h1-03",
          "type": "single",
          "points": 3.0,
          "stem": "模拟信号最核心的特征是( )",
          "options": [
            "A. 参量取值离散",
            "B. 参量取值连续变化",
            "C. 只能时间连续",
            "D. 只能时间离散"
          ],
          "answer": "B",
          "analysis": "模拟信号参量取值连续变化，在时间维度上既可以连续，也可以离散;数字信号参量取值为离散。",
          "analysisSource": "learning",
          "focusId": 3
        },
        {
          "id": "h1-04",
          "type": "single",
          "points": 3.0,
          "stem": "莫尔斯电报机与莫尔斯电码的发明者是( )",
          "options": [
            "A. 贝尔",
            "B. 莫尔斯",
            "C. 马可尼",
            "D. 香农"
          ],
          "answer": "B",
          "analysis": "1837 年塞缪尔・莫尔斯发明莫尔斯电码和电报机;贝尔发明电话;马可尼实现无线电报;香农是信息论奠基人。",
          "analysisSource": "learning",
          "focusId": 3
        },
        {
          "id": "h1-05",
          "type": "single",
          "points": 3.0,
          "stem": "在通信系统一般模型中，将原始消息变换为适合信道传输信号的模块是( )",
          "options": [
            "A. 信源",
            "B. 发送设备",
            "C. 信道",
            "D. 信宿"
          ],
          "answer": "B",
          "analysis": "发送设备完成消息变换，输出适配信道传输的信号;信源产生原始消息;信道负责传输;信宿恢复原始信息。",
          "analysisSource": "learning",
          "focusId": 4
        },
        {
          "id": "h1-06",
          "type": "single",
          "points": 3.0,
          "stem": "模拟通信系统中，把基带信号变换为适合信道传输的频带信号的器件为( )",
          "options": [
            "A. 解调器",
            "B. 调制器",
            "C. 信源",
            "D. 信宿"
          ],
          "answer": "B",
          "analysis": "调制器将基带信号变换为频带信号;解调器执行逆变换，将频带信号还原为基带信号。",
          "analysisSource": "learning",
          "focusId": 5
        },
        {
          "id": "h1-07",
          "type": "single",
          "points": 3.0,
          "stem": "下列不属于数字通信系统中信源编码功能的是( )",
          "options": [
            "A. A/D 模数转换",
            "B. 压缩数据，去除信源冗余",
            "C. 降低码元速率",
            "D. 添加监督码元实现纠错"
          ],
          "answer": "D",
          "analysis": "添加监督码元属于信道编码的功能;信源编码主要实现模数转换、数据压缩，去除冗余。",
          "analysisSource": "learning",
          "focusId": 6
        },
        {
          "id": "h1-08",
          "type": "single",
          "points": 3.0,
          "stem": "数字通信最突出的优点是( )",
          "options": [
            "A. 占用传输带宽更小",
            "B. 抗干扰能力强",
            "C. 硬件设备简单",
            "D. 系统功耗低"
          ],
          "answer": "B",
          "analysis": "数字通信最大优势是抗干扰能力强;缺点是占用带宽更大、设备相对复杂。",
          "analysisSource": "learning",
          "focusId": 6
        },
        {
          "id": "h1-09",
          "type": "single",
          "points": 3.0,
          "stem": "只能实现单向信息传输的通信方式是( )",
          "options": [
            "A. 单工通信",
            "B. 半双工通信",
            "C. 全双工通信",
            "D. 并行通信"
          ],
          "answer": "A",
          "analysis": "单工通信只能单向传输;半双工双向但同一时刻仅单方向收发;全双工双方可同时收发。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-10",
          "type": "single",
          "points": 3.0,
          "stem": "对讲机通信属于下面哪一类通信方式( )",
          "options": [
            "A. 单工通信",
            "B. 半双工通信",
            "C. 全双工通信",
            "D. 串行通信"
          ],
          "answer": "B",
          "analysis": "对讲机同一时间只允许一方发送，另一方接收，属于半双工通信。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-11",
          "type": "single",
          "points": 3.0,
          "stem": "下面属于串行传输主要特点的是( )",
          "options": [
            "A. 多条线路同时传输多位数据",
            "B. 适合短距离高速传输",
            "C. 传输线路少，适合远距离通信",
            "D. 老式打印机与计算机典型应用"
          ],
          "answer": "C",
          "analysis": "串行传输按位顺序依次传输，传输线缆数量少，成本低，适合远距离;并行传输多线并行，适合短距离。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-12",
          "type": "single",
          "points": 3.0,
          "stem": "根据信息量公式 I = log₂(1/P)，事件发生概率越大，则事件携带的信息量（ ）。",
          "options": [
            "A. 越大",
            "B. 越小",
            "C. 保持不变",
            "D. 无穷大"
          ],
          "answer": "B",
          "analysis": "信息量与发生概率负相关;事件发生概率越大，不确定性越小，携带信息量越小;必然事件 P=1，信息量等于 0。",
          "analysisSource": "learning",
          "focusId": 8
        },
        {
          "id": "h1-13",
          "type": "single",
          "points": 3.0,
          "stem": "信息量单位比特 bit，对应对数运算的底数为( )",
          "options": [
            "A. 2",
            "B. e",
            "C. 10",
            "D. 16"
          ],
          "answer": "A",
          "analysis": "对数底数取 2，信息量单位 bit;底数 e 单位奈特 nat;底数 10 单位哈特 Hart。",
          "analysisSource": "learning",
          "focusId": 8
        },
        {
          "id": "h1-14",
          "type": "single",
          "points": 3.0,
          "stem": "四进制等概率符号，每个符号携带的信息量是( )",
          "options": [
            "A. 1 bit",
            "B. 2 bit",
            "C. 3 bit",
            "D. 4 bit"
          ],
          "answer": "B",
          "analysis": "等概率 M 进制符号的信息量为 I = log₂M；M = 4 时，I = 2 bit。",
          "analysisSource": "self",
          "focusId": 8
        },
        {
          "id": "h1-15",
          "type": "single",
          "points": 3.0,
          "stem": "信源熵描述的物理含义是( )",
          "options": [
            "A. 单个消息携带的信息量",
            "B. 信源每个符号的平均信息量",
            "C. 信道传输总比特数目",
            "D. 系统误码大小"
          ],
          "answer": "B",
          "analysis": "信源熵 H (X) 代表离散信源每一个符号携带的平均信息量。",
          "analysisSource": "learning",
          "focusId": 9
        },
        {
          "id": "h1-16",
          "type": "single",
          "points": 3.0,
          "stem": "模拟通信系统可靠性采用什么指标衡量( )",
          "options": [
            "A. 传输带宽",
            "B. 信噪比 SNR",
            "C. 误码率",
            "D. 波特率"
          ],
          "answer": "B",
          "analysis": "模拟通信:有效性看传输带宽;可靠性看输出信噪比。",
          "analysisSource": "learning",
          "focusId": 11
        },
        {
          "id": "h1-17",
          "type": "single",
          "points": 3.0,
          "stem": "码元传输速率的单位是( )",
          "options": [
            "A. bit/s",
            "B. Baud",
            "C. bit",
            "D. Hz"
          ],
          "answer": "B",
          "analysis": "码元速率单位波特 (Baud);信息传输速率单位 bit/s。",
          "analysisSource": "learning",
          "focusId": 10
        },
        {
          "id": "h1-18",
          "type": "single",
          "points": 3.0,
          "stem": "某八进制通信系统，码元速率 1200 Baud，则信息传输速率为( )",
          "options": [
            "A. 1200 bit/s",
            "B. 2400 bit/s",
            "C. 3600 bit/s",
            "D. 9600 bit/s"
          ],
          "answer": "C",
          "analysis": "R_b = R_B·log₂M = 1200×log₂8 = 3600 bit/s，选 C。",
          "analysisSource": "self",
          "focusId": 10
        },
        {
          "id": "h1-19",
          "type": "single",
          "points": 3.0,
          "stem": "数字通信系统可靠性评价指标为( )",
          "options": [
            "A. 频带利用率",
            "B. 误码率、误信率",
            "C. 信息速率",
            "D. 码元速率"
          ],
          "answer": "B",
          "analysis": "数字通信可靠性指标:误码率、误信率;有效性:码元速率、信息速率、频带利用率。",
          "analysisSource": "learning",
          "focusId": 11
        },
        {
          "id": "h1-20",
          "type": "single",
          "points": 3.0,
          "stem": "关于码元速率与信息速率关系，说法正确的是( )",
          "options": [
            "A. 码元速率一定大于信息速率",
            "B. 二进制条件下码元速率数值等于信息速率",
            "C. 码元速率和进制数有关系",
            "D. 信息速率单位为 Baud"
          ],
          "answer": "B",
          "analysis": "二进制 M = 2 时，R_b = R_B·log₂2 = R_B，数值相等；码元速率只与码元宽度有关，信息速率单位为 bit/s。",
          "analysisSource": "self",
          "focusId": 10
        },
        {
          "id": "h1-21",
          "type": "multiple",
          "points": 4.0,
          "stem": "数字通信系统主要优点包含( )",
          "options": [
            "A. 抗干扰能力强",
            "B. 便于加密处理",
            "C. 便于检错、纠错",
            "D. 传输带宽需求小"
          ],
          "answer": "ABC",
          "analysis": "数字通信优点:抗干扰强、便于加密、便于检错纠错;缺点是需要更大传输带宽。",
          "analysisSource": "learning",
          "focusId": 6
        },
        {
          "id": "h1-22",
          "type": "multiple",
          "points": 4.0,
          "stem": "属于复用技术的有( )",
          "options": [
            "A. 频分复用 FDM",
            "B. 时分复用 TDM",
            "C. 码分复用 CDM",
            "D. 波分复用 WDM"
          ],
          "answer": "ABCD",
          "analysis": "通信复用方式主要包含频分复用、时分复用、码分复用、波分复用。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-23",
          "type": "multiple",
          "points": 4.0,
          "stem": "下面属于全双工通信实例的有( )",
          "options": [
            "A. 固定有线电话",
            "B. 4G/5G 移动通信",
            "C. 对讲机",
            "D. 计算机以太网网络通信"
          ],
          "answer": "ABD",
          "analysis": "固定电话、移动通信、计算机网络属于全双工;对讲机属于半双工通信。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-24",
          "type": "multiple",
          "points": 4.0,
          "stem": "针对信源熵，下列说法正确的有( )",
          "options": [
            "A. 信源熵是信源符号的平均信息量",
            "B. 信源符号等概率独立时，信源熵取得最大值",
            "C. 信源熵单位:比特 / 符号",
            "D. 信源熵就是某一个符号的信息量"
          ],
          "answer": "ABC",
          "analysis": "信源熵是统计意义上的平均信息量，不等于单个符号的信息量;等概时熵达到最大值。",
          "analysisSource": "learning",
          "focusId": 9
        },
        {
          "id": "h1-25",
          "type": "multiple",
          "points": 4.0,
          "stem": "数字通信系统有效性指标包含( )",
          "options": [
            "A. 码元传输速率",
            "B. 信息传输速率",
            "C. 频带利用率",
            "D. 误信率"
          ],
          "answer": "ABC",
          "analysis": "有效性指标:码元速率、信息速率、频带利用率;误信率属于可靠性指标。",
          "analysisSource": "learning",
          "focusId": 11
        },
        {
          "id": "h1-26",
          "type": "judge",
          "points": 2.0,
          "stem": "消息是信息的载体，信号是消息的物理载体。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "消息承载信息，信号是消息在通信系统传输中的物理实现形式。",
          "analysisSource": "learning",
          "focusId": 3
        },
        {
          "id": "h1-27",
          "type": "judge",
          "points": 2.0,
          "stem": "数字信号的参量取值是离散的。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "数字信号参量取值离散;模拟信号参量取值连续变化。",
          "analysisSource": "learning",
          "focusId": 3
        },
        {
          "id": "h1-28",
          "type": "judge",
          "points": 2.0,
          "stem": "信道编码的主要作用是去除信源冗余，完成数据压缩。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "信源编码负责去除冗余、数据压缩;信道编码增加监督码元，实现检错纠错。",
          "analysisSource": "learning",
          "focusId": 6
        },
        {
          "id": "h1-29",
          "type": "judge",
          "points": 2.0,
          "stem": "半双工通信可以实现收发双方同时收发消息。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "半双工可以双向通信，但是同一时刻只允许单方向传输，不能同时收发。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-30",
          "type": "judge",
          "points": 2.0,
          "stem": "并行传输速度快，但适合短距离传输，不适合远距离。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "并行传输使用多根传输线，速率高，但线缆成本高，干扰问题突出，适合短距离。",
          "analysisSource": "learning",
          "focusId": 7
        },
        {
          "id": "h1-31",
          "type": "judge",
          "points": 2.0,
          "stem": "必然会发生的事件，携带的信息量等于 0。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "必然事件 P(x) = 1，I = log₂(1/1) = 0，没有不确定性，信息量为 0。",
          "analysisSource": "self",
          "focusId": 8
        },
        {
          "id": "h1-32",
          "type": "judge",
          "points": 2.0,
          "stem": "M 进制等概率符号，每个符号的信息量等于 log₂M 比特。（ ）",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "等概率 M 进制符号的概率 P = 1/M，I = log₂(1/P) = log₂M。",
          "analysisSource": "self",
          "focusId": 8
        },
        {
          "id": "h1-33",
          "type": "judge",
          "points": 2.0,
          "stem": "模拟通信系统有效性指标使用信噪比衡量。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "模拟通信有效性使用传输带宽衡量;可靠性使用信噪比衡量。",
          "analysisSource": "learning",
          "focusId": 11
        },
        {
          "id": "h1-34",
          "type": "judge",
          "points": 2.0,
          "stem": "码元速率只由码元宽度 T 决定，和信号进制数无关。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "码元速率，仅取决于码元持续时间，和进制无关。",
          "analysisSource": "learning",
          "focusId": 10
        },
        {
          "id": "h1-35",
          "type": "judge",
          "points": 2.0,
          "stem": "二进制数字通信系统中，误码率与误信率二者数值相等。( )",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "二进制中 1 个码元携带 1 比特信息，码元发生错误等价于比特错误，误码率等于误信率。",
          "analysisSource": "learning",
          "focusId": 11
        }
      ]
    },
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
      "id": "comm-hw-6",
      "course": "comm",
      "courseName": "通信原理",
      "title": "第六章-数字基带传输系统章节作业",
      "source": "学习通 · 通信原理（高阶）· 已完成作业",
      "meta": "30 题 · 90 分 · 数字基带传输、奈奎斯特准则与眼图",
      "note": "题干、选项与标准答案来自学习通已完成作业；标为“学习通解析”的文字来自作业批阅页，其余为复习参考解析。",
      "questions": [
        {
          "id": "h6-01",
          "type": "single",
          "points": 3.0,
          "stem": "在数字基带传输系统中，发送滤波器、信道和接收滤波器共同构成了一个基带传输系统，其总传输特性为H(ω)。为了实现无码间串扰传输，H(ω)必须满足：",
          "options": [
            "A. 在频域上为理想矩形",
            "B. 在时域上其冲激响应h(t)的抽样值满足在t=kTs（k≠0）时为零",
            "C. 其滚降系数α必须等于1",
            "D. 其带宽必须严格等于码元速率"
          ],
          "answer": "B",
          "analysis": "A和D是理想情况，C是特定情况，B是奈奎斯特第一准则的时域表述，是普适要求。",
          "analysisSource": "learning",
          "focusId": 37
        },
        {
          "id": "h6-02",
          "type": "single",
          "points": 3.0,
          "stem": "奈奎斯特第一准则（第一无失真条件）的本质是：",
          "options": [
            "A. 信道带宽必须无穷大",
            "B. 码元速率必须小于信道带宽",
            "C. 系统冲激响应在相邻码元抽样时刻无串扰",
            "D. 必须采用多进制传输"
          ],
          "answer": "C",
          "analysis": "奈奎斯特第一准则的核心是系统冲激响应在除本码元抽样时刻外的所有其他码元抽样时刻的值均为零。",
          "analysisSource": "learning",
          "focusId": 37
        },
        {
          "id": "h6-03",
          "type": "single",
          "points": 3.0,
          "stem": "归零码的“归零”是指（ ）",
          "options": [
            "A. 码元周期内信号幅值回归零电平",
            "B. 码元之间有零电平间隔",
            "C. 信号幅值为零",
            "D. 同步信号为零"
          ],
          "answer": "A",
          "analysis": "归零码在每个码元周期内都会回到零电平，因此称为归零码；代价是占用带宽较大。",
          "analysisSource": "self",
          "focusId": 34
        },
        {
          "id": "h6-04",
          "type": "single",
          "points": 3.0,
          "stem": "以下属于单极性不归零码特点的是（ ）",
          "options": [
            "A. 无直流分量",
            "B. 抗干扰能力强",
            "C. 有直流分量",
            "D. 便于同步"
          ],
          "answer": "C",
          "analysis": "单极性码用 0 和正电平表示两种码元，0、1 等概时平均电平不为 0，所以含有直流分量；它也不如双极性码抗干扰、不如归零码便于提取同步，因此选 C。",
          "analysisSource": "self",
          "focusId": 34
        },
        {
          "id": "h6-05",
          "type": "single",
          "points": 3.0,
          "stem": "数字基带传输系统不需要下面哪个模块( )",
          "options": [
            "A. 发送滤波器",
            "B. 信道",
            "C. 载波调制器",
            "D. 抽样判决器"
          ],
          "answer": "C",
          "analysis": "数字基带传输直接传输基带信号，无需进行载波调制;载波调制器属于数字频带传输系统部件。基带传输系统组成包含发送滤波器、信道、接收滤波器、同步提取电路、抽样判决器。",
          "analysisSource": "learning",
          "focusId": 33
        },
        {
          "id": "h6-06",
          "type": "single",
          "points": 3.0,
          "stem": "下列基带信号波形中，功率谱中含有位定时离散分量的是( )",
          "options": [
            "A. 单极性不归零 NRZ",
            "B. 单极性归零 RZ",
            "C. 双极性不归零 NRZ",
            "D. 差分不归零波形"
          ],
          "answer": "B",
          "analysis": "单极性归零 RZ 码每个码元周期内存在归零跳变，功率谱中包含位定时离散谱线，可直接提取同步时钟;不归零码没有定时离散分量。",
          "analysisSource": "learning",
          "focusId": 35
        },
        {
          "id": "h6-07",
          "type": "single",
          "points": 3.0,
          "stem": "0、1 等概率的双极性不归零基带信号的功率谱特点是( )",
          "options": [
            "A. 含有直流分量与定时离散分量",
            "B. 只有连续谱，无直流、无离散谱分量",
            "C. 仅存在直流分量",
            "D. 仅存在定时离散分量"
          ],
          "answer": "B",
          "analysis": "0、1 等概双极性不归零信号，稳态波分量为零，功率谱只有连续谱，不存在直流分量和定时离散谱线。",
          "analysisSource": "learning",
          "focusId": 35
        },
        {
          "id": "h6-08",
          "type": "single",
          "points": 3.0,
          "stem": "码元速率 1200 波特的八电平信号，信息速率为( )",
          "options": [
            "A. 1200bit/s",
            "B. 3600bit/s",
            "C. 4800bit/s",
            "D. 9600bit/s"
          ],
          "answer": "B",
          "analysis": "八电平每个码元携带 log₂8 = 3 bit，R_b = 1200×3 = 3600 bit/s，选 B。",
          "analysisSource": "self",
          "focusId": 10
        },
        {
          "id": "h6-09",
          "type": "single",
          "points": 3.0,
          "stem": "曼彻斯特(双相)码的主要缺点为( )",
          "options": [
            "A. 不能提取位同步信息",
            "B. 存在较大直流分量",
            "C. 信号传输带宽加倍",
            "D. 无检错能力"
          ],
          "answer": "C",
          "analysis": "曼彻斯特码每个原始码元间隔内完成一次跳变，等效带宽相比原始信号扩大一倍;优点是自带同步信息、无直流、具备检错能力。",
          "analysisSource": "learning",
          "focusId": 34
        },
        {
          "id": "h6-10",
          "type": "single",
          "points": 3.0,
          "stem": "码间串扰产生的根本原因为( )",
          "options": [
            "A. 信道加性高斯白噪声干扰",
            "B. 系统总传输特性不理想，脉冲拖尾蔓延至相邻码元抽样时刻",
            "C. 判决门限电平设置错误",
            "D. 接收放大器增益过低"
          ],
          "answer": "B",
          "analysis": "码间串扰 ISI 是系统传输特性不理想，信号脉冲产生拖尾，对相邻码元抽样时刻造成干扰;加性噪声属于随机干扰，和码间串扰是两类不同干扰。",
          "analysisSource": "learning",
          "focusId": 36
        },
        {
          "id": "h6-11",
          "type": "single",
          "points": 3.0,
          "stem": "奈奎斯特第一准则时域无码间串扰条件（忽略系统时延 t₀ = 0）为（ ）。",
          "options": [
            "A. h(kT) = 1（k = 0），h(kT) = 0（k ≠ 0）",
            "B. h(kT) = 1，对所有整数 k",
            "C. h(kT) = 0，对所有整数 k",
            "D. h(kT) = k"
          ],
          "answer": "A",
          "analysis": "奈奎斯特第一准则时域条件:系统冲激响应仅在本码元抽样时刻取值不为 0，其余所有整数倍码元抽样时刻取值全部为 0。",
          "analysisSource": "learning",
          "focusId": 37
        },
        {
          "id": "h6-12",
          "type": "single",
          "points": 3.0,
          "stem": "理想低通无码间串扰基带系统能够达到的最高频带利用率是( )",
          "options": [
            "A. 1 Bd/Hz",
            "B. 2 Bd/Hz",
            "C. 0.5 Bd/Hz",
            "D. 4 Bd/Hz"
          ],
          "answer": "B",
          "analysis": "理想低通基带系统无码间串扰时最高码元速率为 R_B = 2B，因此最高频带利用率为 R_B/B = 2 Bd/Hz，选 B。",
          "analysisSource": "self",
          "focusId": 37
        },
        {
          "id": "h6-13",
          "type": "single",
          "points": 3.0,
          "stem": "升余弦滚降系统，滚降系数 α = 1，该系统频带利用率为（ ）。",
          "options": [
            "A. 2 Bd/Hz",
            "B. 1 Bd/Hz",
            "C. 1.5 Bd/Hz",
            "D. 0.5 Bd/Hz"
          ],
          "answer": "B",
          "analysis": "升余弦滚降系统频带利用率 η = 2/(1+α) Bd/Hz；代入 α = 1，η = 1 Bd/Hz。",
          "analysisSource": "self",
          "focusId": 38
        },
        {
          "id": "h6-14",
          "type": "single",
          "points": 3.0,
          "stem": "升余弦滚降系数 α 增大，下列描述正确的是（ ）。",
          "options": [
            "A. 拖尾衰减变慢，频带利用率升高",
            "B. 拖尾衰减变快，频带利用率下降",
            "C. 拖尾衰减变快，频带利用率升高",
            "D. 拖尾衰减变慢，频带利用率下降"
          ],
          "answer": "B",
          "analysis": "滚降系数越大，滤波器过渡带越宽，脉冲拖尾以速率快速衰减，降低定时误差带来的影响，但系统占用带宽增加，频带利用率下降。",
          "analysisSource": "learning",
          "focusId": 38
        },
        {
          "id": "h6-15",
          "type": "single",
          "points": 3.0,
          "stem": "二进制等概率双极性基带信号，最佳判决门限电平为( )",
          "options": [
            "A. +A",
            "B. −A",
            "C. 0",
            "D. A/2"
          ],
          "answer": "C",
          "analysis": "双极性信号发送、且 0、1 等概率，最佳判决门限为 0，该门限不受信道增益变化影响。",
          "analysisSource": "learning",
          "focusId": 36
        },
        {
          "id": "h6-16",
          "type": "single",
          "points": 3.0,
          "stem": "二进制等概率单极性基带信号，最佳判决门限电平是( )",
          "options": [
            "A. 0",
            "B. A/2",
            "C. A",
            "D. 2A"
          ],
          "answer": "B",
          "analysis": "单极性信号电平为 0、A，0、1 等概率时最佳判决门限取两电平中点 A/2。",
          "analysisSource": "self",
          "focusId": 36
        },
        {
          "id": "h6-17",
          "type": "single",
          "points": 3.0,
          "stem": "在同等信号与噪声条件下，二进制基带系统抗噪声性能对比正确的是( )",
          "options": [
            "A. 单极性优于双极性",
            "B. 双极性优于单极性",
            "C. 两者抗噪性能完全一致",
            "D. 无法进行性能比较"
          ],
          "answer": "B",
          "analysis": "相同信噪比条件，双极性基带系统误码率更低，抗噪声性能优于单极性;双极性最佳门限不受信道增益波动影响。",
          "analysisSource": "learning",
          "focusId": 36
        },
        {
          "id": "h6-18",
          "type": "single",
          "points": 3.0,
          "stem": "眼图中，眼睛张开幅度最大的时刻代表( )",
          "options": [
            "A. 最佳抽样时刻",
            "B. 最佳判决门限电平",
            "C. 噪声容限",
            "D. 定时误差灵敏度"
          ],
          "answer": "A",
          "analysis": "眼图模型，眼睛张开最大的时刻为最佳抽样时刻;眼图水平中线位置对应最佳判决门限;斜边斜率反映定时误差灵敏度。",
          "analysisSource": "learning",
          "focusId": 39
        },
        {
          "id": "h6-19",
          "type": "single",
          "points": 3.0,
          "stem": "眼图的斜边斜率越大，说明( )",
          "options": [
            "A. 系统抗定时误差的能力越差",
            "B. 系统抗定时误差的能力越强",
            "C. 噪声容限数值越大",
            "D. 码间串扰程度越小"
          ],
          "answer": "A",
          "analysis": "眼图斜边斜率越大，抽样时刻发生微小偏移就会带来很大信号畸变，系统对于定时误差越敏感。",
          "analysisSource": "learning",
          "focusId": 39
        },
        {
          "id": "h6-20",
          "type": "single",
          "points": 3.0,
          "stem": "匹配滤波器的设计准则是( )",
          "options": [
            "A. 抽样时刻输出信噪比达到最大",
            "B. 彻底消除码间串扰",
            "C. 滤除掉信道全部噪声",
            "D. 压缩信号传输带宽"
          ],
          "answer": "A",
          "analysis": "匹配滤波器是最大输出信噪比准则下的最佳线性滤波器，目标是在指定抽样时刻，使输出信噪比取得最大值。",
          "analysisSource": "learning",
          "focusId": 39
        },
        {
          "id": "h6-21",
          "type": "judge",
          "points": 3.0,
          "stem": "基带传输只能在有线信道中进行，频带传输只能在无线信道中进行。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "基带传输和频带传输都可以使用有线或无线信道，区别在于是否先把基带信号搬移到高频载波；题目说法错误。",
          "analysisSource": "self",
          "focusId": 33
        },
        {
          "id": "h6-22",
          "type": "judge",
          "points": 3.0,
          "stem": "单极性不归零 NRZ 码功率谱中含有位定时离散谱分量。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "单极性不归零码脉宽等于码元周期，不存在位定时离散谱;只有单极性归零 RZ 码才有位定时离散分量。",
          "analysisSource": "learning",
          "focusId": 35
        },
        {
          "id": "h6-23",
          "type": "judge",
          "points": 3.0,
          "stem": "AMI 码主要缺点:当出现长串连续 0 码时，输出长时间为零电平，难以提取位定时信息。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "AMI 码遇到大量连续 0，输出持续零电平，缺少电平跳变，定时提取困难，HDB₃码就是针对该缺陷提出的改进方案。",
          "analysisSource": "learning",
          "focusId": 34
        },
        {
          "id": "h6-24",
          "type": "judge",
          "points": 3.0,
          "stem": "码间串扰是信道加性噪声作用产生的干扰。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "错",
          "analysis": "码间串扰来源于系统传输总特性不理想造成脉冲拖尾;加性噪声属于随机干扰，二者是两类完全不同的干扰。",
          "analysisSource": "learning",
          "focusId": 36
        },
        {
          "id": "h6-25",
          "type": "judge",
          "points": 3.0,
          "stem": "奈奎斯特第一准则既存在时域描述条件，也存在频域叠加等效条件。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "时域条件:抽样时刻除本码元点外其余点冲激响应为 0;频域条件:传输函数按平移叠加后结果为常数。",
          "analysisSource": "learning",
          "focusId": 37
        },
        {
          "id": "h6-26",
          "type": "judge",
          "points": 3.0,
          "stem": "眼图属于实验观测手段，可以定性评估码间串扰和噪声，不能直接定量计算误码率。",
          "options": [
            "A. 对",
            "B. 错"
          ],
          "answer": "对",
          "analysis": "眼图借助示波器观测接收波形，只能定性判断码间串扰、噪声强弱，不能直接得到精确误码率数值。",
          "analysisSource": "learning",
          "focusId": 39
        },
        {
          "id": "h6-27",
          "type": "multiple",
          "points": 3.0,
          "stem": "下面属于数字基带信号常用波形的是( )",
          "options": [
            "A. 单极性不归零 NRZ",
            "B. 单极性归零 RZ",
            "C. 双极性不归零 NRZ",
            "D. 曼彻斯特(双相码)"
          ],
          "answer": "ABCD",
          "analysis": "单极性 NRZ/RZ、双极性 NRZ、曼彻斯特双相码、差分波形、多电平波形均为本章介绍的基带信号波形。",
          "analysisSource": "learning",
          "focusId": 34
        },
        {
          "id": "h6-28",
          "type": "multiple",
          "points": 3.0,
          "stem": "能够造成基带传输系统判决出错的因素包含( )",
          "options": [
            "A. 码间串扰 ISI",
            "B. 信道加性高斯噪声",
            "C. 判决门限电平设置不合理",
            "D. 抽样定时时刻发生偏移"
          ],
          "answer": "ABCD",
          "analysis": "码间串扰、信道噪声、判决门限偏离最佳值、抽样定时偏移，都会提升错误判决发生的概率。",
          "analysisSource": "learning",
          "focusId": 36
        },
        {
          "id": "h6-29",
          "type": "multiple",
          "points": 3.0,
          "stem": "关于升余弦滚降传输特性，说法正确的有( )",
          "options": [
            "A. 滚降系数 α = 0，退化为理想低通传输特性",
            "B. 滚降系数越大，脉冲拖尾衰减速度越快",
            "C. 滚降系数越大，频带利用率越低",
            "D. 满足奈奎斯特第一准则，可实现无码间串扰传输"
          ],
          "answer": "ABCD",
          "analysis": "α = 0 时退化为理想低通；α 增大，拖尾以 1/t³ 快速衰减，但占用带宽增加、频带利用率下降；升余弦特性满足奈奎斯特第一准则。",
          "analysisSource": "self",
          "focusId": 38
        },
        {
          "id": "h6-30",
          "type": "multiple",
          "points": 3.0,
          "stem": "关于基带信号与基带传输，下列说法正确的是（ ）",
          "options": [
            "A. 基带信号必须经调制搬移到高频后才能传输，不经调制直接传输的方式不属于数字通信系统",
            "B. 数字基带信号是数字码元序列的脉冲电压或电流表现形式",
            "C. 数字基带信号的频谱从零频或很低频率开始，不经调制直接传输的方式称为基带传输"
          ],
          "answer": "BC",
          "analysis": "教材第141页6.1节原文：“数字码流所占据的频谱从零频或很低频率开始，称为数字基带信号”“基带信号可以不经滤波调制而直接传输，这种系统称为数字基带传输系统”；第142页6.2节：“数字基带信号是数字码元序列的脉冲电压或电流表现形式”。同页指出基带传输广泛应用于局域网、计算机通信、光纤通信等，A项错误。",
          "analysisSource": "learning",
          "focusId": 34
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
      "id": "comm-hw-7-2",
      "course": "comm",
      "courseName": "通信原理",
      "title": "第七章 数字频带传输系统作业-2",
      "source": "学习通 · 通信原理（高阶）· 待批阅作业",
      "meta": "7 题 · 50 分 · 现代调制与已提交作答",
      "note": "题干与已提交作答来自学习通待批阅作业；标准答案尚未公布，参考答案与解析为复习推导，仅作练习参考。",
      "questions": [
        {
          "id": "h7b-01",
          "type": "short",
          "points": 20.0,
          "stem": "设发送数字为101101，试分别画出 2ASK、2FSK、2PSK 及2DPSK 信号的波形示意图。(假设载波为正弦波（载波的调制初始时刻相位为0度），基带信号码元速率为1000Bd ；2ASK、2PSK和2DPSK载波频率均为1000Hz；2FSK信号“, 0”对应载频2000Hz，“1”对应载频1000Hz；2PSK，信号相比载波相位差0°代表“1”，180°代表“0”；对2DPSK信号，前后码元初相位差0°代表“0”，180°代表“1”，其参考相位为0度)",
          "options": [],
          "answer": "见解析",
          "analysis": "码元速率 1000 Baud，所以每码元宽 T_b = 1 ms；1000 Hz 载波在每码元内恰好画 1 个完整正弦周期，2000 Hz 则画 2 个周期，按此把 101101 分成六个等宽码元格：2ASK 中“1”画一个初相 0° 的完整正弦波、“0”画零电平，故六格依次为“有、无、有、有、无、有”；2FSK 中“1”用 1000 Hz、“0”用 2000 Hz，故六格内正弦周期数依次为 1、2、1、1、2、1，且幅度不变；2PSK 中“1”与载波同相、“0”反相，故各码元初相依次为 0、π、0、0、π、0，表现为第 1→2、2→3、4→5、5→6 码元处正弦倒相，第 3→4 码元处不倒相；2DPSK 以参考相位 0° 起算，“1”使初相较前一码元翻转 180°、“0”保持不变，故各码元初相依次为 π、π、0、π、π、0，即六格波形依次反相、反相、同相、反相、反相、同相，在码元边界处按这些相位关系画出连续分段正弦波即为所求示意图。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7b-02",
          "type": "multiple",
          "points": 5.0,
          "stem": "在正交幅度调制（QAM）中，信息同时载荷在载波的（ ）上。",
          "options": [
            "A. 频率",
            "B. 相位",
            "C. 幅度"
          ],
          "answer": "BC",
          "analysis": "QAM 同时利用载波的幅度和相位承载信息，因此选 BC。",
          "analysisSource": "self",
          "focusId": 45
        },
        {
          "id": "h7b-03",
          "type": "multiple",
          "points": 5.0,
          "stem": "关于 GMSK，描述正确的是( )",
          "options": [
            "A. 在 MSK 前增加高斯低通滤波器",
            "B. 高斯滤波器的 BT 值越小，带外辐射越小",
            "C. 高斯滤波会引入码间串扰",
            "D. GMSK 包络不再恒定"
          ],
          "answer": "ABC",
          "analysis": "GMSK 在 MSK 前加高斯低通滤波器；BT 越小频谱越集中、带外辐射越小，但滤波会引入码间串扰；其包络仍恒定，D 错。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h7b-04",
          "type": "multiple",
          "points": 5.0,
          "stem": "MSK 信号具备哪些特点( )",
          "options": [
            "A. 包络恒定",
            "B. 码元转换时刻相位连续",
            "C. 频移指数 h = 0.5",
            "D. 功率谱旁瓣衰减速度优于普通 2FSK"
          ],
          "answer": "ABCD",
          "analysis": "MSK 是恒包络、相位连续的调制，频移指数 h = 0.5，功率谱旁瓣衰减比普通 2FSK 快，ABCD 均正确。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h7b-05",
          "type": "multiple",
          "points": 5.0,
          "stem": "下面关于 QPSK 与 OQPSK 说法正确的有( )",
          "options": [
            "A. QPSK 会出现最大相位跳变 π",
            "B. OQPSK 相位最大跳变为 π/2",
            "C. OQPSK 通过 Q 支路延时消除跳变",
            "D. OQPSK 抗噪声性能优于 QPSK"
          ],
          "answer": "ABC",
          "analysis": "QPSK 最大相位跳变为 π；OQPSK 将 Q 支路延时半个码元，使最大跳变降为 π/2，但抗噪声性能与 QPSK 相同，D 错，选 ABC。",
          "analysisSource": "self",
          "focusId": 43
        },
        {
          "id": "h7b-06",
          "type": "multiple",
          "points": 5.0,
          "stem": "下面关于 2PSK 与 2DPSK 说法正确的有( )",
          "options": [
            "A. 2PSK 存在倒相位模糊问题",
            "B. 2DPSK 依靠相邻码元相位差携带信息，解决相位模糊",
            "C. 二者功率谱形状、信号带宽相同",
            "D. 差分相干 2DPSK 解调不需要本地相干载波"
          ],
          "answer": "ABCD",
          "analysis": "2PSK 可能出现倒 π 模糊；2DPSK 用相邻码元相位差携带信息，差分相干解调无需恢复本地载波；两者功率谱与带宽相同，ABCD 均正确。",
          "analysisSource": "self",
          "focusId": 42
        },
        {
          "id": "h7b-07",
          "type": "multiple",
          "points": 5.0,
          "stem": "关于 2ASK 系统，描述正确的有( )",
          "options": [
            "A. 信号带宽等于 2 倍码元速率",
            "B. 可以相干解调，也可以包络检波非相干解调",
            "C. 等概率条件下最佳判决门限为 a/2",
            "D. 非相干解调存在门限效应"
          ],
          "answer": "ABCD",
          "analysis": "2ASK 带宽约为 2R_B，可相干或包络检波解调；等概时最佳门限为 a/2，包络检波存在门限效应，ABCD 均正确。",
          "analysisSource": "self",
          "focusId": 42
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
