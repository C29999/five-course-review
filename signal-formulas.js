window.signalFormulas = [
  {
    "ch": 6,
    "rank": 5,
    "i": 7,
    "name": "双边变换与收敛域",
    "eq": [
      "X(s)=\\int_{-\\infty}^{\\infty}x(t)e^{-st}\\,dt"
    ],
    "use": "先分正负时间段，分别求收敛条件再取交集。",
    "tip": "边界若是极点就不能取等号。"
  },
  {
    "ch": 6,
    "rank": 5,
    "i": 7,
    "name": "左右边指数信号",
    "eq": [
      "e^{at}u(t)\\leftrightarrow\\frac{1}{s-a},\\ \\sigma>\\Re a",
      "e^{at}u(-t)\\leftrightarrow-\\frac{1}{s-a},\\ \\sigma<\\Re a"
    ],
    "use": "先看阶跃朝哪边，再看指数系数。",
    "tip": "左边信号多一个负号。σ 是 s 的实部。"
  },
  {
    "ch": 6,
    "rank": 5,
    "i": 9,
    "name": "双边变换的三种运算",
    "eq": [
      "x(t-b)\\leftrightarrow e^{-bs}X(s)",
      "e^{-bt}x(t)\\leftrightarrow X(s+b)",
      "tx(t)\\leftrightarrow-X'(s)"
    ],
    "use": "时移乘指数，乘指数换变量，乘时间求负导数。",
    "tip": "乘指数后把新变量代回原收敛域。"
  },
  {
    "ch": 6,
    "rank": 5,
    "i": 10,
    "name": "连续系统零状态响应",
    "eq": [
      "H(s)=\\frac{Y(s)}{X(s)},\\quad Y_{zs}=HX",
      "H(s)=\\frac{\\sum b_k s^k}{\\sum a_k s^k}"
    ],
    "use": "零初始条件下，把微分方程两边的各阶导数换成 s 的对应次幂。",
    "tip": "冲激输入看 H，单位阶跃输入看 H/s。"
  },
  {
    "ch": 6,
    "rank": 5,
    "i": 10,
    "name": "连续系统稳定性",
    "eq": [
      "j\\omega\\text{ 轴}\\subset\\mathrm{ROC}",
      "\\Re p_i<0\\quad(\\text{因果有理系统})"
    ],
    "use": "化简有理式后看极点，因果系统取最右极点的右侧。",
    "tip": "有理系统按真分式或含直通项处理，虚轴极点不稳定。"
  },
  {
    "ch": 6,
    "rank": 5,
    "i": 10,
    "name": "单边微分与终值",
    "eq": [
      "\\mathcal L_+\\{x'\\}=sX(s)-x(0^-)",
      "x(\\infty)=\\lim_{s\\to0}sX(s)"
    ],
    "use": "单边变换保留初值。用终值定理前，先检查 sX(s) 的极点。",
    "tip": "有理式中 sX(s) 的全部极点须在开左半平面。"
  },
  {
    "ch": 7,
    "rank": 5,
    "i": 11,
    "name": "因果序列与延时",
    "eq": [
      "a^ku[k]\\leftrightarrow\\frac{1}{1-az^{-1}},\\ \\lvert z\\rvert>\\lvert a\\rvert",
      "x[k-m]\\leftrightarrow z^{-m}X(z)"
    ],
    "use": "双边变换中每迟一拍乘一个逆幂。单边公式需零过去值。",
    "tip": "延迟两拍乘 z 的负二次幂。"
  },
  {
    "ch": 7,
    "rank": 5,
    "i": 11,
    "name": "离散系统零状态响应",
    "eq": [
      "H(z)=\\frac{\\sum b_k z^{-k}}{\\sum a_k z^{-k}}",
      "Y_{zs}=HX,\\quad U(z)=\\frac{1}{1-z^{-1}}"
    ],
    "use": "用延时项配出分子和分母，再乘输入并拆分。",
    "tip": "求零极点时同乘 z 的最高延迟次幂，检查原点。"
  },
  {
    "ch": 7,
    "rank": 5,
    "i": 11,
    "name": "离散系统稳定性",
    "eq": [
      "\\{\\lvert z\\rvert=1\\}\\subset\\mathrm{ROC}",
      "\\lvert p_i\\rvert<1\\quad(\\text{因果有理系统})"
    ],
    "use": "因果右边序列的收敛域在最外极点圆之外。",
    "tip": "极点在单位圆上也不稳定。"
  },
  {
    "ch": 7,
    "rank": 5,
    "i": 11,
    "name": "离散终值与频率响应",
    "eq": [
      "x[\\infty]=\\lim_{z\\to1}(1-z^{-1})X(z)",
      "H(e^{j\\Omega})=H(z)\\big\\vert_{z=e^{j\\Omega}}"
    ],
    "use": "终值要求消去阶跃极点后其余极点都在单位圆内。",
    "tip": "频率响应要求收敛域包含单位圆。"
  },
  {
    "ch": 4,
    "rank": 5,
    "i": 16,
    "name": "傅里叶级数与功率",
    "eq": [
      "\\omega_0=2\\pi/T,\\quad C_0=\\frac1T\\int_0^T x(t)\\,dt",
      "P=\\sum_{n=-\\infty}^{\\infty}\\lvert C_n\\rvert^2"
    ],
    "use": "求直流取周期平均，求平均功率把各谐波功率相加。",
    "tip": "共轭成对的频率要算两次，直流只算一次。"
  },
  {
    "ch": 4,
    "rank": 5,
    "i": 16,
    "name": "时移与尺度变换",
    "eq": [
      "x(at-b)\\leftrightarrow\\frac{e^{-j\\omega b/a}}{\\lvert a\\rvert}X(j\\omega/a)"
    ],
    "use": "先提取 a，再读出真实时移 b/a，要求 a 非零。",
    "tip": "幅度系数取绝对值，频率变量保留符号。"
  },
  {
    "ch": 4,
    "rank": 5,
    "i": 16,
    "name": "频带与低通抽样",
    "eq": [
      "f_s\\ge 2f_{\\max},\\quad T_s=1/f_s",
      "B_{xy}\\le B_x+B_y"
    ],
    "use": "时域相乘取频带和的上界，卷积取频带交集，相加取并集。",
    "tip": "理想边界若存在谱线，采样率应留余量。角频率先除以 2π。"
  },
  {
    "ch": 4,
    "rank": 5,
    "i": 2,
    "name": "矩形频谱与卷积",
    "eq": [
      "\\mathrm{Sa}(v)=\\frac{\\sin v}{v},\\quad\\mathrm{Sa}(0)=1",
      "X(j\\omega)=AT\\mathrm{Sa}(\\omega T/2)e^{-j\\omega c}",
      "x*h\\leftrightarrow XH"
    ],
    "use": "矩形的高度、宽度、中心依次是 A、T、c。卷积的频谱直接相乘。",
    "tip": "零频值等于面积，偏移中心要带相位。"
  },
  {
    "ch": 1,
    "rank": 4,
    "i": 12,
    "name": "基本周期",
    "eq": [
      "\\Omega N=2\\pi m,\\quad N\\in\\mathbb N^+",
      "T=2\\pi/\\lvert\\omega\\rvert"
    ],
    "use": "离散正弦找最小正整数 N，连续非零频率正弦用 T。",
    "tip": "多个周期分量相加时检查有无公共周期。"
  },
  {
    "ch": 1,
    "rank": 4,
    "i": 12,
    "name": "能量与平均功率",
    "eq": [
      "E=\\int_{-\\infty}^{\\infty}\\lvert x(t)\\rvert^2dt",
      "P=\\lim_{T\\to\\infty}\\frac1{2T}\\int_{-T}^{T}\\lvert x(t)\\rvert^2dt"
    ],
    "use": "先积分模平方，再判断是否需要取时间平均。",
    "tip": "非零频率余弦振幅为 A 时，平均功率为 A²/2。"
  },
  {
    "ch": 1,
    "rank": 4,
    "i": 14,
    "name": "线性与时不变性",
    "eq": [
      "T[ax_1+bx_2]=aT[x_1]+bT[x_2]",
      "T[x(t-b)]=y(t-b)"
    ],
    "use": "先验叠加，再比较输入提前平移和输出事后平移。",
    "tip": "两个性质分别判断。"
  },
  {
    "ch": 2,
    "rank": 4,
    "i": 13,
    "name": "冲激抽样与缩放",
    "eq": [
      "\\delta(at-b)=\\frac{\\delta(t-b/a)}{\\lvert a\\rvert}",
      "\\int x(t)\\delta(t-t_0)\\,dt=x(t_0)"
    ],
    "use": "先求根，检查根在积分区间内部，再代值除以系数绝对值。",
    "tip": "根在区间外时贡献为零，边界点按题设约定。"
  },
  {
    "ch": 2,
    "rank": 4,
    "i": 0,
    "name": "时间变换与求导",
    "eq": [
      "r=at+b\\Rightarrow t=(r-b)/a",
      "\\Delta x_i=x(t_i^+)-x(t_i^-)"
    ],
    "use": "每个旧坐标解一次方程。导数中每处跳变补一个带权冲激。",
    "tip": "只有斜率变、函数值连续时不加冲激。"
  },
  {
    "ch": 3,
    "rank": 4,
    "i": 15,
    "name": "卷积与互联",
    "eq": [
      "y[k]=\\sum_nx[n]h[k-n]",
      "h_{\\rm 串}=h_1*h_2,\\quad h_{\\rm 并}=h_1+h_2"
    ],
    "use": "卷积的起始下标相加。有限长序列长度为两长度之和减一。",
    "tip": "并联先对齐下标，再逐项相加。"
  },
  {
    "ch": 3,
    "rank": 4,
    "i": 15,
    "name": "因果性与稳定性",
    "eq": [
      "h(t)=0\\quad(t<0)",
      "\\int_{-\\infty}^\\infty \\lvert h(t)\\rvert\\,dt<\\infty",
      "\\sum_k\\lvert h[k]\\rvert<\\infty"
    ],
    "use": "线性时不变系统先查负时间，再按连续或离散检查绝对可积或绝对可和。",
    "tip": "因果性和稳定性分别判断。"
  },
  {
    "ch": 5,
    "rank": 4,
    "i": 17,
    "name": "频率响应与无失真",
    "eq": [
      "Y(j\\omega)=H(j\\omega)X(j\\omega)",
      "H(j\\omega)=Ke^{-j\\omega t_d}",
      "y(t)=Kx(t-t_d)"
    ],
    "use": "在信号所占频带内，增益恒定、相位对应固定延迟。",
    "tip": "余弦相位要减去角频率乘以延迟。"
  }
];
