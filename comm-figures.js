/* Companion diagrams for the communication question bank. Only mounted after grading. */
(function () {
  "use strict";
  const refs = {
    x: ["西安电子科技大学 · 通信原理", "https://www.icourse163.org/course/XIDIAN-1449262162"],
    m: ["MIT 6.02 · 数字通信讲义", "https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/pages/readings/"],
    a: ["斯坦福 EE179 · 调幅与解调", "https://web.stanford.edu/class/ee179/lectures/notes06.pdf"],
    s: ["斯坦福 EE179 · 残留边带与正交调制", "https://web.stanford.edu/class/ee179/lectures/notes07.pdf"],
    f: ["斯坦福 EE179 · 角度调制", "https://web.stanford.edu/class/ee179/lectures/notes08.pdf"],
    r: ["MathWorks · 升余弦滤波", "https://www.mathworks.com/help/comm/ug/raised-cosine-filtering.html"],
    e: ["MathWorks · 眼图与星座图", "https://nl.mathworks.com/help/comm/ug/sinks.html"],
    o: ["MathWorks · OFDM 调制", "https://www.mathworks.com/help/comm/gs/ofdm-modulation-using-matlab.html"],
    p: ["MathWorks · 循环前缀与均衡", "https://www.mathworks.com/help/comm/gs/ofdm-and-equalization-with-prepended-cyclic-prefix.html"]
  };
  const notes = new Map();
  function add(ids, title, visual, rule, read, trap, ref = "x", start = 0) {
    for (const id of ids.split(" ")) notes.set(id, {title, visual, rule, read, trap, ref, start});
  }

  add("c01 c03 h1-08 h1-21", "再生判决怎样挡住小干扰", "regen",
    "抽样 → 比门限 → 重建电平", "上图的波形有起伏，但在每个圆点处仍落在门限的正确一侧。接收机据此重新生成下图的 0 和 1。",
    "干扰一旦把样值推过门限，接收机也会判错。抗干扰强不等于不会出错。", "m");
  add("c04 c06 h1-03 h1-27", "模拟与数字，先看取值", "levels",
    "模拟量连续取值，数字符号取值离散", "例如温度计的电压能经过任意中间值。下图的数字信号只有两种有效电平，也可以设计成四种或八种。",
    "时间上做了抽样，幅度仍可能连续。判断时看承载信息的参量。", "m");
  add("c05 c22 h1-09 h1-10 h1-23 h1-29", "能否同时说和听", [
    ["单工", "甲 → 乙", "广播"], ["半双工", "甲 → 乙，随后乙 → 甲", "对讲机"], ["全双工", "甲 ⇄ 乙，双方同时", "电话"]],
    "先看方向，再看是否同时", "对讲机按下发话键后对方只能听。松开后对方才能回话，所以双向传输也可能是半双工。",
    "“双方都能发送”只能排除单工，还要找“同时”这个条件。");
  add("c09 h1-01 h1-02 h1-26", "把一句话拆成三层", [
    ["信息", "明天不用到校", "含义"], ["消息", "“明天停课”的语音", "表达"], ["信号", "麦克风输出的电压", "物理量"]],
    "信息 → 消息 → 信号", "同一件事可以写出来，也可以说出来。换了表达形式，接收者获得的内容仍可以相同。",
    "题干问“有效内容”就找信息，问“通过信道传输的物理量”就找信号。");
  add("c08 c10 h1-05 h1-06 h7-05", "发端从消息到带通信号", [
    ["信源", "说话、图像、文字", "产生消息"], ["发送设备", "变换与调制", "适配信道"], ["信道", "电缆或无线传播", "传输"], ["接收设备", "解调与恢复", "交给信宿"]],
    "基带信号 × 载波 → 频谱搬移", "问整个发端的功能时选发送设备。题干已经给出基带信号、只问怎样搬到载频附近时，定位到调制器。",
    "信道负责承载传输，信宿是最后获得消息的人或设备。");
  add("h1-04", "电报里的点和划", [["S","·  ·  ·","三个点"],["O","━  ━  ━","三个划"],["S","·  ·  ·","三个点"]],
    "莫尔斯电码用长短脉冲组合表示字符", "熟悉的 SOS 就由上面三组符号组成。题干中的电报和点划编码都指向莫尔斯。",
    "贝尔常与电话对应，香农常与信息论对应。");
  add("h1-11 h1-30", "同样四位数据怎么走线", "serial",
    "串行按时间排，并行按线路排", "假设每条线每拍送一位。串行一条线用四拍，并行四条线可用一拍送完。", "实际长距离传输还要考虑多条线的到达时间差。");
  add("h1-07 h1-28 h9-01 h9-02", "两种编码为什么方向相反", [
    ["信源编码","去掉多余表示","压缩"], ["信道编码","添加有规律的校验位","保护"], ["分组码","4 位信息 + 3 位监督","7 位码长"]],
    "n = k + r　　码率 = k / n", "以 (7,4) 码为例，每 7 位中 4 位是信息位，另 3 位建立检验关系。接收机利用这些关系发现或纠正错误。",
    "信源编码减少冗余，信道编码有意引入冗余。", "m");
  add("h1-12 h1-13 h1-14 h1-31 h1-32", "发生概率减半，多带 1 比特", "info",
    "I = −log₂ P　　等概时 I = log₂ M", "若有 4 种等可能结果，每种概率是 1/4。用两个是非问题便能确定结果，所以是 2 bit。",
    "必然事件的概率为 1，信息量是 0。以 2 为底，单位才是 bit。", "m");
  add("h1-15 h1-24", "熵是所有结果的加权平均", "entropy",
    "H = Σ pᵢ log₂(1/pᵢ)", "二元信源总出同一结果时没有悬念。两种结果各占一半时最难猜，每个符号平均携带 1 bit。", "单个罕见事件的信息量可以很大，平均时还要乘以它出现的概率。", "m");
  add("c11 c13 c14 c21 h1-16 h1-19 h1-25 h1-33 h7-06 h8-06", "分清传得多和传得准", [
    ["指标","有效性","可靠性"], ["模拟","占用带宽","输出信噪比"], ["数字","速率、频带利用率","误码率、误信率"]],
    "比特频带利用率 = R_b / B", "同样占用 1 kHz，甲传 2 kbit/s，乙传 4 kbit/s，乙的频带利用率高。谁更可靠还得比较错误比例。",
    "数字化常增加带宽需求。看到“信噪比”和“误码率”先想可靠性。");
  add("c18 h1-35", "一次判错可能错几位", [["发送","00","一个码元"],["接收","11","一个码元"],["统计","错 1 个码元","错 2 个比特"]],
    "二进制时，1 个码元对应 1 bit", "图中用四进制反推。一次码元判错可能连错两位，也可能只错一位。换到二进制就只有一位可错。",
    "误码率与误信率的分母分别是总码元数与总比特数，注意题目采用的术语。");
  add("c15 c17 h1-17 h1-18 h1-20 h1-34 h6-08", "一秒送几格，每格装几位", "baud",
    "R_B = 1/T　　R_b = R_B log₂ M", "等概独立的八进制码元每个装 3 bit。1200 Baud 表示每秒送 1200 个码元，故比特率为 1200 × 3 = 3600 bit/s。",
    "T 相同则波特率不变。进制改变的是每个码元能表示的比特数。", "m", 2);
  add("c07 c16 h7-12", "乘在信号上，还是额外叠上去", [
    ["输入","x = 4","原信号"],["衰落","0.5 × 4 = 2","乘性"],["噪声","2 + 0.3 = 2.3","加性"]],
    "y(t) = k(t) x(t) + n(t)", "把输入设成 0。此时乘性项随信号一起消失，但热噪声仍会出现在输出端。", "题目若问随机乘性因子，选 k(t)。噪声 n(t) 是单独相加的一项。");
  add("c02 c20", "双边噪声功率要把两块面积相加", "noise",
    "N = 2 × B × (N₀/2) = N₀B", "实带通信号在正负频率各占一段，每段宽 B、高 N₀/2。积分就是两块矩形的总面积。",
    "白描述功率谱平坦，高斯描述幅度分布。若题给单边谱密度 N₀，只算正频率。", "m");
  add("c12 c19", "带宽增加时容量为什么会趋于上限", "capacity",
    "C = B log₂(1 + S/N)", "固定信号功率 S 和噪声谱密度 N₀ 时，N = N₀B。带宽翻倍也会引入两倍噪声，所以曲线越往右越平。",
    "固定 S/N 是另一种条件。代入公式前把 dB 换成线性比值，例如 10 dB 对应 10。");
  add("h1-22 h4-25 h4-35 h8-09", "多路用户共用信道", "fdm",
    "频分占不同频带，时分占不同时隙", "图中两路信号可同时传送。中间空出的保护带让滤波器有空间从通过变为截止，从而减轻邻道串扰。",
    "按时间轮流发送是 TDM。OFDM 依靠正交性允许相邻子载波的频谱重叠。");

  add("h4-01 h4-03 h4-05 h4-10 h4-21 h4-22 h4-26", "搬到载频两侧，数一数边带", "side",
    "AM、DSB 占 2f_H，SSB 占 f_H", "若基带从 0 到 3 kHz，搬到 100 kHz 后，左右两侧各宽 3 kHz。DSB 抑制载波，功率都落在边带上，带宽仍为 6 kHz。", "调制的作用是搬移频谱、适配信道和便于复用。去掉中间的载波线不会自动节省一半带宽。", "a");
  add("h4-02 h4-06 h4-27", "包络检波怕什么", "am",
    "常规 AM 的不失真条件为 A₀ + m(t) ≥ 0", "橙线是带符号的幅度，绿线是检波器看到的上包络。幅度穿过零点后，负值被翻到上方，原来的波形就被折叠了。",
    "DSB-SC 没有直流偏置，通常应相干解调。", "a");
  add("h4-04", "满调幅的能量分到哪里", "power",
    "单音 AM 效率 η = μ² / (2 + μ²)", "取调制度 μ = 1。把总功率分成 6 份，载波占 4 份，两个边带各占 1 份。有效的边带功率只占 2/6。",
    "100% 描述调制度。效率还要除以包含载波的总功率。", "a");
  add("h4-07 h4-08", "单音检验上边带的正负号", [
    ["原信号","cos ωₘt","正频率"],["正交支路","sin ωₘt","移相 −π/2"],["两项相减","cos[(ω_c + ωₘ)t]","上边带"],["两项相加","cos[(ω_c − ωₘ)t]","下边带"]],
    "cos(a + b) = cos a cos b − sin a sin b", "把基带取成一个余弦。按通常的希尔伯特变换约定，正交支路得到正弦。想让频率相加，就要让两项相减。",
    "正频率移 −90°，负频率移 +90°，写公式前看清约定。", "s");
  add("h4-09 h4-28", "残留边带的过渡区要互补", "vsb",
    "H(f_c + f) + H(f_c − f) = 常数", "相干解调后，载频两侧对应的频率分量会叠加。一侧通过 0.75，另一侧通过 0.25，合起来仍是 1。",
    "允许有限过渡带，滤波器不必在载频处垂直截止。", "s");
  add("h4-11 h4-29", "相干解调把频谱搬回来", [
    ["输入","m(t) cos ω_ct","已调波"],["相乘","乘 2cos(ω_ct + φ)","本地载波"],["低通","m(t) cos φ","基带"]],
    "同频时，DSB 解调输出随 cos φ 缩放", "相乘会得到差频项和高频项。低通滤掉高频后，若相差 90°，有用输出就变成 0。",
    "相干解调可用于 AM、DSB、SSB 和 VSB。包络检波对波形有额外要求。", "a");
  add("h4-12 h4-13", "解调增益要对照输入信噪比", [
    ["相干解调","输入信噪比","输出信噪比"],["DSB","10","20"],["SSB","10","10"]],
    "G = 输出信噪比 / 输入信噪比", "题库采用解调器前带通噪声的口径。DSB 两边带承载同一信息，G 为 2，SSB 只有一个边带，G 为 1。",
    "同样信号功率和噪声谱密度下，DSB 输入噪声带宽也较大。不能只看 G 就断定最终输出更好。");
  add("h4-14 h4-30", "门限效应看曲线的拐点", "knee",
    "输入信噪比低于门限，输出质量急剧恶化", "从右往左读曲线。强信号区输出随输入平缓下降，靠近拐点时包络受噪声支配，输出信噪比迅速变差。",
    "这里的门限是接收质量发生突变的区域，与数字判决时比较的电平不同。");
  add("h4-15 h4-16 h4-17 h4-23 h4-31 h4-32", "调频看疏密，调相看相位偏移", "fm",
    "β = Δf / fₘ　　B ≈ 2(Δf + fₘ)", "对单音 FM，频偏 5 kHz、调制频率 1 kHz 时，β = 5，卡森近似带宽为 12 kHz。PM 的相位偏移与输入成正比，FM 的瞬时频偏与输入成正比。",
    "两者都可保持恒包络。只看一条已调波、没有调制信号作参照，通常难以区分。", "f");
  add("h4-18 h4-33", "两条调频路线", [
    ["直接法","信号控制振荡器","VCO"],["间接法 ①","积分后调相","窄带 FM"],["间接法 ②","倍频扩大频偏","宽带 FM"]],
    "瞬时频率等于相位变化率除以 2π", "先积分再调相，求瞬时频率时再求导，恰好恢复原信号。阿姆斯特朗法利用的就是这对运算。",
    "VCO 直接调频便于获得大频偏，中心频率稳定度需要另行保证。", "f");
  add("h4-19 h4-20 h4-24 h4-34", "鉴频后为何更怕高频噪声", "emphasis",
    "鉴频输出噪声功率谱随 f² 增长", "高信噪比下，鉴频近似对相位求导。频率翻倍，噪声功率谱约为原来的 4 倍。发端预先提升高频，接收端再衰减高频。",
    "接收端限幅先消除幅度起伏，再鉴频。去加重同时压低传输中引入的高频噪声。", "f");

  add("h6-01 h6-02 h6-10 h6-11 h6-24 h6-25", "有拖尾，为什么仍能判对", "nyquist",
    "h(0) = 1，h(kT) = 0（k 为非零整数）", "看中央的本码元，再沿虚线找相邻抽样点。拖尾可以伸进相邻时隙，只要抽样时刻恰好过零就不会影响邻居。频域对应平移后的频谱叠加为常数。", "码间串扰来自其他码元的残留贡献。即使没有加性噪声，抽样偏移也可能引起串扰。", "m");
  add("h6-03 h6-04 h6-06 h6-07 h6-09 h6-22 h6-23 h6-27", "同一串比特，换一种码型", "code",
    "看电平、位中点和连续的 0", "单极性 NRZ 的 1 保持整拍，RZ 的 1 在一拍结束前回零。曼彻斯特码每位中间必有跳变，方便提取定时，但通常需要更宽的频带。",
    "等概双极性 NRZ 的均值为零。单极性 NRZ 有直流谱线，常用半占空单极性 RZ 还有位定时谱线。", "m");
  add("h6-05 h6-21 h6-30", "从脉冲到判决", [
    ["发端","把码元变成电脉冲","成形"],["信道","传递脉冲","可能展宽"],["收端","滤波后抽样","判决"]],
    "基带直接传脉冲，频带传输先调制", "数字基带的频谱从低频附近开始。若信道允许直接传这样的频率成分，系统就可以省去载波调制和解调。",
    "有线或无线描述传输介质，基带或频带描述频谱位置。");
  add("h6-12 h6-13 h6-14 h6-29", "滚降系数怎样换来更短的拖尾", "roll",
    "B = (1 + α) R_B / 2　　η = 2 / (1 + α)", "固定码元速率时，增大 α 会让频域边缘变缓，时域远处的拖尾衰减更快，但需要更大的带宽。",
    "这里的利用率单位为 Baud/Hz。换算为 bit/(s·Hz) 时，还需乘每码元的比特数。", "r");
  add("h6-15 h6-16 h6-17 h6-28 h7-15 h7-18", "两个电平，门限放哪儿", "threshold",
    "等概、同方差高斯噪声时，门限取两均值中点", "双极性信号在 −A 与 +A 之间判决，门限为 0。单极性信号在 0 和 A 之间判决，门限为 A/2。",
    "先看两端电平，再求平均。先验概率、噪声方差或误判代价变化时，最优门限也可能改变。", "m");
  add("h6-18 h6-19 h6-26", "眼睛张开最大时抽样", "eye",
    "竖向开口看抗噪余量，横向开口看定时余量", "将许多段接收波形按相同的码元时钟叠起来。中间上下两束离得最远，判 0 和 1 最稳。斜边越陡，同样的时间偏移造成的幅度误差越大。",
    "眼图可以直观看出畸变和噪声。只凭一幅示意图不能直接读出精确误码率。", "e");
  add("h6-20", "把已知波形反过来匹配", "match",
    "实信号的匹配滤波器 h(t) = K s(T − t)", "看发射波形左右翻转后得到的形状。接收机利用整个脉冲的能量，使目标抽样时刻的输出信噪比在白噪声下最大。", "准则针对指定抽样时刻，不要求每个时刻的波形都无失真。");
  add("h7-01 h7-04 h7-14 h7-16 h7-17 h7b-07", "同样的 1 和 0，载波改了什么", "keying",
    "ASK 改幅度，FSK 改频率，PSK 改相位", "固定码元速率，先找每格内有没有波，再数周期，最后比较相位。常见矩形脉冲下 2FSK 需要额外容纳两个载频的间隔。",
    "通断键控可用包络检波。相位反转不改变包络，所以同样的方法不能区分 2PSK 的两个状态。", "m");
  add("h7-02 h7-07 h7-19 h7-20 h7-21 h7b-06", "比较相邻相位就能消掉共同翻转", "diff",
    "按“1 变、0 不变”的差分约定", "第一个相位作为参考，后面依次比较相邻两格。即使每格都多了 180°，相邻两格的相位差仍相同。",
    "2PSK 看绝对相位，2DPSK 看相位变化。差分检测要用前一个码元作参照。");
  add("h7-03 h7-08 h7-09 h7-10 h7-11 h7-23 h7-24 h7-25 h7b-02 h8-01 h8-07 h8-08 h8-11", "星座图上一点代表一个符号", "constellation",
    "M 个等概状态，每个符号携带 log₂ M bit", "横轴 I、纵轴 Q。点到原点的距离表示幅度，方向表示相位。比较 4PSK、16PSK 和 16QAM，注意点数与半径的变化。",
    "点越靠近，噪声越可能把接收点推过判决边界。比较抗噪性能时要固定平均能量和噪声条件。", "e");
  add("h7-13", "两条支路分别找两个频率", [
    ["支路 1","取出 f₁ 附近的分量","输出 0.8"],["支路 2","取出 f₂ 附近的分量","输出 0.2"],["比较","0.8 > 0.2","判为 f₁"]],
    "2FSK 的两路接收机比较两路输出", "每路先选频，再相干检测或包络检波。哪个输出更大，就判为对应频率携带的符号。",
    "两路比较时无须给其中一路单独指定固定的幅度门限。");
  add("h7-22", "达到同一误码率要付出多少信噪比", [
    ["2ASK","████","4 份"],["2FSK","██","2 份"],["2PSK","█","1 份"]],
    "本题的相干接收模型下，所需 r 之比为 4∶2∶1", "图中条越短，表示达到同一误码率所需的输入信噪比越小，所以在题设条件下 2PSK 最省。",
    "先看题目固定的是误码率还是信噪比。比值沿用本题对输入信噪比的定义。");
  add("h7b-03 h7b-04", "MSK 前面加一层平滑", "msk",
    "MSK 保持相位连续，调制指数 h = 1/2", "GMSK 在调制前加入高斯低通滤波器。频率切换变得平滑，频谱更集中，载波仍保持恒包络。",
    "BT 越小，脉冲在时间上延展越明显，码间串扰可能加重。");
  add("h7b-05", "错开半个码元，避开对角跳变", "oq",
    "OQPSK 的两路变化相差 Tₛ / 2", "普通 QPSK 两路可同时翻转，从一个点直接跳到对角点。错开 I、Q 后，每次只有一路改变，先到邻点再转向。",
    "最大相位跳变从 180° 降到 90°，每个符号仍表示两位。");

  add("h8-02 h8-10", "循环前缀从哪里来", "cp",
    "复制本符号尾部，放到本符号前面", "图中把最后两格 C、D 复制到开头。多径带来的上一符号尾巴落在保护区内，接收机丢掉前缀后再取有效段。", "前缀长度应覆盖信道的最大有效超额时延。太短挡不住干扰，太长则降低有效传输比例。", "p");
  add("h8-03 h8-04 h8-05 h8-12 h8-13", "子载波的频谱能重叠吗", "ofdm",
    "子载波间隔 Δf = 1/Tᵤ", "三个子载波的峰恰好对着其余子载波的零点。发端用 IFFT 合成时域波，接收端用 FFT 分开各路。Tᵤ 是去掉保护间隔后的有效符号时长。",
    "多路波峰可能同时叠加，使峰均功率比升高。频偏也会破坏正交性。", "o");
  add("h9-03", "最小码距为 5，能检几位、纠几位", "distance",
    "最多检 dₘᵢₙ − 1 位，或纠 ⌊(dₘᵢₙ − 1)/2⌋ 位", "以两个相距 5 位的合法码字为例。翻 1 到 4 位都到不了另一个合法码字。翻 2 位仍离原码字更近，翻 3 位就可能判到对面。",
    "分别计算最大检错和最大纠错能力，不可把两项同时用满。", "m");
  add("h9-04 h9-06", "偶校验为什么漏掉两位错", [
    ["发出","1 0 1 0","两个 1，合法"],["翻一位","0 0 1 0","奇数，报警"],["翻两位","0 1 1 0","偶数，漏检"]],
    "单个奇偶校验位的最小码距为 2", "任意一位翻转都会改变奇偶性。两位一起翻又恢复了原来的奇偶性，所以不能保证发现偶数位错误。", "同一报警结果可由许多不同位置的错误触发，无法据此定位错位。", "m");
  add("h9-05", "发现错误之后怎么办", [
    ["检错重发","请发送端再发一次","要反馈"],["前向纠错","利用冗余就地纠正","可单向"],["检错删除","丢掉有错的信息","不保留"],["反馈校验","把收到的信息送回核对","要反馈"]],
    "看谁来判断，是否需要回传", "检错重发由接收端发现错误并请求重传。反馈校验让发送端比较回来的信息与原信息。", "前向纠错依靠编码冗余，不必等待发送方重发。");

  const presets = {
    "h4-03":0,"h4-05":1,"h4-10":2,"h4-22":2,"h4-27":1,"h4-06":2,
    "h6-03":1,"h6-06":1,"h6-07":2,"h6-09":3,"h6-23":4,
    "h6-13":2,"h6-14":1,"h6-29":1,"h6-16":1,"h7-15":1,
    "h7-01":1,"h7-04":1,"h7-16":1,"h7-17":2,
    "h7-03":1,"h7-08":3,"h7-11":2,"h7-23":3,"h7-25":2,"h7b-02":2,
    "h8-01":3,"h8-08":2,"h8-11":2
  };
  const modes = {
    baud:["二进制","四进制","八进制","十六进制"], side:["AM","DSB-SC","SSB"],
    am:["正常调幅","过调幅","抑制载波"], code:["NRZ","RZ","双极 NRZ","曼彻斯特","AMI"],
    roll:["α = 0","α = 0.5","α = 1"], threshold:["双极性","单极性"],
    keying:["2ASK","2FSK","2PSK"], constellation:["4PSK","16PSK","16QAM","8ASK"],
    eye:["正常抽样","定时偏移"], diff:["原始相位","整体翻转"], nyquist:["准时抽样","晚 0.2T"],
    cp:["有前缀","无前缀"]
  };

  function draw(canvas, kind, mode) {
    const c = canvas.getContext("2d");
    const ink = "#203e46", teal = "#087863", blue = "#3168ae", hot = "#bd5022", pale = "#b7cfcf";
    const pi = Math.PI, {sin,cos,abs,log2} = Math;
    c.setTransform(3,0,0,3,0,0);
    c.clearRect(0,0,360,194);
    c.lineJoin = "round";
    function line(x,y,X,Y,color=pale,w=1,dash=false) {
      c.beginPath(); c.strokeStyle=color; c.lineWidth=w; c.setLineDash(dash?[4,4]:[]);
      c.moveTo(x,y); c.lineTo(X,Y); c.stroke();
    }
    function txt(x,y,s,color=ink,size=14) {
      c.textAlign="center"; c.textBaseline="middle"; c.fillStyle=color;
      c.font="600 "+size+"px system-ui, sans-serif"; c.fillText(s,x,y);
    }
    function dot(x,y,color=hot,r=4) {
      c.beginPath(); c.fillStyle=color; c.arc(x,y,r,0,2*pi); c.fill();
    }
    function box(x,y,w,h,color="#dbefe9") {
      c.fillStyle=color; c.fillRect(x,y,w,h);
    }
    function curve(fn,col=teal,x=22,X=338,w=2,dash=false) {
      c.beginPath(); c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash?[4,3]:[]);
      for(let i=0;i<=950;i++) c.lineTo(x+(X-x)*i/950,fn(i/950));
      c.stroke();
    }
    function axis(y=151) {line(24,27,24,y);line(24,y,338,y);}
    function pulses(a,y,amp,step=52,left=24) {
      const v=i=>y-amp*a[i];
      a.forEach((_,i)=>{
        const x=left+step*i;
        if(i) line(x,v(i-1),x,v(i),teal,2.4);
        line(x,v(i),x+step,v(i),teal,2.4);
      });
    }
    const bits=[1,0,0,0,1,1];
    const sinc=x=>abs(x)<1e-6?1:sin(pi*x)/(pi*x);
    function grid() {
      bits.forEach((bit,i)=>txt(50+52*i,19,bit));
      for(let i=0;i<=6;i++) line(24+i*52,35,24+i*52,162,pale,1,true);
    }
    const m=mode;
    switch(kind) {
      case "regen":
        grid();line(24,70,336,70,hot,1,true);
        curve(t=>92-bits[Math.min(5,Math.floor(6*t))]*42+7*sin(126*t)+4*cos(75*t),blue,24,336,1.7);
        bits.forEach((b,i)=>dot(50+52*i,92-42*b+7*sin(126*(i+.5)/6)+4*cos(75*(i+.5)/6)));
        pulses(bits,160,32);txt(180,180,"橙点抽样　·　绿色为再生结果",teal);break;
      case "levels":
        txt(180,17,"连续幅度");curve(t=>57-22*sin(4*pi*t)-6*sin(10*pi*t));
        line(22,95,338,95);pulses([1,1,0,0,1,0],154,40);txt(180,180,"离散电平  0 / 1");break;
      case "serial":
        txt(70,19,"串行 · 一条线");txt(245,19,"并行 · 四条线");line(148,10,148,180);
        [1,0,1,1].forEach((b,i)=>{box(10+32*i,77,29,32);txt(24+32*i,93,b);
          line(168,48+36*i,328,48+36*i);box(218,34+36*i,56,28);txt(246,48+36*i,b);});
        txt(73,130,"时间 →",teal);break;
      case "info":
        axis();[1,.5,.25,.125].forEach((p,i)=>{const x=67+73*i;box(x-19,151-i*33,38,i*33);txt(x,138-i*33,i+" bit",teal);txt(x,173,["1","1/2","1/4","1/8"][i]);});
        txt(181,16,"事件概率与信息量");break;
      case "entropy":
        axis();curve(t=>151+107*(t*log2(t||1)+(1-t)*log2(1-t||1)),teal,24,338);
        dot(181,44);txt(181,20,"最大熵 1 bit",hot);txt(26,173,"0");txt(181,173,"p = 0.5");txt(336,173,"1");break;
      case "baud":
        txt(180,22,"每秒 1200 个码元");for(let i=0;i<4;i++){
          box(16+i*83,51,78,56,i%2?"#e3ebfb":"#dbefe9");
          txt(55+i*83,79,(i%(2**(m+1))).toString(2).padStart(m+1,"0"),teal,19);
        }
        txt(180,133,"每格 "+(m+1)+" bit");txt(180,169,"1200 × "+(m+1)+" = "+1200*(m+1)+" bit/s",hot,17);break;
      case "noise":
        line(180,19,180,148);line(15,148,345,148);[45,228].forEach(x=>{
          box(x,66,87,82);line(x,66,x+87,66,teal,2);txt(x+44,105,"N₀/2 × B",teal);
          txt(x+44,49,"宽 B");});
        txt(89,171,"−f_c");txt(180,171,"0");txt(271,171,"+f_c");break;
      case "capacity":
        axis();line(24,40,338,40,hot,1.5,true);txt(180,19,"上限  S / (N₀ ln 2)",hot);
        curve(t=>151-(t?111*9*t*Math.log(1+1/(9*t)):0),teal,24,338);
        txt(190,127,"固定 S 和 N₀",teal);txt(180,174,"信道带宽 B →");break;
      case "fdm":
        box(151,30,58,121,"#fff0dc");line(18,151,342,151);
        [21,209].forEach((x,i)=>{line(x,151,x+30,63,teal,2);line(x+30,63,x+100,63,teal,2);line(x+100,63,x+130,151,teal,2);txt(x+65,101,"第 "+(i+1)+" 路");});
        txt(180,17,"保护带",hot);txt(180,175,"频率 →");break;
      case "side":
        line(19,145,341,145);line(180,32,180,145,pale,1,true);
        for(const d of (m===2?[1]:[-1,1])){
          for(let i=0;i<126;i++)box(180+d*i,145-84*(1-i/126),1.1,84*(1-i/126),d===1?"#d1eee5":"#dce6f8");
          line(180,61,180+d*126,145,d===1?teal:blue,2);
          txt(180+d*82,73,d===1?"上边带":"下边带");
        }
        if(!m){line(180,145,180,32,hot,2.6);dot(180,32,hot,3);}
        [97,100,103].forEach((v,i)=>txt(54+126*i,165,v+" kHz"));
        txt(180,14,["带载波 · 6 kHz","无载波 · 6 kHz","仅上边带 · 3 kHz"][m],hot);break;
      case "am": {
        const v=t=>(m===2?0:30)+[21,44,54][m]*cos(4*pi*t);
        line(21,98,339,98);curve(t=>98-v(t)*cos(76*pi*t),blue,22,338,1.1);
        curve(t=>98-abs(v(t)),teal,22,338,3);curve(t=>98-v(t),hot,22,338,1.7,true);
        txt(180,182,["包络保持原形","过零处发生折叠","负半周被翻到上方"][m],hot);break;
      }
      case "power":
        txt(180,32,"单音满调幅 · 总功率");box(24,62,312,55,"#dbe8fc");box(76,62,208,55);
        txt(50,90,"1/6",blue);txt(180,90,"载波  4/6",teal,17);txt(310,90,"1/6",blue);
        txt(180,151,"两个边带共占 1/3",hot,16);break;
      case "vsb":
        axis();curve(t=>52+99*t,teal,24,338);curve(t=>151-99*t,blue,24,338);
        line(24,52,338,52,hot,1.4,true);txt(180,24,"两侧之和保持为 1",hot);
        dot(102.5,76.75,teal);dot(102.5,126.25,blue);txt(68,89,"0.75",teal);txt(68,114,"0.25",blue);
        txt(180,175,"过渡区内的频移 →");break;
      case "knee":
        axis();curve(t=>147-60*t-57/(1+Math.exp(-27*(t-.43))),teal,24,338);
        line(159,55,159,151,hot,1,true);txt(103,44,"门限区",hot);
        txt(180,174,"输入信噪比 →");txt(91,18,"输出信噪比");break;
      case "fm":
        curve(t=>44-22*cos(4*pi*t),hot);curve(t=>123-42*sin(38*pi*t+6*sin(4*pi*t)),teal,22,338,1.6);
        txt(180,12,"调制信号");txt(180,181,"调频波 · 上方越高，下方周期越密");break;
      case "emphasis":
        axis();curve(t=>151-109*t*t,teal,24,338);[.4,.8].forEach((t,i)=>{
          dot(24+314*t,151-109*t*t);txt(24+314*t,131-109*t*t,i?"4 倍":"1 倍",hot);txt(24+314*t,174,i?"2f":"f");
        });txt(180,18,"鉴频输出噪声功率谱");break;

      case "nyquist": {
        line(12,124,348,124);curve(t=>124-85*sinc(t*6-3),teal,12,348);
        for(let i=-2;i<=2;i++){
          const t=i+0.2*m,x=180+56*t;
          line(x,28,x,152,pale,1,true);dot(x,124-85*sinc(t));txt(x,165,["−2T","−T","0","T","2T"][i+2]);
        }
        txt(180,14,m?"晚 0.2T · 邻点不再为零":"准时 · 只在中央取 1",hot);break;
      }
      case "code": {
        grid();line(16,100,344,100,pale);
        let sign=-1;
        const wave=bits.flatMap(b=>{
          if(m===1)return [b,0];
          if(m===2)return [2*b-1,2*b-1];
          if(m===3)return [2*b-1,1-2*b];
          if(m===4){if(b) sign=-sign;return [b*sign,b*sign];}
          return [b,b];
        });
        pulses(wave,100,42,26);txt(180,179,["1 持续一整拍","1 在半拍时回零","0 对应负电平","每位中点都有跳变","相邻的 1 交替正负，连 0 无跳变"][m],teal,13);break;
      }
      case "roll": {
        const a=m/2,lo=(1-a)/2,hi=(1+a)/2;
        axis();curve(t=>t<=lo?49:t>=hi?151:100-51*cos(pi*(t-lo)/a),teal,24,338);
        const x=24+314*hi;line(x,28,x,151,hot,1.5,true);
        txt(188,17,"每秒 1000 码元 · 带宽 "+1000*hi+" Hz",hot);
        txt(24,172,"0");txt(181,172,"500");txt(315,172,"1000 Hz");break;
      }
      case "threshold":
        axis();
        [99,261].forEach((x,i)=>{
          curve(t=>151-103*Math.exp(-(((24+t*314-x)/46)**2)),i?teal:blue,24,338);
          txt(x,173,i?"+A":m?"0":"−A");
        });
        line(180,33,180,151,hot,1.7,true);txt(180,15,"判决门限  "+(m?"A/2":"0"),hot);
        txt(89,27,"判 0",blue);txt(269,27,"判 1",teal);break;
      case "eye": {
        for(let i=0;i<8;i++){
          for(const s of [-1,1]){
            curve(t=>96+s*(51+3*sin(i+17*t))*Math.tanh(2.3*sin(2*pi*(t-.25)+.09*cos(i))),"#4f9b8b",16,344,1);
            curve(t=>96+s*(50+3*cos(17*t+i)),"#80b2bf",16,344,1);
          }
        }
        const x=m?248:180;
        line(x,27,x,164,hot,1.6,true);txt(x,14,m?"靠近交叉点":"最佳抽样",hot);
        const d=51*Math.tanh(2.3*sin(2*pi*((x-16)/328-.25)));
        dot(x,96-d);dot(x,96+d);txt(180,179,m?"眼高缩小，判决余量下降":"开口最大，判决余量充足");break;
      }
      case "match":
        [46,142].forEach((y,i)=>{
          line(30,y+19,330,y+19);
          pulses(i?[3,2,1,0]:[0,1,2,3],y+19,12,64,52);
          txt(180,y-30,i?"时间翻转后的 h(t)":"原始脉冲 s(t)");
        });break;
      case "keying":
        grid();line(24,98,336,98);
        curve(t=>{
          const b=bits[Math.min(5,Math.floor(t*6))];
          const wave=cos(2*pi*t*6*(m===1?1+b:2));
          return 98-41*wave*(m===0?b:m===1?1:2*b-1);
        },teal,24,336,1.75);txt(180,176,["看载波有无","比较每格内的周期数","比较相邻格起点的正负"][m]);break;
      case "diff":
        txt(180,21,"参考相位与后面四个码元");[0,1,1,0,0].forEach((v,i)=>{
          const x=44+68*i;
          box(x-29,42,58,51,(v^m)?"#dce6f8":"#d1eee5");
          txt(x,68,(v^m)?"180°":"0°");
          if(i)txt(x-34,122,i%2?"变 1":"同 0",i%2?hot:teal);
        });
        txt(180,165,"还原比特  1 0 1 0",ink,16);break;
      case "constellation": {
        line(36,91,324,91);line(180,12,180,165);txt(335,91,"I");txt(200,13,"Q");
        if(m===2) for(let i=-3;i<=3;i+=2)for(let j=-3;j<=3;j+=2)dot(180+20*i,91+20*j,teal,5);
        else if(m===3)for(let i=-7;i<=7;i+=2)dot(180+17*i,91,teal,5);
        else {
          const n=m?16:4;
          c.beginPath();c.setLineDash([3,4]);c.strokeStyle=pale;c.arc(180,91,64,0,2*pi);c.stroke();
          for(let i=0;i<n;i++){
            const t=2*pi*(i+.5)/n;
            if(!i)line(180,91,180+64*cos(t),91-64*sin(t),hot,1.6);
            dot(180+64*cos(t),91-64*sin(t),i?teal:hot,4.5);
          }
        }
        txt(180,179,["4 个相位 · 2 bit","16 个相位 · 4 bit","4 × 4 个点 · 4 bit","8 个电平 · 3 bit"][m]);break;
      }
      case "msk":
        txt(180,18,"频率偏移随时间的变化");line(20,90,340,90);
        curve(t=>90-41*Math.sign(cos(4*pi*t)),blue,22,338,1.6,true);
        curve(t=>90-41*Math.tanh(1.9*cos(4*pi*t)),teal);
        txt(105,165,"MSK · 虚线",blue);txt(254,165,"GMSK · 实线",teal);break;
      case "oq":
        [91,269].forEach((x,i)=>{
          line(x-70,92,x+70,92);line(x,24,x,161);
          for(const dx of [-44,44])for(const dy of [-44,44])dot(x+dx,92+dy,teal,5);
          if(i){line(x-44,48,x+44,48,hot,3);line(x+44,48,x+44,136,hot,3);}
          else line(x-44,48,x+44,136,hot,3);
          txt(x,176,i?"OQPSK · 两次 90°":"QPSK · 一次 180°",ink,13);
        });break;
      case "cp":
        ["C","D","A","B","C","D"].forEach((v,i)=>{
          const x=18+54*i;box(x,55,51,45,i<2?(m?"#ffead3":"#dfe9fa"):"#d7f0e7");
          txt(x+25,77,i<2&&m?"…":v);
        });
        txt(71,31,m?"前一符号":"循环前缀",blue);txt(233,31,"有效符号",teal);
        const edge=m?183:124;
        line(20,119,edge,119,hot,4);line(125,43,125,136,ink,1,true);
        txt(180,155,m?"上一符号的拖尾进入有效段":"上一符号的拖尾留在保护区",hot);break;
      case "ofdm":
        line(15,147,345,147);
        [-1,0,1].forEach((n,i)=>{
          const x=180+n*72,color=[blue,hot,teal][i];
          line(x,35,x,147,pale,1,true);
          curve(t=>147-98*abs(sinc((15+t*330-x)/72)),color,15,345,1.9);
          dot(x,49,color);txt(x,168,["f₁","f₂","f₃"][i]);
        });
        txt(180,17,"各子载波频谱的幅度");break;
      case "distance":
        txt(180,20,"从 00000 到 11111 · 每步翻转一位");
        line(35,88,325,88,ink,1.6);
        for(let i=0;i<=5;i++){
          const x=35+58*i;dot(x,88,i<=2?teal:blue,i===0||i===5?8:4);
          txt(x,61,"1".repeat(i)+"0".repeat(5-i),ink,12);txt(x,113,i+" 位");
        }
        line(180,36,180,133,hot,1.5,true);txt(91,157,"更近 00000",teal);txt(265,157,"更近 11111",blue);break;
    }
  }

  function mount(host, id) {
    const entry = notes.get(id);
    if (!host || !entry) return;
    const { title, visual, rule, read, trap, ref, start } = entry;
    const [label, url] = refs[ref];
    const choices = modes[visual] || [];
    const section = document.createElement("section");
    section.className = "le-visual";
    const table = Array.isArray(visual);
    const body = table ? '<table aria-label="'+title+'"><tbody>'+visual.map(row =>
      '<tr><th scope="row">'+row[0]+'</th><td>'+row[1]+'</td><td>'+row[2]+'</td></tr>').join("")+'</tbody></table>' :
      '<canvas width="1080" height="582" role="img" aria-label="'+title+'"></canvas>';
    section.innerHTML = '<h3><span>图解重点</span>'+title+'</h3><div class="le-vgrid"><div class="le-plot">'+
      (choices.length ? '<div class="le-modes" role="group" aria-label="图示条件">'+choices.map(s=>'<button type="button">'+s+'</button>').join("")+'</div>' : "") +
      body + '</div><div class="le-vtext"><strong>'+rule.replace(/_([cHbBm])/g,"<sub>$1</sub>")+'</strong><p>'+read+
      '</p><p><b>易错点</b> '+trap+'</p><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a></div></div>';
    host.querySelector(".le-answer").after(section);
    if (table) return;
    const canvas = section.querySelector("canvas");
    const buttons = Array.from(section.querySelectorAll("button"));
    function choose(i) {
      buttons.forEach((button,j)=>button.setAttribute("aria-pressed", String(i===j)));
      canvas.setAttribute("aria-label",[title,choices[i],rule].filter(Boolean).join("，"));
      draw(canvas, visual, i);
    }
    buttons.forEach((button,i)=>{button.onclick=()=>choose(i);});
    choose(presets[id] ?? start);
  }
  window.CommFigures = { mount };
})();
