(() => {
  "use strict";
  // Serial numbers are stable across the full paper and the short-answer set.
  const full = [], extra = [];
  const add = (paper, type, topic, stem, analysis, options = [], answer = "", note = "") => {
    const id = String(paper.length + 1);
    const section = {single:"单选",fill:"填空",judge:"判断",short:"简答",design:"分析设计"}[type];
    const num = Number(id) - ({single:0,fill:10,judge:20,short:25,design:30})[type];
    const points = type === "design" ? 10 : type === "short" ? 6 : 2;
    const group = paper === full ? "final" : "extra";
    const caption = (group === "final" ? "四页卷" : "五页卷 · 第 1 页") + " · " + section + " " + num + " · " + points + " 分";
    paper.push({id,group,ownerId:"embedded-"+group,type,topic,stem,analysis,options,answer,
      self:!answer,caption,points,num,attachment:note});
  };
  const choice = (paper, topic, stem, options, answer, analysis, note) =>
    add(paper, "single", topic, stem, analysis, options, answer, note);
  choice(full,"空递增堆栈","下列关于 ARM 处理器的空递增堆栈特点描述正确的是（　）。",
    ["SP 指向最后压入的数据，向低地址生长","SP 指向最后压入的数据，向高地址生长","SP 指向下一个待压入数据的空位置，向高地址生长","SP 指向下一个待压入数据的空位置，向低地址生长"],"C",
    "“空”指 SP 指向下一个空位置。“递增”指压栈后 SP 向高地址移动。若初始 SP 为 0x1000，压入一个字后数据写在 0x1000，SP 变为 0x1004。");
  choice(full,"小端存储","小端模式下，32 位数据 0x12345678 存储在地址 0x2000～0x2003 中，0x2001 地址的字节内容是（　）。",
    ["0x12","0x67","0x56","0x78"],"C",
    "小端把低有效字节放在低地址。\n0x2000 → 78H　0x2001 → 56H\n0x2002 → 34H　0x2003 → 12H\n0x2001 对应第二个字节 56H。");
  choice(full,"LDR 寻址","ARM 指令 LDR R3, [R2, #0xFF] 的寻址方式属于（　）。",
    ["寄存器寻址","寄存器间接寻址","立即寻址","基址变址寻址"],"D",
    "先用基址 R2 加立即数偏移 0xFF，得到有效地址，再从该地址读一个字到 R3。#0xFF 是偏移量，指令不会把它直接写进 R3。");
  choice(full,"异常优先级","ARM 处理器的异常模式中，优先级最高的是（　）。",
    ["管理模式","快速中断模式","外部中断模式","未定义指令模式"],"B",
    "在列出的中断和指令异常中，FIQ 优先于 IRQ、未定义指令和软件中断。优先级属于异常事件。如果题目改问所有异常，复位最高，复位也进入 SVC 模式。");
  choice(full,"BL0 的职责","S5PV210 处理器的 BootLoader 中，BL0 阶段的主要功能是（　）。",
    ["初始化网卡、Flash 等外设","完成硬件引导，包括初始化时钟、RAM 等","加载操作系统镜像到 SDRAM","以上都不是"],"",
    "按“完成硬件引导”这一概括，B 最接近。BL0 在片内 iROM 中执行，完成早期设置、选择启动介质并把 BL1 装入片内 SRAM。外部 DRAM 的完整初始化通常由后续阶段完成，B 中的 RAM 含义不够明确。",
    "选项对初始化阶段的描述较宽泛，作自评。");
  choice(full,"条件执行","ARM 指令集的条件码 NE（Not Equal）对应的标志位状态是（　）。",
    ["Z=1","Z=0","N=1","C=1"],"B","CMP 比较相等时差为 0，置 Z=1，对应 EQ。不相等时 Z=0，对应 NE。");
  choice(full,"逻辑左移","R2 寄存器的值为 0x08，执行 MOV R0, R2, LSL #1 后，R0 寄存器的值为（　）。",
    ["0x0F","0x04","0x16","0x10"],"D",
    "按 0x08 左移一位计算，0000 1000₂ → 0001 0000₂。结果是十进制 16，即十六进制 0x10。","第 2 页照片较模糊，初值按 0x08 辨读。");
  choice(full,"串口参数","串口通信参数 115200,8,N,1 中的 N 表示（　）。",
    ["奇校验","偶校验","无校验","停止位 1 位"],"C","按顺序读作 115200 波特、8 位数据、不校验、1 位停止。N 表示 None，最后的 1 才是停止位数。");
  choice(full,"减法指令","以下哪条 ARM 指令是将寄存器 R2 的值与立即数 5 相减，并把结果保存到 R1 寄存器中？",
    ["SUB R1, R2, #5","RSB R1, R2, #5","MOV R1, R2, #5","SBC R1, R2, #5"],"A",
    "SUB 计算 R2 − 5。RSB 反过来计算 5 − R2。SBC 还要减去 1 − C，结果受原进位标志影响。");
  choice(full,"串行接口","以下哪种接口的工作模式是异步全双工（　）？",
    ["SPI","I²C","USB","UART"],"D",
    "UART 用约定的波特率和起止位同步字符，无需共享时钟。独立的 TX、RX 线可以同时收发。SPI 也可全双工，但使用同步时钟。");

  choice(extra,"嵌入式操作系统","下列操作系统中，哪一个不是常用的嵌入式操作系统（　）？",
    ["Linux","Android","MacOS","VxWorks"],"C","Linux、Android 和 VxWorks 都常用于嵌入式设备。macOS 主要用于 Mac 电脑。");
  choice(extra,"哈佛结构","哈佛结构和冯·诺依曼结构最明显的区别是（　）。",
    ["哈佛结构具有独立的指令存储和数据存储空间","哈佛结构使用统一的存储空间存储指令与数据","哈佛结构具有独立的存储空间和 I/O 空间","哈佛结构比冯·诺依曼结构更简洁，适合高效的嵌入式系统开发"],"A",
    "经典哈佛结构分开存储指令和数据，经典冯·诺依曼结构统一存储指令和数据。I/O 编址方式与这一区别无关。");
  choice(extra,"易失性存储器","数据在断电时会发生丢失的存储芯片是（　）。",
    ["Flash","SDRAM","EEPOM（原卷写法）","MASK ROM"],"B","SDRAM 依靠供电和定期刷新维持数据。Flash、EEPROM 和掩膜 ROM 都属于非易失性存储器。");
  choice(extra,"Cortex 系列","ARM 公司基于 ARMv7 架构推出的系列中，面向操作系统和用户应用程序的是（　）。",
    ["Cortex-S","Cortex-M","Cortex-R","Cortex-A"],"D","A 面向应用处理，适合运行 Linux 等复杂操作系统。R 强调实时性，M 面向微控制器。");
  choice(extra,"软件仿真","在 Cortex-A8 处理器的异常模式中，可以用于实现软件仿真的异常模式是（　）。",
    ["管理模式","未定义指令中止模式","数据访问中止模式","安全监控模式"],"B",
    "处理器遇到不支持的指令可进入未定义指令模式 UND，由异常处理程序用软件模拟该指令的功能，然后返回。");
  choice(extra,"MMU 页表换算","虚拟地址 5600 送入 MMU 后，按题图的虚拟地址与物理地址映射关系，转换得到的物理地址是（　）。",
    ["24576","5600","24584","4096"],"",
    "先按图确定页大小，再用虚页号查页框号。物理地址 = 页框号 × 页大小 + 页内偏移。\n若每页 4096 B，5600 = 1 × 4096 + 1504。只有虚页 1 映射到页框 1 时，结果才是 5600。照片未给出页表，无法唯一选定答案。",
    "五页卷只提供了第 1 页，缺少本题的映射图。按步骤自评。");

  function majorQuestions(){
    const short = (topic, stem, analysis) => add(full,"short",topic,stem,analysis);
    short("Cortex-A8 的 8 种模式","ARM Cortex-A8 处理器有 8 种基本工作模式，分别是什么？其中哪些属于特权模式，哪些属于异常模式？",
      "① 用户 USR、系统 SYS、管理 SVC、快速中断 FIQ、外部中断 IRQ、中止 ABT、未定义指令 UND、安全监控 MON。\n② 只有 USR 是非特权模式，其余 7 种都是特权模式。\n③ 除 USR、SYS 外，其余 6 种都是异常模式。SYS 有特权，但不是异常模式。\n本卷按含安全扩展的 Cortex-A8 计入 MON。");
    short("MOV、MVN 与按位取反","ARM 指令集中的 MOV 和 MVN 指令的功能分别是什么？MVN R1, #0xFF 实现的是什么功能？执行后 R1 寄存器中的值是多少？",
      "① MOV 把第二操作数的值传送到目的寄存器。\n② MVN 先对第二操作数按位取反，再写入目的寄存器。\n③ 先写满 32 位，0xFF = 0x000000FF。逐位取反后，R1 = 0xFFFFFF00。高 24 位也要取反。");
    short("UART 串口初始化","初始化 S5PV210 的 UART 串口需要进行哪些关键参数配置？",
      "① 使能外设时钟，将对应引脚复用为 TXD 和 RXD。\n② 选时钟源，配置分频和波特率。通信双方的参数应相同。\n③ 设置数据位、奇偶校验、停止位。实验常用 115200、8N1，即 8 位数据、无校验、1 位停止。\n④ 配置收发方式（查询、中断或 DMA）、FIFO 和硬件流控，按需使能收发。");
    short("ls 命令与文件权限","请使用 ls 命令查看文件 test.c 的详细信息（包括权限、所有者、大小、修改时间等），并解释输出信息中权限字段 -rwxr--r-- 的含义。",
      "① 执行 ls -l test.c，小写字母 l 表示长格式。\n② 拆成 - | rwx | r-- | r--。首字符 - 表示普通文件。\n③ 所有者可读、可写、可执行。同组用户与其他用户都只能读。\n④ 权限值按 r=4、w=2、x=1 相加，得到 744。");
    short("vi 编辑与保存退出","Linux 下常用的文本编辑器有 vi/vim、nano、gedit 等。简述使用 vi 编辑文本的基本流程，从打开文件 hi.c 到保存退出。",
      "① 在终端执行 vi hi.c，进入普通模式。\n② 按 i 进入插入模式，输入或修改文本。\n③ 按 Esc 回到普通模式。\n④ 输入 :wq 并回车，保存并退出。w 表示写入，q 表示退出。");
    add(full,"design","S5PV210 上电启动","结合图 1、图 2，简述 S5PV210 的启动过程由哪几部分代码实现，哪部分在出厂时已经被固化，并进一步说明具体启动过程。",
      "① 启动代码分为 BL0、BL1、BL2。BL0 在出厂时固化于片内 64 KB iROM。\n② 上电复位先执行 BL0，关闭看门狗，设置初始时钟和栈，读取 OM 引脚以选择启动介质。\n③ BL0 将 BL1 装入片内 SRAM 的 16 KB 区域，按安全启动配置校验后跳转。BL1 继续初始化时钟、内存，装载 BL2 并移交控制权。\n④ BL2 完成后续硬件初始化，从 Flash 读取 Linux 内核镜像到外部 SDRAM，设置启动参数并跳转到内核入口。\n⑤ 内核初始化设备，挂载根文件系统，运行用户空间的第一个进程。\n图中片内 SRAM 标有 BL2 区域。复习时重点区分片内 SRAM 与存放内核镜像的外部 SDRAM。");
    add(full,"design","三个镜像与系统安装","现有 smart210-uboot.bin、uImage、rootfs_qtopia_qt4.img 三个文件。说明它们分别对应嵌入式 Linux 系统的哪一部分。以实验开发板为例，结合图 3 说明如何分步烧写安装。",
      "① 文件对应关系\nsmart210-uboot.bin → 引导程序 U-Boot\nuImage → Linux 内核镜像\nrootfs_qtopia_qt4.img → 根文件系统镜像\n② 准备启动卡。按实验指导书，用 dd 或 Windows 烧写工具把引导程序写入 SD 卡，以便运行安装辅助程序。\n③ 选择 SD 启动，插入启动卡，接好串口、USB 下载线和电源。上电后在倒计时期间按空格进入安装菜单。\n④ 主机加载 USB 下载驱动 dnw_usb.ko。按实验菜单 1、2、3 的顺序，用 dnw 分别传送引导程序、内核、根文件系统。辅助程序将各镜像写入 NAND 对应区域，每次等待写入完成。\n⑤ 关机并切回 NAND 启动，观察串口日志，确认内核启动、根文件系统挂载和应用运行。\n实验三的全新安装步骤另含格式化 NAND，会清空原有数据。菜单编号只适用于该实验环境。");
  }

  const fill = (topic,stem,analysis,note) => add(full,"fill",topic,stem,analysis,[],"",note);
  fill("Linux 文件操作","Linux 系统中，移动文件的命令是 ____，复制文件的命令是 ____。",
    "移动用 mv，复制用 cp。例子为 mv a.txt b.txt 和 cp a.txt b.txt。前者移动或重命名，后者保留源文件。\n若原题是查看文件内容，则用 cat。查看文件属性可用 ls -l。",
    "第二个动词字迹模糊，按“复制”辨读。");
  fill("异常入口与现场保存","异常响应过程中，未分组寄存器的值需要保存到 ____ 寄存器中。",
    "若考查未分组寄存器，处理程序通常通过 SP（R13）指向的栈保存需要保护的寄存器，数据保存在栈内存中。不存在统一接收所有这些值的专用寄存器。\n另记两组对应关系：原 CPSR → 异常模式的 SPSR，异常返回地址 → 异常模式的 LR（R14）。",
    "照片疑为“未分组寄存器”，题干与填空形式有歧义。");
  fill("CPU 与外设交互","CPU 在工作的过程中，除了采用轮询的方式外，还可以采用 ____ 与外设进行交互。",
    "中断方式。外设就绪后提出中断请求，CPU 响应后执行中断服务程序，无需反复查询状态。");
  fill("Operand2 编码","ARM 指令中 Operand2 字段的长度是 ____ 位，用于表示立即数或寄存器移位后的结果。",
    "12 位。经典 A32 数据处理指令的位 [11:0] 是 Operand2 字段。立即数形式用 8 位常数和 4 位旋转编码。");
  fill("BL 跳转范围","BL 指令的跳转范围在当前指令的前或后约 ____ 地址内，适合子程序调用。",
    "约 32 MB，即通常说的 ±32 MiB。A32 的 24 位有符号偏移左移 2 位后，以可见 PC 为基准跳转。BL 还把返回地址写到 LR。");
  fill("复位模式","Cortex-A8 复位后默认进入的异常模式是 ____，用于系统初始化。",
    "管理模式（Supervisor，SVC）。复位入口以特权状态执行初始化代码。");
  fill("32 位寻址","32 位处理器的理论最大内存容量为 ____。",
    "按 32 位地址、按字节编址计算，2³² B = 4 GiB，课内常写作 4 GB。地址范围从 0x00000000 到 0xFFFFFFFF。");
  fill("汇编程序的段","汇编程序必须包含至少一个 ____，用于存储指令代码。",
    "代码段。以 ARMASM 为例，AREA Example, CODE, READONLY 声明名为 Example 的只读代码段。");
  fill("ARMv7 与 Cortex-A8","ARM 公司基于 ARMv7 架构推出的第一代 Cortex 系列的处理器是 ____。",
    "若问首款基于 ARMv7-A 的 Cortex-A 处理器，填 Cortex-A8。若问 Cortex 的三大系列，填 Cortex-A、Cortex-R、Cortex-M，分别面向应用处理、实时控制和微控制器。",
    "题中“第一代”按课程所讲的应用处理器理解。");
  fill("寄存器计数","Cortex-A8 处理器的通用寄存器数量是 ____ 个，状态寄存器的数量是 ____ 个。",
    "33 个通用寄存器、7 个状态寄存器，共 40 个。按本课的八模式模型，Monitor 比传统七模式多出 SP_mon、LR_mon 和 SPSR_mon。要区分所有物理副本与当前模式可见的寄存器。");
  const judge = (topic,stem,answer,analysis) => add(full,"judge",topic,stem,analysis,["正确","错误"],answer);
  judge("异常返回地址","异常响应过程中，未分组寄存器的值需要保存到 R14 中。","B",
    "异常模式的 R14（LR）保存异常返回所需的链接地址。处理程序若会改写共享寄存器，通常先将它们压栈，返回前恢复。");
  judge("CPSR 的 V 位","CPSR 寄存器中 V 标志位用于表示运算结果是否产生溢出。","A",
    "V 表示有符号运算溢出。无符号加法进位或减法无借位看 C。");
  judge("MRS 与 MSR","MSR 指令用于将通用寄存器的值传送给状态寄存器。","A",
    "MSR 用于写状态寄存器的指定字段，MRS 用于把状态寄存器读到通用寄存器。写入范围还受权限约束。");
  judge("第二操作数","在标准的 ARM 指令集中，第二操作数所占的指令宽度为 4 bit。","B",
    "在本题考查的 A32 数据处理指令中，整个 Operand2 字段占 12 位。4 位只够表示一个寄存器编号或立即数的旋转编码。");
  judge("BIC 清位","在 ARM 汇编中，BIC R0, #0x0F 指令是将 R0 寄存器的低 4 位清零，其余位不变。","A",
    "按题中的同寄存器简写理解，完整写法为 BIC R0, R0, #0x0F。R0 与 0xFFFFFFF0 按位相与，低四位全变成 0。例如 0xAB 变成 0xA0。");
  majorQuestions();
  full[30].figures = [
    ["图 1　嵌入式 Linux 系统构成",["Bootloader","参数","Linux 内核","文件系统","用户应用程序"]],
    ["图 2　S5PV210 启动流程（简图）",["片内 iROM · BL0 · 64 KB","启动介质 → 片内 SRAM · BL1 · 16 KB","BL2 · 图示分区 80 KB","Flash 中的 OS → SDRAM"]]
  ];
  full[31].figures = [
    ["图 3　实验开发板安装路径",["主机","dd 或 Windows 烧写工具","SD 卡引导","USB 下载线传输镜像","开发板 NAND"]]
  ];
  for (const q of full) {
    if (q.options.length) continue;
    const field = document.createElement("textarea");
    field.rows = q.type === "fill" ? 2 : q.type === "short" ? 5 : 7;
    const key = "embedded-draft-final-"+q.id;
    try { field.value = localStorage.getItem(key) || ""; } catch {}
    field.oninput = () => {
      try { localStorage.setItem(key,field.value); } catch {}
    };
    q.draft = field;
  }
  const major = full.slice(25);
  window.EmbeddedFinals = {full,major,extra};

  const panel = document.createElement("section");
  panel.className = "emb-finals";
  panel.dataset.card = "";
  panel.innerHTML = `
    <div class="emb-intro"><h3>测验与上年期末</h3><span>3 套测验 · 期末整卷 · 补充卷</span></div>
    <p>三套测验共 90 题。上年整卷共 100 分，其中 7 道大题占 50 分。</p>
    <div class="past-actions">
      <a href="#embedded-priority">优先混刷 · 128 题</a>
      <a href="#embedded-major">期末大题 · 50 分</a>
      <a href="#embedded-final">整卷练习 · 32 题</a>
      <a href="#embedded-extra">五页卷第 1 页 · 6 题</a>
    </div>
    <div class="emb-links"><a href="embedded-lectures.html">四讲复习与视频例题 →</a><small>本次题型分布、汇编编程、Linux 启动与移植</small></div>
    <div class="past-topics">${major.map(q=>`<a href="#embedded-final-${q.id}"><small>${q.type==="short"?"简答":"分析"} ${q.num}</small><span>${q.topic}</span><b>${q.points} 分</b></a>`).join("")}</div>
    <details><summary>查看整卷题号与考点</summary><div class="past-index"></div></details>
    <small>按试卷照片整理，解析为复习参考。第 2 页部分字迹较模糊，补充卷第 6 题缺少映射图。</small>`;
  const idx = panel.querySelector(".past-index");
  for (const q of [...full,...extra]) {
    const link = document.createElement("a");
    link.href = "#embedded-"+q.group+"-"+q.id;
    link.textContent = (q.group === "extra" ? "补卷 " : "")+q.caption.split(" · ").at(-2)+"　"+q.topic;
    link.dataset.search = q.stem+" "+q.options.join(" ");
    idx.append(link);
  }
  document.querySelector("#course3 .emb-focus").prepend(panel);
  window.EmbeddedFinals.filter = query => {
    let matches=0;
    for(const link of idx.children){
      link.hidden=!!query&&!clean(link.textContent+link.dataset.search).includes(query);
      if(!link.hidden)matches++;
    }
    if(query || panel.dataset.filtered){
      idx.parentElement.open=!!query&&matches>0;
      panel.dataset.filtered=query;
    }
    panel.hidden=!!query&&!matches&&!hit(panel,query);
    return panel.hidden?0:1;
  };

})();
