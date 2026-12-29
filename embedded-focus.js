(() => {
  'use strict';
  const root = document.querySelector('#course3 [data-pane="embfocus"]');
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const units=[
    ['PDF 1–6 页 · PPT 1–5 页','先分清硬件、操作系统、应用软件，再比较专用设备和 PC 的功耗、成本与实时性。','h1','e2-4','e2-9'],
    ['PDF 7–15 页 · PPT 6–18 页','串起架构、内核和芯片型号。重点练模式切换、寄存器、异常、大小端和地址映射。','h2','h3','h4','e2-15','e2-27'],
    ['PDF 16–29 页 · PPT 19–46 页','识别操作数和寻址方式，跟踪每条指令改写的寄存器、标志位及内存。','h5','h6','h7','h8','h9','e2-30'],
    ['PDF 30–34 页 · PPT 47–53 页','从 BL0 开始画启动流程。先判断 GPIO 的功能与方向，再读写数据位。串口帧要区分数据、校验和停止位。','h10','h10-12','h10-18'],
    ['PDF 34–38 页 · PPT 49–50 页','说明引导程序怎样把控制权交给内核，并区分内核、应用和驱动的职责。','h10-3','e2-11','e2-18'],
    ['PDF 35–38 页 · PPT 54–55 页','对照实验理解文件权限、软硬链接、根文件系统目录与挂载。','h11','h10-11'],
    ['PDF 34–38 页 · 实验手册 1–8','按交叉编译、引导程序、内核、根文件系统的顺序复述移植过程。调试时先定位最后一条正常启动信息。','h10-12','h11','h12']
  ];
  const notes={
    '2.2':'PPT 第 7、8 页和 PDF 第 9 页均计入 Monitor，共 8 种模式。仅 User 为非特权模式。',
    '2.3':'FIQ 有独立的 R8_fiq 至 R14_fiq 和 SPSR_fiq。User 与 System 共用通用寄存器组。',
    '2.4':'减法标志位按无借位时 C=1、发生借位时 C=0 判断。V 表示有符号溢出。',
    '2.5':'预取中止和数据中止都进入 Abort（ABT）模式。未定义指令才进入 UND 模式。',
    '3.3':'算术右移 ASR 用符号位填充，逻辑右移 LSR 用零填充。',
    '3.6':'AREA 定义段，ENTRY 指定入口，EXPORT 导出符号，IMPORT 引用外部符号。END 结束汇编源文件，不是处理器停机指令。',
    '4.5':'8N1 表示 8 位数据、无奇偶校验、1 位停止。再算上起始位，每帧 10 位。'
  };
  const labs=[
    ['PPT 44–45 页','循环累加 1 + 3 + 5，结果存入 R1','每轮先加再走两步。R1 依次变成 1、4、9，R0 到 7 时退出。','        AREA SUM, CODE, READONLY\n        ENTRY\n        MOV R0, #1\n        MOV R1, #0\nLOOP    ADD R1, R1, R0\n        ADD R0, R0, #2\n        CMP R0, #7\n        BNE LOOP\n        END'],
    ['导图 3.9','改成 3 + 6 + 9，结果存入 R3','把步长换成 3，R3 依次为 3、9、18。最后一次加完后，R0 为 12。','        MOV R0, #3\n        MOV R3, #0\nLOOP    ADD R3, R3, R0\n        ADD R0, R0, #3\n        CMP R0, #12\n        BNE LOOP'],
    ['PPT 46 页','SP 初值 0x1010，满递减栈如何保存 R4 至 R6？','初值为 8、16、24。STMFD SP!, {R4-R6} 先腾出 12 字节，SP 降至 0x1004。地址 0x1004、0x1008、0x100C 依次存 8、16、24。即使寄存器改成 2、4、6，LDMFD SP!, {R4-R6} 也会恢复原值，SP 回到 0x1010。'],
    ['PPT 56 页','CMP R1, R2 后什么时候执行 BGT？','按有符号数比较，R1 大于 R2 才跳转。条件为 Z=0 且 N=V，不能只检查 N。'],
    ['PPT 56 页','4 片 4K × 8 bit 存储器从 5000H 起，末地址是多少？','每片 4096 字节，合计 16384 字节，即 4000H。首地址也占一个单元，末地址为 5000H + 4000H − 1 = 8FFFH。'],
    ['PPT 57 页','从 2000H 起依次存 78H、56H、34H、12H，小端如何读？','低地址放低字节。从 2000H 读一个半字得 5678H，读一个字得 12345678H。'],
    ['PPT 57 页','UART、GPIO、MMU、DMA 各解决什么问题？','UART 负责异步串行收发。GPIO 读写通用引脚。MMU 做地址转换和访问保护。DMA 由控制器搬运数据，减少 CPU 逐项拷贝。'],
    ['PPT 58 页','R0=15、R1=25，BL sum 调用 C 函数求和后，结果在哪？','按本题的 ARM 调用约定，前两个整数参数放在 R0、R1。BL 把返回地址存入 LR，跳到 sum。函数返回后 R0=40。']
  ];
  function branch(node){
    const image=node.title.match(/^附图 (\d+) · /);
    let title=esc(node.title);
    if(image){
      const path='embedded-img/map-'+image[1]+'.png';
      const fix=({'06':'图中减法借位标记有误，按无借位 C=1 判断。','08':'图中预取中止的处理器模式应为 ABT。'})[image[1]];
      title='<details class="emb-image"><summary>'+title+'</summary>'+(fix?'<p class="tip">'+fix+'</p>':'')+'<a href="'+path+'" target="_blank" rel="noopener"><img loading="lazy" src="'+path+'" alt="'+title+'"></a></details>';
    }
    return '<li>'+title+(node.children.length?'<ul>'+node.children.map(branch).join('')+'</ul>':'')+'</li>';
  }
  function practice(key){
    const [group,no]=key.split('-');
    const label=group==='e2'?'测验 2':'作业 '+group.slice(1);
    return '<a href="#embedded-'+(group==='e2'?'quiz2':group)+(no?'-'+no:'')+'">'+label+(no?' · 第 '+no+' 题':'')+' →</a>';
  }
  root.innerHTML='<div class="emb-intro"><h3>期末复习重点</h3><span>7 章　39 小节</span></div>'+
    window.embeddedOutline.map((chapter,i)=>{
      const [ref,lead,...keys]=units[i];
      const topics=chapter.children.map(topic=>{
        const note=notes[topic.title.split(' ')[0]];
        return '<details class="emb-topic"><summary>'+esc(topic.title)+'</summary>'+(note?'<p class="tip">'+note+'</p>':'')+'<ul>'+topic.children.map(branch).join('')+'</ul></details>';
      }).join('');
      return '<details class="emb-chapter" data-card '+(i===0?'open':'')+'><summary>'+esc(chapter.title)+'</summary><div class="emb-body"><small>'+ref+'</small><p>'+lead+'</p>'+topics+'<div class="emb-links">'+keys.map(practice).join('')+'</div></div></details>';
    }).join('')+
    '<h3>课件例题与变式</h3>'+labs.map(([ref,title,answer,code])=>
      '<details class="emb-example" data-card><summary><small>'+ref+'</small>'+title+'</summary><p>'+answer+'</p>'+(code?'<pre>'+esc(code)+'</pre>':'')+'</details>'
    ).join('');
})();
