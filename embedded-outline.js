window.embeddedOutline = [
 {
  "title": "第一章 嵌入式系统概述",
  "children": [
   {
    "title": "1.1 嵌入式系统基本概念",
    "children": [
     {
      "title": "嵌入式系统是以应用为中心，以计算机技术为基础，软硬件可裁剪，适应应用系统对功能、可靠性、成本、体积、功耗等方面严格要求的专用计算机系统。",
      "children": []
     }
    ]
   },
   {
    "title": "1.2 嵌入式系统的硬件组成",
    "children": []
   },
   {
    "title": "1.3 嵌入式系统的组成",
    "children": [
     {
      "title": "BootLoader",
      "children": []
     },
     {
      "title": "Linux内核",
      "children": []
     },
     {
      "title": "根文件系统",
      "children": []
     }
    ]
   },
   {
    "title": "1.4 嵌入式系统开发模式",
    "children": [
     {
      "title": "宿主机与目标机",
      "children": [
       {
        "title": "宿主机：用于编写、编译和调试程序的计算机",
        "children": []
       },
       {
        "title": "目标机：用于实际运行嵌入式程序的设备或开发板",
        "children": []
       }
      ]
     },
     {
      "title": "交叉编译",
      "children": [
       {
        "title": "嵌入式设备通常资源有限，不具备完整的程序开发环境，因此需要借助宿主机完成程序开发，再将程序下载到目标机运行",
        "children": []
       }
      ]
     },
     {
      "title": "编译、下载、调试的基本流程",
      "children": []
     }
    ]
   }
  ]
 },
 {
  "title": "第二章 ARM处理器体系结构",
  "children": [
   {
    "title": "2.1 ARM处理器概述",
    "children": [
     {
      "title": "ARM处理器系列",
      "children": [
       {
        "title": "A R M",
        "children": []
       },
       {
        "title": "附图 01 · ARM 处理器系列",
        "children": []
       }
      ]
     },
     {
      "title": "ARM指令集与Thumb指令集",
      "children": []
     },
     {
      "title": "RISC体系结构基本特点",
      "children": []
     }
    ]
   },
   {
    "title": "2.2 ARM处理器工作模式",
    "children": [
     {
      "title": "用户模式（User）",
      "children": []
     },
     {
      "title": "快速中断模式（FIQ）",
      "children": []
     },
     {
      "title": "外部中断模式（IRQ）",
      "children": []
     },
     {
      "title": "管理模式（Supervisor）",
      "children": []
     },
     {
      "title": "中止模式（Abort）",
      "children": []
     },
     {
      "title": "未定义模式（Undefined）",
      "children": []
     },
     {
      "title": "系统模式（System）",
      "children": []
     },
     {
      "title": "附图 02 · Cortex-A8 处理器工作模式",
      "children": []
     }
    ]
   },
   {
    "title": "2.3 ARM寄存器组织",
    "children": [
     {
      "title": "通用寄存器R0～R15",
      "children": []
     },
     {
      "title": "R13：堆栈指针SP",
      "children": []
     },
     {
      "title": "R14：链接寄存器LR",
      "children": []
     },
     {
      "title": "R15：程序计数器PC",
      "children": []
     },
     {
      "title": "CPSR当前程序状态寄存器",
      "children": []
     },
     {
      "title": "SPSR备份程序状态寄存器",
      "children": []
     },
     {
      "title": "不同工作模式下的寄存器组织",
      "children": []
     },
     {
      "title": "FIQ模式的独立寄存器组【B卷】",
      "children": []
     },
     {
      "title": "附图 03 · ARM 寄存器分类",
      "children": []
     },
     {
      "title": "附图 04 · 不同模式的寄存器组",
      "children": []
     }
    ]
   },
   {
    "title": "2.4 程序状态寄存器CPSR",
    "children": [
     {
      "title": "CPSR的作用",
      "children": [
       {
        "title": "附图 05 · CPSR 与 SPSR",
        "children": []
       }
      ]
     },
     {
      "title": "条件标志位N、Z、C、V",
      "children": [
       {
        "title": "附图 06 · CPSR 各字段与条件标志",
        "children": []
       }
      ]
     },
     {
      "title": "根据运算结果判断标志位变化",
      "children": []
     },
     {
      "title": "CPSR与SPSR的区别",
      "children": []
     }
    ]
   },
   {
    "title": "2.5 ARM异常与中断",
    "children": [
     {
      "title": "异常的基本概念",
      "children": []
     },
     {
      "title": "异常类型",
      "children": []
     },
     {
      "title": "异常向量表",
      "children": []
     },
     {
      "title": "异常处理过程",
      "children": [
       {
        "title": "附图 07 · 异常处理流程",
        "children": []
       }
      ]
     },
     {
      "title": "异常返回的基本过程",
      "children": []
     },
     {
      "title": "附图 08 · 异常向量与优先级",
      "children": []
     }
    ]
   },
   {
    "title": "2.6 ARM存储系统",
    "children": [
     {
      "title": "存储器层次结构",
      "children": [
       {
        "title": "附图 09 · 存储器层次",
        "children": []
       },
       {
        "title": "越靠近CPU，速度越快、容量越小、单位成本越高。",
        "children": []
       }
      ]
     },
     {
      "title": "寄存器、Cache、主存和外存",
      "children": []
     },
     {
      "title": "存储空间与地址",
      "children": [
       {
        "title": "附图 10 · 计算内存容量与芯片数量",
        "children": []
       }
      ]
     },
     {
      "title": "字节、半字、字",
      "children": [
       {
        "title": "附图 11 · 字节、半字、字和双字",
        "children": []
       }
      ]
     },
     {
      "title": "大端模式与小端模式",
      "children": []
     },
     {
      "title": "附图 12 · 大小端存储示例",
      "children": []
     }
    ]
   },
   {
    "title": "2.7 MMU与地址转换",
    "children": [
     {
      "title": "MMU的基本作用",
      "children": [
       {
        "title": "附图 13 · MMU 的核心功能",
        "children": []
       }
      ]
     },
     {
      "title": "虚拟地址与物理地址",
      "children": []
     },
     {
      "title": "地址映射的基本概念",
      "children": []
     }
    ]
   }
  ]
 },
 {
  "title": "第三章 ARM指令系统与汇编程序设计",
  "children": [
   {
    "title": "3.1 ARM指令格式",
    "children": [
     {
      "title": "ARM指令的基本格式",
      "children": [
       {
        "title": "附图 14 · ARM 指令格式与操作数",
        "children": []
       },
       {
        "title": "附图 15 · 数据处理指令编码",
        "children": []
       }
      ]
     }
    ]
   },
   {
    "title": "3.2 数据处理指令",
    "children": [
     {
      "title": "MOV：数据传送",
      "children": [
       {
        "title": "MOV R0, #10",
        "children": []
       }
      ]
     },
     {
      "title": "MVN：按位取反",
      "children": []
     },
     {
      "title": "ADD：加法",
      "children": [
       {
        "title": "ADD R0, R1, R2",
        "children": []
       }
      ]
     },
     {
      "title": "SUB：减法",
      "children": [
       {
        "title": "SUB R0, R1, R2",
        "children": []
       }
      ]
     },
     {
      "title": "AND：按位与",
      "children": [
       {
        "title": "MOV R0, #12\nMOV R1, #10\nAND R2, R0, R1",
        "children": []
       }
      ]
     },
     {
      "title": "ORR：按位或",
      "children": []
     },
     {
      "title": "EOR：按位异或",
      "children": []
     },
     {
      "title": "CMP：比较",
      "children": [
       {
        "title": "CMP R0, R1",
        "children": []
       },
       {
        "title": "不保存运算结果，只更新 CPSR 标志位。",
        "children": []
       }
      ]
     }
    ]
   },
   {
    "title": "3.3 移位操作",
    "children": [
     {
      "title": "LSL：逻辑左移",
      "children": [
       {
        "title": "所有位向左移动，低位补0",
        "children": []
       },
       {
        "title": "MOV R0, R1, LSL #2",
        "children": []
       }
      ]
     },
     {
      "title": "LSR：逻辑右移",
      "children": [
       {
        "title": "所有位向右移动，高位补0",
        "children": []
       }
      ]
     },
     {
      "title": "ASR：算术右移",
      "children": [
       {
        "title": "向右移动，符号位扩展",
        "children": []
       },
       {
        "title": "MOV R0, R1, ASR #2",
        "children": []
       }
      ]
     },
     {
      "title": "ROR：循环右移",
      "children": []
     },
     {
      "title": "移位操作数的计算",
      "children": []
     },
     {
      "title": "移位与进位标志位",
      "children": []
     }
    ]
   },
   {
    "title": "3.4 存储器访问指令",
    "children": [
     {
      "title": "LDR：从存储器读取数据",
      "children": []
     },
     {
      "title": "STR：向存储器写入数据",
      "children": []
     },
     {
      "title": "LDR伪指令与LDR指令的区别",
      "children": [
       {
        "title": "伪指令是ARM处理器支持的汇编语言程序里的特殊助记符，它们没有相对应的操作码，也不在处理器运行期间由机器\r\n执行,只是在汇编时将被合适的机器指令代替成ARM或Thumb指令,从而实现真正的指令操作。",
        "children": []
       }
      ]
     }
    ]
   },
   {
    "title": "3.5 分支与程序控制指令",
    "children": [
     {
      "title": "B：无条件跳转",
      "children": []
     },
     {
      "title": "BL：带链接跳转",
      "children": []
     },
     {
      "title": "子程序调用与返回",
      "children": []
     }
    ]
   },
   {
    "title": "3.6 伪指令与汇编伪操作",
    "children": [
     {
      "title": "伪指令",
      "children": []
     },
     {
      "title": "伪操作",
      "children": []
     },
     {
      "title": "EQU",
      "children": [
       {
        "title": "定义符号常量",
        "children": []
       }
      ]
     },
     {
      "title": "AREA",
      "children": [
       {
        "title": "定义程序段",
        "children": []
       }
      ]
     },
     {
      "title": "ENTRY",
      "children": [
       {
        "title": "指定程序入口",
        "children": []
       }
      ]
     },
     {
      "title": "EXPORT与IMPORT",
      "children": [
       {
        "title": "声明导出符号、声明导入外部符号",
        "children": []
       }
      ]
     },
     {
      "title": "DCD、DCB、SPACE",
      "children": []
     },
     {
      "title": "END",
      "children": [
       {
        "title": "汇编源文件结束",
        "children": []
       }
      ]
     }
    ]
   },
   {
    "title": "3.7 寻址方式",
    "children": [
     {
      "title": "立即数寻址",
      "children": []
     },
     {
      "title": "寄存器寻址",
      "children": []
     },
     {
      "title": "寄存器移位寻址",
      "children": []
     },
     {
      "title": "寄存器间接寻址",
      "children": []
     },
     {
      "title": "基址变址寻址",
      "children": []
     },
     {
      "title": "多寄存器寻址",
      "children": []
     }
    ]
   },
   {
    "title": "3.8 堆栈操作",
    "children": [
     {
      "title": "堆栈的基本概念",
      "children": []
     },
     {
      "title": "满递增与满递减",
      "children": []
     },
     {
      "title": "空递增与空递减",
      "children": []
     },
     {
      "title": "STMFD入栈",
      "children": [
       {
        "title": "满递减堆栈入栈。",
        "children": []
       },
       {
        "title": "STMFD SP!, {R5-R7}",
        "children": []
       }
      ]
     },
     {
      "title": "LDMFD出栈",
      "children": [
       {
        "title": "满递减堆栈出栈。",
        "children": []
       },
       {
        "title": "LDMFD SP!, {R5-R7}",
        "children": []
       }
      ]
     },
     {
      "title": "附图 16 · STM、LDM 和 FD",
      "children": []
     },
     {
      "title": "附图 17 · 满堆栈和空堆栈",
      "children": []
     },
     {
      "title": "入栈是保存数据，出栈是恢复数据。MOV 修改的是寄存器，不会自动修改已经保存到堆栈中的数据。",
      "children": []
     },
     {
      "title": "附图 18 · 多寄存器传送与堆栈模式",
      "children": []
     }
    ]
   },
   {
    "title": "3.9 ARM汇编程序设计",
    "children": [
     {
      "title": "顺序结构",
      "children": []
     },
     {
      "title": "分支结构",
      "children": []
     },
     {
      "title": "循环结构",
      "children": []
     },
     {
      "title": "数组与内存访问",
      "children": []
     },
     {
      "title": "子程序设计",
      "children": []
     },
     {
      "title": "C语言与汇编语言混合编程",
      "children": [
       {
        "title": "extern",
        "children": []
       },
       {
        "title": "函数声明",
        "children": []
       },
       {
        "title": "函数定义",
        "children": []
       }
      ]
     },
     {
      "title": "C语言程序转换为ARM汇编",
      "children": []
     },
     {
      "title": "循环累加程序分析",
      "children": [
       {
        "title": "编写 ARM 汇编程序，实现计算 3+6+9 的累加和，并将最终结果保存到 R3 寄存器中。",
        "children": []
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "第四章 S5PV210处理器与接口技术",
  "children": [
   {
    "title": "4.1 S5PV210处理器概述",
    "children": [
     {
      "title": "S5PV210基本特点",
      "children": []
     },
     {
      "title": "S5PV210在开发板中的应用",
      "children": []
     }
    ]
   },
   {
    "title": "4.2 S5PV210存储系统",
    "children": [
     {
      "title": "IROM与内部启动程序",
      "children": []
     },
     {
      "title": "IROM中的BL0",
      "children": []
     },
     {
      "title": "IRAM",
      "children": []
     },
     {
      "title": "SDRAM",
      "children": []
     },
     {
      "title": "NAND Flash",
      "children": []
     },
     {
      "title": "存储器地址空间",
      "children": []
     },
     {
      "title": "启动介质与存储布局",
      "children": []
     }
    ]
   },
   {
    "title": "4.3 S5PV210启动流程",
    "children": [
     {
      "title": "上电启动过程",
      "children": []
     },
     {
      "title": "BL0、BL1、BL2的基本作用",
      "children": []
     },
     {
      "title": "从内部ROM到外部存储器的启动过程",
      "children": []
     },
     {
      "title": "BootLoader加载过程",
      "children": []
     },
     {
      "title": "内核启动过程",
      "children": []
     }
    ]
   },
   {
    "title": "4.4 GPIO接口",
    "children": []
   },
   {
    "title": "4.5 UART串口通信",
    "children": [
     {
      "title": "UART基本概念",
      "children": []
     },
     {
      "title": "波特率",
      "children": []
     },
     {
      "title": "数据位、停止位、校验位",
      "children": []
     },
     {
      "title": "串口通信参数配置",
      "children": []
     },
     {
      "title": "115200、8N1参数含义",
      "children": []
     }
    ]
   }
  ]
 },
 {
  "title": "第五章 嵌入式Linux操作系统与内核",
  "children": [
   {
    "title": "5.1 Linux操作系统基础",
    "children": [
     {
      "title": "Linux操作系统特点",
      "children": []
     },
     {
      "title": "Linux系统组成",
      "children": []
     },
     {
      "title": "用户空间与内核空间",
      "children": []
     },
     {
      "title": "Linux内核的作用",
      "children": []
     },
     {
      "title": "系统调用的概念与作用",
      "children": []
     }
    ]
   },
   {
    "title": "5.2 Linux内核组成",
    "children": []
   },
   {
    "title": "5.3 Linux内核启动",
    "children": [
     {
      "title": "BootLoader的作用",
      "children": []
     },
     {
      "title": "根文件系统挂载",
      "children": []
     },
     {
      "title": "Linux启动过程",
      "children": []
     }
    ]
   },
   {
    "title": "5.6 Linux内核配置与编译",
    "children": [
     {
      "title": "内核源码目录",
      "children": []
     },
     {
      "title": "内核配置",
      "children": []
     },
     {
      "title": "交叉编译工具链",
      "children": []
     },
     {
      "title": "内核编译",
      "children": []
     }
    ]
   }
  ]
 },
 {
  "title": "第六章 嵌入式Linux文件系统",
  "children": [
   {
    "title": "6.1 文件系统基础",
    "children": [
     {
      "title": "Linux目录结构",
      "children": []
     },
     {
      "title": "文件系统挂载",
      "children": []
     }
    ]
   },
   {
    "title": "6.2 Linux文件权限",
    "children": [
     {
      "title": "读、写、执行权限",
      "children": []
     },
     {
      "title": "数字权限表示",
      "children": []
     }
    ]
   },
   {
    "title": "6.3 Linux常用命令",
    "children": [
     {
      "title": "pwd、ls、cd",
      "children": []
     },
     {
      "title": "mkdir、rmdir",
      "children": []
     },
     {
      "title": "cp、mv、rm",
      "children": []
     },
     {
      "title": "cat、more、less",
      "children": []
     },
     {
      "title": "chmod、chown",
      "children": []
     },
     {
      "title": "mount、umount",
      "children": []
     },
     {
      "title": "ps、kill",
      "children": []
     },
     {
      "title": "grep、find",
      "children": []
     }
    ]
   },
   {
    "title": "6.5 嵌入式文件系统类型",
    "children": [
     {
      "title": "YAFFS2",
      "children": []
     },
     {
      "title": "不同文件系统的基本特点",
      "children": []
     },
     {
      "title": "NAND Flash与文件系统的关系",
      "children": []
     }
    ]
   },
   {
    "title": "6.6 根文件系统",
    "children": [
     {
      "title": "根文件系统的作用",
      "children": []
     },
     {
      "title": "根文件系统目录组成",
      "children": []
     },
     {
      "title": "/bin、/sbin、/etc、/dev、/lib",
      "children": []
     },
     {
      "title": "init进程",
      "children": []
     },
     {
      "title": "启动脚本",
      "children": []
     },
     {
      "title": "根文件系统挂载",
      "children": []
     }
    ]
   }
  ]
 },
 {
  "title": "第七章 嵌入式Linux系统移植与开发调试",
  "children": [
   {
    "title": "7.1 嵌入式Linux开发环境",
    "children": [
     {
      "title": "宿主机与目标机",
      "children": []
     },
     {
      "title": "交叉编译工具链",
      "children": []
     },
     {
      "title": "交叉编译环境配置",
      "children": []
     },
     {
      "title": "编译、下载与调试",
      "children": []
     },
     {
      "title": "串口终端工具",
      "children": []
     },
     {
      "title": "网络调试工具",
      "children": []
     }
    ]
   },
   {
    "title": "7.2 BootLoader移植",
    "children": [
     {
      "title": "BootLoader基本功能",
      "children": []
     },
     {
      "title": "BootLoader启动流程",
      "children": []
     },
     {
      "title": "启动参数传递",
      "children": []
     },
     {
      "title": "BootLoader与内核的关系",
      "children": []
     }
    ]
   },
   {
    "title": "7.3 Linux内核移植",
    "children": [
     {
      "title": "内核源码准备",
      "children": []
     },
     {
      "title": "内核配置",
      "children": []
     },
     {
      "title": "交叉编译",
      "children": []
     }
    ]
   },
   {
    "title": "7.4 根文件系统移植",
    "children": [
     {
      "title": "根文件系统目录组织",
      "children": []
     },
     {
      "title": "BusyBox",
      "children": []
     }
    ]
   },
   {
    "title": "7.5 系统启动与调试",
    "children": [
     {
      "title": "上电启动流程",
      "children": []
     },
     {
      "title": "BootLoader",
      "children": []
     },
     {
      "title": "根文件系统挂载、作用",
      "children": []
     }
    ]
   }
  ]
 }
];
